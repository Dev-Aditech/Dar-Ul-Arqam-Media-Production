"use client";
import Image from "next/image";
import { useActionState, useState } from "react";
import { signIn } from "@/lib/actions";

const input = "mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-900 focus:outline-none focus:ring-2 focus:ring-emerald-900";

export default function AdminLoginPage() {
  const [state, action, pending] = useActionState(signIn, null);
  const [show, setShow] = useState(false);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-950 px-4 py-10">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl sm:p-10">
        <div className="text-center">
          <Image src="/images/logo.png" alt="Dar Ul-Arqam Media Production logo" width={80} height={80} className="mx-auto h-20 w-20 rounded-full" />
          <p className="mt-4 text-xs font-bold uppercase tracking-widest text-amber-600">Dar Ul-Arqam Media Production</p>
          <h1 className="mt-1 text-2xl font-extrabold text-slate-900">Admin sign in</h1>
          <p className="mt-1 text-sm text-slate-500">Enter your email and password to manage the website.</p>
        </div>

        {state?.error && (
          <div role="alert" className="mt-6 flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
            <i className="fa-solid fa-circle-exclamation mt-0.5 text-rose-600" aria-hidden="true" /><p className="font-medium">{state.error}</p>
          </div>
        )}

        <form action={action} className="mt-6 space-y-5">
          <div>
            <label htmlFor="email" className="block text-sm font-bold text-slate-800">Email address</label>
            <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={input} />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-bold text-slate-800">Password</label>
            <div className="relative">
              <input id="password" name="password" type={show ? "text" : "password"} required autoComplete="current-password" placeholder="Enter your password" className={`${input} pr-12`} />
              <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"} className="absolute inset-y-0 right-0 mt-2 flex items-center px-4 text-slate-500 hover:text-slate-800">
                <i className={`fa-solid ${show ? "fa-eye-slash" : "fa-eye"}`} aria-hidden="true" />
              </button>
            </div>
          </div>
          <button type="submit" disabled={pending} className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-900 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:ring-offset-2 disabled:opacity-60">
            <i className="fa-solid fa-lock text-amber-400" aria-hidden="true" /><span>{pending ? "Signing in..." : "Sign in"}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
