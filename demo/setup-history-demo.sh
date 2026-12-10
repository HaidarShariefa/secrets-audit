#!/usr/bin/env bash
# Builds a throwaway git repo from ./app where the .env file was committed and
# then "removed". The working tree looks clean, but the fake secrets are still
# in the git history. Usage: ./setup-history-demo.sh [target-dir]
set -euo pipefail

here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
dest="${1:-$(mktemp -d)/secrets-history-demo}"

if [ -e "$dest" ]; then
  echo "Refusing to use $dest: it already exists." >&2
  exit 1
fi

mkdir -p "$dest"
cp -R "$here/app/." "$dest/"
cd "$dest"

git init -q
git config core.autocrlf false
git config user.name "demo"
git config user.email "demo@example.com"

git add -A
git commit -qm "Initial commit"

git rm -q --cached .env
rm .env
printf '.env\n' >> .gitignore
git add -A
git commit -qm "Remove .env (oops)"

echo "Demo repo created at: $dest"
echo "Open that folder in your terminal, start your agent there, and paste the prompt."
