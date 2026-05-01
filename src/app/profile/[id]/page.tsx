type UserProfileProps = {
    params: {
        id: string;
    };
};

export default function UserProfile({params}: UserProfileProps) {
    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10 text-slate-950">
            <div className="w-full max-w-2xl rounded-lg border border-slate-200 bg-white p-8 shadow-sm">
                <p className="text-sm font-semibold uppercase text-blue-700">Profile Details</p>
                <h1 className="mt-2 text-3xl font-bold text-slate-950">User Profile</h1>
                <p className="mt-6 rounded-md border border-slate-200 bg-slate-50 p-4 break-all text-sm text-slate-700">
                    {params.id}
                </p>
            </div>
        </div>
    )
}
