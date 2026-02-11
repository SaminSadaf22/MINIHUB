"use client";
import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("demo@example.com");
  const [password, setPassword] = useState("password123");
  const [status, setStatus] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("Authenticating...");
    try {
      const res = await fetch("http://localhost:4000/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus(`Error: ${JSON.stringify(data)}`);
        return;
      }
      if (data?.token) {
        localStorage.setItem("minihub_token", data.token);
        setToken(data.token);
        setStatus("Signed in. Token stored locally.");
      } else {
        setStatus("Login succeeded, but no token returned.");
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      setStatus(`Error: ${message}`);
    }
  }

  return (
    <main className="relative min-h-screen px-6 py-12">
      <div className="mx-auto max-w-lg space-y-6 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-cyan-300">Auth</p>
          <h1 className="text-2xl font-semibold text-slate-50">Sign in</h1>
          <p className="text-sm text-slate-300">Get a token to create repos and upload files.</p>
        </div>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-sm text-slate-200">Email</label>
            <input
              className="w-full rounded border border-slate-700 bg-slate-800 px-3 py-2 text-slate-50"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              type="email"
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm text-slate-200">Password</label>
            <input
              className="w-full rounded border border-slate-700 bg-slate-800 px-3 py-2 text-slate-50"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              type="password"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-400 transition"
          >
            Sign in
          </button>
        </form>
        {status && <div className="text-sm text-slate-200">{status}</div>}
        {token && (
          <div className="rounded border border-slate-800 bg-slate-950/80 p-3 text-xs text-slate-300 break-all">
            <div className="font-semibold text-cyan-300">Stored token</div>
            {token}
          </div>
        )}
        <div className="flex gap-3 text-sm text-cyan-300 underline">
          <Link href="/repos">Back to repos</Link>
          <Link href="/">Home</Link>
        </div>
      </div>
    </main>
  );
}
