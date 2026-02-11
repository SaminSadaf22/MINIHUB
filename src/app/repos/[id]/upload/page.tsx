"use client";
import { useState } from 'react';

export default function UploadPage({ params }: { params: { id: string } }) {
  const [files, setFiles] = useState<FileList | null>(null);
  const [message, setMessage] = useState("Add files");
  const [result, setResult] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!files) return;
    const form = new FormData();
    Array.from(files).forEach(f => form.append('files', f, f.name));
    form.append('message', message);
    const token = typeof window !== 'undefined' ? localStorage.getItem('minihub_token') : null;

    const res = await fetch(`http://localhost:4000/repos/${params.id}/files`, {
      method: 'POST',
      headers: {
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: form
    });
    const data = await res.json();
    if (!res.ok) setResult(`Error: ${JSON.stringify(data)}`);
    else setResult(`Committed ${data.commit.sha}`);
  }

  return (
    <main className="p-6 space-y-4">
      <h1 className="text-xl font-semibold">Upload Files</h1>
      <p className="text-sm text-gray-500">Requires auth token (get one at /login).</p>
      <form onSubmit={onSubmit} className="space-y-3">
        <div>
          <label className="block text-sm">Files</label>
          <input type="file" multiple onChange={e=>setFiles(e.target.files)} />
        </div>
        <div>
          <label className="block text-sm">Commit Message</label>
          <input className="border px-2 py-1 w-96" value={message} onChange={e=>setMessage(e.target.value)} />
        </div>
        <button className="bg-blue-600 text-white px-3 py-1 rounded" type="submit">Upload & Commit</button>
      </form>
      {result && <div className="text-sm text-gray-700">{result}</div>}
    </main>
  );
}
