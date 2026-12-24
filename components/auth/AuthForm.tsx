"use client";

import Link from "next/link";
import { useState } from "react";

export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const isLogin = mode === "login";
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-gray-50 px-6 py-16">
      <section className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-sm sm:p-10">
        <Link href="/" className="text-sm font-semibold text-indigo-600 hover:text-indigo-700">← Back to DevMastery</Link>
        <p className="mt-8 text-sm font-semibold uppercase tracking-wider text-indigo-600">{isLogin ? "Welcome back" : "Start learning today"}</p>
        <h1 className="mt-2 text-3xl font-bold text-gray-900">{isLogin ? "Log in to your account" : "Create your account"}</h1>
        <p className="mt-3 text-gray-600">{isLogin ? "Continue where you left off and keep building your skills." : "Join the community and build practical development skills."}</p>

        {submitted ? (
          <div role="status" className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
            This is a frontend demo. Authentication is not connected yet, so no account has been created and no data has been sent.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {!isLogin && (
              <div>
                <label htmlFor="fullName" className="mb-2 block text-sm font-medium text-gray-700">Full name</label>
                <input id="fullName" name="name" type="text" autoComplete="name" required placeholder="Your name" className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
              </div>
            )}
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-700">Email address</label>
              <input id="email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
            </div>
            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-medium text-gray-700">Password</label>
              <input id="password" name="password" type="password" autoComplete={isLogin ? "current-password" : "new-password"} minLength={8} required placeholder="At least 8 characters" className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
            </div>
            <button type="submit" className="w-full rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700">{isLogin ? "Log in" : "Create account"}</button>
          </form>
        )}

        <p className="mt-7 text-center text-sm text-gray-600">
          {isLogin ? "New to DevMastery?" : "Already have an account?"}{" "}
          <Link href={isLogin ? "/signup" : "/login"} className="font-semibold text-indigo-600 hover:text-indigo-700">{isLogin ? "Create an account" : "Log in"}</Link>
        </p>
      </section>
    </main>
  );
}
