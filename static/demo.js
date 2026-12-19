/* Pakhi public demo: stands in for the PC, so the real interface runs in any browser with made-up data.
   Nothing here talks to a server: no email is sent, no PC is touched. Loaded before app.js. */
(() => {
  "use strict";
  const ALL = window.PAKHI_DEMO_DATA;  // one recording per example business
  const KEYS = Object.keys(ALL);
  const asked = new URLSearchParams(location.search).get("biz");
  const BIZ = KEYS.includes(asked) ? asked : KEYS.includes(localStorage.getItem("pakhi.demo.biz")) ? localStorage.getItem("pakhi.demo.biz") : KEYS[0];
  localStorage.setItem("pakhi.demo.biz", BIZ);
  const RAW = ALL[BIZ];
  const ISO = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})$/;
  const shift = Date.now() - new Date(RAW.recorded_at).getTime();  // keep "5 hours ago" true whenever it's opened
  const fresh = (v) => {
    if (typeof v === "string" && ISO.test(v)) return new Date(new Date(v).getTime() + shift).toISOString();
    if (Array.isArray(v)) return v.map(fresh);
    if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fresh(x)]));
    return v;
  };
  const D = fresh(RAW);
  const G = D.get;
  const now = () => new Date().toISOString();
  const minsAgo = (m) => new Date(Date.now() - m * 60000).toISOString();
  let lang = localStorage.getItem("pakhi.lang") || "bn";
  let nextId = 1000;

  const T = (bn, en) => (lang === "en" ? en : bn);

  /* ---------- the conversation a visitor first sees ---------- */
  const approvalCard = (id) => ({ ...D.approval.pending, action_id: id, state: "pending",
    expires_at: new Date(Date.now() + 30 * 60000).toISOString() });
  const B = D.business;
  const L = (pair) => (lang === "en" ? pair[1] : pair[0]);
  const others = () => KEYS.filter((k) => k !== BIZ).map((k) => L(ALL[k].business.label)).join(", ");
  const welcome = () => T(
    `আমি পাখি, ছোট ব্যবসার জন্য একটা AI সহকারী। এই ডেমোতে আমি একটা বানানো ব্যবসার হয়ে কাজ করছি: “${B.name}”, একটা ${L(B.label)}, মালিক ${B.owner}। সব নাম আর email বানানো।\n\n${L(B.intro)}\n\n` +
    `পাখির কাজ সব ব্যবসায় একই: আপনি কী বিক্রি করেন আর কারা কিনতে পারে বললে, পাখি সেই client খোঁজে, প্রত্যেককে আলাদা email লেখে, পরে আবার মনে করিয়ে দেয়, আর যে reply-তে আপনাকে লাগবে (যেমন দাম) সেটা আপনার কাছে আনে।\n\n` +
    `উপরের “উদাহরণ” থেকে অন্য ব্যবসা বেছে দেখুন: ${others()}। নিচে লিখে দেখুন: “অবস্থা কী?”, “কে reply দিয়েছে?”, “নতুন client দেখাও”, বা Pipeline আর Outreach খুলুন।`,
    `I'm Pakhi, an AI assistant for small businesses. In this demo I work for a made-up business: “${B.name}”, a ${L(B.label).toLowerCase()} run by ${B.owner}. Every name and email is invented.\n\n${L(B.intro)}\n\n` +
    `Pakhi does the same job for any business: tell it what you sell and who might buy it, and it finds those clients, writes each of them a personal email, follows up, and brings you the replies that need you (like a price).\n\n` +
    `Pick another business under “Example” at the top: ${others()}. Or try typing “status”, “who replied?” or “show new leads”, or open Pipeline and Outreach.`);
  function history() {
    const msgs = [{ role: "assistant", text: welcome(), card: null, at: minsAgo(40) }];
    const add = (role, text, card, m) => msgs.push({ role, text, card, at: minsAgo(m) });
    add("user", T("কাল থেকে কে কে reply দিল?", "who replied since yesterday?"), null, 31);
    const r = D.chat[lang]["who replied?"]; add("assistant", r.text, r.card, 31);
    add("user", T("Downloads এর পুরনো file গুলো মুছে দাও", "clear out the old files in Downloads"), null, 12);
    add("assistant", T("এটা করার আগে আপনার অনুমতি লাগবে। ফাইল মোছা, প্রোগ্রাম বন্ধ করা, PC বন্ধ করা: এসব পাখি কখনো নিজে করে না।",
      "I need your OK first. Deleting files, closing programs or shutting down: Pakhi never does these on its own."), approvalCard("demo-1"), 12);
    return msgs.map((m) => ({ id: nextId++, role: m.role, text: m.text, card: m.card, nonce: null, created_at: m.at }));
  }
  let chat = history();
  const actions = { "demo-1": chat[chat.length - 1] };

  /* ---------- live updates (stand-in for the PC's event stream) ---------- */
  let es = null;
  class DemoStream {
    constructor() { es = this; setTimeout(() => this.onopen && this.onopen({}), 30); }
    close() {}
    addEventListener() {}
  }
  const push = (type, data) => { if (es && es.onmessage) es.onmessage({ data: JSON.stringify({ type, data }) }); };
  window.EventSource = DemoStream;

  // a client "replies" a little after the visitor arrives, to show the alert
  setTimeout(() => push("reply", { lead: { name: B.live_reply[0], email: B.live_reply[1] }, subject: B.live_reply[2] }), 45000);

  /* ---------- answers to what the visitor types ---------- */
  const has = (t, ...words) => words.some((w) => t.includes(w));
  function answer(text) {
    const t = text.toLowerCase();
    const rec = (k) => { const a = D.chat[lang][k]; return { text: a.text, card: a.card }; };
    if (has(t, "muche", "muchhe", "delete", "মুছ", "clean", "clear out")) {
      const id = `demo-${nextId}`;
      return { text: T("এটা করার আগে আপনার অনুমতি লাগবে।", "I need your OK first."), card: approvalCard(id), action: id };
    }
    if (has(t, "reply", "রিপ্লাই", "উত্তর", "replied")) return rec("who replied?");
    if (has(t, "new lead", "notun", "নতুন", "client", "ক্লায়েন্ট", "lead")) return rec("show new leads");
    if (has(t, "pending", "অনুমতি", "approval", "opekkha", "অপেক্ষা")) return rec("pending");
    if (has(t, "learn", "শিখ", "sikh", "shikh", "insight")) return rec("what did you learn?");
    if (has(t, "help", "সাহায্য", "ki ki paro", "কী কী")) return rec("help");
    if (has(t, "status", "obostha", "অবস্থা", "ki khobor", "কী খবর", "update")) return rec("status");
    if (has(t, "business", "ব্যবসা", "busniss", "dokan", "দোকান", "shop"))
      return { text: T(`পাখি যেকোনো ব্যবসার জন্য কাজ করে। আসল পাখিতে Outreach ট্যাবে আপনার ব্যবসার নাম, কী বিক্রি করেন, দাম আর কাদের কাছে বিক্রি করতে চান লিখে দিলেই পাখি সেই মতো client খোঁজে আর email লেখে। ডেমোতে উপরের “উদাহরণ” থেকে দেখুন: ${others()}।`,
        `Pakhi works for any business. On a real Pakhi you write your business, what you sell, your prices and who you want to sell to in the Outreach tab, and Pakhi finds those clients and writes their emails. In the demo, pick another example at the top: ${others()}.`), card: null };
    if (has(t, "pc", "পিসি", "computer", "screenshot", "স্ক্রিন"))
      return { text: T("আসল পাখিতে আমি এখানে আপনার PC-র অবস্থা আর স্ক্রিনের ছবি দেখাতাম, আর Remote ট্যাব থেকে ফোন দিয়েই PC চালানো যায়। ডেমোতে কোনো PC নেই।",
        "On a real Pakhi I'd show your PC's state and a screenshot here, and the Remote tab runs the PC from your phone. The demo has no PC behind it."), card: null };
    if (has(t, "email", "ইমেইল", "mail", "লিখ", "likh", "write"))
      return { text: T("Outreach ট্যাবে দেখুন: পাখি প্রত্যেক client-এর জন্য আলাদা email লেখে, তাদের ওয়েবসাইট দেখে। দাম জিজ্ঞেস করলে উত্তরটা লিখে রাখে, আপনি OK দিলে তবে পাঠায়।",
        "Open the Outreach tab: Pakhi writes each client a different email from what their website says. When someone asks for a price, it drafts the answer and waits for your OK."), card: null };
    return { text: T("এটা ডেমো, তাই আমি শুধু বানানো studio-র তথ্য জানি। আসল পাখি আপনার PC-তে Gemini বা Gemma AI দিয়ে যেকোনো কথা বোঝে, বাংলা, English বা Banglish-এ। এখানে চেষ্টা করুন: “অবস্থা কী?”, “কে reply দিয়েছে?”, “নতুন client দেখাও”, “কী শিখেছ?”",
      "This is a demo, so I only know the made-up studio. A real Pakhi runs on your PC and understands anything you say with Gemini or Gemma AI, in Bangla, English or Banglish. Try: “status”, “who replied?”, “show new leads”, “what did you learn?”"), card: null };
  }

  /* ---------- the PC's API, answered here ---------- */
  const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
  const no = (msg) => json({ detail: msg }, 400);
  const onlyOnPc = () => no(T("ডেমোতে এটা কাজ করে না: আসল পাখি আপনার নিজের PC-তে চলে।", "This works only on a real Pakhi, on your own PC."));
  let leads = G["/api/leads"], emails = G["/api/emails"], drafts = G["/api/outreach/outbox?status=draft"],
    sent = G["/api/outreach/outbox?status=sent"], learned = G["/api/learned"], outreach = G["/api/outreach"];

  async function route(path, method, body) {
    const u = new URL(path, location.href), p = u.pathname.replace(/^.*?(\/api\/)/, "/api/"), q = u.searchParams;
    if (p === "/api/auth/me") return json({ authenticated: true, name: "Pakhi", name_bn: "পাখি", meaning: "the bird who carries your messages", lang, login: "pin", this_pc: false });
    if (p === "/api/chat" && method === "GET") return json(chat);
    if (p === "/api/chat" && method === "POST") {
      const user = { id: nextId++, role: "user", text: body.text, card: null, nonce: body.nonce || null, created_at: now() };
      const a = answer(body.text || "");
      const reply = { id: nextId++, role: "assistant", text: a.text, card: a.card, nonce: body.nonce ? `re:${body.nonce}` : null, created_at: now() };
      chat.push(user, reply);
      if (a.action) actions[a.action] = reply;
      await new Promise((r) => setTimeout(r, 500 + Math.random() * 500));  // a moment to "think"
      return json({ user, assistant: reply });
    }
    let m = p.match(/^\/api\/actions\/([^/]+)\/(approve|deny)$/);
    if (m) {
      const msg = actions[decodeURIComponent(m[1])];
      if (!msg) return json({ detail: "Already decided." }, 409);
      delete actions[decodeURIComponent(m[1])];
      const ok = m[2] === "approve";
      msg.card = ok ? { ...D.approval.done, action_id: m[1] } : { ...msg.card, state: "denied" };
      setTimeout(() => {
        push("chat_updated", msg);
        const say = { id: nextId++, role: "assistant", nonce: null, created_at: now(), card: null,
          text: ok ? T("হয়ে গেছে (ডেমো): ৩৮টা file Recycle Bin-এ গেছে, ২.১ GB খালি হলো। আসলে কিছু মোছা হয়নি।", "Done (demo): 38 files went to the Recycle Bin, 2.1 GB freed. Nothing was really deleted.")
            : T("ঠিক আছে, কিছু করিনি।", "OK, I left them alone.") };
        chat.push(say); push("chat", say);
      }, 700);
      return json({ status: ok ? "done" : "denied", text: "" });
    }
    if (p === "/api/actions") return json(Object.entries(actions).map(([id, msg]) => ({ ...msg.card, id })).filter((a) => a.state === "pending"));
    if (p === "/api/stats") return json(G["/api/stats"]);
    if (p === "/api/leads" && method === "GET") {
      const st = q.get("status"), term = (q.get("q") || "").toLowerCase();
      return json(leads.filter((l) => (!st || l.status === st) && (!term || `${l.name} ${l.company} ${l.email}`.toLowerCase().includes(term))));
    }
    if ((m = p.match(/^\/api\/leads\/(\d+)$/))) {
      if (method === "DELETE") { leads = leads.filter((l) => l.id !== +m[1]); return json({ ok: true }); }
      const l = leads.find((x) => x.id === +m[1]); if (l && body) Object.assign(l, body); return json(l || {});
    }
    if (p === "/api/emails") { const d = q.get("direction"); return json(emails.filter((e) => !d || e.direction === d)); }
    if (p === "/api/alerts") return json(G["/api/alerts"]);
    if (p === "/api/insights") return json(G["/api/insights"]);
    if (p === "/api/learned") return json(learned);
    if ((m = p.match(/^\/api\/learned\/(\d+)$/))) { learned = learned.filter((x) => x.id !== +m[1]); return json({ ok: true }); }
    if (p === "/api/outreach") return json({ ...outreach, drafts: drafts.length, error: "", sender: B.sender,
      ready: Object.fromEntries(Object.keys(outreach.ready).map((k) => [k, true])), today: { sent: 3, found: 2, limit: 20 },
      next: T("Autopilot চালু: পাখি সকাল ১০টা থেকে সন্ধ্যা ৬টার মধ্যে email পাঠায়, দিনে সর্বোচ্চ ২০টা। (ডেমো: আসলে কিছু যায় না।)",
        "Autopilot is on: Pakhi sends between 10 am and 6 pm, at most 20 a day. (Demo: nothing is really sent.)") });
    if (p === "/api/outreach/outbox") return json(q.get("status") === "draft" ? drafts : q.get("status") === "sent" ? sent : [...drafts, ...sent]);
    if ((m = p.match(/^\/api\/outreach\/outbox\/(\d+)\/(send|skip)$/))) {
      const item = drafts.find((x) => x.id === +m[1]);
      drafts = drafts.filter((x) => x.id !== +m[1]);
      if (item && m[2] === "send") sent = [{ ...item, ...body, status: "sent", sent_at: now() }, ...sent];
      setTimeout(() => window.toast && window.toast(T("ডেমো: email আসলে যায়নি", "Demo: no email was really sent"),
        T("আসল পাখি আপনার Gmail দিয়ে পাঠাত।", "A real Pakhi would send it from your Gmail."), "warn"), 300);
      push("outreach", {});
      return json({ sent: m[2] === "send", ok: true });
    }
    if (p === "/api/outreach/activity") return json(G["/api/outreach/activity"]);
    if (p === "/api/outreach/settings") { outreach.settings = { ...outreach.settings, ...body }; return json(outreach.settings); }
    if (p === "/api/outreach/profile") { outreach.profile = { ...outreach.profile, ...body }; return json(outreach.profile); }
    if (p === "/api/outreach/hunt") {
      setTimeout(() => window.toast && window.toast(T("ডেমো: client খোঁজা", "Demo: finding clients"),
        T("আসল পাখি ম্যাপ আর ওয়েব দেখে আপনার এলাকার ব্যবসা খোঁজে, তাদের ওয়েবসাইট থেকে email নেয়।", "A real Pakhi searches maps and the web for businesses near you and takes the email from their website."), "warn"), 300);
      return json({ started: true });
    }
    if (p === "/api/portfolio") return json(G["/api/portfolio"]);
    if (p === "/api/ai/models") return json(G["/api/ai/models"]);
    if (p === "/api/ai/model") return json({ choice: body && body.model });
    if (p === "/api/presence") return json(G["/api/presence"]);
    if (p === "/api/system") return json(G["/api/system"]);
    if (p === "/api/remote/status") return json({ ...G["/api/remote/status"], active: 0, devices: [] });
    if (p === "/api/camera") return json(G["/api/camera"]);
    if (p === "/api/update") return json({ version: "1.11.0", backup: null, android: { version_name: "1.5.0" } });
    if (p === "/api/update/check") return json({ configured: true, available: false, current: "1.11.0" });
    if (p === "/api/app/phone-link") return json({ state: "no_tailscale" });
    if (p === "/api/prefs/lang") { lang = body && body.lang === "en" ? "en" : "bn"; return json({ lang }); }
    if (p === "/api/phone/log" || p === "/api/presence/mode") return json({ ok: true });
    if (p === "/api/tts") return json({ detail: "demo" }, 404);
    if (p.startsWith("/api/remote/") || p.startsWith("/api/camera/") || p.startsWith("/api/system/") || p.startsWith("/api/update/")
        || p.startsWith("/api/whatsapp/") || p === "/api/portfolio/sync" || p.startsWith("/api/auth/")) return onlyOnPc();
    return json({ ok: true });
  }

  const realFetch = window.fetch.bind(window);
  window.fetch = async (input, init = {}) => {
    const url = typeof input === "string" ? input : input.url;
    const mine = url.startsWith("/api/") || (url.startsWith(location.origin) && new URL(url).pathname.includes("/api/"));
    if (!mine) return realFetch(input, init);
    const h = init.headers || {};
    if (h["X-Pakhi-Lang"]) lang = h["X-Pakhi-Lang"];
    let body = init.body;
    try { body = typeof body === "string" ? JSON.parse(body) : body; } catch { /* not JSON */ }
    return route(url, (init.method || "GET").toUpperCase(), body);
  };
  if ("serviceWorker" in navigator) navigator.serviceWorker.register = () => Promise.resolve();
  window.PAKHI_DEMO = { push, biz: BIZ };
  // the "Example" picker in the demo banner
  document.addEventListener("DOMContentLoaded", () => {
    const sel = document.getElementById("demoBiz");
    if (!sel) return;
    sel.replaceChildren(...KEYS.map((k) => { const o = new Option(L(ALL[k].business.label), k); o.selected = k === BIZ; return o; }));
    sel.addEventListener("change", () => { localStorage.setItem("pakhi.demo.biz", sel.value); location.search = `?biz=${sel.value}`; });
  });
})();
