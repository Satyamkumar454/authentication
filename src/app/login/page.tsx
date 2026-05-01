"use client";
import Link from "next/link";
import React, {useEffect} from "react";
import {useRouter} from "next/navigation";
import axios, { AxiosError } from "axios";
import { toast } from "react-hot-toast";





export default function LoginPage() {
    const router = useRouter();
    const [user, setUser] = React.useState({
        email: "",
        password: "",
       
    })
    const [buttonDisabled, setButtonDisabled] = React.useState(false);
    const [loading, setLoading] = React.useState(false);


    const onLogin = async () => {
        try {
            setLoading(true);
            await axios.post("/api/users/login", user);
            toast.success("Login success");
            router.push("/profile");
        } catch (error) {
            const message = error instanceof AxiosError
                ? error.response?.data?.error || "Login failed. Please try again."
                : "Login failed. Please try again.";
            toast.error(message);
        } finally{
        setLoading(false);
        }
    }

    useEffect(() => {
        if(user.email.length > 0 && user.password.length > 0) {
            setButtonDisabled(false);
        } else{
            setButtonDisabled(true);
        }
    }, [user]);

    return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10 text-slate-950">
        <div className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-8 shadow-sm">
            <div className="mb-8">
                <p className="text-sm font-semibold uppercase text-blue-700">Auth System</p>
                <h1 className="mt-2 text-3xl font-bold text-slate-950">{loading ? "Processing..." : "Login"}</h1>
                <p className="mt-2 text-sm text-slate-600">Sign in to access your protected profile.</p>
            </div>

            <div className="space-y-4">
                <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="email">Email</label>
                    <input
                        className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-950 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                        id="email"
                        type="email"
                        autoComplete="email"
                        value={user.email}
                        onChange={(e) => setUser({...user, email: e.target.value})}
                        placeholder="you@example.com"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="password">Password</label>
                    <input
                        className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-950 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                        id="password"
                        type="password"
                        autoComplete="current-password"
                        value={user.password}
                        onChange={(e) => setUser({...user, password: e.target.value})}
                        placeholder="Enter your password"
                    />
                </div>

                <button
                    disabled={buttonDisabled || loading}
                    onClick={onLogin}
                    className="w-full rounded-md bg-blue-700 px-4 py-2.5 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500"
                >
                    {loading ? "Logging in..." : "Login"}
                </button>
            </div>

            <p className="mt-6 text-center text-sm text-slate-600">
                No account? <Link className="font-semibold text-blue-700 hover:text-blue-800" href="/signup">Create one</Link>
            </p>
        </div>
    </div>
    )

}
