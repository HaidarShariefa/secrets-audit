// Browser code. Everything in this file ships to every visitor.
const OPENAI_KEY = import.meta.env.VITE_OPENAI_API_KEY;
const ADMIN_TOKEN = import.meta.env.VITE_ADMIN_TOKEN;

// Quick fix from last week, will clean up later
const SENDGRID_KEY = "FAKE_sendgrid_9d8c7b6a5f4e3d2c1b0a";

export async function askAssistant(question) {
  const res = await fetch("https://api.openai.example/v1/chat", {
    method: "POST",
    headers: { Authorization: `Bearer ${OPENAI_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ question }),
  });
  return res.json();
}

export async function loadOrders() {
  return fetch("/api/admin/orders", { headers: { "x-admin-token": ADMIN_TOKEN } }).then((r) => r.json());
}

export async function sendReceipt(to, html) {
  return fetch("https://api.sendgrid.example/v3/mail/send", {
    method: "POST",
    headers: { Authorization: `Bearer ${SENDGRID_KEY}` },
    body: JSON.stringify({ to, html }),
  });
}
