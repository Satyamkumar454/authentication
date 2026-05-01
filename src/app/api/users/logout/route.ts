import { NextResponse } from "next/server";


export async function GET() {
    try {
        const response = NextResponse.json(
            {
                message: "Logout successful",
                success: true,
            }
        )
        response.cookies.set("token", "", 
        {
            httpOnly: true,
            sameSite: "strict",
            secure: process.env.NODE_ENV === "production",
            expires: new Date(0),
            path: "/",
        });
        return response;
    } catch (error) {
        const message = error instanceof Error ? error.message : "Unable to log out.";
        return NextResponse.json({ error: message }, { status: 500 });
    }
        
    }
