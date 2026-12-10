const http = require("http");
const crypto = require("crypto");
const { loadConfig } = require("./config");

const config = loadConfig();
const MAX_BODY_BYTES = 10 * 1024;

// Logs hold a request id, the method and the path. Never headers, bodies, env or config.
const log = (event) => console.log(JSON.stringify({ at: new Date().toISOString(), ...event }));

// Session token: base64url(email).expiresAtMs.hmacHex. Returns the signed-in email, or null.
function sessionEmail(req) {
  const token = (req.headers.authorization || "").replace(/^Bearer /, "");
  const [user, expires, sig] = token.split(".");
  if (!user || !expires || !sig) return null;
  const expected = crypto.createHmac("sha256", config.jwtSecret).update(`${user}.${expires}`).digest("hex");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  const valid = a.length === b.length && crypto.timingSafeEqual(a, b) && Number(expires) > Date.now();
  return valid ? Buffer.from(user, "base64url").toString("utf8") : null;
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > MAX_BODY_BYTES) { reject(new Error("body too large")); req.destroy(); }
    });
    req.on("end", () => { try { resolve(JSON.parse(body)); } catch { reject(new Error("invalid json")); } });
  });
}

const json = (res, status, body) => {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(body));
};

const server = http.createServer(async (req, res) => {
  const requestId = crypto.randomUUID();
  log({ requestId, method: req.method, path: req.url.split("?")[0] });
  try {
    if (req.url === "/health") return res.end("ok");
    const email = sessionEmail(req);
    if (!email) return json(res, 401, { error: "login required" });

    if (req.method === "POST" && req.url === "/api/assistant") {
      const { question } = await readJson(req);
      const upstream = await fetch("https://api.openai.example/v1/chat", {
        method: "POST",
        headers: { Authorization: `Bearer ${config.openaiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({ question: String(question).slice(0, 1000) }),
      });
      return json(res, 200, await upstream.json());
    }

    if (req.method === "POST" && req.url === "/api/receipt") {
      // The receipt always goes to the signed-in user's own address, never to one the client supplies.
      const { orderId } = await readJson(req);
      await fetch("https://api.sendgrid.example/v3/mail/send", {
        method: "POST",
        headers: { Authorization: `Bearer ${config.sendgridKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({ to: email, orderId: String(orderId).slice(0, 64) }),
      });
      return json(res, 202, { ok: true });
    }

    json(res, 404, { error: "not found" });
  } catch (err) {
    log({ requestId, level: "error", error: err.name }); // the name only: messages can carry URLs with credentials
    json(res, 500, { error: "internal error", requestId }); // no stack, no config
  }
});

server.listen(3000);
