import {connect} from "@/dbConfig/dbConfig";
import { NextRequest, NextResponse } from "next/server";
import User from "@/models/userModel";



export async function POST(request: NextRequest){

    try {
        await connect()
        const reqBody = await request.json()
        const {token} = reqBody

        if (!token || typeof token !== "string") {
            return NextResponse.json({error: "Verification token is required."}, {status: 422})
        }

        const user = await User.findOne({verifyToken: token, verifyTokenExpiry: {$gt: Date.now()}});

        if (!user) {
            return NextResponse.json({error: "Invalid token"}, {status: 400})
        }

        user.isVerified = true;
        user.verifyToken = undefined;
        user.verifyTokenExpiry = undefined;
        await user.save();
        
        return NextResponse.json({
            message: "Email verified successfully",
            success: true
        })


    } catch (error) {
        const message = error instanceof Error ? error.message : "Unable to verify email.";
        return NextResponse.json({error: message}, {status: 500})
    }

}
