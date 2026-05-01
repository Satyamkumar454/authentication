import { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

type TokenPayload = {
    id: string;
    username: string;
    email: string;
}

export const getDataFromToken = (request: NextRequest) => {
    try {
        const token = request.cookies.get("token")?.value || '';
        const tokenSecret = process.env.TOKEN_SECRET;

        if (!tokenSecret) {
            throw new Error("TOKEN_SECRET is not configured.");
        }

        const decodedToken = jwt.verify(token, tokenSecret) as TokenPayload;
        return decodedToken.id;
    } catch (error) {
        const message = error instanceof Error ? error.message : "Invalid token.";
        throw new Error(message);
    }

}
