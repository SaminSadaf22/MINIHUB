async function getHistory(id: string) {
  const res = await fetch(`http://localhost:4000/repos/${id}/history`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch history');
  return res.json();
}

type HistoryEntry = { oid: string; message: string };

export default async function HistoryPage({ params }: { params: { id: string } }) {
  const { history }: { history: HistoryEntry[] } = await getHistory(params.id);
  return (
    <main className="p-6 space-y-4">
      <h1 className="text-xl font-semibold">Commit History</h1>
      <ul className="list-disc pl-6">
        {history?.map((c) => (
          <li key={c.oid}>
            <div>
              <span className="font-mono">{c.oid.slice(0, 7)}</span>: {c.message}
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
