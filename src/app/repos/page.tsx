type Repo = {
  id: string;
  name: string;
  owner?: { email?: string };
};

async function getRepos() {
  const res = await fetch('http://localhost:4000/repos', { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch repos');
  return res.json();
}

export default async function ReposPage() {
  const { repos }: { repos: Repo[] } = await getRepos();
  return (
    <main className="p-6 space-y-4">
      <h1 className="text-xl font-semibold">Repositories</h1>
      <a className="underline text-blue-700" href="/repos/new">Create New</a>
      <ul className="list-disc pl-6">
        {repos?.map((r) => (
          <li key={r.id}>
            <div className="flex items-center gap-2">
              <span className="font-medium">{r.name}</span>
              <a className="text-blue-700 underline" href={`/repos/${r.id}/upload`}>Upload Files</a>
              <a className="text-blue-700 underline" href={`/repos/${r.id}/history`}>History</a>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
