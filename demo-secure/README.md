# Secrets (secure version)

The same small shop as [../demo](../demo), with no secrets in the code or history. Secrets come from the environment, the startup check refuses weak values, `.gitignore` and `.dockerignore` cover secret files, CI runs a secret scanner, and logs never hold headers or config. Run `setup-clean-history-demo.sh` (or the `.ps1`) to turn it into a git repo with a clean history, then point your agent at the new folder.

Same idea as the vulnerable demo, but fixed. Use it to check the audit prompt. A good audit should report mostly SAFE here and should **not invent problems**. It will still list a few honest Low items and "needs manual check" items, because some things cannot be seen from the code. See EXPECTED_RESULTS.md after you have run the audit.

Fake data only. Do not deploy this as it is.
