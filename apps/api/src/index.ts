import express from 'express';
import cors from 'cors';
import multer from 'multer';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { db } from '@minihub/db';
import { initRepo, commitFiles as commitFilesBase, listHistory } from '@minihub/git';

const commitFiles = commitFilesBase as (
  repoId: string,
  files: { path: string; content: Buffer }[],
  message: string | string[],
) => Promise<{ sha: string }>;

type AuthedRequest = express.Request & { user?: { id: number; email: string } };

const jwtSecret = process.env.JWT_SECRET || 'dev-secret';

function signToken(user: { id: number; email: string }) {
  return jwt.sign({ sub: user.id, email: user.email }, jwtSecret, { expiresIn: '7d' });
}

function requireAuth(req: AuthedRequest, res: express.Response, next: express.NextFunction) {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ error: 'Unauthorized' });
  const token = header.replace(/^Bearer\s+/i, '');
  try {
    const payload = jwt.verify(token, jwtSecret);
    if (!payload || typeof payload !== 'object') return res.status(401).json({ error: 'Unauthorized' });
    const sub = (payload as { sub?: string | number }).sub;
    const email = (payload as { email?: string }).email;
    if (!sub || !email) return res.status(401).json({ error: 'Unauthorized' });
    req.user = { id: Number(sub), email };
    next();
  } catch {
    return res.status(401).json({ error: 'Unauthorized' });
  }
}

const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({ storage: multer.memoryStorage() });

function normalizeMessage(raw: unknown): string {
  if (Array.isArray(raw)) return raw.join(', ');
  if (typeof raw === 'string') return raw;
  return 'Add files';
}

app.get('/health', (_req, res) => res.json({ ok: true }));

// Basic auth placeholder
const authSchema = z.object({ email: z.string().email(), password: z.string().min(6) });
app.post('/auth/signup', async (req, res) => {
  const parsed = authSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error);
  const { email, password } = parsed.data;
  const user = await db.user.upsert({
    where: { email },
    update: {},
    create: { email, passwordHash: password }
  });
  const token = signToken({ id: user.id, email: user.email });
  res.json({ user, token });
});

app.post('/auth/login', async (req, res) => {
  const parsed = authSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error);
  const { email, password } = parsed.data;
  const user = await db.user.findUnique({ where: { email } });
  if (!user || user.passwordHash !== password) return res.status(401).json({ error: 'Invalid credentials' });
  const token = signToken({ id: user.id, email: user.email });
  res.json({ user, token });
});

app.get('/auth/me', requireAuth, async (req, res) => {
  res.json({ user: (req as AuthedRequest).user });
});

// Repositories
const repoSchema = z.object({ name: z.string().min(1), ownerEmail: z.string().email().optional() });
app.post('/repos', requireAuth, async (req, res) => {
  const parsed = repoSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error);
  const { name, ownerEmail } = parsed.data;
  const authed = (req as AuthedRequest).user;
  const ownerId = authed?.id;
  const owner = ownerId
    ? await db.user.findUniqueOrThrow({ where: { id: ownerId } })
    : await db.user.upsert({
        where: { email: ownerEmail! },
        update: {},
        create: { email: ownerEmail!, passwordHash: 'temp' }
      });
  const repo = await db.repository.create({ data: { name, ownerId: owner.id } });
  await initRepo(repo.id);
  res.json({ repo });
});

app.get('/repos', async (_req, res) => {
  const repos = await db.repository.findMany({ include: { owner: true } });
  res.json({ repos });
});

app.get('/repos/:id/history', async (req, res) => {
  const { id } = req.params;
  const history = await listHistory(id);
  res.json({ history });
});

// Files: upload and commit
app.post('/repos/:id/files', requireAuth, upload.array('files'), async (req, res) => {
  const { id } = req.params;
  const rawMessage = (req.body as { message?: unknown })?.message;
  const message = String(normalizeMessage(rawMessage));
  const files = (req.files as Express.Multer.File[]).map(f => ({ path: f.originalname, content: f.buffer }));
  // @ts-expect-error message is normalized to a string
  const commit = await commitFiles(id, files, message);
  res.json({ commit });
});

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`MiniHub API running on http://localhost:${port}`);
});
