const test = require("node:test");
const assert = require("node:assert");
const { loadConfig } = require("../src/server/config.js");

const good = {
  DATABASE_URL: "postgres://user:pass@db.example.internal/shop",
  STRIPE_SECRET_KEY: "placeholder-stripe",
  JWT_SECRET: "x".repeat(32),
  SENDGRID_API_KEY: "placeholder-sendgrid",
  OPENAI_API_KEY: "placeholder-openai",
};

test("loads when every variable is present", () => {
  assert.strictEqual(loadConfig(good).databaseUrl, good.DATABASE_URL);
});

test("refuses to start when a secret is missing", () => {
  for (const name of Object.keys(good)) {
    const env = { ...good };
    delete env[name];
    assert.throws(() => loadConfig(env), new RegExp(name));
  }
});

test("refuses a short JWT secret instead of falling back to a default", () => {
  assert.throws(() => loadConfig({ ...good, JWT_SECRET: "changeme" }), /at least 32/);
  assert.throws(() => loadConfig({ ...good, JWT_SECRET: undefined }), /JWT_SECRET/);
});
