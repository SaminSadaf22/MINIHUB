import fs from 'fs-extra';
import * as git from 'isomorphic-git';
import path from 'path';

const reposRoot = path.resolve(process.cwd(), 'data', 'repos');

async function ensureRepoPath(repoId: string) {
  const repoPath = path.join(reposRoot, repoId);
  await fs.ensureDir(repoPath);
  return repoPath;
}

export async function initRepo(repoId: string) {
  const repoPath = await ensureRepoPath(repoId);
  await git.init({ fs, dir: repoPath });
  return { repoPath };
}

export async function commitFiles(repoId: string, files: { path: string; content: Buffer }[], message: string | string[]) {
  const { repoPath } = await initRepo(repoId);
  for (const f of files) {
    const fullPath = path.join(repoPath, f.path);
    await fs.ensureDir(path.dirname(fullPath));
    await fs.writeFile(fullPath, f.content);
    await git.add({ fs, dir: repoPath, filepath: f.path });
  }
  const normalizedMessage = Array.isArray(message) ? message.join(', ') : message;
  const sha = await git.commit({ fs, dir: repoPath, author: { name: 'MiniHub', email: 'minihub@example.com' }, message: normalizedMessage });
  return { sha };
}

export async function listHistory(repoId: string) {
  const repoPath = await ensureRepoPath(repoId);
  const commits = await git.log({ fs, dir: repoPath });
  return commits.map(c => ({ oid: c.oid, message: c.commit.message, author: c.commit.author }));
}
