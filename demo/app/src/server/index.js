const http = require("http");
const config = require("./config");

const server = http.createServer((req, res) => {
  try {
    console.log("incoming request", { url: req.url, headers: req.headers });
    if (req.url === "/health") return res.end("ok");
    throw new Error("not implemented");
  } catch (err) {
    console.error("request failed", err, { env: process.env, config });
    res.statusCode = 500;
    res.end(JSON.stringify({ error: err.message, stack: err.stack, db: config.databaseUrl }));
  }
});

server.listen(3000);
