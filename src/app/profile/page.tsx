"use client";
import axios from "axios";
import Link from "next/link";
import React, {useState} from "react";
import {toast} from "react-hot-toast";
import {useRouter} from "next/navigation";


export default function ProfilePage() {
    const router = useRouter()
    const [data, setData] = useState("nothing")
    const [loading, setLoading] = useState(false)
    const logout = async () => {
        try {
            await axios.get('/api/users/logout')
            toast.success('Logout successful')
            router.push('/login')
        } catch {
            toast.error("Unable to log out. Please try again.")
        }
    }

    const getUserDetails = async () => {
        try {
            setLoading(true)
            const res = await axios.get('/api/users/me')
            setData(res.data.data._id)
        } catch {
            toast.error("Unable to load your profile.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-slate-100 px-4 py-10 text-slate-950">
            <main className="mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-3xl flex-col justify-center">
                <div className="rounded-lg border border-slate-200 bg-white p-8 shadow-sm">
                    <p className="text-sm font-semibold uppercase text-blue-700">Protected Area</p>
                    <h1 className="mt-2 text-3xl font-bold text-slate-950">Profile</h1>
                    <p className="mt-2 text-slate-600">Your login cookie is valid, so this route is accessible.</p>

                    <div className="mt-6 rounded-md border border-slate-200 bg-slate-50 p-4">
                        <p className="text-sm font-medium text-slate-700">User id</p>
                        <div className="mt-2 break-all text-sm text-slate-950">
                            {data === 'nothing' ? "Click Get User Details to load your id." : <Link className="font-semibold text-blue-700 hover:text-blue-800" href={`/profile/${data}`}>{data}</Link>}
                        </div>
                    </div>

                    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                        <button
                            onClick={getUserDetails}
                            disabled={loading}
                            className="rounded-md bg-blue-700 px-5 py-2.5 font-semibold text-white transition hover:bg-blue-800"
                        >
                            {loading ? "Loading..." : "Get User Details"}
                        </button>
                        <button
                            onClick={logout}
                            className="rounded-md border border-slate-300 bg-white px-5 py-2.5 font-semibold text-slate-900 transition hover:bg-slate-50"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </main>
            </div>
    )
}
