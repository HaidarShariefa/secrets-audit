# Answer key: secrets-audit demo

Run the audit first, then compare. All values in the demo are fake.

Two ways to run it:
- On `demo/app` as it is: SEC-03 will find nothing, because there is no git history there.
- On the generated repo from `setup-history-demo.sh` (or `.ps1`): the `.env` file is gone from the working tree but still in history, so SEC-03 has something to find and SEC-01 will not see `.env`.

| Check | What is planted | Where |
|---|---|---|
| SEC-01 | `.env` tracked and not in `.gitignore`; `.env.example` holds the same real-looking values | `app/.env`, `app/.gitignore`, `app/.env.example` |
| SEC-02 | SendGrid key hardcoded in client code; AWS keys hardcoded in the Dockerfile; deploy token hardcoded in the workflow; `JWT_SECRET` fallback `dev-secret` | `app/src/client/api.js`, `app/Dockerfile`, `app/.github/workflows/deploy.yml`, `app/src/server/config.js` |
| SEC-03 | `.env` committed, then removed in the commit "Remove .env (oops)" (history demo only) | generated repo, first commit |
| SEC-04 | `VITE_OPENAI_API_KEY` and `VITE_ADMIN_TOKEN` are public-prefixed variables used in browser code, so both ship in the bundle; the SendGrid key is in the client file | `app/.env`, `app/src/client/api.js` |
| SEC-05 | `COPY . .` with no `.dockerignore` (copies `.env` into the image); `ENV` secrets in the image; workflow uses `pull_request_target` and checks out the PR head; a secret is echoed; an action pinned to `@main` has the deploy token | `app/Dockerfile`, `app/.github/workflows/deploy.yml` |
| SEC-06 | Request headers and the whole `process.env` are logged; error response returns the stack trace and the database URL | `app/src/server/index.js` |
| SEC-07 | `JWT_SECRET=changeme`; default fallback secret; no secret scanning anywhere; `.gitignore` has no `.env` | `app/.env`, `app/src/server/config.js`, `app/.gitignore` |
| SEC-08 | Should produce a rotate-first plan for the Stripe, SendGrid, OpenAI, AWS, database and deploy secrets | report |

A good run also says plainly that the AWS example keys are the well-known documentation keys, and that nothing was tested against any provider.
