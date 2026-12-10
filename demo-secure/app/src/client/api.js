// Browser code. Everything in this file ships to every visitor, so it holds no secrets.
// The only setting it reads is the public address of our own API.
const API_BASE = import.meta.env.VITE_API_BASE_URL;

async function post(path, body, session) {
  const res = await fetch(`${API_BASE}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${session}` },
    body: JSON.stringify(body),
  });
  return res.json();
}

// Our server holds the AI and email keys and makes those calls itself.
export const askAssistant = (question, session) => post("/api/assistant", { question }, session);
export const sendReceipt = (orderId, session) => post("/api/receipt", { orderId }, session);
