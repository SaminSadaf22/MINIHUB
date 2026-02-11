"use client";
import { useState } from 'react';

export default function NewRepoPage() {
  const [name, setName] = useState("");
  const [ownerEmail, setOwnerEmail] = useState("");
  const [result, setResult] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setResult(null);
    const token = typeof window !== 'undefined' ? localStorage.getItem('minihub_token') : null;
    const res = await fetch('http://localhost:4000/repos', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({ name, ownerEmail })
    });
    const data = await res.json();
    if (!res.ok) {
      setResult(`Error: ${JSON.stringify(data)}`);
    } else {
      setResult(`Created repo ${data.repo.name} (id: ${data.repo.id})`);
      setName("");
      setOwnerEmail("");
    }
  }

  return (
    <main className="p-6 space-y-4">
      <h1 className="text-xl font-semibold">Create Repository</h1>
      <p className="text-sm text-gray-500">Requires auth token (get one at /login).</p>
      <form onSubmit={onSubmit} className="space-y-3">
        <div>
          <label className="block text-sm">Name</label>
          <input className="border px-2 py-1 w-80" value={name} onChange={e=>setName(e.target.value)} required />
        </div>
        <div>
          <label className="block text-sm">Owner Email</label>
          <input className="border px-2 py-1 w-80" value={ownerEmail} onChange={e=>setOwnerEmail(e.target.value)} required />
        </div>
        <button className="bg-blue-600 text-white px-3 py-1 rounded" type="submit">Create</button>
      </form>
      {result && <div className="text-sm text-gray-700">{result}</div>}
    </main>
  );
}
