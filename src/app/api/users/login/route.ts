import {connect} from "@/dbConfig/dbConfig";
import User from "@/models/userModel";
import { NextRequest, NextResponse } from "next/server";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
import { validateLoginInput } from "@/lib/validation";

export async function POST(request: NextRequest){
    try {
        await connect()

        const reqBody = await request.json()
        const result = validateLoginInput(reqBody);

        if ("error" in result) {
            return NextResponse.json({error: result.error}, {status: 422});
        }

        const {email, password} = result.value;
        const user = await User.findOne({email})
        if(!user){
            return NextResponse.json({error: "Invalid email or password."}, {status: 401})
        }

        const validPassword = await bcryptjs.compare(password, user.password)
        if(!validPassword){
            return NextResponse.json({error: "Invalid email or password."}, {status: 401})
        }

        if(!user.isVerified){
            return NextResponse.json({error: "Please verify your email before logging in."}, {status: 403})
        }

        const tokenSecret = process.env.TOKEN_SECRET;
        if (!tokenSecret) {
            throw new Error("TOKEN_SECRET is not configured.");
        }

        const tokenData = {
            id: user._id,
            username: user.username,
            email: user.email
        }
        const token = await jwt.sign(tokenData, tokenSecret, {expiresIn: "1d"})

        const response = NextResponse.json({
            message: "Login successful",
            success: true,
        })
        response.cookies.set("token", token, {
            httpOnly: true,
            sameSite: "strict",
            secure: process.env.NODE_ENV === "production",
            path: "/",
            maxAge: 60 * 60 * 24,
        })
        return response;

    } catch (error) {
        const message = error instanceof Error ? error.message : "Unable to log in.";
        return NextResponse.json({error: message}, {status: 500})
    }
}
