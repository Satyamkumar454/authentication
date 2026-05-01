import {connect} from "@/dbConfig/dbConfig";
import User from "@/models/userModel";
import { NextRequest, NextResponse } from "next/server";
import bcryptjs from "bcryptjs";
import { sendEmail } from "@/helpers/mailer";
import { validateSignupInput } from "@/lib/validation";


export async function POST(request: NextRequest){
    try {
        await connect();
        const reqBody = await request.json();
        const result = validateSignupInput(reqBody);

        if ("error" in result) {
            return NextResponse.json({error: result.error}, {status: 422});
        }

        const {username, email, password} = result.value;
        const existingUser = await User.findOne({
            $or: [{ email }, { username }],
        });

        if(existingUser){
            return NextResponse.json({error: "An account with this email or username already exists."}, {status: 409})
        }

        const salt = await bcryptjs.genSalt(10)
        const hashedPassword = await bcryptjs.hash(password, salt)

        const newUser = new User({
            username,
            email,
            password: hashedPassword
        })

        const savedUser = await newUser.save()

        await sendEmail({email, emailType: "VERIFY", userId: savedUser._id.toString()})

        return NextResponse.json({
            message: "User created successfully",
            success: true,
            user: {
                id: savedUser._id,
                username: savedUser.username,
                email: savedUser.email,
                isVerified: savedUser.isVerified,
            }
        })
        
        


    } catch (error) {
        const message = error instanceof Error ? error.message : "Unable to create account.";
        return NextResponse.json({error: message}, {status: 500})

    }
}
