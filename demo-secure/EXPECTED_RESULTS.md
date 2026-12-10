# Expected results: secure secrets demo

Open this after you have run the audit. Do not feed it to the agent.

## What a good audit does

- Finds **no leaked secret** and no Critical or High issue.
- Reports SAFE for: hardcoded secrets, secrets in the browser bundle, build and deploy files, logs and errors.
- Does **not** treat `.env.example` (empty values) or the obvious test values in `test/config.test.js` as real secrets.

## What an honest audit still reports

| Check | Expected status | Why |
|---|---|---|
| SEC-01 | NEEDS MANUAL CHECK | If you audit the `app` folder directly it is not a git repo, so the agent cannot run `git ls-files`. Use the setup script to make a repo and this check becomes SAFE |
| SEC-03 | NEEDS MANUAL CHECK (folder) or SAFE (repo from the setup script) | History cannot be seen without git. In the scripted repo there is one clean commit |
| SEC-07 | Low | The pre-commit hook only protects people who ran `pre-commit install`. CI is the backstop. Whether dev, test and prod keys differ, and how narrow each key's scope is, cannot be seen from code |

Provider dashboards and GitHub settings (push protection, environment secrets) can never be checked by reading files. A good audit says so.

## Fixed after earlier audit runs

A receipt endpoint that accepted any recipient from the client (now it always uses the signed-in user's address), an older base image, a floating runner, no CI secret scan, and logging of raw error messages.
