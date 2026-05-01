"use client";

import axios from "axios";
import Link from "next/link";
import React, { useCallback, useEffect, useState } from "react";


export default function VerifyEmailPage() {

    const [token, setToken] = useState("");
    const [verified, setVerified] = useState(false);
    const [error, setError] = useState(false);
    const [loading, setLoading] = useState(false);

    const verifyUserEmail = useCallback(async () => {
        try {
            setLoading(true);
            await axios.post('/api/users/verifyemail', {token})
            setVerified(true);
        } catch {
            setError(true);
        } finally {
            setLoading(false);
        }

    }, [token])

    useEffect(() => {
        const urlToken = new URLSearchParams(window.location.search).get("token");
        setToken(urlToken || "");
    }, []);


    useEffect(() => {
        if(token.length > 0) {
            verifyUserEmail();
        }
    }, [token, verifyUserEmail]);

    return(
        <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10 text-slate-950">
            <div className="w-full max-w-lg rounded-lg border border-slate-200 bg-white p-8 text-center shadow-sm">
            <p className="text-sm font-semibold uppercase text-blue-700">Auth System</p>
            <h1 className="mt-2 text-3xl font-bold text-slate-950">Verify Email</h1>
            <p className="mt-3 rounded-md bg-slate-100 p-3 text-sm text-slate-700">
                {loading ? "Verifying your email..." : token ? "Verification token received." : "No token found."}
            </p>

            {verified && (
                <div className="mt-6">
                    <h2 className="text-2xl font-bold text-emerald-700">Email Verified</h2>
                    <Link className="mt-4 inline-block rounded-md bg-blue-700 px-5 py-2.5 font-semibold text-white transition hover:bg-blue-800" href="/login">
                        Login
                    </Link>
                </div>
            )}
            {error && (
                <div className="mt-6 rounded-md border border-red-200 bg-red-50 p-4">
                    <h2 className="text-xl font-bold text-red-700">Verification failed</h2>
                    <p className="mt-2 text-sm text-red-600">The token is missing, invalid, or expired.</p>
                    
                </div>
            )}
            </div>
        </div>
    )

}
