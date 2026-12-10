// All secrets come from the environment. The server refuses to start without them.
function loadConfig(env = process.env) {
  const need = (name) => {
    const value = env[name];
    if (!value) throw new Error(`Missing required environment variable: ${name}`);
    return value;
  };
  const jwtSecret = need("JWT_SECRET");
  if (jwtSecret.length < 32) throw new Error("JWT_SECRET must be at least 32 characters");
  return {
    databaseUrl: need("DATABASE_URL"),
    stripeKey: need("STRIPE_SECRET_KEY"),
    jwtSecret,
    sendgridKey: need("SENDGRID_API_KEY"),
    openaiKey: need("OPENAI_API_KEY"),
  };
}

module.exports = { loadConfig };
