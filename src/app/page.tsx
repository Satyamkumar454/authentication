import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10 text-slate-950">
      <section className="mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-4xl flex-col justify-center">
        <p className="text-sm font-semibold uppercase text-blue-700">Auth System</p>
        <h1 className="mt-3 text-4xl font-bold text-slate-950">Your authentication dashboard is ready.</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
          Manage your session, open your profile, and verify that protected routes are working.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            className="rounded-md bg-blue-700 px-5 py-3 text-center font-semibold text-white transition hover:bg-blue-800"
            href="/profile"
          >
            Open Profile
          </Link>
          <Link
            className="rounded-md border border-slate-300 bg-white px-5 py-3 text-center font-semibold text-slate-900 transition hover:bg-slate-50"
            href="/login"
          >
            Login
          </Link>
        </div>
      </section>
    </main>
  );
}
