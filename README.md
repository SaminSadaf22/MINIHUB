MiniHub is a lightweight GitHub-like MVP: Next.js web, Express API, SQLite via Prisma, and Git operations via isomorphic-git.

## Getting Started

1) Install dependencies and generate DB client

```powershell
pnpm install
pnpm --filter @minihub/db generate
pnpm --filter @minihub/db migrate
```

Then, run web and API together (in two terminals):

```powershell
# Terminal A (API)
pnpm --filter @minihub/api dev

# Terminal B (Web)
pnpm --filter @minihub/web dev
```

API: http://localhost:4000
Web: http://localhost:3000

You can start editing the web app by modifying `src/app/page.tsx`.

## API Examples

- Create user: `POST /auth/signup { email, password }`
- Login: `POST /auth/login { email, password }`
- Create repo: `POST /repos { name, ownerEmail }`
- List repos: `GET /repos`
- Repo history: `GET /repos/:id/history`
- Upload files: `POST /repos/:id/files` (multipart form with `files[]` and `message`)

Notes: Auth is placeholder; add JWT + hashed passwords for production.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
