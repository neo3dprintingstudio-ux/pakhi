"use strict";

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

function h(tag, attrs = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === "class") el.className = v;
    else if (k.startsWith("on") && typeof v === "function") el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? "" : String(v));
  }
  for (const kid of kids.flat(Infinity)) {
    if (kid == null || kid === false) continue;
    el.append(kid instanceof Node ? kid : String(kid));
  }
  return el;
}

/* ---------- language (বাংলা / English) ----------
   Pakhi understands Bangla, Banglish and English whatever is set here; this switch picks
   the language she replies in, speaks in, and listens for on the mic. */
const UI = {
  "login.prompt": ["Enter your PIN to open the command center.", "Command center খুলতে আপনার PIN দিন।"],
  "login.unlock": ["Unlock", "খুলুন"],
  "login.prompt_pw": ["Log in with your email and password.", "আপনার email আর password দিয়ে ঢুকুন।"],
  "setup.title": ["Welcome to Pakhi", "Pakhi-তে স্বাগতম"],
  "setup.intro": ["Set up your own Pakhi. It runs on this PC and keeps your data here.", "নিজের Pakhi সেট করুন। এটা এই PC-তে চলে, আপনার data এখানেই থাকে।"],
  "setup.far": ["Set Pakhi up on the PC it is installed on: open this address there.", "যে PC-তে Pakhi install করা, সেখানে এই address খুলে সেট করুন।"],
  "setup.you": ["You and your business", "আপনি আর আপনার business"],
  "setup.name": ["Your name", "আপনার নাম"], "setup.business": ["Business name", "Business-এর নাম"],
  "setup.service": ["What you do (e.g. 3D printing, catering)", "কী কাজ করেন (যেমন 3D printing, catering)"],
  "setup.login": ["Your login", "আপনার login"], "setup.email": ["Email", "Email"], "setup.password": ["Password", "Password"],
  "setup.password_new": ["Password (8+ characters)", "Password (৮+ অক্ষর)"], "setup.password_again": ["Password again", "আবার password"],
  "setup.optional": ["Connect (you can also do this later)", "যুক্ত করুন (পরেও করা যায়)"],
  "setup.gmail_help": ["Gmail, to email clients and read their replies:", "Gmail, client-কে email পাঠাতে আর reply পড়তে:"],
  "setup.get_app_pw": ["make an app password", "app password বানান"],
  "setup.gmail": ["Gmail address (empty: the email above)", "Gmail address (খালি: উপরের email)"],
  "setup.gmail_pw": ["Gmail app password (16 letters)", "Gmail app password (১৬ অক্ষর)"],
  "setup.gemini_help": ["Gemini, Pakhi's brain (free):", "Gemini, Pakhi-র মাথা (free):"], "setup.get_key": ["get a key", "key নিন"],
  "setup.gemini": ["Gemini API key", "Gemini API key"],
  "setup.fb_help": ["Facebook page, for your portfolio:", "Facebook page, portfolio-র জন্য:"], "setup.get_token": ["get a page token", "page token নিন"],
  "setup.fb": ["Facebook page token", "Facebook page token"],
  "setup.start": ["Start Pakhi", "Pakhi চালু করুন"],
  "setup.mismatch": ["The two passwords are different.", "দুটো password মিলছে না।"],
  "setup.short": ["The password needs at least 8 characters.", "Password-এ কমপক্ষে ৮ অক্ষর লাগবে।"],
  "pw.title": ["Login password", "Login password"], "pw.old": ["Current password", "এখনকার password"],
  "pw.new": ["New password (8+ characters)", "নতুন password (৮+ অক্ষর)"], "pw.change": ["Change password", "Password বদলান"],
  "pw.done": ["Password changed. Other devices need to log in again.", "Password বদলেছে। অন্য device-এ আবার login করতে হবে।"],
  "login.offline": ["Can't reach the PC. Is the server running and Tailscale connected?", "PC-র সাথে যোগাযোগ হচ্ছে না। Server চালু আছে আর Tailscale যুক্ত আছে তো?"],
  "nav.chat": ["Chat", "Chat"], "nav.pipeline": ["Pipeline", "Lead"], "nav.insights": ["Insights", "শেখা তথ্য"], "nav.system": ["System", "System"], "nav.remote": ["Remote", "Remote"], "nav.outreach": ["Outreach", "Outreach"],
  "chat.title": ["Chat", "Chat"], "chat.speak": ["Voice", "Voice"],
  "vs.min": ["Show chat", "Chat দেখাও"], "vs.off": ["Voice off", "Voice বন্ধ"],
  "vs.tap": ["Press Talk, then speak", "Talk চাপুন, তারপর বলুন"],
  "vs.idle": ["Ready", "প্রস্তুত"], "vs.listening": ["Listening", "শুনছি"], "vs.thinking": ["Thinking", "ভাবছি"], "vs.speaking": ["Speaking", "বলছি"],
  "vs.more": ["The rest is on screen.", "বাকিটা screen-এ দেখুন।"],
  "chat.placeholder": ["Message {name} in English, Bangla or Banglish", "{name}-কে লিখুন বা বলুন… (বাংলা, Banglish, English)"],
  "chat.welcome": ['Online. Say "status" for a briefing or "help" for everything I can do.', "আমি চালু আছি। সারাংশ জানতে বলুন \"অবস্থা কী?\", আর আমি কী কী পারি জানতে বলুন \"সাহায্য\"।"],
  "chip.status": ["Status", "অবস্থা"], "chip.replied": ["Who replied?", "কে reply দিল?"], "chip.new": ["New leads", "নতুন lead"],
  "chip.learned": ["Learned", "কী শিখেছ"], "chip.shot": ["Screenshot", "Screenshot"], "chip.pc": ["PC status", "PC-র অবস্থা"],
  "chip.pending": ["Pending", "Pending"], "chip.help": ["Help", "সাহায্য"],
  "you": ["You", "আপনি"],
  "lang.title": ["Language: English. Click for বাংলা", "ভাষা: বাংলা। English-এর জন্য চাপুন"],
  "lang.now": ["Pakhi now replies in English.", "পাখি এখন থেকে বাংলায় উত্তর দেবে।"],
  "voice.listening": ["Listening…", "শুনছি…"], "voice.denied": ["Microphone permission was denied.", "Microphone-এর অনুমতি দেওয়া হয়নি।"],
  "voice.nospeech": ["Didn't catch that.", "ঠিক শুনতে পাইনি, আবার বলুন।"],
  "hf.label": ["Hands-free", "হ্যান্ডস-ফ্রি"],
  "hf.on": ["Hands-free is on: say “Oi Pakhi” and then what you need. Keep the app open.", "হ্যান্ডস-ফ্রি চালু: “ওই পাখি” বলে যা দরকার বলুন। অ্যাপটা খোলা রাখুন।"],
  "hf.wait": ["Say “Oi Pakhi”…", "“ওই পাখি” বলুন…"],
  "wa.notfound": ["I couldn't find “{name}” in your contacts.", "Contacts-এ “{name}” নামে কাউকে পেলাম না।"],
  "wa.many": ["I found more than one: {list}. Which one?", "কয়েকজন পেলাম: {list}। কোনজন?"],
  "wa.calling": ["Calling {name} on WhatsApp…", "{name}-কে WhatsApp call দিচ্ছি…"],
  "wa.openchat": ["{name}'s chat is open in WhatsApp: tap the call button.", "{name}-এর chat খুলেছি, call বাটনে চাপ দিন।"],
  "wa.nowa": ["{name} doesn't seem to be on WhatsApp.", "{name} WhatsApp-এ নেই মনে হচ্ছে।"],
  "wa.confirmcall": ["Call {name}?", "{name}-কে call দিব?"],
  "wa.nocall": ["Pakhi needs permission to make calls for this.", "এর জন্য পাখিকে call করার অনুমতি দিতে হবে।"],
  "wa.callcancel": ["OK, not calling.", "ঠিক আছে, call দিলাম না।"],
  "wa.nocontacts": ["Pakhi needs permission to see your contacts for this.", "এর জন্য পাখিকে contacts দেখার অনুমতি দিতে হবে।"],
  "wa.phoneonly": ["Calls and contact names work in the Pakhi app on your phone. Here, give me the number.", "Call আর contact-এর নাম ফোনের পাখি অ্যাপে কাজ করে। এখানে নম্বরটা বলুন।"],
  "wa.oldapp": ["Update the Pakhi phone app for this (System → Phone app).", "এর জন্য ফোনের পাখি অ্যাপ আপডেট করুন (সিস্টেম → ফোন অ্যাপ)।"],
  "wa.failed": ["Couldn't do it: {why}", "পারলাম না: {why}"],
  "voice.network": ["Speech service unreachable (browser speech recognition needs internet).", "কথা চেনার service-এ পৌঁছানো যাচ্ছে না (এর জন্য internet লাগে)।"],
  "voice.error": ["Voice error: {e}", "Voice-এ সমস্যা: {e}"],
  "phone.voice": ["Pakhi's voice on this phone", "এই ফোনে পাখির কণ্ঠ"],
  "phone.voiceTry": ["Listen", "শুনুন"],
  "voice.natural": ["♀ Ava · natural (needs internet)", "♀ নবনীতা · ন্যাচারাল (ইন্টারনেট লাগে)"],
  "phone.pitch": ["How high the voice is", "কণ্ঠের উচ্চতা"],
  "phone.pitch1": ["Normal", "স্বাভাবিক"], "phone.pitch2": ["A little higher", "একটু উঁচু"],
  "phone.pitch3": ["Higher (more female)", "উঁচু (বেশি মেয়েলি)"],
  "phone.helperOn": ["Turn on", "চালু করুন"],
  "phone.helperYes": ["Pakhi presses WhatsApp's call button herself: on", "পাখি নিজেই WhatsApp-এর call বাটন চাপবে: চালু"],
  "phone.helperNo": ["Pakhi presses WhatsApp's call button herself: off", "পাখি নিজেই WhatsApp-এর call বাটন চাপবে: বন্ধ"],
  "phone.voiceNote": ["♀ marks voices that sound female. Pick one and press Listen.", "♀ চিহ্ন মানে মেয়েলি কণ্ঠ। একটা বেছে নিয়ে “শুনুন” চাপুন।"],
  "voice.preview": ["Hi, I'm {name}. This is how I'll sound.", "হ্যালো, আমি পাখি। আমি এভাবে কথা বলব।"],
  "voice.nobn": ["No Bangla voice found in this browser, so replies are shown but not spoken. Open Pakhi in Microsoft Edge for the Bangla voice (Nabanita).",
                 "এই browser-এ বাংলা voice পাওয়া যায়নি, তাই উত্তর লেখা দেখাব কিন্তু পড়ে শোনাতে পারব না। বাংলা voice-এর (নবনীতা) জন্য Microsoft Edge-এ খুলুন।"],
  "sent": ["SENT", "পাঠানো"], "reply": ["REPLY", "Reply"], "open": ["Open", "খুলুন"], "read": ["Read", "পড়ুন"], "download": ["Download", "Download"],
  "confirm.head": ["⚠ Needs your confirmation", "⚠ আপনার অনুমতি দরকার"], "confirm.agent": ["· requested by agent", "· agent চেয়েছে"],
  "confirm.approve": ["Approve & run", "অনুমতি দিন ও চালান"], "confirm.deny": ["Deny", "না"], "confirm.running": ["Running…", "চলছে…"],
  "confirm.expires": ["Expires {t}", "{t}-এ মেয়াদ শেষ"], "confirm.fail": ["Couldn't complete that", "কাজটা শেষ করা যায়নি"],
  "state.done": ["Done", "হয়ে গেছে"], "state.failed": ["Failed", "হয়নি"], "state.denied": ["Denied", "বাতিল"], "state.expired": ["Expired", "মেয়াদ শেষ"],
  "state.approved": ["Running…", "চলছে…"],
  "st.new": ["New", "নতুন"], "st.emailed": ["Emailed", "Email পাঠানো"], "st.replied": ["Replied", "Reply দিয়েছে"],
  "f.all": ["All", "সব"], "f.sent": ["Sent", "পাঠানো"], "f.replies": ["Replies", "Reply"],
  "pipe.leads": ["Leads", "Lead"], "pipe.search": ["Search leads", "Lead খুঁজুন"], "pipe.emails": ["Email log", "Email-এর তালিকা"], "pipe.alerts": ["Alerts", "Alert"],
  "pipe.updated": ["Updated {t}", "Update {t}"], "pipe.loadfail": ["Couldn't load pipeline", "Lead-এর তথ্য আনা যায়নি"],
  "th.lead": ["Lead", "Lead"], "th.company": ["Company", "Company"], "th.status": ["Status", "অবস্থা"], "th.sent": ["Sent", "পাঠানো"], "th.last": ["Last contact", "শেষ যোগাযোগ"],
  "stat.new": ["New leads", "নতুন lead"], "stat.emailed": ["Emailed", "Email পাঠানো"], "stat.replied": ["Replied", "Reply এসেছে"],
  "stat.sent": ["Sent today", "আজ পাঠানো"], "stat.replies": ["Replies today", "আজকের reply"],
  "leads.nomatch": ["No leads match.", "মেলে এমন কোনো lead নেই।"],
  "leads.empty": ["No leads yet. Your agent adds them via the API, or say 'load demo data'.", "এখনো কোনো lead নেই। Agent API দিয়ে যোগ করবে, অথবা বলুন 'Demo data'।"],
  "update.fail": ["Update failed", "Update হয়নি"], "emails.empty": ["Nothing logged yet.", "এখনো কিছু নেই।"], "nosubject": ["(no subject)", "(বিষয় নেই)"],
  "alerts.empty": ["No alerts yet.", "এখনো কোনো alert নেই।"], "alerts.via": ["via {c}", "মাধ্যম: {c}"],
  "ins.title": ["Learned insights", "যা শিখেছি"], "ins.filter": ["Filter insights", "শেখা তথ্য খুঁজুন"], "ins.all": ["all", "সব"],
  "ins.nomatch": ["No insights match.", "মেলে এমন কিছু নেই।"],
  "ins.empty": ["Nothing learned yet. Your agent posts research findings to /api/insights, or tell me 'learn: topic: what you found'.",
                "এখনো কিছু শিখিনি। Agent /api/insights-এ research-এর ফল পাঠাবে, অথবা আমাকে বলুন 'শেখো: বিষয়: যা জেনেছেন'।"],
  "ins.nosource": ["no source", "উৎস নেই"], "ins.loadfail": ["Couldn't load insights", "শেখা তথ্য আনা যায়নি"],
  "sys.logout": ["Log out", "Log out"], "sys.waiting": ["Waiting for your approval", "আপনার অনুমতির অপেক্ষায়"], "sys.nothing": ["Nothing waiting.", "কিছু অপেক্ষায় নেই।"],
  "sys.presence": ["Presence", "আপনি কোথায়"],
  "sys.presence_note": ["When you're away, client replies and agent approval requests are also emailed to your admin address.",
                        "আপনি দূরে থাকলে client-এর reply আর agent-এর অনুমতির অনুরোধ আপনার email-এও পাঠানো হবে।"],
  "pm.auto": ["Auto", "স্বয়ংক্রিয়"], "pm.here": ["At PC", "PC-তে আছি"], "pm.away": ["Away", "বাইরে আছি"],
  "sys.integrations": ["Integrations", "সংযোগ"], "sys.test_desktop": ["Test desktop alert", "PC notification test"],
  "sys.test_email": ["Test email alert", "Email alert test"], "sys.check": ["Check replies now", "এখনই reply দেখো"], "sys.policy": ["PC control policy", "PC নিয়ন্ত্রণের নিয়ম"],
  "pres.here": ["At PC · {r}", "PC-তে · {r}"], "pres.away": ["Away · {r}", "বাইরে · {r}"],
  "conn.live": ["live", "সংযুক্ত"], "conn.re": ["reconnecting…", "আবার যুক্ত হচ্ছি…"],
  "toast.replied": ["{who} replied", "{who} reply দিয়েছেন"], "toast.approval": ["Approval needed", "অনুমতি দরকার"],
  "phone.title": ["Phone app", "Phone app"],
  "phone.note": ["Open this page on your Android phone (over Tailscale), tap Download, install it, then tap \"Open in app\".",
                 "Android phone-এ (Tailscale দিয়ে) এই page-টা খুলুন, download চাপুন, install করুন, তারপর \"App-এ খুলুন\" চাপুন।"],
  "phone.download": ["Download Android app", "Android app download"], "phone.open": ["Open in app", "App-এ খুলুন"],
  "phone.address": ["Address for the app:", "App-এ এই ঠিকানা দিন:"], "phone.none": ["not built yet", "এখনো তৈরি হয়নি"],
  "ai.gemma_tip": ["Answered by Gemma on this PC (offline)", "এই PC-র Gemma উত্তর দিয়েছে (offline)"],
  "ai.gemini_tip": ["Answered by Google Gemini (online)", "Google Gemini উত্তর দিয়েছে (online)"],
  "ai.gemma_ok": ["ready ({m}), free and offline", "প্রস্তুত ({m}), free আর offline"],
  "ai.gemma_off": ["Ollama isn't running", "Ollama চালু নেই"],
  "ai.gemma_nomodel": ["Ollama is running, model {m} not downloaded yet", "Ollama চালু, কিন্তু {m} model এখনো download হয়নি"],
  "ai.gemini_ok": ["key set; used when Gemma isn't sure", "key দেওয়া আছে; Gemma নিশ্চিত না হলে কাজে লাগে"],
  "ai.gemini_off": ["no key (GEMINI_API_KEY in .env, free from aistudio.google.com)", "key নেই (.env-এ GEMINI_API_KEY, aistudio.google.com থেকে free)"],
  "rm.start": ["Start", "শুরু করো"], "rm.stop": ["Stop", "বন্ধ করো"],
  "rm.q.low": ["Fast", "দ্রুত"], "rm.q.medium": ["Balanced", "মাঝামাঝি"], "rm.q.high": ["Sharp", "ঝকঝকে"],
  "rm.idle_title": ["Use this PC from your phone", "Phone থেকে এই PC চালান"],
  "rm.idle_body": ["Touch: tap where you want to click. Touchpad: slide to move the pointer, tap to click. Switch any time from the toolbar.",
                   "Tap = click · চেপে ধরা = right-click · টানা = scroll · pinch = zoom · ⌨ = keyboard"],
  "rm.idle_note": ["The PC shows a notice while it's being controlled. It stops by itself a minute after you leave.",
                   "চালানোর সময় PC-তে একটা notice দেখায়। আপনি চলে গেলে এক মিনিট পর নিজেই বন্ধ হয়।"],
  "rm.connecting": ["Connecting…", "যুক্ত হচ্ছে…"],
  "rm.reconnecting": ["Connection lost, retrying…", "Connection ছুটে গেছে, আবার চেষ্টা করছি…"],
  "rm.ended": ["Remote control ended.", "Remote control শেষ হয়েছে।"],
  "rm.drag_on": ["Drag on: one finger moves the mouse with the button held", "Drag চালু: এক আঙুলে mouse চেপে টেনে নিন"],
  "rm.drag_off": ["Drag off", "Drag বন্ধ"],
  "rm.banner": ["Remote control is on from {device}", "{device} থেকে remote control চলছে"],
  "rm.open": ["Open Remote", "Remote খুলুন"],
  "rm.sound": ["Sound", "শব্দ"], "rm.paste": ["Paste to PC", "PC-তে paste"], "rm.copy": ["Copy from PC", "PC থেকে copy"],
  "rm.files": ["Files", "ফাইল"], "rm.autokbd": ["Auto keyboard", "Auto keyboard"],
  "rm.arrange": ["Arrange", "সাজান"], "rm.arrange_title": ["Arrange the remote bar", "রিমোট বার সাজান"],
  "rm.arrange_note": ["Tick the buttons you want. Move the important ones to the top: they show first.", "যে বাটন চান টিক দিন। দরকারিগুলো উপরে আনুন, ওগুলো আগে দেখাবে।"],
  "rm.arrange_reset": ["Reset", "আগের মতো"], "rm.arrange_done": ["Done", "হয়ে গেছে"],
  "rm.up_item": ["Move up", "উপরে"], "rm.down_item": ["Move down", "নিচে"],
  "rm.pad_hint": ["Slide to move · tap to click · two fingers to scroll or right-click · hold, then slide to drag",
                  "টেনে pointer সরান · tap = click · দুই আঙুলে scroll বা right-click"],
  "rm.up": ["Up", "উপরে"], "rm.close": ["Close", "বন্ধ"], "rm.send_pc": ["Send files to the PC", "PC-তে ফাইল পাঠান"],
  "rm.send_note": ["They go to Downloads/From phone on the PC.", "PC-র Downloads/From phone-এ যাবে।"],
  "rm.places": ["This PC", "এই PC"], "rm.empty": ["This folder is empty.", "ফোল্ডার খালি।"],
  "rm.sending": ["Sending {name}… {p}%", "{name} যাচ্ছে… {p}%"], "rm.sent": ["Sent to the PC: {name}", "PC-তে গেছে: {name}"],
  "rm.downloading": ["Downloading {name} to the phone", "{name} phone-এ নামছে"],
  "rm.sound_on": ["PC sound on the phone", "PC-র শব্দ phone-এ"], "rm.sound_off": ["PC sound off", "PC-র শব্দ বন্ধ"],
  "rm.sound_none": ["This PC can't send its sound (ffmpeg or the sound library is missing).", "এই PC শব্দ পাঠাতে পারছে না।"],
  "rm.pasted": ["Pasted on the PC", "PC-তে paste হয়েছে"], "rm.copied": ["Copied to the phone: {text}", "Phone-এ copy হয়েছে: {text}"],
  "rm.clip_empty": ["Nothing to paste: copy something on the phone first.", "Paste করার কিছু নেই: আগে phone-এ কিছু copy করুন।"],
  "rm.clip_ask": ["Paste the text to send to the PC:", "PC-তে পাঠানোর লেখাটা এখানে paste করুন:"],
  "rm.pc_clip_empty": ["Nothing is selected or copied on the PC.", "PC-তে কিছু select বা copy করা নেই।"],
  "rm.kbd_auto": ["Keyboard opens by itself when you tap a text box", "লেখার জায়গায় tap করলে keyboard নিজেই খুলবে"],
  "rm.kbd_manual": ["Keyboard opens only with the ⌨ button", "Keyboard খুলবে শুধু ⌨ চাপলে"],
  "nav.camera": ["Camera", "Camera"], "cam.photo": ["Photo", "ছবি"],
  "cam.setup_title": ["Give Pakhi her eyes", "পাখিকে চোখ দিন"],
  "cam.setup_body": ["Pakhi reads your Wi-Fi camera directly on the home network, not through Imou's cloud. The PC and the camera must be on the same Wi-Fi.",
                     "পাখি সরাসরি বাড়ির network-এ ক্যামেরা দেখে, Imou-র cloud দিয়ে না। PC আর ক্যামেরা একই Wi-Fi-তে থাকতে হবে।"],
  "cam.find": ["Find the camera", "ক্যামেরা খুঁজো"], "cam.finding": ["Looking on the Wi-Fi… (about 10 seconds)", "Wi-Fi-তে খুঁজছি… (১০ সেকেন্ডের মতো)"],
  "cam.found_none": ["No camera answered. Type its IP from the Imou Life app (Device details).", "কোনো ক্যামেরা পাইনি। Imou Life অ্যাপ থেকে IP লিখে দিন।"],
  "cam.found_some": ["Tap your camera:", "আপনার ক্যামেরায় tap করুন:"],
  "cam.ip": ["Camera IP address", "ক্যামেরার IP"], "cam.password": ["Safety code (on the camera's label)", "Safety code (ক্যামেরার লেবেলে)"],
  "cam.password_set": ["Safety code saved. Leave empty to keep it.", "Safety code রাখা আছে। একই রাখতে খালি রাখুন।"],
  "cam.more": ["Other camera or user name", "অন্য ক্যামেরা বা user name"], "cam.user": ["User name", "User name"],
  "cam.url": ["Full video address (rtsp://…), only for other brands", "পুরো ভিডিও ঠিকানা (rtsp://…), শুধু অন্য brand-এর জন্য"],
  "cam.where": ["Imou Life app → the camera → ⚙ → Device details shows the IP. The safety code is printed on the camera's bottom label. If Pakhi says the port is closed, turn on ONVIF in the camera's settings in Imou Life.",
                "Imou Life অ্যাপ → ক্যামেরা → ⚙ → Device details-এ IP পাবেন। Safety code ক্যামেরার নিচের লেবেলে।"],
  "cam.save": ["Save and connect", "Save করে connect"], "cam.saving": ["Connecting to the camera…", "ক্যামেরার সাথে connect হচ্ছে…"],
  "cam.ok": ["Connected. Pakhi can see.", "Connect হয়েছে। পাখি দেখতে পাচ্ছে।"],
  "cam.ask_ph": ["Ask Pakhi about what she sees", "পাখিকে জিজ্ঞেস করুন কী দেখছে"], "cam.ask": ["Ask", "জিজ্ঞেস"],
  "cam.looking": ["Pakhi is looking…", "পাখি দেখছে…"],
  "cam.alerts": ["Movement alerts", "নড়াচড়ার alert"], "cam.alerts_on": ["On", "চালু"],
  "cam.alerts_note": ["When something moves, Pakhi saves a photo and tells your phone, with a line about what she saw.",
                      "কিছু নড়লে পাখি ছবি রাখে আর phone-এ জানায়, কী দেখেছে সেটাও বলে।"],
  "cam.sens": ["How easily", "কতটা সহজে"], "cam.sens.low": ["Only big movement", "শুধু বড় নড়াচড়া"],
  "cam.sens.medium": ["Normal", "স্বাভাবিক"], "cam.sens.high": ["Small movement too", "ছোট নড়াচড়াও"],
  "cam.away_only": ["Only when I'm away from the PC", "শুধু আমি PC থেকে দূরে থাকলে"],
  "cam.describe": ["Say what she saw (uses the AI)", "কী দেখেছে বলবে (AI দিয়ে)"],
  "cam.change": ["Change camera settings", "ক্যামেরার settings বদলান"], "cam.no_events": ["No movement saved yet.", "এখনো কোনো নড়াচড়া নেই।"],
  "cam.connecting": ["Connecting to the camera…", "ক্যামেরার সাথে যুক্ত হচ্ছে…"],
  "cam.ptz_fail": ["The camera didn't turn", "ক্যামেরা ঘোরেনি"], "cam.open": ["Open Camera", "Camera খুলুন"],
  "cam.setup_btn": ["Set up the camera", "ক্যামেরা যোগ করুন"],
  "lrn.title": ["Commands I learned", "শেখা command"],
  "lrn.note": ["When I didn't know a phrase, Gemma or Gemini worked it out (or you taught me). Next time it works instantly.",
               "কোনো কথা না বুঝলে Gemma বা Gemini বুঝে দিয়েছে (বা আপনি শিখিয়েছেন)। পরের বার সাথে সাথে কাজ করবে।"],
  "lrn.empty": ["Nothing learned yet. Try saying something new.", "এখনো কিছু শিখিনি। নতুন কিছু বলে দেখুন।"],
  "lrn.forget": ["Forget", "ভুলে যাও"], "lrn.uses": ["used {n}×", "{n} বার"],
  "lrn.src.you": ["taught by you", "আপনি শিখিয়েছেন"], "lrn.src.gemma": ["Gemma", "Gemma"], "lrn.src.gemini": ["Gemini", "Gemini"],
  "qr.download": ["1 · Scan to download", "১ · scan করে download"],
  "qr.connect": ["2 · After installing, scan to connect", "২ · install-এর পর scan করে connect"],
  "qr.help": ["Scan with the phone's camera. Tailscale must be on in the phone, signed in with the same account.",
              "Phone-এর camera দিয়ে scan করুন। Phone-এ Tailscale চালু থাকতে হবে, একই account-এ।"],
  "qr.not_served": ["QR codes appear once Pakhi is shared on Tailscale: run  tailscale serve --bg 8765  on the PC.",
                    "Tailscale-এ পাখি share করলে QR আসবে: PC-তে চালান  tailscale serve --bg 8765"],
  "qr.signed_out": ["Sign in to Tailscale on this PC to get the QR codes.", "QR পেতে এই PC-তে Tailscale-এ sign in করুন।"],
  "qr.no_tailscale": ["Install Tailscale on this PC to use Pakhi from the phone.", "Phone থেকে পাখি চালাতে এই PC-তে Tailscale install করুন।"],
  "phone.inapp": ["You're in the Pakhi app (version {v}).", "আপনি পাখি app-এ আছেন (সংস্করণ {v})।"],
  "upd.title": ["Updates", "Update"],
  "upd.note": ["Updates replace only Pakhi's program. Your data, settings, PIN and Business folder stay. The current version is backed up first.",
               "Update শুধু পাখির program বদলায়। আপনার data, setting, PIN আর Business folder যেমন আছে থাকবে। আগে বর্তমান সংস্করণের backup রাখা হয়।"],
  "upd.check": ["Check for update", "Update আছে কিনা দেখো"], "upd.file": ["Install update file…", "Update file install…"],
  "upd.rollback": ["Restore previous version", "আগের সংস্করণে ফেরত যাও"], "upd.version": ["version {v}", "সংস্করণ {v}"],
  "upd.nourl": ["No update address set (UPDATE_URL in .env). Install an update file instead.", "Update-এর ঠিকানা দেওয়া নেই (.env-এ UPDATE_URL)। Update file দিয়ে install করুন।"],
  "upd.latest": ["You have the newest version ({v}).", "আপনার কাছে নতুন সংস্করণই আছে ({v})।"],
  "upd.available": ["Version {v} is available. Install it now?", "নতুন সংস্করণ {v} পাওয়া গেছে। এখনই install করবেন?"],
  "upd.confirm_file": ["Install the update from \"{f}\"? Pakhi will restart.", "\"{f}\" থেকে update install করবেন? পাখি আবার চালু হবে।"],
  "upd.confirm_rb": ["Go back to the previous version? Pakhi will restart.", "আগের সংস্করণে ফিরে যাবেন? পাখি আবার চালু হবে।"],
  "upd.working": ["Installing…", "Install হচ্ছে…"],
  "upd.done": ["Installed version {v}. Pakhi is restarting…", "সংস্করণ {v} install হয়েছে। পাখি আবার চালু হচ্ছে…"],
  "upd.manual": ["Installed version {v}. Restart Pakhi to use it.", "সংস্করণ {v} install হয়েছে। ব্যবহার করতে পাখি আবার চালু করুন।"],
  "upd.fail": ["Update failed: {e}", "Update হয়নি: {e}"], "upd.nobackup": ["no backup yet", "এখনো backup নেই"],
  "ago.now": ["just now", "এইমাত্র"], "ago.m": ["{n}m ago", "{n} মিনিট আগে"], "ago.h": ["{n}h ago", "{n} ঘণ্টা আগে"], "ago.d": ["{n}d ago", "{n} দিন আগে"],
};
const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
const bnNum = (v) => String(v).replace(/[0-9]/g, (d) => BN_DIGITS[d]);
const isBn = () => state.lang === "bn";
function tr(key, vars = {}) {
  const pair = UI[key];
  let text = pair ? pair[0] : key;  // the interface is always English; only Pakhi's replies follow the language
  for (const [k, v] of Object.entries(vars)) text = text.replace(`{${k}}`, v);
  return text;
}
const num = (n) => String(n);

class ApiError extends Error { constructor(msg, status) { super(msg); this.status = status; } }

async function api(path, { method = "GET", body } = {}) {
  const headers = { "X-Requested-With": "pakhi", "X-Pakhi-Lang": state.lang };
  if (body !== undefined) headers["Content-Type"] = "application/json";
  const res = await fetch(path, { method, headers, credentials: "same-origin",
    body: body !== undefined ? JSON.stringify(body) : undefined });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && !path.startsWith("/api/auth/")) { showLogin(); }
  if (!res.ok) {
    const d = data.detail;
    throw new ApiError(typeof d === "string" ? d : d ? JSON.stringify(d) : res.statusText, res.status);
  }
  return data;
}

const qs = (o) => new URLSearchParams(Object.entries(o).filter(([, v]) => v !== "" && v != null)).toString();
const debounce = (fn, ms = 250) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };

function ago(iso) {
  if (!iso) return "-";
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  if (s < 45) return tr("ago.now");
  if (s < 3600) return tr("ago.m", { n: Math.round(s / 60) });
  if (s < 86400) return tr("ago.h", { n: Math.round(s / 3600) });
  if (s < 86400 * 7) return tr("ago.d", { n: Math.round(s / 86400) });
  return new Date(iso).toLocaleDateString(isBn() ? "bn-BD" : undefined);
}
const timeEl = (iso) => h("time", { datetime: iso || "", title: iso ? new Date(iso).toLocaleString() : "" }, ago(iso));
const pill = (status) => h("span", { class: `pill ${status}` }, UI[`st.${status}`] ? tr(`st.${status}`) : status);
const safeUrl = (u) => /^https?:\/\//i.test(u || "") ? u : null;
const isLocalUrl = (u) => typeof u === "string" && u.startsWith("/api/");

/* ---------- state ---------- */
const state = {
  name: "Pakhi",
  tab: "chat",
  leadFilter: "", leadQuery: "", emailFilter: "",
  insights: [], insightQuery: "", insightTopic: "",
  seen: new Map(),          // chat id -> element
  pendingNonces: new Map(), // nonce -> optimistic element
  myNonces: new Set(),      // commands sent from this device (so only this device speaks the answer)
  unseenReplies: 0,
  nameBn: "পাখি",
  speak: localStorage.getItem("pakhi.voice") === "1",  // Pakhi speaks only after "voice on"
  fromVoice: false,         // the last command was spoken (then she listens again after answering)
  lang: localStorage.getItem("pakhi.lang") || "bn",    // bn = বাংলা, en = English
  started: false,
};

/* ---------- auth ---------- */
// state.loginMode: "pin" (a PIN), "password" (email + password) or "setup" (a new Pakhi nobody has set up)
function showLogin() {
  $("#shell").hidden = true;
  $("#login").hidden = false;
  const setup = state.loginMode === "setup", pw = state.loginMode === "password";
  $("#loginForm").hidden = setup;
  $("#setupForm").hidden = !setup;
  if (setup) {
    $("#setupFar").hidden = state.thisPc;
    $("#setupFields").hidden = !state.thisPc;
    $("#setupUrl").textContent = `http://localhost:${location.port || 80}/`;
    if (state.thisPc) setTimeout(() => $("#setupName").focus(), 50);
    return;
  }
  $(".login-pin").hidden = pw;
  $(".login-pw").hidden = !pw;
  $("#pin").required = !pw;
  $("#loginEmail").required = $("#loginPassword").required = pw;
  $("#loginPrompt").textContent = tr(pw ? "login.prompt_pw" : "login.prompt");
  const first = pw ? ($("#loginEmail").value ? $("#loginPassword") : $("#loginEmail")) : $("#pin");
  setTimeout(() => first.focus(), 50);
}

$("#loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const pw = state.loginMode === "password";
  const body = pw ? { email: $("#loginEmail").value.trim(), password: $("#loginPassword").value }
                  : { pin: $("#pin").value.trim() };
  $("#loginError").textContent = "";
  try {
    await api("/api/auth/login", { method: "POST", body: { ...body, device: navigator.userAgent.slice(0, 60) } });
    $("#pin").value = $("#loginPassword").value = "";
    $("#login").hidden = true;
    start();
  } catch (err) {
    $("#loginError").textContent = err.message;
    (pw ? $("#loginPassword") : $("#pin")).select();
  }
});

$("#pwForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  $("#pwStatus").textContent = "";
  try {
    await api("/api/auth/password", { method: "POST", body: { old: $("#pwOld").value, new: $("#pwNew").value } });
    $("#pwOld").value = $("#pwNew").value = "";
    $("#pwStatus").textContent = tr("pw.done");
  } catch (err) {
    $("#pwStatus").textContent = err.message;
  }
});

$("#setupForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const v = (id) => $(id).value.trim();
  const password = $("#setupPassword").value;
  $("#setupError").textContent = "";
  if (password.length < 8) { $("#setupError").textContent = tr("setup.short"); return; }
  if (password !== $("#setupPassword2").value) { $("#setupError").textContent = tr("setup.mismatch"); return; }
  const btn = $("#setupForm button[type=submit]");
  btn.disabled = true;
  try {
    await api("/api/setup", { method: "POST", body: {
      name: v("#setupName"), business: v("#setupBusiness"), service: v("#setupService"),
      email: v("#setupEmail"), password, gmail: v("#setupGmail"), gmail_password: v("#setupGmailPw"),
      gemini_key: v("#setupGemini"), fb_token: v("#setupFb"), lang: state.lang,
      device: navigator.userAgent.slice(0, 60) } });
    document.querySelectorAll("#setupForm input").forEach((i) => { i.value = ""; });
    state.loginMode = "password";
    $("#login").hidden = true;
    start();
  } catch (err) {
    $("#setupError").textContent = err.message;
  } finally {
    btn.disabled = false;
  }
});

$("#logoutBtn").addEventListener("click", async () => {
  await api("/api/auth/logout", { method: "POST" }).catch(() => {});
  location.reload();
});

/* The glitch copies (::before / ::after) read the text from data-text. */
function setGlitch(el, text) { el.textContent = text; el.dataset.text = text; }

/* ---------- orb ---------- */
let orbState = "idle";
function setOrb(s) { orbState = s; $("#orb").setAttribute("class", `mark ${s === "idle" ? "" : s}`); if (window.VS) VS.setState(s); }

/* ---------- tabs ---------- */
function showTab(name) {
  if (!$(`#tab-${name}`)) name = "chat";
  state.tab = name;
  $$(".tab").forEach((s) => s.classList.toggle("active", s.id === `tab-${name}`));
  $$(".nav button").forEach((b) => b.classList.toggle("active", b.dataset.tab === name));
  history.replaceState(null, "", `#${name}`);
  if (name === "dashboard") { state.unseenReplies = 0; updateBadges(); loadDashboard(); }
  if (name === "insights") { loadInsights(); loadLearned(); }
  if (name === "system") loadSystem();
  if (name === "outreach") loadOutreach();
  if (name !== "remote" && window.RM) RM.stop();
  if (window.CAM) { if (name === "camera") CAM.open(); else CAM.close(); }
  if (name === "remote" && window.RM) RM.layout(true);
  if (name === "chat") { scrollChat(); if (matchMedia("(pointer: fine)").matches) $("#input").focus(); }
}
$$(".nav button").forEach((b) => b.addEventListener("click", () => showTab(b.dataset.tab)));
window.addEventListener("hashchange", () => { const t = location.hash.slice(1); if (t && t !== state.tab) showTab(t); });

function updateBadges(pending) {
  const rb = $("#replyBadge");
  rb.hidden = !state.unseenReplies; rb.textContent = state.unseenReplies;
  if (pending !== undefined) { const pb = $("#pendingBadge"); pb.hidden = !pending; pb.textContent = pending; }
}

/* ---------- toasts ---------- */
function toast(title, body = "", kind = "", onclick) {
  const el = h("div", { class: `toast ${kind}`, role: "status" }, h("b", {}, title), body ? h("span", {}, body) : null);
  el.addEventListener("click", () => { el.remove(); onclick && onclick(); });
  $("#toasts").append(el);
  setTimeout(() => el.remove(), 8000);
}

function lightbox(src) {
  const box = h("div", { class: "lightbox", onclick: () => box.remove() }, h("img", { src, alt: "Screenshot" }));
  document.body.append(box);
}

/* ---------- chat ---------- */
const messagesEl = $("#messages");
const input = $("#input");
const scrollChat = () => { messagesEl.scrollTop = messagesEl.scrollHeight; };

function renderCard(card, msgId) {
  if (!card) return null;
  switch (card.type) {
    case "leads":
      return h("div", { class: "card" }, card.items.map((l) =>
        h("div", { class: "card-row" },
          h("div", { class: "grow" }, h("strong", {}, l.name || l.email), "  ",
            h("span", { class: "muted" }, l.company || (l.name ? l.email : ""))),
          pill(l.status))));
    case "emails":
      return h("div", { class: "card" }, card.items.map((e) =>
        h("div", { class: "card-row" },
          h("span", { class: `dir ${e.direction}` }, e.direction === "out" ? tr("sent") : tr("reply")),
          h("div", { class: "grow" }, h("strong", {}, e.lead_name || e.lead_email || "?"), "  ",
            h("span", { class: "muted" }, e.subject)),
          timeEl(e.at))));
    case "insights":
      return h("div", { class: "card" }, card.items.map((i) =>
        h("div", { class: "card-row" },
          h("span", { class: "dir out" }, (i.topic || "general").toUpperCase()),
          h("div", { class: "grow", title: i.insight }, i.insight))));
    case "kv":
      return h("div", { class: "card" }, h("div", { class: "kv" }, card.rows.map(([k, v]) => [h("div", {}, k), h("div", {}, v)])));
    case "code":
      return h("div", { class: "card" }, h("pre", {}, card.content));
    case "remote":
      return h("div", { class: "card" }, h("button", { class: "btn primary rm-open", onclick: () => { showTab("remote"); RM.start(); } },
        tr("rm.open")));
    case "camera": {
      const go = h("button", { class: "btn primary", onclick: () => showTab("camera") }, tr(card.setup ? "cam.setup_btn" : "cam.open"));
      if (card.setup) return h("div", { class: "card" }, go);
      const src = card.image && isLocalUrl(card.image) ? card.image : `/api/camera/snapshot?${qs({ hd: 0, t: Date.now() })}`;
      return h("div", { class: "card cam-card" }, h("img", { src, alt: "Camera picture", loading: "lazy", onclick: () => lightbox(src) }), go);
    }
    case "ai":
      return h("div", { class: "ai-tag", title: tr(card.by === "gemini" ? "ai.gemini_tip" : "ai.gemma_tip") },
        h("span", { class: `dot ${card.by}` }), card.by === "gemini" ? "Gemini" : "Gemma");
    case "image":
      if (!isLocalUrl(card.url)) return null;
      return h("div", { class: "card" },
        h("img", { src: card.url, alt: card.caption || "Screenshot", loading: "lazy", onclick: () => lightbox(card.url) }),
        h("div", { class: "card-foot" }, h("span", { class: "muted" }, card.caption || ""),
          h("a", { href: card.url, download: card.caption || "screenshot.jpg" }, tr("download"))));
    case "files":
      return h("div", { class: "card" }, card.items.map((f) =>
        h("div", { class: "card-row" },
          h("div", { class: "grow", title: f.path }, f.dir ? h("strong", {}, f.name) : f.path),
          f.dir
            ? h("button", { class: "btn ghost", onclick: () => send(`ls ${f.path}`) }, tr("open"))
            : h("button", { class: "btn ghost", onclick: () => send(`read ${f.path}`) }, tr("read")))));
    case "file":
      return h("div", { class: "card" },
        card.content != null ? h("pre", {}, card.content) : null,
        h("div", { class: "card-foot" }, h("span", { class: "muted" }, card.path),
          isLocalUrl(card.download) ? h("a", { href: card.download }, tr("download")) : null));
    case "confirm":
      return renderConfirm(card);
    case "pending":
      return h("div", { class: "card" }, card.items.map((a) =>
        h("div", { class: "card-row" }, h("div", { class: "grow" }, a.summary), h("span", { class: "muted" }, a.requested_by))));
    default:
      return null;
  }
}

function renderConfirm(card) {
  const live = card.state === "pending" && new Date(card.expires_at) > new Date();
  const stateLabel = UI[`state.${card.state}`] ? tr(`state.${card.state}`) : null;
  const box = h("div", { class: `confirm ${card.state}` },
    h("div", { class: "confirm-head" }, tr("confirm.head"),
      card.requested_by === "agent" ? h("span", { class: "muted" }, tr("confirm.agent")) : null),
    h("div", {}, h("strong", {}, card.summary)),
    h("div", { class: "muted small" }, card.reason),
    card.details ? h("pre", {}, card.details) : null,
    card.result ? h("div", { class: "small" }, card.result) : null);
  if (live) {
    const approve = h("button", { class: "btn danger" }, tr("confirm.approve"));
    const deny = h("button", { class: "btn" }, tr("confirm.deny"));
    const decide = async (decision) => {
      approve.disabled = deny.disabled = true;
      approve.textContent = decision === "approve" ? tr("confirm.running") : approve.textContent;
      try { await api(`/api/actions/${encodeURIComponent(card.action_id)}/${decision}`, { method: "POST" }); }
      catch (err) { toast(tr("confirm.fail"), err.message, "warn"); approve.disabled = deny.disabled = false; }
      refreshPending();
    };
    approve.addEventListener("click", () => decide("approve"));
    deny.addEventListener("click", () => decide("deny"));
    box.append(h("div", { class: "actions" }, approve, deny,
      h("span", { class: "muted small" }, tr("confirm.expires", { t: new Date(card.expires_at).toLocaleTimeString(isBn() ? "bn-BD" : undefined) }))));
  } else {
    const s = card.state === "pending" ? "expired" : card.state;
    box.append(h("div", { class: "actions" }, h("span", { class: `state-tag ${s}` }, stateLabel || s)));
  }
  return box;
}

function messageEl(m) {
  return h("div", { class: `msg ${m.role}`, "data-id": m.id ?? "" },
    h("div", { class: "meta" }, m.role === "user" ? tr("you") : state.name, " · ", timeEl(m.created_at)),
    m.text ? h("div", { class: "bubble" }, m.text) : null,
    renderCard(m.card, m.id));
}

function renderMessage(m, { speakIt = false } = {}) {
  if (m.id != null && state.seen.has(m.id)) return;
  let el;
  if (m.nonce && state.pendingNonces.has(m.nonce)) {       // our own optimistic bubble
    const old = state.pendingNonces.get(m.nonce);
    state.pendingNonces.delete(m.nonce);
    el = messageEl(m);
    old.replaceWith(el);
  } else {
    el = messageEl(m);
    const typing = $(".msg.typing", messagesEl);
    typing ? messagesEl.insertBefore(el, typing) : messagesEl.append(el);
  }
  if (m.id != null) state.seen.set(m.id, el);
  if (speakIt && m.role === "assistant") speak(m.text);
  scrollChat();
}

function updateMessage(m) {
  const old = state.seen.get(m.id);
  if (!old) return;
  const el = messageEl(m);
  old.replaceWith(el);
  state.seen.set(m.id, el);
}

async function send(text) {
  text = (text || "").trim();
  if (!text) return;
  if (state.tab !== "chat") showTab("chat");
  const ask = WA.confirmCall;
  WA.confirmCall = null;
  if (ask && NATIVE && NATIVE.whatsapp && Date.now() - ask.at < 60000) {
    const yes = /^(hya|hyan|ha|haa|han|ho|hum|ji|jee|yes|ok|okay|dao|de|den|dey|koro|kor|হ্যাঁ|হ্যা|হাঁ|হা|হ|হুম|জি|জ্বি|ওকে|ঠিক|দাও|দে|দেন|দিন|করো|কর|অবশ্যই)(?=$|[\s,.!?।])/i;
    const no = /(^|\s)(na|nah|no|cancel|thak|না|নাহ|থাক|বাদ|বাতিল)(?=$|[\s,.!?।])/i;
    if (no.test(text) || yes.test(text)) {
      input.value = "";
      renderMessage({ role: "user", text, created_at: new Date().toISOString() });
      if (no.test(text)) WA.say(tr("wa.callcancel"));
      else NATIVE.whatsapp(JSON.stringify({ action: "call", name: ask.name, exact: true }));
      return;
    }
  }
  const pick = WA.pick;
  WA.pick = null;
  if (pick && NATIVE && NATIVE.whatsapp && Date.now() - pick.at < 90000) {
    input.value = "";
    renderMessage({ role: "user", text, created_at: new Date().toISOString() });
    NATIVE.whatsapp(JSON.stringify({ ...pick.card, name: text, among: pick.choices }));
    return;
  }
  input.value = "";
  const nonce = Math.random().toString(36).slice(2) + Date.now().toString(36);
  const optimistic = messageEl({ role: "user", text, created_at: new Date().toISOString() });
  optimistic.classList.add("pending");
  messagesEl.append(optimistic);
  state.pendingNonces.set(nonce, optimistic);
  state.myNonces.add(nonce);
  const typing = h("div", { class: "msg assistant typing" }, h("div", { class: "bubble" }, h("span", { class: "dots" }, h("i"), h("i"), h("i"))));
  messagesEl.append(typing);
  scrollChat();
  setOrb("thinking");
  VS.caption(text, "");
  try {
    const r = await api("/api/chat", { method: "POST", body: { text, nonce, lang: state.lang } });
    typing.remove();
    renderMessage(r.user);
    const lc = r.assistant.card;
    if (lc && lc.type === "lang" && lc.lang !== state.lang) setLang(lc.lang, { tell: false, save: false });
    if (lc && lc.type === "voice") setVoice(lc.on);
    if (lc && lc.type === "remote" && lc.open && matchMedia("(pointer: coarse)").matches) { showTab("remote"); RM.start(); }
    renderMessage(r.assistant, { speakIt: true });
    if (lc && lc.type === "wa") WA.run(lc);
    if (lc && lc.type === "wa_confirm" && NATIVE && NATIVE.expectReply) NATIVE.expectReply();
    if (!state.speak) state.fromVoice = false;
  } catch (err) {
    typing.remove();
    renderMessage({ role: "assistant", text: `⚠ ${err.message}`, created_at: new Date().toISOString() });
  } finally {
    if (orbState === "thinking") setOrb("idle");
    nativeResume();  // hands-free: listen again after the answer
  }
}

/* ---------- WhatsApp: the phone finds the contact and makes the call ---------- */
const WA = {
  pick: null,
  confirmCall: null,
  async say(text, speakIt = true, detail = {}) {
    const nonce = Math.random().toString(36).slice(2) + Date.now().toString(36);
    if (speakIt) state.myNonces.add(nonce);
    try {
      const r = await api("/api/whatsapp/result", { method: "POST", body: { text, detail, nonce } });
      renderMessage(r.assistant, { speakIt });
    } catch {
      renderMessage({ role: "assistant", text, created_at: new Date().toISOString() });
      if (speakIt) speak(text);
    }
  },
  run(card) {
    if (!NATIVE) { if (card.action === "call" || !card.number) WA.say(tr("wa.phoneonly"), false); return; }
    if (!NATIVE.whatsapp) { WA.say(tr("wa.oldapp")); return; }
    NATIVE.whatsapp(JSON.stringify(card));
  },
  async done(res) {
    const who = res.contact || res.name;
    if (res.error === "many") {
      WA.pick = { card: { action: res.action, name: res.name, text: res.text, number: "" }, choices: res.choices, at: Date.now() };
      WA.say(tr("wa.many", { list: res.choices.join(", ") }), true, res);
      if (NATIVE.expectReply) NATIVE.expectReply();
      return;
    }
    if (res.confirm) {                       // the name could be someone else: ask first
      WA.confirmCall = { name: res.contact, at: Date.now() };
      WA.say(tr("wa.confirmcall", { name: res.contact }), true, res);
      if (NATIVE.expectReply) NATIVE.expectReply();
      return;
    }
    if (res.error) {
      const key = { notfound: "wa.notfound", nowa: "wa.nowa", nocontacts: "wa.nocontacts", nocall: "wa.nocall" }[res.error];
      WA.say(key ? tr(key, { name: who }) : tr("wa.failed", { why: res.why || res.error }), true, res);
      return;
    }
    if (res.action === "call") { WA.say(tr(res.opened_chat ? "wa.openchat" : "wa.calling", { name: who }), !!res.opened_chat, res); return; }
    // a message: the PC's WhatsApp sends it, after Pakhi asks
    const nonce = Math.random().toString(36).slice(2) + Date.now().toString(36);
    state.myNonces.add(nonce);
    try {
      const r = await api("/api/whatsapp/prepare", { method: "POST", body: { name: res.contact || res.name, number: res.number, text: res.text, nonce } });
      renderMessage(r.assistant, { speakIt: true });
      if (NATIVE.expectReply) NATIVE.expectReply();
    } catch (err) {
      WA.say(tr("wa.failed", { why: err.message }));
    } finally {
      nativeResume();
    }
  },
};
window.pakhiNativeWa = (res) => WA.done(res);
/* hands-free steps from the phone go to the PC's log, a few at a time */
const PHONE_LOG = [];
window.pakhiNativeDebug = (line) => {
  PHONE_LOG.push(String(line).slice(0, 160));
  if (PHONE_LOG.length === 1) setTimeout(() => {
    const lines = PHONE_LOG.splice(0, 40);
    api("/api/phone/log", { method: "POST", body: { lines } }).catch(() => {});
  }, 3000);
};

$("#composer").addEventListener("submit", (e) => { e.preventDefault(); state.fromVoice = false; send(input.value); });
$$("#chips button").forEach((b) => b.addEventListener("click", () => send(isBn() && b.dataset.cmdBn ? b.dataset.cmdBn : b.dataset.cmd)));

/* ---------- voice (Web Speech API) ---------- */
const micBtn = $("#micBtn");
const hintEl = $("#voiceHint");
const hint = (t) => { hintEl.textContent = t || ""; };
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let rec = null, listening = false;
/* Inside the Pakhi Android app the phone's own speech recognition and voice are used
   (Android's WebView has no Web Speech API). */
const NATIVE = window.PakhiNative || null;

if (NATIVE) {
  document.documentElement.classList.add("in-app");
  window.pakhiNativeHeard = (text, final) => {
    input.value = text;
    if (!final) VS.caption(text, "");
    if (final && text.trim()) { state.fromVoice = true; send(text); }
  };
  window.pakhiNativeListening = (on, error) => {
    listening = on; micBtn.classList.toggle("on", on);
    if (on) { setOrb("listening"); hint(tr("voice.listening")); return; }
    if (orbState === "listening") setOrb("idle");
    hint(error ? tr(error === "no-speech" ? "voice.nospeech" : error === "not-allowed" ? "voice.denied" : "voice.error", { e: error }) : "");
    if (error) VS.caption("", tr("vs.tap"));
  };
  window.pakhiNativeSpeaking = (on) => {
    if (on) { setOrb("speaking"); return; }
    if (orbState === "speaking") setOrb("idle");
    afterSpeak();
  };
  window.pakhiNativeLevel = (db) => VS.input(Math.max(0, Math.min(1, (db + 2) / 11)));
  window.pakhiNativeHandsFree = (on) => {
    state.handsFree = on;
    const box = $("#hfToggle");
    if (box) box.checked = on;
    document.body.classList.toggle("hands-free", on);
  };
  // Hands-free ("Oi Pakhi") was removed in 1.10: switch it off on phones that still had it on.
  if (NATIVE.handsFree && localStorage.getItem("pakhi.handsfree") === "1") {
    localStorage.removeItem("pakhi.handsfree");
    setTimeout(() => NATIVE.handsFree(false, isBn() ? "bn-BD" : "en-US"), 800);
  }
  window.pakhiNativeWord = () => VS.kick();
} else if (SR && window.isSecureContext) {
  rec = new SR();
  rec.lang = isBn() ? "bn-BD" : "en-US";
  rec.interimResults = true;
  rec.maxAlternatives = 1;
  rec.onstart = () => { listening = true; micBtn.classList.add("on"); setOrb("listening"); hint(tr("voice.listening")); };
  rec.onresult = (e) => {
    let finalText = "", interim = "";
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const r = e.results[i];
      if (r.isFinal) finalText += r[0].transcript; else interim += r[0].transcript;
    }
    input.value = (finalText || interim).trim();
    VS.caption(input.value, "");
    if (finalText.trim()) { rec.stop(); state.fromVoice = true; send(finalText); }
  };
  rec.onerror = (e) => {
    const msgs = { "not-allowed": "voice.denied", "no-speech": "voice.nospeech", network: "voice.network" };
    hint(msgs[e.error] ? tr(msgs[e.error]) : tr("voice.error", { e: e.error }));
    VS.caption("", tr("vs.tap"));
  };
  rec.onend = () => {
    listening = false; micBtn.classList.remove("on");
    if (orbState === "listening") setOrb("idle");
    if (hintEl.textContent === tr("voice.listening")) hint("");
  };
} else {
  micBtn.disabled = true;
  micBtn.title = window.isSecureContext ? "Voice input needs Chrome, Edge or Safari" : "Voice input needs HTTPS (use tailscale serve)";
}

function toggleMic() {
  if (NATIVE) { if (listening) NATIVE.stopListening(); else { NV.stop(); NATIVE.stopSpeaking(); NATIVE.listen(isBn() ? "bn-BD" : "en-US"); } return; }
  if (!rec) return;
  if (listening) { rec.stop(); return; }
  rec.lang = isBn() ? "bn-BD" : "en-US";
  try { NV.stop(); speechSynthesis.cancel(); rec.start(); VS.micOn(); } catch { /* already starting */ }
}
micBtn.addEventListener("click", toggleMic);
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey && e.code === "Space") { e.preventDefault(); toggleMic(); }
});

const speakToggle = $("#speakToggle");
speakToggle.checked = state.speak;
speakToggle.addEventListener("change", () => {
  setVoice(speakToggle.checked);
  if (speakToggle.checked && !listening) setTimeout(toggleMic, 300);  // turning voice on means "I want to talk"
});

/* Female voice. Browsers don't expose a voice's gender, so known female voice names
   (Windows/Edge, Chrome, Apple, Android) are matched and listed first. */
const FEMALE_VOICE = /\b(Aria|Jenny|Michelle|Ana|Emma|Ava|Sonia|Libby|Maisie|Zira|Hazel|Susan|Heera|Neerja|Natasha|Clara|Nabanita|Tanishaa|Swara|Female|Samantha|Karen|Moira|Tessa|Veena|Fiona|Victoria|Allison|Serena|Kate|Lekha|Piya|Salli|Joanna|Kendra|Kimberly|Ivy|Amy)\b|-x-(sfg|tpf|tpc|iol|bnf)-/i;
const voiceKey = () => `pakhi.voice.${state.lang}`;
const voiceFits = (v) => (isBn() ? /^bn/i.test(v.lang) : !/^bn/i.test(v.lang));
const voiceSelect = $("#voiceSelect");

function rankVoice(v) {
  let score = 0;
  if (FEMALE_VOICE.test(v.name) || FEMALE_VOICE.test(v.voiceURI)) score += 100;
  if (isBn() ? /^bn/i.test(v.lang) : /^en/i.test(v.lang)) score += 200;
  if (/^bn-BD/i.test(v.lang)) score += 5;  // Bangladesh accent first
  if (/natural|online|neural|premium|enhanced|wavenet|google/i.test(v.name)) score += 60;  // far clearer than the old desktop voices
  return score;
}

function sortedVoices() {
  return speechSynthesis.getVoices().slice().sort((a, b) => rankVoice(b) - rankVoice(a) || a.name.localeCompare(b.name));
}

function pickVoice() {
  const voices = sortedVoices();
  const saved = localStorage.getItem(voiceKey());
  const fit = voices.filter(voiceFits);
  return fit.find((v) => v.voiceURI === saved) || fit[0] || null;
}

/* Pakhi's natural voice (Nabanita in Bangla, Ava in English): the PC makes the sound, this device
   plays it. If the PC can't reach the voice service, this device's own voice speaks instead. */
const NV = {
  audio: null, url: "", busy: false, resumeLater: false, run: 0, timer: 0, downUntil: 0,
  on: () => localStorage.getItem("pakhi.naturalvoice") !== "0",
  set: (on) => localStorage.setItem("pakhi.naturalvoice", on ? "1" : "0"),
  usable: () => NV.on() && Date.now() > NV.downUntil,
  clear() {
    clearInterval(NV.timer);
    if (NV.audio) { NV.audio.onended = NV.audio.onerror = null; NV.audio.pause(); NV.audio = null; }
    if (NV.url) { URL.revokeObjectURL(NV.url); NV.url = ""; }
  },
  release() {  // the phone listens again only once Pakhi has finished talking
    NV.busy = false;
    if (NV.resumeLater) { NV.resumeLater = false; if (NATIVE && NATIVE.resume) NATIVE.resume(); }
  },
  stop() { NV.run++; NV.clear(); NV.release(); },
  async play(text, fallback) {
    NV.stop();
    const run = NV.run;
    NV.busy = true;
    try {
      const res = await fetch("/api/tts", { method: "POST", credentials: "same-origin",
        headers: { "X-Requested-With": "pakhi", "Content-Type": "application/json" },
        body: JSON.stringify({ text, lang: isBn() ? "bn" : "en" }) });
      if (!res.ok) throw new Error(`voice ${res.status}`);
      const blob = await res.blob();
      if (run !== NV.run) return;
      NV.url = URL.createObjectURL(blob);
      const a = NV.audio = new Audio(NV.url);
      a.onplay = () => { setOrb("speaking"); clearInterval(NV.timer); NV.timer = setInterval(() => VS.kick(), 160); };
      a.onended = a.onerror = () => {
        if (run !== NV.run) return;
        NV.clear();
        if (orbState === "speaking") setOrb("idle");
        afterSpeak();
        NV.release();
      };
      await a.play();
    } catch (err) {
      if (run !== NV.run) return;
      NV.clear();
      NV.downUntil = Date.now() + 5 * 60 * 1000;  // don't wait on a broken service for every reply
      if (window.pakhiNativeDebug) pakhiNativeDebug("natural voice not used: " + err.message);
      fallback();       // the phone's voice marks itself as speaking before NV lets it listen again
      NV.release();
    }
  },
};
function nativeResume() {  // hands-free: listen again after the answer, not over Pakhi's voice
  if (!NATIVE || !NATIVE.resume) return;
  if (NV.busy) NV.resumeLater = true; else NATIVE.resume();
}
function previewVoice() {
  const was = state.speak;
  state.speak = true;
  speak(tr("voice.preview", { name: state.name }));
  state.speak = was;
}

function fillVoices() {
  if (NATIVE || !("speechSynthesis" in window)) { voiceSelect.hidden = true; return; }
  const voices = sortedVoices().filter(voiceFits);
  const current = NV.on() ? null : pickVoice();
  voiceSelect.title = voices.length ? "" : tr("voice.nobn");  // e.g. no Bangla voice in this browser
  voiceSelect.replaceChildren(h("option", { value: "natural", selected: NV.on() }, tr("voice.natural")),
    ...voices.map((v) => h("option", { value: v.voiceURI, selected: v === current },
      `${FEMALE_VOICE.test(v.name) || FEMALE_VOICE.test(v.voiceURI) ? "♀ " : ""}${v.name.replace(/^Microsoft |^Google /, "").replace(/ Online \(Natural\)/, " (natural)")} · ${v.lang}`)));
}

if (!NATIVE && "speechSynthesis" in window) {
  fillVoices();
  speechSynthesis.addEventListener("voiceschanged", fillVoices);
  voiceSelect.addEventListener("change", () => {
    NV.set(voiceSelect.value === "natural");
    NV.downUntil = 0;
    if (voiceSelect.value !== "natural") localStorage.setItem(voiceKey(), voiceSelect.value);
    previewVoice();
  });
} else {
  voiceSelect.hidden = true;
}
if (NATIVE) micBtn.disabled = false;

/* the phone app: choose which of the phone's voices Pakhi speaks with */
function fillPhoneVoices() {
  const box = $("#phoneVoice"), sel = $("#phoneVoiceSelect");
  if (!NATIVE || !NATIVE.voices) return;
  const lang = isBn() ? "bn-BD" : "en-US";
  let list = [];
  try { list = JSON.parse(NATIVE.voices(lang)); } catch { list = []; }
  box.hidden = false;
  sel.replaceChildren(h("option", { value: "natural", selected: NV.on() }, tr("voice.natural")),
    ...list.map((v) => h("option", { value: v.name, selected: v.selected && !NV.on() }, v.label)));
  if (window.pakhiNativeDebug) pakhiNativeDebug("voices: " + list.map((v) => `${v.name} (${v.locale})${v.selected ? " *" : ""}`).join(", "));
  if (NATIVE.pitch) { const p = NATIVE.pitch(); $("#phonePitch").value = p >= 1.35 ? "1.4" : p >= 1.1 ? "1.2" : "1"; }
  if (NATIVE.callHelperOn) {
    const on = NATIVE.callHelperOn();
    $("#callHelperState").textContent = tr(on ? "phone.helperYes" : "phone.helperNo");
    $("#callHelperSetup").hidden = on;
  } else $(".call-helper-row").hidden = true;
}
if (NATIVE && NATIVE.voices) {
  setTimeout(fillPhoneVoices, 1500);  // the phone's voice engine needs a moment to start
  $("#phoneVoiceSelect").addEventListener("change", (e) => {
    const natural = e.target.value === "natural";
    NV.set(natural);
    NV.downUntil = 0;
    if (!natural) NATIVE.setVoiceName(isBn() ? "bn-BD" : "en-US", e.target.value);
    previewVoice();
  });
  $("#phoneVoiceTry").addEventListener("click", previewVoice);
  $("#phonePitch").addEventListener("change", (e) => {
    if (!NATIVE.setPitch) return;
    NATIVE.setPitch(parseFloat(e.target.value));
    NATIVE.speak(tr("voice.preview", { name: state.name }), isBn() ? "bn-BD" : "en-US");
  });
  $("#callHelperSetup").addEventListener("click", () => NATIVE.setUpCallHelper && NATIVE.setUpCallHelper());
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") fillPhoneVoices(); });
}

/* Make replies sound right: no paths, symbols or emoji read out, units said in full,
   and long replies cut at a sentence ("the rest is on screen"). English words (PC, RAM,
   file) are written in English and the voice says them as English words. */
function speechText(text, limit = 360) {
  const bn = isBn();
  let s = String(text || "");
  s = s.replace(/```[\s\S]*?```/g, " ").replace(/`([^`]*)`/g, "$1");
  s = s.replace(/https?:\/\/\S+/g, "link");
  s = s.replace(/[\w.+'-]+@[\w-]+(\.[\w-]+)+/g, (m) => m.split("@")[0].replace(/[._-]+/g, " "));
  // a path is read as just its last name. Spaces count as part of a name only after a drive
  // ("C:/Users/Name/x.zip"), so "Check Downloads/a.pdf" keeps the word "Check".
  s = s.replace(/\b([A-H]):[\/\\]?(?=[\s\-,.।]|$)/g, "$1 drive");  // "D:/-এ" -> "D drive-এ"
  const SEG_SP = "\\w[\\w\\-]*(?:[ .][\\w\\-]+)*", SEG = "\\w[\\w\\-]*(?:\\.[\\w\\-]+)*";
  s = s.replace(new RegExp(`\\b[A-Za-z]:[\\/\\\\](?:${SEG_SP}[\\/\\\\])*(${SEG_SP})`, "g"), (m, last) => last);
  s = s.replace(new RegExp(`(?:${SEG}[\\/\\\\])+(${SEG})`, "g"), (m, last) => last);
  s = s.replace(/([\w\-]+)\.([a-z0-9]{2,4})\b/gi, "$1 $2");  // report.pdf -> report pdf
  s = s.replace(/([A-Za-z])-(?=[\u0980-\u09FF])/g, "$1 ");    // PC-র -> PC র (said as "PC", then the ending)
  s = s.replace(/\p{Extended_Pictographic}/gu, " ");
  s = s.replace(/\s*\(([A-Za-z][A-Za-z .]*)\)/g, (m, w) => (bn ? "" : m));  // English in brackets after Bangla
  const D = "([0-9\u09E6-\u09EF])";  // English or Bangla digit
  s = s.replace(new RegExp(D + "\\s*TB\\b", "g"), "$1 terabyte").replace(new RegExp(D + "\\s*GB\\b", "g"), "$1 gigabyte")
       .replace(new RegExp(D + "\\s*MB\\b", "g"), "$1 megabyte").replace(new RegExp(D + "\\s*KB\\b", "g"), "$1 kilobyte")
       .replace(/%/g, " percent");
  s = s.replace(/\s*[(\[]\s*/g, ", ").replace(/\s*[)\]]\s*/g, ", ");
  s = s.replace(/[•·⚠→←↑↓✓✔✗*#_>|~^=+{}<>"“”\/\\]/g, " ").replace(/\s+:/g, ":");
  s = s.split(/\n+/).map((l) => l.trim()).filter(Boolean)
       .map((l) => (/[।.!?:,]$/.test(l) ? l : l + (bn ? "।" : "."))).join(" ");
  s = s.replace(/\s+([,।.!?])/g, "$1").replace(/([,।.!?:])(\s*[,])+/g, "$1").replace(/,\s*([।.!?])/g, "$1")
       .replace(/\s{2,}/g, " ").trim();
  const sentences = s.split(/(?<=[।.!?])\s+/).filter((x) => /[\p{L}\p{N}]/u.test(x));
  const out = [];
  let used = 0;
  for (const x of sentences) {
    if (used + x.length > limit && out.length) { out.push(tr("vs.more")); break; }
    out.push(x); used += x.length;
  }
  return out;
}

let speakQueue = 0;
function speak(text) {
  if ((!state.speak && !state.handsFree) || !text) return;  // hands-free always answers out loud
  const parts = speechText(text);
  if (!parts.length) return;
  VS.caption(null, parts.join(" "));
  if (NV.usable()) { NV.play(parts.join(" "), () => speakOwn(parts)); return; }
  speakOwn(parts);
}

/* This device's own voice: the phone's, or the browser's. */
function speakOwn(parts) {
  if (NATIVE) {
    if (!NATIVE.speak(parts.join(" "), isBn() ? "bn-BD" : "en-US") && isBn()) { hint(tr("voice.nobn")); afterSpeak(); }
    return;
  }
  if (!("speechSynthesis" in window)) return;
  const v = pickVoice();
  if (!v) { if (isBn()) hint(tr("voice.nobn")); afterSpeak(); return; }  // never read Bangla with an English voice
  speechSynthesis.cancel();
  const run = ++speakQueue;
  parts.forEach((part, i) => {
    const u = new SpeechSynthesisUtterance(part);
    u.voice = v; u.lang = v.lang;
    u.rate = /^bn/i.test(v.lang) ? 0.92 : 1.0;  // a touch slower: Bangla words come out whole
    u.pitch = 1.0;
    u.onstart = () => setOrb("speaking");
    u.onboundary = () => VS.kick();
    if (i === parts.length - 1) u.onend = u.onerror = () => {
      if (run !== speakQueue) return;
      if (orbState === "speaking") setOrb("idle");
      afterSpeak();
    };
    speechSynthesis.speak(u);
  });
}

/* After answering a spoken command in voice mode, listen again, like a conversation. */
function afterSpeak() {
  if (state.handsFree) { state.fromVoice = false; VS.caption(undefined, undefined); return; }  // the phone listens by itself
  if (!state.speak || !state.fromVoice || !VS.isFull()) { VS.caption(undefined, undefined); return; }
  state.fromVoice = false;
  setTimeout(() => { if (!listening && orbState === "idle" && VS.isFull()) toggleMic(); }, 450);
}

function setVoice(on) {
  state.speak = !!on;
  localStorage.setItem("pakhi.voice", on ? "1" : "0");
  speakToggle.checked = state.speak;
  document.body.classList.toggle("voice-on", state.speak);
  if (on) VS.open(true);
  else {
    VS.close();
    NV.stop();
    if (NATIVE) NATIVE.stopSpeaking(); else if ("speechSynthesis" in window) speechSynthesis.cancel();
  }
}

/* ---------- voice mode: the orb grows over the whole app and moves with the voice ---------- */
const VS = window.VS = (() => {
  const stage = $("#voiceStage"), canvas = $("#voiceCanvas"), ctx = canvas.getContext("2d");
  const capEl = $("#vsCaption"), stateEl = $("#vsState");
  const COLORS = { idle: [79, 216, 255], speaking: [79, 216, 255], listening: [76, 240, 165], thinking: [255, 181, 71] };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let mode = "off", st = "idle", level = 0, target = 0, kickAt = 0, inputAt = 0, raf = 0, t0 = performance.now();
  let col = COLORS.idle.slice(), ripples = [], lastRipple = 0, spin = 0;
  let mic = null;  // { stream, analyser, buf }
  let youText = "", pakhiText = "";

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  addEventListener("resize", resize);

  async function micOn() {
    if (mic || mode === "off" || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
      const ac = new (window.AudioContext || window.webkitAudioContext)();
      const analyser = ac.createAnalyser();
      analyser.fftSize = 512;
      ac.createMediaStreamSource(stream).connect(analyser);
      mic = { stream, ac, analyser, buf: new Uint8Array(analyser.fftSize) };
    } catch { mic = null; }
  }
  function micOff() {
    if (!mic) return;
    mic.stream.getTracks().forEach((tr_) => tr_.stop());
    mic.ac.close().catch(() => {});
    mic = null;
  }

  function micLevel() {
    if (!mic) return 0;
    mic.analyser.getByteTimeDomainData(mic.buf);
    let sum = 0;
    for (const v of mic.buf) { const x = (v - 128) / 128; sum += x * x; }
    return Math.min(1, Math.sqrt(sum / mic.buf.length) * 5);
  }

  function draw(now) {
    raf = requestAnimationFrame(draw);
    const t = (now - t0) / 1000, w = innerWidth, hgt = innerHeight;
    // where the voice level comes from
    if (st === "listening") target = mic ? micLevel() : (now - inputAt < 300 ? target : 0.12 + 0.08 * Math.sin(t * 3));
    else if (st === "speaking") {
      const k = Math.max(0, 1 - (now - kickAt) / 260);
      target = 0.28 + 0.32 * Math.abs(Math.sin(t * 11.3) * Math.sin(t * 6.1 + 1.3)) + 0.4 * k;
    } else if (st === "thinking") target = 0.22 + 0.1 * Math.sin(t * 5);
    else target = 0.06 + 0.04 * Math.sin(t * 1.4);
    level += (target - level) * (target > level ? 0.35 : 0.12);
    const want = COLORS[st] || COLORS.idle;
    for (let i = 0; i < 3; i++) col[i] += (want[i] - col[i]) * 0.08;
    const c = (a) => `rgba(${col[0] | 0},${col[1] | 0},${col[2] | 0},${a})`;
    spin += (st === "thinking" ? 0.05 : 0.008) + level * 0.02;

    ctx.clearRect(0, 0, w, hgt);
    const full = mode === "full";
    const cx = w / 2, cy = full ? hgt * 0.47 : hgt / 2;
    const R = Math.min(w, hgt) * (full ? 0.2 : 0.3);
    const fade = full ? 1 : 0.32;  // behind the app it stays quiet so text is readable
    ctx.globalAlpha = fade;

    // glow across the whole screen
    const g = ctx.createRadialGradient(cx, cy, R * 0.2, cx, cy, Math.max(w, hgt) * 0.75);
    g.addColorStop(0, c(0.16 + level * 0.28)); g.addColorStop(0.35, c(0.05 + level * 0.06)); g.addColorStop(1, c(0));
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, hgt);

    // ripples that travel over the whole app on loud moments
    if (!reduced && level > 0.45 && now - lastRipple > 280) { ripples.push({ r: R * 1.1, a: 0.35 + level * 0.3 }); lastRipple = now; }
    ctx.lineWidth = 1.5;
    ripples = ripples.filter((rp) => {
      rp.r += 4 + level * 9; rp.a *= 0.972;
      ctx.strokeStyle = c(rp.a); ctx.beginPath(); ctx.arc(cx, cy, rp.r, 0, Math.PI * 2); ctx.stroke();
      return rp.a > 0.02 && rp.r < Math.hypot(w, hgt);
    });

    // outer tick ring
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(spin * 0.3);
    ctx.strokeStyle = c(0.35);
    for (let i = 0; i < 120; i++) {
      const a = (i / 120) * Math.PI * 2, long = i % 10 === 0;
      const r1 = R * 1.72, r2 = r1 + (long ? R * 0.08 : R * 0.035);
      ctx.lineWidth = long ? 2 : 1;
      ctx.beginPath(); ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1); ctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2); ctx.stroke();
    }
    ctx.restore();

    // segmented arcs (counter-rotating)
    const arcs = [[R * 1.5, 3, spin * 0.8, 0.5, 3], [R * 1.32, 5, -spin * 1.3, 0.35, 2], [R * 1.02, 4, spin * 2, 0.8, 2.5]];
    for (const [r, n, rot, alpha, lw] of arcs) {
      ctx.strokeStyle = c(alpha); ctx.lineWidth = lw;
      for (let i = 0; i < n; i++) {
        const a0 = rot + (i / n) * Math.PI * 2, len = (Math.PI * 2 / n) * (0.55 + 0.25 * Math.sin(t + i));
        ctx.beginPath(); ctx.arc(cx, cy, r, a0, a0 + len); ctx.stroke();
      }
    }
    ctx.setLineDash([2, 7]); ctx.strokeStyle = c(0.45); ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(cx, cy, R * 0.88, -spin, -spin + Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);

    // voice bars around the core
    const N = 96;
    ctx.lineCap = "round";
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2 - Math.PI / 2;
      const noise = (Math.sin(i * 0.71 + t * 6.3) + Math.sin(i * 1.93 - t * 4.1) + Math.sin(i * 0.23 + t * 2.2)) / 6 + 0.5;
      const len = R * (0.04 + level * 0.55 * (0.35 + 0.65 * noise));
      const r1 = R * 1.1;
      ctx.strokeStyle = c(0.35 + 0.6 * noise * Math.min(1, level * 2));
      ctx.lineWidth = Math.max(1.5, R * 0.018);
      ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx.lineTo(cx + Math.cos(a) * (r1 + len), cy + Math.sin(a) * (r1 + len)); ctx.stroke();
    }

    // the core: Pakhi's orb
    const core = R * (0.58 + level * 0.22);
    const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, core);
    cg.addColorStop(0, "rgba(240,252,255,0.95)"); cg.addColorStop(0.35, c(0.9)); cg.addColorStop(0.7, c(0.25)); cg.addColorStop(1, c(0));
    ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(cx, cy, core, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = c(0.9); ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy, R * 0.72, 0, Math.PI * 2); ctx.stroke();
    if (full) drawGlitchName(cx, cy, R, t);
    ctx.globalAlpha = 1;
  }

  /* PAKHI in the core: colour slices tear off and jump, more while she's talking. */
  let tearUntil = 0, tears = [];
  function drawGlitchName(cx, cy, R, t) {
    const text = (state.name || "PAKHI").toUpperCase();
    const size = Math.round(R * 0.24);
    ctx.font = `700 ${size}px "Bahnschrift", "Agency FB", "sans-serif-condensed", "Arial Narrow", sans-serif`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    if ("letterSpacing" in ctx) ctx.letterSpacing = `${Math.round(size * 0.18)}px`;
    const now = t * 1000;
    if (now > tearUntil && Math.random() < 0.012 + level * 0.035) {  // start a new glitch burst (calm: about every 1-2 s)
      tearUntil = now + 60 + Math.random() * 160;
      tears = Array.from({ length: 2 + (Math.random() * 3 | 0) }, () => ({
        y: (Math.random() - 0.5) * size, h: 2 + Math.random() * size * 0.3, dx: (Math.random() - 0.5) * size * 0.5 }));
    }
    const glitching = now < tearUntil;
    const shake = glitching ? (Math.random() - 0.5) * 4 : 0;
    // RGB split behind the main letters
    const split = 1.5 + level * 4 + (glitching ? 3 : 0);
    ctx.globalCompositeOperation = "lighter";
    ctx.fillStyle = "rgba(255,46,136,0.75)"; ctx.fillText(text, cx - split + shake, cy);
    ctx.fillStyle = "rgba(46,242,255,0.75)"; ctx.fillText(text, cx + split + shake, cy);
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "rgba(4,12,20,0.88)"; ctx.fillText(text, cx + shake, cy);
    // torn horizontal slices
    if (glitching) for (const tr_ of tears) {
      ctx.save();
      ctx.beginPath(); ctx.rect(cx - R, cy + tr_.y, R * 2, tr_.h); ctx.clip();
      ctx.fillStyle = Math.random() < 0.5 ? "rgba(46,242,255,0.95)" : "rgba(255,46,136,0.95)";
      ctx.fillText(text, cx + tr_.dx, cy);
      ctx.restore();
    }
    if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
  }

  function render() {
    stateEl.textContent = tr(`vs.${st}`);
    capEl.replaceChildren(...(youText ? [h("span", { class: "you" }, youText)] : []), pakhiText || (st === "idle" && !youText ? tr(state.handsFree ? "hf.wait" : "vs.tap") : ""));
  }

  return {
    isFull: () => mode === "full",
    open(full = true) {
      return;  // 1.11: the full-screen voice animation is gone; voice replies and the mic still work from the chat
      mode = full ? "full" : "ambient";
      stage.hidden = false;
      stage.className = `voice-stage ${mode}`;
      document.body.classList.toggle("voice-ambient", mode === "ambient");
      setGlitch($("#vsName"), (state.name || "PAKHI").toUpperCase());
      resize(); render();
      if (!raf) raf = requestAnimationFrame(draw);
      if (full) setTimeout(() => $("#vsCore").focus({ preventScroll: true }), 50);
    },
    close() {
      mode = "off"; stage.hidden = true; document.body.classList.remove("voice-ambient");
      cancelAnimationFrame(raf); raf = 0; micOff(); ripples = [];
    },
    setState(s) {
      st = COLORS[s] ? s : "idle";
      const talk = $("#vsTalk span");
      if (talk) talk.textContent = st === "listening" ? "Stop" : "Talk";
      if (st === "listening" && mode !== "off") micOn(); else if (st !== "listening") micOff();
      if (mode !== "off") render();
    },
    caption(you, pakhi) {
      if (you !== null && you !== undefined) { youText = you; pakhiText = ""; }
      if (pakhi !== null && pakhi !== undefined) pakhiText = pakhi;
      if (mode !== "off") render();
    },
    kick() { kickAt = performance.now(); },
    input(v) { target = v; level = Math.max(level, v * 0.8); inputAt = performance.now(); },
    micOn,
  };
})();

$("#vsCore").addEventListener("click", () => { state.fromVoice = false; toggleMic(); });
$("#vsTalk").addEventListener("click", () => { state.fromVoice = false; toggleMic(); });
$("#vsOff").addEventListener("click", () => send(isBn() ? "Voice বন্ধ করো" : "voice off"));
$("#vsMin").addEventListener("click", () => VS.open(false));
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && VS.isFull()) VS.open(false); });
document.body.classList.toggle("voice-on", state.speak);

/* ---------- pipeline ---------- */
async function loadDashboard() {
  try {
    const [stats, leads, emails, alerts] = await Promise.all([
      api("/api/stats"),
      api(`/api/leads?${qs({ status: state.leadFilter, q: state.leadQuery, limit: 300 })}`),
      api(`/api/emails?${qs({ direction: state.emailFilter, limit: 60 })}`),
      api("/api/alerts?limit=12"),
    ]);
    renderStats(stats); renderLeads(leads); renderEmails(emails); renderAlerts(alerts);
    updateBadges(stats.pending_actions);
    $("#updatedAt").textContent = tr("pipe.updated", { t: new Date().toLocaleTimeString(isBn() ? "bn-BD" : undefined) });
  } catch (err) { if (err.status !== 401) toast(tr("pipe.loadfail"), err.message, "warn"); }
}
const refreshDashboard = debounce(() => { if (state.tab === "dashboard") loadDashboard(); }, 300);

function renderStats(s) {
  const cards = [
    ["new", "stat.new", s.leads.new, "new"], ["emailed", "stat.emailed", s.leads.emailed, "emailed"],
    ["replied", "stat.replied", s.leads.replied, "replied"], ["", "stat.sent", s.sent_today, null],
    ["", "stat.replies", s.replies_today, null],
  ];
  $("#stats").replaceChildren(...cards.map(([cls, key, n, filter]) =>
    h("button", { class: `stat ${cls}`, onclick: () => filter !== null ? setLeadFilter(filter) : setEmailFilter(key === "stat.sent" ? "out" : "in") },
      h("div", { class: "n" }, num(n)), h("div", { class: "l" }, tr(key)))));
}

function renderLeads(leads) {
  const tbody = $("#leadsTable tbody");
  if (!leads.length) {
    tbody.replaceChildren(h("tr", {}, h("td", { class: "empty", colspan: 5 },
      state.leadFilter || state.leadQuery ? tr("leads.nomatch") : tr("leads.empty"))));
    return;
  }
  tbody.replaceChildren(...leads.map((l) => {
    const sel = h("select", { class: `pill ${l.status}`, "aria-label": `Status of ${l.email}` },
      ["new", "emailed", "replied"].map((s) => h("option", { value: s, selected: s === l.status }, tr(`st.${s}`))));
    sel.addEventListener("change", async () => {
      try { await api(`/api/leads/${l.id}`, { method: "PATCH", body: { status: sel.value } }); }
      catch (err) { toast(tr("update.fail"), err.message, "warn"); }
    });
    const del = h("button", { class: "lead-del", type: "button", title: "Delete lead",
      "aria-label": `Delete lead ${l.company || l.email}` }, "Delete");
    del.addEventListener("click", async () => {
      if (!confirm(`Delete ${l.company || l.email}? Pakhi will never email ${l.email}.`)) return;
      try { await api(`/api/leads/${l.id}`, { method: "DELETE" }); tr_.remove(); refreshDashboard(); }
      catch (err) { toast(tr("update.fail"), err.message, "warn"); }
    });
    const tr_ = h("tr", {},
      h("td", {}, h("strong", {}, l.name || l.email), l.name ? h("span", { class: "sub" }, l.email) : null),
      h("td", {}, l.company || "-"),
      h("td", {}, sel),
      h("td", {}, num(l.sent_count)),
      h("td", {}, timeEl(l.last_contact_at || l.updated_at), del));
    return tr_;
  }));
}

function renderEmails(items) {
  const ul = $("#emailLog");
  if (!items.length) { ul.replaceChildren(h("li", { class: "muted" }, tr("emails.empty"))); return; }
  ul.replaceChildren(...items.map((e) => h("li", {},
    h("div", { class: "top" }, h("span", { class: `dir ${e.direction}` }, e.direction === "out" ? tr("sent") : tr("reply")),
      h("span", { class: "grow" }, h("strong", {}, e.lead_name || e.lead_email || "?"), "  ", e.subject || tr("nosubject")),
      timeEl(e.at)),
    e.body ? h("div", { class: "body" }, e.body) : null)));
}

function renderAlerts(items) {
  const ul = $("#alertLog");
  if (!items.length) { ul.replaceChildren(h("li", { class: "muted" }, tr("alerts.empty"))); return; }
  ul.replaceChildren(...items.map((a) => h("li", {},
    h("div", { class: "top" }, h("span", { class: "grow" }, h("strong", {}, a.title)), timeEl(a.created_at)),
    h("div", { class: "body" }, tr("alerts.via", { c: a.channels })))));
}

function setSeg(id, value) { $$(`#${id} button`).forEach((b) => b.classList.toggle("active", b.dataset.v === value)); }
function setLeadFilter(v) { state.leadFilter = v; setSeg("leadFilters", v); loadDashboard(); }
function setEmailFilter(v) { state.emailFilter = v; setSeg("emailFilters", v); loadDashboard(); }
$$("#leadFilters button").forEach((b) => b.addEventListener("click", () => setLeadFilter(b.dataset.v)));
$$("#emailFilters button").forEach((b) => b.addEventListener("click", () => setEmailFilter(b.dataset.v)));
$("#leadSearch").addEventListener("input", debounce((e) => { state.leadQuery = e.target.value.trim(); loadDashboard(); }, 300));

/* ---------- insights ---------- */
async function loadLearned() {
  const rows = await api("/api/learned").catch(() => null);
  if (!rows) return;
  $("#learnedCount").textContent = rows.length ? num(rows.length) : "";
  $("#learnedList").replaceChildren(...(rows.length ? rows.map((r) =>
    h("li", {},
      h("div", { class: "grow" }, h("strong", {}, r.phrase), h("span", { class: "muted" }, "  →  "), h("code", {}, r.command),
        h("div", { class: "muted small" }, `${tr("lrn.src." + r.source) || r.source} · ${tr("lrn.uses", { n: num(r.uses) })}`)),
      h("button", { class: "btn ghost small-btn", onclick: async () => {
        await api(`/api/learned/${r.id}`, { method: "DELETE" }); loadLearned(); } }, tr("lrn.forget"))))
    : [h("li", { class: "muted" }, tr("lrn.empty"))]));
}

async function loadInsights() {
  try { state.insights = await api("/api/insights?limit=1000"); renderInsights(); }
  catch (err) { if (err.status !== 401) toast(tr("ins.loadfail"), err.message, "warn"); }
}
const refreshInsights = debounce(() => { if (state.tab === "insights") loadInsights(); }, 300);

function renderInsights() {
  const topics = [...new Set(state.insights.map((i) => i.topic))].sort();
  $("#topicChips").replaceChildren(...["", ...topics].map((t) =>
    h("button", { class: t === state.insightTopic ? "active" : "", onclick: () => { state.insightTopic = t; renderInsights(); } }, t || tr("ins.all"))));
  const q = state.insightQuery.toLowerCase();
  const items = state.insights.filter((i) =>
    (!state.insightTopic || i.topic === state.insightTopic) &&
    (!q || i.insight.toLowerCase().includes(q) || i.topic.toLowerCase().includes(q)));
  const grid = $("#insightGrid");
  if (!items.length) {
    grid.replaceChildren(h("div", { class: "empty-state" }, state.insights.length ? tr("ins.nomatch") : tr("ins.empty")));
    return;
  }
  grid.replaceChildren(...items.map((i) => {
    const url = safeUrl(i.source_url);
    return h("article", { class: "insight" },
      h("span", { class: "tag" }, i.topic),
      h("p", {}, i.insight),
      h("div", { class: "foot" },
        url ? h("a", { href: url, target: "_blank", rel: "noopener noreferrer", title: url }, new URL(url).hostname) : h("span", {}, tr("ins.nosource")),
        i.confidence != null ? h("span", { class: "conf", title: `confidence ${Math.round(i.confidence * 100)}%` },
          h("i", { style: `width:${Math.round(i.confidence * 100)}%` })) : null,
        timeEl(i.created_at)));
  }));
}
$("#insightSearch").addEventListener("input", debounce((e) => { state.insightQuery = e.target.value.trim(); renderInsights(); }, 200));

/* ---------- system ---------- */
function statusRow(level, key, value) {
  return h("li", {}, h("span", { class: `dot ${level}` }), h("span", { class: "k" }, key), h("span", { class: "v" }, value));
}

async function loadSystem() {
  refreshPending();
  $("#pwPanel").hidden = state.loginMode !== "password";
  try {
    const s = await api("/api/system");
    const w = s.watcher;
    $("#statusList").replaceChildren(
      statusRow(s.desktop_backend ? "ok" : "warn", "Desktop alerts", s.desktop_backend || "not installed (pip install plyer)"),
      statusRow(s.email.configured ? "ok" : "warn", "Email alerts",
        s.email.configured ? `to ${s.email.admin}${s.email.always ? " (always)" : " when away"}` : "not configured (.env SMTP_* and ADMIN_EMAIL)"),
      statusRow(!w.enabled ? "off" : w.last_error ? "warn" : "ok", "Reply watcher",
        !w.enabled ? "off (set IMAP_* in .env)" :
          w.last_error ? `error: ${w.last_error}` : `${w.host}/${w.folder} every ${w.poll_seconds}s, last check ${ago(w.last_check)}`),
      statusRow(s.agent_webhook ? "ok" : "off", "Agent webhook", s.agent_webhook ? "connected" : "not set (AGENT_WEBHOOK_URL)"),
      statusRow(s.ai.gemma.ok ? "ok" : "warn", "AI · Gemma (this PC)", s.ai.gemma.ok ? tr("ai.gemma_ok", { m: s.ai.model })
        : tr(s.ai.gemma.detail === "no_model" ? "ai.gemma_nomodel" : "ai.gemma_off", { m: s.ai.model })),
      statusRow(s.ai.gemini.ok ? "ok" : "off", "AI · Gemini (online)", tr(s.ai.gemini.ok ? "ai.gemini_ok" : "ai.gemini_off")),
    );
    const pc = s.pc_control;
    $("#policyList").replaceChildren(
      statusRow("ok", "Policy file", pc.policy_file),
      statusRow("ok", "Allowed folders", Object.entries(pc.folders).map(([k, v]) => `${k} → ${v}`).join("\n")),
      statusRow("ok", "Approved apps", pc.apps.join(", ") || "none"),
      statusRow("ok", "Safe commands", pc.safe_commands.join(", ")),
      statusRow("warn", "Always asks first", "delete files, overwrite files, close programs, sleep/restart/shutdown, any other shell command"),
    );
    state.agentToken = s.agent_token;
    renderPresence(s.presence);
    loadUpdates();
  } catch (err) { if (err.status !== 401) toast("Couldn't load system info", err.message, "warn"); }
}

/* ---------- updates & phone app ---------- */
async function loadPhoneQr() {
  const link = await api("/api/app/phone-link").catch(() => null);
  if (!link) return;
  const ready = link.state === "ready" || link.state === "not_served";
  $("#qrRow").hidden = !ready;
  if (ready) {
    $("#qrDownload").innerHTML = link.download.svg;  // SVG made by the server from its own address
    $("#qrConnect").innerHTML = link.connect.svg;
    $("#phoneAddress").textContent = link.address;
  }
  $("#qrNote").textContent = tr(link.state === "ready" ? "qr.help" : `qr.${link.state}`);
  $("#qrRow").classList.toggle("dim", link.state !== "ready");
}

async function loadUpdates() {
  try {
    const u = await api("/api/update");
    $("#appVersion").textContent = tr("upd.version", { v: u.version });
    $("#updRollback").disabled = !u.backup;
    $("#updRollback").title = u.backup || tr("upd.nobackup");
    const a = u.android;
    $("#apkVersion").textContent = a ? tr("upd.version", { v: a.version_name }) : tr("phone.none");
    $("#apkDownload").classList.toggle("disabled", !a);
    $("#phoneAddress").textContent = location.origin;
    $("#apkSetup").href = `intent://setup?url=${encodeURIComponent(location.origin)}#Intent;scheme=pakhi;package=com.pakhi.app;end`;
    if (!NATIVE) loadPhoneQr();
    if (NATIVE) $("#phonePanel").replaceChildren(h("div", { class: "panel-head" }, h("h2", {}, tr("phone.title"))),
      h("p", { class: "muted small" }, tr("phone.inapp", { v: NATIVE.appVersion() })));
  } catch { /* offline */ }
}

function updResult(r) {
  $("#updStatus").textContent = tr(r.restarting ? "upd.done" : "upd.manual", { v: r.version });
  if (r.restarting) setTimeout(() => location.reload(), 8000);
}

async function runUpdate(path, opts = {}) {
  $("#updStatus").textContent = tr("upd.working");
  try { updResult(await api(path, { method: "POST", ...opts })); }
  catch (err) { $("#updStatus").textContent = tr("upd.fail", { e: err.message }); }
}

$("#updCheck").addEventListener("click", async () => {
  try {
    const r = await api("/api/update/check", { method: "POST" });
    if (!r.configured) { $("#updStatus").textContent = tr("upd.nourl"); return; }
    if (!r.available) { $("#updStatus").textContent = tr("upd.latest", { v: r.current }); return; }
    if (confirm(tr("upd.available", { v: r.latest }) + (r.notes ? `\n\n${r.notes}` : ""))) runUpdate("/api/update/online");
  } catch (err) { $("#updStatus").textContent = tr("upd.fail", { e: err.message }); }
});
$("#updFile").addEventListener("change", async (e) => {
  const file = e.target.files[0];
  e.target.value = "";
  if (!file || !confirm(tr("upd.confirm_file", { f: file.name }))) return;
  $("#updStatus").textContent = tr("upd.working");
  try {
    const res = await fetch("/api/update/upload", { method: "POST", body: file, credentials: "same-origin",
      headers: { "X-Requested-With": "pakhi", "X-Pakhi-Lang": state.lang, "Content-Type": "application/zip" } });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.detail || res.statusText);
    updResult(data);
  } catch (err) { $("#updStatus").textContent = tr("upd.fail", { e: err.message }); }
});
$("#updRollback").addEventListener("click", () => { if (confirm(tr("upd.confirm_rb"))) runUpdate("/api/update/rollback"); });

async function refreshPending() {
  try {
    const items = await api("/api/actions");
    updateBadges(items.length);
    if (state.tab !== "system") return;
    const list = $("#pendingList");
    list.replaceChildren(...(items.length ? items.map((a) => renderConfirm({
      action_id: a.id, tool: a.tool, summary: a.summary, reason: a.reason, details: "",
      requested_by: a.requested_by, expires_at: a.expires_at, state: a.status,
    })) : [h("div", { class: "muted small" }, tr("sys.nothing"))]));
  } catch { /* offline */ }
}

$("#revealToken").addEventListener("click", (e) => {
  const code = $("#agentToken");
  const hidden = code.textContent.startsWith("•");
  code.textContent = hidden ? (state.agentToken || "") : "••••••••";
  e.target.textContent = hidden ? "Hide" : "Show";
});

$$("[data-test]").forEach((b) => b.addEventListener("click", async () => {
  b.disabled = true;
  try {
    const r = await api("/api/system/test", { method: "POST", body: { kind: b.dataset.test } });
    toast(r.ok ? "Test sent" : "Test failed", r.detail || "", r.ok ? "" : "warn");
  } catch (err) { toast("Test failed", err.message, "warn"); }
  b.disabled = false;
}));

$("#checkReplies").addEventListener("click", async (e) => {
  e.target.disabled = true;
  try { const r = await api("/api/system/check-replies", { method: "POST" }); toast("Inbox checked", `${r.found} new repl${r.found === 1 ? "y" : "ies"}`); }
  catch (err) { toast("Check failed", err.message, "warn"); }
  e.target.disabled = false;
  loadSystem();
});

/* ---------- presence ---------- */
function renderPresence(p) {
  if (!p) return;
  const el = $("#presence");
  el.className = `presence ${p.away ? "away" : "here"}`;
  $("#presenceText").textContent = tr(p.away ? "pres.away" : "pres.here", { r: p.reason_en || p.reason });
  setSeg("presenceMode", p.mode);
}
$$("#presenceMode button").forEach((b) => b.addEventListener("click", async () => {
  try { renderPresence(await api("/api/presence/mode", { method: "POST", body: { mode: b.dataset.v } })); }
  catch (err) { toast("Couldn't change mode", err.message, "warn"); }
}));

async function heartbeat() {
  try { renderPresence(await api("/api/presence", { method: "POST", body: { visible: document.visibilityState === "visible" } })); }
  catch { /* offline */ }
}

/* ---------- live events (SSE) ---------- */
let es = null;
function setConn(on) {
  const el = $("#conn");
  el.className = `conn ${on ? "on" : ""}`;
  el.lastElementChild.textContent = on ? tr("conn.live") : tr("conn.re");
}

function connect() {
  if (es) es.close();
  es = new EventSource("/api/stream");
  es.onopen = () => { setConn(true); };
  es.onerror = () => {
    setConn(false);
    // An expired session makes the stream fail forever; check once.
    api("/api/auth/me").then((m) => { if (!m.authenticated) { es.close(); showLogin(); } }).catch(() => {});
  };
  es.onmessage = (e) => {
    let msg;
    try { msg = JSON.parse(e.data); } catch { return; }
    const d = msg.data;
    switch (msg.type) {
      case "chat": renderMessage(d, { speakIt: d.role === "assistant" && document.visibilityState === "visible"
          && (!d.nonce || state.myNonces.has(d.nonce.replace(/^re:/, ""))) });
        // "voice off/on" said on any device applies to every open Pakhi window (PC app, phone, browser)
        if (d.card && d.card.type === "voice" && d.card.on !== state.speak) setVoice(d.card.on);
        if (d.card && d.card.type === "confirm") { refreshPending(); if (d.card.requested_by === "agent") toast(tr("toast.approval"), d.card.summary, "warn", () => showTab("chat")); }
        break;
      case "chat_updated": updateMessage(d); refreshPending(); break;
      case "chat_cleared": messagesEl.replaceChildren(); state.seen.clear(); break;
      case "lead_updated": case "email_logged": case "refresh": refreshDashboard(); refreshInsights(); break;
      case "insight_added": refreshInsights(); break;
      case "reply": {
        const who = d.lead.name || d.lead.email;
        toast(tr("toast.replied", { who }), d.subject || "", "reply", () => showTab("dashboard"));
        if (state.tab !== "dashboard") { state.unseenReplies++; updateBadges(); }
        refreshDashboard();
        break;
      }
      case "alert": refreshDashboard(); break;
      case "presence": renderPresence(d); break;
      case "remote": renderRemoteBanner(d); break;
      case "camera":
        if (!d.text) toast(d.title || "Camera", "", "camera", () => showTab("camera"));
        if (window.CAM) CAM.event(d);
        break;
      case "outreach": case "outreach_activity": outreachChanged(); break;
      case "lang": if (d.lang !== state.lang) setLang(d.lang, { tell: false, save: false }); break;
    }
  };
}

/* ---------- language switch ---------- */
function applyLang() {
  document.documentElement.lang = isBn() ? "bn" : "en";
  $$("[data-i18n]").forEach((el) => { el.textContent = tr(el.dataset.i18n); });
  $$("[data-i18n-ph]").forEach((el) => { el.placeholder = tr(el.dataset.i18nPh); });
  const btn = $("#langBtn");
  btn.textContent = isBn() ? "বাং" : "EN";
  btn.title = tr("lang.title");
  input.placeholder = tr("chat.placeholder", { name: state.name });
  if (rec) rec.lang = isBn() ? "bn-BD" : "en-US";
  if (NATIVE && NATIVE.setLanguage) NATIVE.setLanguage(state.lang);
  if ("speechSynthesis" in window) fillVoices();
}

async function setLang(lang, { tell = true, save = true } = {}) {
  setTimeout(fillPhoneVoices, 400);  // the phone's voices for the new language
  state.lang = lang === "en" ? "en" : "bn";
  localStorage.setItem("pakhi.lang", state.lang);
  applyLang();
  if (!state.started) return;
  if (save) api("/api/prefs/lang", { method: "POST", body: { lang: state.lang } }).catch(() => {});
  if (tell) hint(tr("lang.now"));
  // Re-draw what's on screen in the new language.
  if (state.tab === "dashboard") loadDashboard();
  if (state.tab === "insights") renderInsights();
  if (state.tab === "system") loadSystem();
  heartbeat();
}
$("#langBtn").addEventListener("click", () => { NV.stop(); if ("speechSynthesis" in window) speechSynthesis.cancel(); setLang(isBn() ? "en" : "bn"); });

/* ---------- boot ---------- */
/* ---------- remote control: this PC's screen, mouse and keyboard from the phone ---------- */
let remoteStatus = null;
function renderRemoteBanner(d) {
  if (d) remoteStatus = d; else d = remoteStatus;
  const mine = window.RM && RM.running();
  const on = d && d.active > (mine ? 1 : 0);
  $("#remoteBanner").hidden = !on;
  if (on) $("#remoteBannerText").textContent = tr("rm.banner", { device: (d.devices || []).join(", ") || "phone" });
}
$("#remoteBannerStop").addEventListener("click", () => api("/api/remote/stop", { method: "POST", body: {} }).catch(() => {}));

const RM = window.RM = (() => {
  const stage = $("#rmStage"), view = $("#rmView"), canvas = $("#rmCanvas"), ctx = canvas.getContext("2d");
  const cursorEl = $("#rmCursor"), keysEl = $("#rmKeys"), infoEl = $("#rmInfo"), idleEl = $("#rmIdle"), bar = $("#rmBar");
  const qualityEl = $("#rmQuality"), toggleEl = $("#rmToggle"), padEl = $("#rmPad");
  const SENT = " ";            // keeps one character in the hidden box so Backspace always reaches us
  let sid = null, seq = 0, running = false, gen = 0;
  let iw = 0, ih = 0, base = 1, zoom = 1, panX = 0, panY = 0;
  let drag = false, cur = null, infoTimer = 0, lastVal = SENT, composing = false;
  qualityEl.value = localStorage.getItem("pakhi.rmq") || "medium";

  const info = (text, ms = 0) => {
    infoEl.textContent = text || ""; infoEl.hidden = !text; clearTimeout(infoTimer);
    if (ms) infoTimer = setTimeout(() => { infoEl.hidden = true; }, ms);
  };
  function setRunning(on) {
    running = on; view.hidden = !on; idleEl.hidden = on; bar.hidden = !on; cursorEl.hidden = true;
    padEl.hidden = !on || mode !== "pad";
    if (!on) soundOff();
    toggleEl.textContent = tr(on ? "rm.stop" : "rm.start");
    toggleEl.classList.toggle("danger", on);
    if (!on) { document.body.classList.remove("rm-full"); keysEl.blur(); }
    renderRemoteBanner();
  }

  async function start() {
    if (running) return;
    info(tr("rm.connecting"));
    let r;
    try { r = await api("/api/remote/start", { method: "POST", body: { quality: qualityEl.value } }); }
    catch (e) { info(e.message, 7000); return; }
    sid = r.sid; seq = 0; iw = ih = 0; setRunning(true);
    loop(++gen);
  }
  function stop(tell = true) {
    if (!running) return;
    gen++; setRunning(false); info("");
    const s = sid; sid = null;
    if (tell && s) api("/api/remote/stop", { method: "POST", body: { sid: s } }).catch(() => {});
  }

  async function loop(my) {
    let fails = 0;
    while (my === gen) {
      try {
        const res = await fetch(`/api/remote/frame?${qs({ sid, since: seq, q: qualityEl.value })}`,
          { credentials: "same-origin", cache: "no-store" });
        if (my !== gen) return;
        if ([401, 403, 410].includes(res.status)) {
          stop(false); info(tr("rm.ended"), 6000); if (res.status === 401) showLogin(); return;
        }
        if (res.status !== 200 && res.status !== 204) throw new Error(String(res.status));
        const c = res.headers.get("X-Cursor");
        cur = c ? (([x, y]) => ({ x, y }))(c.split(",").map(Number)) : null;
        if (res.status === 200) {
          const nextSeq = Number(res.headers.get("X-Seq")) || seq + 1;
          const rect = res.headers.get("X-Rect");  // only this part changed
          const bmp = await createImageBitmap(await res.blob());
          if (my !== gen) return;
          if (rect) {
            const [x, y] = rect.split(",").map(Number);
            const [sw, sh] = (res.headers.get("X-Size") || "").split(",").map(Number);
            if (!iw || sw !== iw || sh !== ih) { seq = 0; if (bmp.close) bmp.close(); continue; }  // ask for a whole picture
            ctx.drawImage(bmp, x, y);
          } else {
            if (bmp.width !== iw || bmp.height !== ih) { iw = canvas.width = bmp.width; ih = canvas.height = bmp.height; layout(true); }
            ctx.drawImage(bmp, 0, 0);
          }
          seq = nextSeq;
          if (seq && !fails && infoEl.textContent === tr("rm.connecting")) info("");
          if (bmp.close) bmp.close();
        }
        placeCursor();
        if (fails) info("");
        fails = 0;
      } catch {
        if (my !== gen) return;
        fails++; info(tr("rm.reconnecting"));
        await new Promise((r) => setTimeout(r, Math.min(4000, 400 * fails)));
      }
    }
  }

  /* ---- view: fit, zoom and pan ---- */
  const dims = () => ({ W: stage.clientWidth, H: stage.clientHeight, w: iw * base * zoom, h: ih * base * zoom });
  function clampPan() {
    const { W, H, w, h } = dims();
    panX = w <= W ? (W - w) / 2 : Math.min(0, Math.max(W - w, panX));
    panY = h <= H ? (H - h) / 2 : Math.min(0, Math.max(H - h, panY));
  }
  function apply() {
    const { w, h } = dims();
    view.style.width = `${w}px`; view.style.height = `${h}px`;
    view.style.transform = `translate(${panX}px, ${panY}px)`;
    placeCursor();
  }
  function layout(reset) {
    if (!iw) return;
    base = Math.min(stage.clientWidth / iw, stage.clientHeight / ih) || 1;
    if (reset) zoom = 1;
    clampPan(); apply();
  }
  function zoomAt(z, sx, sy) {
    const before = dims(), fx = (sx - panX) / before.w, fy = (sy - panY) / before.h;
    zoom = Math.max(1, Math.min(6, z));
    const { w, h } = dims();
    panX = sx - fx * w; panY = sy - fy * h;
    clampPan(); apply();
  }
  function placeCursor() {
    if (!cur || !iw) { cursorEl.hidden = true; return; }
    const { w, h } = dims();
    cursorEl.hidden = false;
    cursorEl.style.transform = `translate(${panX + cur.x * w}px, ${panY + cur.y * h}px)`;
  }
  new ResizeObserver(() => { if (running) layout(false); }).observe(stage);

  const local = (e) => { const r = stage.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  const norm = (p) => { const { w, h } = dims(); return { x: +((p.x - panX) / w).toFixed(4), y: +((p.y - panY) / h).toFixed(4) }; };
  const inside = (p) => { const n = norm(p); return n.x >= 0 && n.x <= 1 && n.y >= 0 && n.y <= 1; };
  function ripple(p, right) {
    const el = h("div", { class: `rm-tap${right ? " right" : ""}` });
    el.style.left = `${p.x}px`; el.style.top = `${p.y}px`;
    stage.append(el); setTimeout(() => el.remove(), 500);
  }

  /* ---- input queue: in order, mouse moves merged ---- */
  const pending = []; let sending = false;
  function sendEv(ev) {
    if (!running) return;
    const last = pending[pending.length - 1];
    if (ev.t === "move" && last && last.t === "move") pending[pending.length - 1] = ev; else pending.push(ev);
    flush();
  }
  async function flush() {
    if (sending || !pending.length || !sid) return;
    sending = true;
    const events = pending.splice(0, 60);
    try {
      const r = await api("/api/remote/input", { method: "POST", body: { sid, events } });
      if (r && typeof r.typing === "boolean" && !pending.length) autoKeyboard(r.typing);
    }
    catch (e) { if (e.status === 410) { stop(false); info(tr("rm.ended"), 6000); } else info(e.message, 4000); }
    sending = false;
    if (pending.length) flush();
  }

  /* ---- the phone keyboard opens by itself when the PC waits for typing ---- */
  let autoKbd = localStorage.getItem("pakhi.rmak") !== "0", kbdByUs = false;
  function openKeyboard() {
    resetKeys(); keysEl.focus({ preventScroll: true });
    if (NATIVE && NATIVE.showKeyboard) NATIVE.showKeyboard();
  }
  function closeKeyboard() {
    keysEl.blur();
    if (NATIVE && NATIVE.hideKeyboard) NATIVE.hideKeyboard();
  }
  function autoKeyboard(typing) {
    if (!autoKbd || !matchMedia("(pointer: coarse)").matches) return;
    if (typing && document.activeElement !== keysEl) { openKeyboard(); kbdByUs = true; }
    else if (!typing && kbdByUs && document.activeElement === keysEl) { closeKeyboard(); kbdByUs = false; }
  }
  function setAutoKbd(on) {
    autoKbd = on; localStorage.setItem("pakhi.rmak", on ? "1" : "0");
    $("#rmAutoKbd").classList.toggle("on", on);
  }

  /* ---- touch: tap click, hold right-click, drag scroll (or pan when zoomed), pinch zoom ---- */
  const pts = new Map(); let g = null, pressTimer = 0, mouseBtn = null;

  /* ---- touchpad mode: the phone screen works like a laptop touchpad ---- */
  let mode = localStorage.getItem("pakhi.rmmode") === "pad" ? "pad" : "touch";
  let pad = null, pos = null, padAt = 0;
  const clamp01 = (v) => +Math.min(1, Math.max(0, v)).toFixed(4);
  const padPos = () => pos || cur || { x: 0.5, y: 0.5 };
  function showCursorAt(n) {
    const { w, h } = dims();
    cursorEl.hidden = false;
    cursorEl.style.transform = `translate(${panX + n.x * w}px, ${panY + n.y * h}px)`;
  }
  function setMode(m) {
    mode = m; localStorage.setItem("pakhi.rmmode", m);
    $("#rmMode").textContent = m === "pad" ? "Touchpad" : "Touch";
    stage.classList.toggle("pad", m === "pad");
    padEl.hidden = m !== "pad" || !running;
    $("#rmBar").classList.toggle("pad", m === "pad");
    if (m === "pad" && drag) { drag = false; $$('#rmBar [data-rm="drag"]').forEach((x) => x.classList.remove("on")); }
  }
  function padDown(p) {
    if (performance.now() - padAt > 1500) pos = cur || pos;  // follow the real cursor when idle
    if (pts.size === 1) {
      pad = { kind: "one", start: p, last: p, t0: performance.now(), moved: false, held: false };
      clearTimeout(pressTimer);
      pressTimer = setTimeout(() => {
        if (pad && pad.kind === "one" && !pad.moved) {
          pad.held = true; sendEv({ t: "down", ...padPos() });
          if (navigator.vibrate) navigator.vibrate(25);
          info("Dragging: move your finger, lift to drop", 1500);
        }
      }, 450);
    } else if (pts.size === 2) {
      clearTimeout(pressTimer);
      if (pad && pad.held) sendEv({ t: "up", ...padPos() });
      const [a, b] = [...pts.values()];
      pad = { kind: "two", mid: mid(a, b), d0: dist(a, b), z0: zoom, t0: performance.now(), moved: false, acc: 0, pinch: false };
    }
  }
  function padMove(p) {
    if (pad.kind === "one") {
      const dx = p.x - pad.last.x, dy = p.y - pad.last.y;
      if (!pad.moved && dist(p, pad.start) > 6) { pad.moved = true; if (!pad.held) clearTimeout(pressTimer); }
      if (pad.moved) {
        const { w, h } = dims(), speed = Math.hypot(dx, dy);
        const gain = (1.3 + Math.min(speed / 10, 2.4)) / Math.max(zoom, 1);  // faster flicks go further
        const c = padPos();
        pos = { x: clamp01(c.x + (dx * gain) / w), y: clamp01(c.y + (dy * gain) / h) };
        padAt = performance.now();
        sendEv({ t: "move", ...pos }); showCursorAt(pos);
      }
    } else if (pad.kind === "two" && pts.size >= 2) {
      const [a, b] = [...pts.values()], m = mid(a, b), ratio = dist(a, b) / pad.d0;
      if (pad.pinch || Math.abs(ratio - 1) > 0.15) {
        pad.pinch = true; pad.moved = true; zoomAt(pad.z0 * ratio, m.x, m.y);
      } else {
        pad.acc += m.y - pad.mid.y;
        if (Math.abs(pad.acc) > 4) pad.moved = true;
        while (Math.abs(pad.acc) >= 30) { sendEv({ t: "scroll", dy: pad.acc > 0 ? -120 : 120, ...padPos() }); pad.acc -= 30 * Math.sign(pad.acc); }
      }
      pad.mid = m;
    }
    pad.last = p;
  }
  function padEnd(e) {
    clearTimeout(pressTimer);
    if (!pad) return;
    const quick = performance.now() - pad.t0 < 350;
    if (pad.kind === "one") {
      if (pad.held) sendEv({ t: "up", ...padPos() });
      else if (!pad.moved && quick && e.type === "pointerup") { sendEv({ t: "click", ...padPos() }); showCursorAt(padPos()); }
    } else if (pad.kind === "two" && !pad.moved && quick) {
      sendEv({ t: "click", b: "right", ...padPos() });
      if (navigator.vibrate) navigator.vibrate(15);
    }
    pad = pts.size ? { kind: "done" } : null;
  }
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const mid = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
  const BTN = ["left", "middle", "right"];

  stage.addEventListener("contextmenu", (e) => e.preventDefault());
  stage.addEventListener("pointerdown", (e) => {
    if (!running || !iw) return;
    const p = local(e);
    stage.setPointerCapture(e.pointerId);
    if (e.pointerType === "mouse") {
      if (!inside(p)) return;
      mouseBtn = BTN[e.button] || "left";
      sendEv({ t: "down", b: mouseBtn, ...norm(p) });
      return;
    }
    pts.set(e.pointerId, p);
    if (mode === "pad") { padDown(p); return; }
    if (pts.size === 1) {
      g = { kind: drag ? "drag" : "tap", start: p, last: p, moved: false, acc: 0 };
      clearTimeout(pressTimer);
      if (drag) { if (inside(p)) sendEv({ t: "down", ...norm(p) }); return; }
      pressTimer = setTimeout(() => {
        if (g && g.kind === "tap" && !g.moved && inside(p)) {
          g.kind = "done"; sendEv({ t: "click", b: "right", ...norm(p) }); ripple(p, true);
          if (navigator.vibrate) navigator.vibrate(25);
        }
      }, 550);
    } else if (pts.size === 2) {
      clearTimeout(pressTimer);
      if (g && g.kind === "drag") sendEv({ t: "up", ...norm(g.last) });
      const [a, b] = [...pts.values()];
      g = { kind: "two", d0: dist(a, b), z0: zoom, mid: mid(a, b), pinch: false, acc: 0 };
    }
  });
  stage.addEventListener("pointermove", (e) => {
    if (!running || !iw) return;
    const p = local(e);
    if (e.pointerType === "mouse") { if (inside(p)) sendEv({ t: "move", ...norm(p) }); return; }
    if (mode === "pad") {
      if (!pts.has(e.pointerId) || !pad || pad.kind === "done") return;
      pts.set(e.pointerId, p); padMove(p); return;
    }
    if (!pts.has(e.pointerId) || !g) return;
    pts.set(e.pointerId, p);
    if (g.kind === "tap" && dist(p, g.start) > 10) { g.moved = true; clearTimeout(pressTimer); g.kind = zoom > 1.01 ? "pan" : "scroll"; }
    if (g.kind === "pan") { panX += p.x - g.last.x; panY += p.y - g.last.y; clampPan(); apply(); }
    else if (g.kind === "scroll") {
      g.acc += p.y - g.last.y;
      while (Math.abs(g.acc) >= 36) { sendEv({ t: "scroll", dy: g.acc > 0 ? -120 : 120, ...norm(g.start) }); g.acc -= 36 * Math.sign(g.acc); }
    } else if (g.kind === "drag") { sendEv({ t: "move", ...norm(p) }); }
    else if (g.kind === "two" && pts.size >= 2) {
      const [a, b] = [...pts.values()], m = mid(a, b), ratio = dist(a, b) / g.d0;
      if (g.pinch || Math.abs(ratio - 1) > 0.1) {
        g.pinch = true; zoomAt(g.z0 * ratio, m.x, m.y);
        panX += m.x - g.mid.x; panY += m.y - g.mid.y; clampPan(); apply();
      } else {
        g.acc += m.y - g.mid.y;
        while (Math.abs(g.acc) >= 36) { sendEv({ t: "scroll", dy: g.acc > 0 ? -120 : 120, ...norm(m) }); g.acc -= 36 * Math.sign(g.acc); }
      }
      g.mid = m;
    }
    if (g) g.last = p;
  });
  function pointerEnd(e) {
    if (e.pointerType === "mouse") {
      if (mouseBtn) { sendEv({ t: "up", b: mouseBtn, ...norm(local(e)) }); mouseBtn = null; }
      return;
    }
    pts.delete(e.pointerId); clearTimeout(pressTimer);
    if (mode === "pad") { padEnd(e); return; }
    if (!g) return;
    if (g.kind === "tap" && !g.moved && e.type === "pointerup" && inside(g.start)) { sendEv({ t: "click", ...norm(g.start) }); ripple(g.start); }
    if (g.kind === "drag") sendEv({ t: "up", ...norm(g.last) });
    g = pts.size ? { kind: "done" } : null;
  }
  stage.addEventListener("pointerup", pointerEnd);
  stage.addEventListener("pointercancel", pointerEnd);
  stage.addEventListener("wheel", (e) => {
    if (!running || !iw) return;
    e.preventDefault();
    const p = local(e);
    if (e.ctrlKey) { zoomAt(zoom * (e.deltaY < 0 ? 1.15 : 1 / 1.15), p.x, p.y); return; }
    if (e.deltaY) sendEv({ t: "scroll", dy: e.deltaY > 0 ? 120 : -120, ...norm(p) });
    if (e.deltaX) sendEv({ t: "scroll", dx: e.deltaX > 0 ? 120 : -120, ...norm(p) });
  }, { passive: false });

  /* ---- keyboard: the PC keyboard (desktop) or the phone keyboard (hidden box) ---- */
  const KEYMAP = { Enter: "enter", Backspace: "backspace", Tab: "tab", Escape: "esc", ArrowLeft: "left", ArrowRight: "right",
    ArrowUp: "up", ArrowDown: "down", Delete: "delete", Home: "home", End: "end", PageUp: "pageup", PageDown: "pagedown",
    Insert: "insert", Meta: "win", OS: "win" };
  for (let i = 1; i <= 12; i++) KEYMAP[`F${i}`] = `f${i}`;
  document.addEventListener("keydown", (e) => {
    if (!running || state.tab !== "remote" || e.isComposing || e.keyCode === 229) return;
    const el = document.activeElement;
    if (el && el !== keysEl && el !== document.body && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) return;
    if (["Control", "Alt", "Shift"].includes(e.key)) return;
    const mods = [e.ctrlKey && "ctrl", e.altKey && "alt", e.shiftKey && "shift", e.metaKey && "win"].filter(Boolean);
    const named = KEYMAP[e.key];
    if (named) { e.preventDefault(); sendEv({ t: "key", k: named, mods }); return; }
    if ((e.ctrlKey || e.altKey || e.metaKey) && /^[a-z0-9]$/i.test(e.key)) { e.preventDefault(); sendEv({ t: "key", k: e.key.toLowerCase(), mods }); return; }
    if (el !== keysEl && e.key.length === 1) { e.preventDefault(); sendEv({ t: "text", s: e.key }); }
  });
  function resetKeys() { if (!composing) { keysEl.value = SENT; lastVal = SENT; } }
  keysEl.addEventListener("compositionstart", () => { composing = true; });
  keysEl.addEventListener("compositionend", () => { composing = false; setTimeout(() => { if (keysEl.value.length > 40) resetKeys(); }, 0); });
  keysEl.addEventListener("input", () => {
    const v = keysEl.value;
    let i = 0;
    while (i < v.length && i < lastVal.length && v[i] === lastVal[i]) i++;
    for (let k = 0; k < lastVal.length - i; k++) sendEv({ t: "key", k: "backspace" });
    if (v.length > i) sendEv({ t: "text", s: v.slice(i) });
    lastVal = v;
    if (!v.length || (!composing && v.length > 40)) resetKeys();
  });
  keysEl.addEventListener("blur", () => { composing = false; });

  /* ---- the dedicated touchpad under the screen ---- */
  (() => {
    const surf = $("#rmPadSurface"), strip = $("#rmPadScroll"), L = $("#rmPadL"), R = $("#rmPadR");
    const touches = new Map(); let pg = null, hold = 0;
    const at = (e) => { const r = surf.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    function nudge(dx, dy) {
      const W = surf.clientWidth || 300, speed = Math.hypot(dx, dy);
      const gain = 0.75 * (1 + Math.min(speed / 7, 3));  // faster flicks go further
      const aspect = iw && ih ? iw / ih : 16 / 9;
      const c = padPos();
      pos = { x: clamp01(c.x + (dx / W) * gain), y: clamp01(c.y + (dy / W) * gain * aspect) };
      padAt = performance.now();
      sendEv({ t: "move", ...pos }); showCursorAt(pos);
    }
    surf.addEventListener("contextmenu", (e) => e.preventDefault());
    surf.addEventListener("pointerdown", (e) => {
      if (!running) return;
      surf.setPointerCapture(e.pointerId);
      touches.set(e.pointerId, at(e));
      if (performance.now() - padAt > 1500) pos = cur || pos;
      clearTimeout(hold);
      if (touches.size === 1) {
        pg = { kind: "one", start: at(e), last: at(e), t0: performance.now(), moved: false, held: false };
        hold = setTimeout(() => {
          if (pg && pg.kind === "one" && !pg.moved) {
            pg.held = true; sendEv({ t: "down", ...padPos() });
            if (navigator.vibrate) navigator.vibrate(25);
          }
        }, 450);
      } else if (touches.size === 2) {
        if (pg && pg.held) sendEv({ t: "up", ...padPos() });
        const [a, b] = [...touches.values()];
        pg = { kind: "two", mid: mid(a, b), t0: performance.now(), moved: false, acc: 0 };
      }
    });
    surf.addEventListener("pointermove", (e) => {
      if (!touches.has(e.pointerId) || !pg) return;
      const p = at(e); touches.set(e.pointerId, p);
      if (pg.kind === "one") {
        if (!pg.moved && dist(p, pg.start) > 5) { pg.moved = true; if (!pg.held) clearTimeout(hold); }
        if (pg.moved) nudge(p.x - pg.last.x, p.y - pg.last.y);
        pg.last = p;
      } else if (pg.kind === "two" && touches.size >= 2) {
        const [a, b] = [...touches.values()], m = mid(a, b);
        pg.acc += m.y - pg.mid.y; pg.mid = m;
        if (Math.abs(pg.acc) > 4) pg.moved = true;
        while (Math.abs(pg.acc) >= 26) { sendEv({ t: "scroll", dy: pg.acc > 0 ? -120 : 120, ...padPos() }); pg.acc -= 26 * Math.sign(pg.acc); }
      }
    });
    function end(e) {
      touches.delete(e.pointerId); clearTimeout(hold);
      if (!pg) return;
      const quick = performance.now() - pg.t0 < 300;
      if (pg.kind === "one") {
        if (pg.held) sendEv({ t: "up", ...padPos() });
        else if (!pg.moved && quick && e.type === "pointerup") { sendEv({ t: "click", ...padPos() }); showCursorAt(padPos()); }
      } else if (pg.kind === "two" && !pg.moved && quick) {
        sendEv({ t: "click", b: "right", ...padPos() });
        if (navigator.vibrate) navigator.vibrate(15);
      }
      pg = touches.size ? { kind: "done" } : null;
    }
    surf.addEventListener("pointerup", end);
    surf.addEventListener("pointercancel", end);
    let sy = null, sacc = 0;
    strip.addEventListener("pointerdown", (e) => { strip.setPointerCapture(e.pointerId); sy = e.clientY; sacc = 0; });
    strip.addEventListener("pointermove", (e) => {
      if (sy == null) return;
      sacc += e.clientY - sy; sy = e.clientY;
      while (Math.abs(sacc) >= 22) { sendEv({ t: "scroll", dy: sacc > 0 ? -120 : 120, ...padPos() }); sacc -= 22 * Math.sign(sacc); }
    });
    const stripEnd = () => { sy = null; };
    strip.addEventListener("pointerup", stripEnd); strip.addEventListener("pointercancel", stripEnd);
    // L works like a real button: hold it and slide on the pad to drag
    L.addEventListener("pointerdown", (e) => { e.preventDefault(); L.setPointerCapture(e.pointerId); L.classList.add("on"); sendEv({ t: "down", ...padPos() }); });
    const lUp = () => { if (L.classList.contains("on")) { L.classList.remove("on"); sendEv({ t: "up", ...padPos() }); } };
    L.addEventListener("pointerup", lUp); L.addEventListener("pointercancel", lUp);
    R.addEventListener("click", () => sendEv({ t: "click", b: "right", ...padPos() }));
  })();

  /* ---- the PC's sound on the phone ---- */
  const snd = { on: false, ctx: null, abort: null, dec: null, audio: null, next: 0 };
  const soundIsOn = () => snd.on;
  function soundButton() { $("#rmSound").classList.toggle("on", snd.on); }
  async function opusOk() {
    if (!("AudioDecoder" in window)) return false;
    try { return (await AudioDecoder.isConfigSupported({ codec: "opus", sampleRate: 48000, numberOfChannels: 2 })).supported; }
    catch { return false; }
  }
  async function soundOn() {
    if (!sid || snd.on) return;
    const st = await api("/api/remote/status").catch(() => ({}));
    if (st.sound === false) { info(tr("rm.sound_none"), 5000); return; }
    snd.on = true; soundButton(); info(tr("rm.sound_on"), 2000);
    if (await opusOk()) playOpus(); else playMp3();
  }
  function soundOff() {
    if (!snd.on) return;
    snd.on = false; soundButton();
    if (snd.abort) snd.abort.abort();
    try { if (snd.dec && snd.dec.state !== "closed") snd.dec.close(); } catch {}
    if (snd.ctx) snd.ctx.close().catch(() => {});
    if (snd.audio) { snd.audio.pause(); snd.audio.removeAttribute("src"); snd.audio.load(); }
    Object.assign(snd, { ctx: null, abort: null, dec: null, audio: null });
  }
  function playMp3() {
    snd.audio = new Audio(`/api/remote/audio?${qs({ sid, fmt: "mp3" })}`);
    snd.audio.play().catch((e) => { info(e.message, 4000); soundOff(); });
  }
  async function playOpus() {
    const ctx = snd.ctx = new AudioContext({ sampleRate: 48000, latencyHint: "interactive" });
    const ac = snd.abort = new AbortController();
    const dec = snd.dec = new AudioDecoder({
      output: (ad) => {
        if (!snd.on || ctx.state === "closed") { ad.close(); return; }
        const n = ad.numberOfFrames, ch = ad.numberOfChannels, buf = ctx.createBuffer(ch, n, ad.sampleRate);
        for (let c = 0; c < ch; c++) { const tmp = new Float32Array(n); ad.copyTo(tmp, { planeIndex: c, format: "f32-planar" }); buf.copyToChannel(tmp, c); }
        ad.close();
        const now = ctx.currentTime;
        if (snd.next < now + 0.03 || snd.next > now + 0.45) snd.next = now + 0.12;  // keep the delay short
        const src = ctx.createBufferSource(); src.buffer = buf; src.connect(ctx.destination); src.start(snd.next);
        snd.next += buf.duration;
      },
      error: () => {},
    });
    dec.configure({ codec: "opus", sampleRate: 48000, numberOfChannels: 2 });
    let res;
    try { res = await fetch(`/api/remote/audio?${qs({ sid, fmt: "opus" })}`, { signal: ac.signal, credentials: "same-origin" }); }
    catch { soundOff(); return; }
    if (!res.ok || !res.body) { info(tr("rm.sound_none"), 5000); soundOff(); return; }
    const reader = res.body.getReader();
    let buf = new Uint8Array(0), packets = 0, ts = 0, part = [];
    try {
      for (;;) {
        const { value, done } = await reader.read();
        if (done || !snd.on) break;
        const joined = new Uint8Array(buf.length + value.length); joined.set(buf); joined.set(value, buf.length); buf = joined;
        // Ogg pages: "OggS", 27-byte header, segment table, then the packets
        let off = 0;
        while (buf.length - off >= 27) {
          if (buf[off] !== 0x4f || buf[off + 1] !== 0x67 || buf[off + 2] !== 0x67 || buf[off + 3] !== 0x53) { off++; continue; }
          const nseg = buf[off + 26];
          if (buf.length - off < 27 + nseg) break;
          let body = 0; for (let i = 0; i < nseg; i++) body += buf[off + 27 + i];
          if (buf.length - off < 27 + nseg + body) break;
          let p = off + 27 + nseg;
          for (let i = 0; i < nseg; i++) {
            const len = buf[off + 27 + i];
            part.push(buf.slice(p, p + len)); p += len;
            if (len < 255) {
              const size = part.reduce((a, b) => a + b.length, 0), pkt = new Uint8Array(size);
              let o = 0; for (const b of part) { pkt.set(b, o); o += b.length; }
              part = [];
              if (++packets > 2 && dec.state === "configured") {  // the first two are the Opus header and tags
                dec.decode(new EncodedAudioChunk({ type: "key", timestamp: ts, data: pkt })); ts += 20000;
              }
            }
          }
          off = p;
        }
        buf = buf.slice(off);
      }
    } catch {}
    if (snd.on && snd.abort === ac) { soundOff(); }
  }

  /* ---- copy and paste between the phone and the PC ---- */
  async function phoneClipboard() {
    if (NATIVE && NATIVE.clipboardText) return NATIVE.clipboardText() || "";
    try { return await navigator.clipboard.readText(); } catch { return prompt(tr("rm.clip_ask")) || ""; }
  }
  async function pasteToPc() {
    if (!sid) return;
    const text = await phoneClipboard();
    if (!text) { info(tr("rm.clip_empty"), 3500); return; }
    try { await api("/api/remote/clipboard", { method: "POST", body: { sid, text, paste: true } }); info(tr("rm.pasted"), 2000); }
    catch (e) { info(e.message, 4000); }
  }
  async function copyFromPc() {
    if (!sid) return;
    let text = "";
    try { text = (await api(`/api/remote/clipboard?${qs({ sid, copy: true })}`)).text || ""; }
    catch (e) { info(e.message, 4000); return; }
    if (!text) { info(tr("rm.pc_clip_empty"), 3500); return; }
    let ok = false;
    if (NATIVE && NATIVE.setClipboard) { NATIVE.setClipboard(text); ok = true; }
    else { try { await navigator.clipboard.writeText(text); ok = true; } catch {} }
    if (!ok) { prompt(tr("rm.copy"), text); return; }
    info(tr("rm.copied", { text: text.length > 40 ? text.slice(0, 40) + "…" : text }), 3000);
  }

  /* ---- files between the phone and the PC ---- */
  const FILES = (() => {
    const dlg = $("#rmFiles"), list = $("#rmFilesList"), pathEl = $("#rmFilesPath"), upBtn = $("#rmFilesUp"), note = $("#rmFilesNote");
    let here = "", parent = null;
    const size = (n) => n == null ? "" : n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(0)} KB` : n < 1073741824 ? `${(n / 1048576).toFixed(1)} MB` : `${(n / 1073741824).toFixed(2)} GB`;
    async function go(path) {
      let r;
      try { r = await api(`/api/remote/files?${qs({ path })}`); } catch (e) { toast(e.message, "", "warn"); return; }
      here = r.path; parent = r.parent;
      pathEl.textContent = here || tr("rm.places");
      upBtn.disabled = !here;
      list.replaceChildren(...(r.items.length ? r.items.map((it) => h("li", {},
        it.dir
          ? h("button", { class: "rm-file dir", onclick: () => go(it.path) }, h("span", { class: "nm" }, it.name))
          : h("a", { class: "rm-file", href: `/api/remote/download?${qs({ path: it.path })}`, download: it.name,
              onclick: () => toast(tr("rm.downloading", { name: it.name })) },
            h("span", { class: "nm" }, it.name), h("span", { class: "sz" }, size(it.size)))))
        : [h("li", { class: "muted small" }, tr("rm.empty"))]));
    }
    function send(file) {
      return new Promise((resolve) => {
        const x = new XMLHttpRequest();
        x.open("POST", `/api/remote/upload?${qs({ name: file.name })}`);
        x.setRequestHeader("X-Requested-With", "pakhi");
        x.upload.onprogress = (e) => { if (e.lengthComputable) note.textContent = tr("rm.sending", { name: file.name, p: Math.round(100 * e.loaded / e.total) }); };
        x.onload = () => {
          let msg = tr("rm.sent", { name: file.name });
          if (x.status >= 400) { try { msg = JSON.parse(x.responseText).detail; } catch { msg = x.statusText; } }
          note.textContent = msg; resolve();
        };
        x.onerror = () => { note.textContent = "Network error"; resolve(); };
        x.send(file);
      });
    }
    $("#rmFilesPick").addEventListener("change", async (e) => {
      for (const f of [...e.target.files]) await send(f);
      e.target.value = "";
      go(here);
    });
    upBtn.addEventListener("click", () => go(parent || ""));
    $("#rmFilesClose").addEventListener("click", () => dlg.close());
    return { open: () => { dlg.showModal(); go(here); } };
  })();

  /* ---- buttons ---- */
  bar.addEventListener("mousedown", (e) => { if (e.target.closest("button") && !e.target.closest("[data-rk=kbd]")) e.preventDefault(); });
  bar.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const { W, H } = dims();
    if (b.dataset.rk === "kbd") { resetKeys(); keysEl.focus(); return; }
    if (b.dataset.rk) { const parts = b.dataset.rk.split("+"); const k = parts.pop(); sendEv({ t: "key", k, mods: parts }); return; }
    switch (b.dataset.rm) {
      case "mode": setMode(mode === "pad" ? "touch" : "pad"); info(mode === "pad"
        ? "Touchpad: slide to move · tap = click · two-finger tap = right-click · two fingers = scroll · hold then move = drag"
        : "Touch: tap where you want to click · hold = right-click · drag = scroll", 4500); break;
      case "lclick": sendEv({ t: "click", ...padPos() }); break;
      case "rclick": sendEv({ t: "click", b: "right", ...padPos() }); break;
      case "drag": drag = !drag; b.classList.toggle("on", drag); info(tr(drag ? "rm.drag_on" : "rm.drag_off"), 2500); break;
      case "zoomin": zoomAt(zoom * 1.5, W / 2, H / 2); break;
      case "zoomout": zoomAt(zoom / 1.5, W / 2, H / 2); break;
      case "fit": layout(true); break;
      case "full": document.body.classList.toggle("rm-full"); requestAnimationFrame(() => layout(false)); break;
      case "sound": (soundIsOn() ? soundOff() : soundOn()); break;
      case "paste": pasteToPc(); break;
      case "copy": copyFromPc(); break;
      case "files": FILES.open(); break;
      case "autokbd": setAutoKbd(!autoKbd); info(tr(autoKbd ? "rm.kbd_auto" : "rm.kbd_manual"), 2500); break;
      case "arrange": ARRANGE.open(); break;
    }
  });

  /* ---- arrange the bar: which buttons show, in what order (kept on this device) ---- */
  const ARRANGE = (() => {
    const KEY = "pakhi.rmbar", dlg = $("#rmArrange"), list = $("#rmArrangeList"), fixed = bar.querySelector('[data-rm="arrange"]');
    const keyOf = (b) => b.dataset.rm ? "rm:" + b.dataset.rm : "rk:" + b.dataset.rk;
    const items = [...bar.querySelectorAll("button")].filter((b) => b !== fixed);
    const byKey = new Map(items.map((b) => [keyOf(b), b]));
    const defaults = items.map(keyOf);
    const label = (b) => (b.getAttribute("aria-label") && b.textContent.trim().length < 3 ? b.getAttribute("aria-label") : b.textContent.trim()) || b.getAttribute("aria-label") || keyOf(b);
    function load() {
      try { const v = JSON.parse(localStorage.getItem(KEY) || "{}"); return { order: Array.isArray(v.order) ? v.order : [], hidden: Array.isArray(v.hidden) ? v.hidden : [] }; }
      catch (_) { return { order: [], hidden: [] }; }
    }
    let state = load();
    function order() {
      const known = state.order.filter((k) => byKey.has(k));
      return [...known, ...defaults.filter((k) => !known.includes(k))];
    }
    function apply() {
      for (const k of order()) { const b = byKey.get(k); bar.insertBefore(b, fixed); b.classList.toggle("rm-off", state.hidden.includes(k)); }
    }
    function save() { localStorage.setItem(KEY, JSON.stringify(state)); apply(); }
    function draw() {
      const keys = order();
      list.replaceChildren(...keys.map((k, i) => {
        const li = document.createElement("li");
        const box = document.createElement("label");
        const cb = document.createElement("input"); cb.type = "checkbox"; cb.checked = !state.hidden.includes(k);
        cb.addEventListener("change", () => { state.hidden = cb.checked ? state.hidden.filter((x) => x !== k) : [...state.hidden, k]; save(); });
        const name = document.createElement("span"); name.textContent = label(byKey.get(k));
        box.append(cb, name);
        const move = (d) => { const o = order(); const j = i + d; if (j < 0 || j >= o.length) return; [o[i], o[j]] = [o[j], o[i]]; state.order = o; save(); draw(); };
        const up = document.createElement("button"); up.type = "button"; up.className = "rm-arrange-move up"; up.disabled = i === 0;
        up.setAttribute("aria-label", tr("rm.up_item") + ": " + name.textContent); up.addEventListener("click", () => move(-1));
        const down = document.createElement("button"); down.type = "button"; down.className = "rm-arrange-move down"; down.disabled = i === keys.length - 1;
        down.setAttribute("aria-label", tr("rm.down_item") + ": " + name.textContent); down.addEventListener("click", () => move(1));
        li.append(box, up, down);
        return li;
      }));
    }
    $("#rmArrangeDone").addEventListener("click", () => dlg.close());
    $("#rmArrangeReset").addEventListener("click", () => { state = { order: [], hidden: [] }; localStorage.removeItem(KEY); apply(); draw(); });
    apply();
    return { open: () => { draw(); dlg.showModal(); } };
  })();
  const toggle = () => (running ? stop() : start());
  toggleEl.addEventListener("click", toggle);
  $("#rmStartBig").addEventListener("click", start);
  qualityEl.addEventListener("change", () => localStorage.setItem("pakhi.rmq", qualityEl.value));
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") stop(); });
  window.addEventListener("pagehide", () => stop());

  setMode(mode);
  setAutoKbd(autoKbd);
  return { start, stop, layout, running: () => running };
})();

/* ---------- camera: Pakhi's eyes ---------- */
const CAM = window.CAM = (() => {
  const img = $("#camImg"), msg = $("#camMsg"), setupEl = $("#camSetup"), mainEl = $("#camMain");
  let info = null, hd = localStorage.getItem("pakhi.camhd") === "1", retry = 0, isOpen = false;
  const say = (text) => { msg.textContent = text || ""; msg.hidden = !text; };

  async function load() {
    try { info = await api("/api/camera"); } catch (e) { say(e.message); return; }
    const ready = info.configured;
    setupEl.hidden = ready; mainEl.hidden = !ready;
    $("#camHd").hidden = $("#camShot").hidden = !ready;
    $("#camIp").value = info.ip || ""; $("#camUser").value = info.user || ""; $("#camUrl").value = info.url || "";
    $("#camPw").value = "";
    $("#camPw").placeholder = info.password_set ? tr("cam.password_set") : "";
    const m = info.motion;
    $("#camMotion").checked = m.on; $("#camSens").value = m.sensitivity; $("#camAway").checked = m.away_only; $("#camDescribe").checked = m.describe;
    renderEvents(info.events || []);
    if (ready && isOpen) live();
  }
  let shown = false, watchdog = 0;
  function live() {
    clearTimeout(retry); clearInterval(watchdog);
    say(tr("cam.connecting")); shown = false;
    img.src = `/api/camera/live?${qs({ hd: hd ? 1 : 0, t: Date.now() })}`;
    watchdog = setInterval(async () => {  // no picture yet: say why (wrong code, closed port...)
      if (shown || !isOpen) { clearInterval(watchdog); return; }
      const st = await api("/api/camera").catch(() => null);
      if (st && st.status && st.status.live) { shown = true; say(""); return; }
      if (st && st.status && st.status.error && !shown) say(st.status.error);
    }, 4000);
  }
  function stopLive() { clearTimeout(retry); clearInterval(watchdog); img.removeAttribute("src"); }
  img.addEventListener("load", () => { shown = true; say(""); });
  img.addEventListener("error", async () => {
    if (!isOpen || !img.getAttribute("src")) return;
    const st = await api("/api/camera").catch(() => null);
    say((st && st.status && st.status.error) || tr("cam.connecting"));
    retry = setTimeout(() => { if (isOpen) live(); }, 5000);
  });

  function renderEvents(list) {
    const box = $("#camEvents");
    if (!list.length) { box.replaceChildren(h("p", { class: "muted small" }, tr("cam.no_events"))); return; }
    box.replaceChildren(...list.map((e) => h("figure", { class: "cam-event" },
      h("img", { src: e.image, alt: e.text || "Movement", loading: "lazy", onclick: () => lightbox(e.image) }),
      h("figcaption", {}, h("time", { datetime: e.time }, ago(e.time)), e.text ? h("span", {}, e.text) : null))));
  }

  /* turning: hold an arrow to keep turning, let go to stop */
  let held = null, again = 0;
  const move = (dir, seconds = 3) => api("/api/camera/move", { method: "POST", body: { dir, seconds } })
    .catch((e) => toast(tr("cam.ptz_fail"), e.message, "warn"));
  $("#camPtz").addEventListener("pointerdown", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    e.preventDefault(); b.setPointerCapture(e.pointerId);
    const dir = b.dataset.dir;
    if (dir === "home") { move("home", 0); return; }
    held = dir; b.classList.add("on"); move(dir);
    again = setInterval(() => { if (held) move(held); }, 2000);
  });
  const release = (e) => {
    const b = e.target.closest("button"); if (b) b.classList.remove("on");
    if (!held) return;
    held = null; clearInterval(again); move("stop", 0);
  };
  ["pointerup", "pointercancel", "lostpointercapture"].forEach((ev) => $("#camPtz").addEventListener(ev, release));

  $("#camHd").addEventListener("click", () => {
    hd = !hd; localStorage.setItem("pakhi.camhd", hd ? "1" : "0");
    $("#camHd").setAttribute("aria-pressed", String(hd)); $("#camHd").classList.toggle("on", hd); live();
  });
  $("#camShot").addEventListener("click", () => {
    const a = h("a", { href: `/api/camera/snapshot?${qs({ hd: 1, t: Date.now() })}`, download: `camera-${Date.now()}.jpg` });
    document.body.append(a); a.click(); a.remove();
  });
  $("#camAsk").addEventListener("submit", async (e) => {
    e.preventDefault();
    const q = $("#camQ").value.trim(), out = $("#camAnswer");
    out.hidden = false; out.replaceChildren(h("p", { class: "muted" }, tr("cam.looking")));
    try {
      const r = await api("/api/camera/look", { method: "POST", body: { question: q } });
      out.replaceChildren(h("img", { src: r.image, alt: "What Pakhi looked at", onclick: () => lightbox(r.image) }), h("p", {}, r.text));
    } catch (err) { out.replaceChildren(h("p", { class: "warn-text" }, err.message)); }
  });

  const saveMotion = () => api("/api/camera/settings", { method: "PUT", body: { motion: {
    on: $("#camMotion").checked, sensitivity: $("#camSens").value, away_only: $("#camAway").checked, describe: $("#camDescribe").checked } } })
    .catch((e) => toast(e.message, "", "warn"));
  ["camMotion", "camSens", "camAway", "camDescribe"].forEach((id) => $(`#${id}`).addEventListener("change", saveMotion));

  $("#camFind").addEventListener("click", async () => {
    const note = $("#camFindNote"), box = $("#camFound"), btn = $("#camFind");
    btn.disabled = true; note.textContent = tr("cam.finding"); box.replaceChildren();
    try {
      const found = await api("/api/camera/discover", { method: "POST", body: {} });
      note.textContent = tr(found.length ? "cam.found_some" : "cam.found_none");
      box.replaceChildren(...found.map((c) => h("button", { class: "btn", type: "button", onclick: () => { $("#camIp").value = c.ip; $("#camPw").focus(); } },
        `${c.ip}  ${c.what}`)));
    } catch (e) { note.textContent = e.message; }
    btn.disabled = false;
  });
  $("#camForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const out = $("#camFormMsg"), body = { ip: $("#camIp").value.trim(), user: $("#camUser").value.trim() || "admin", url: $("#camUrl").value.trim() };
    if ($("#camPw").value) body.password = $("#camPw").value;
    out.className = "small"; out.textContent = tr("cam.saving");
    try {
      await api("/api/camera/settings", { method: "PUT", body });
      $("#camPw").value = "";
      await api("/api/camera/test", { method: "POST", body: {} });
      out.textContent = tr("cam.ok");
      await load();
    } catch (err) { out.className = "small warn-text"; out.textContent = err.message; }
  });
  $("#camChange").addEventListener("click", () => { stopLive(); setupEl.hidden = false; mainEl.hidden = true; });

  $("#camHd").setAttribute("aria-pressed", String(hd)); $("#camHd").classList.toggle("on", hd);
  return {
    open() { isOpen = true; load(); },
    close() { isOpen = false; stopLive(); },
    event(d) {
      if (!isOpen || !info) return;
      api("/api/camera").then((r) => renderEvents(r.events || [])).catch(() => {});
    },
  };
})();

/* ---------- AI model menu: Auto picks per job; the rest stay in the background ---------- */
async function loadModels(tries = 3) {
  const sel = $("#modelSelect");
  const r = await api("/api/ai/models").catch(() => null);
  sel.hidden = !r;
  if (!r) { if (tries > 1) setTimeout(() => loadModels(tries - 1), 4000); return; }
  sel.replaceChildren(...r.models.map((m) => h("option", { value: m.id, title: m.note }, m.label)));
  sel.value = r.choice;
  if (sel.value !== r.choice) sel.value = "auto";
}
$("#modelSelect").addEventListener("change", (e) =>
  api("/api/ai/model", { method: "PUT", body: { model: e.target.value } }).catch((err) => toast("Model not changed", err.message, "warn")));

/* ---------- Outreach ---------- */
const STAGES = [["found", "Found", "#8f8a80"], ["queued", "Email written", "#c9b37a"], ["emailed", "Emailed", "#e9c34b"],
  ["followed_up", "Followed up", "#e0a84a"], ["replied", "Replied", "#9fd3b2"], ["interested", "Interested", "#74c493"]];
const SETUP = {
  brain: ["Add your Gemini key", "GEMINI_API_KEY in .env. It searches Google for clients and writes the emails."],
  email: ["Add your business email for sending", "SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD and SMTP_FROM in .env."],
  inbox: ["Let Pakhi read replies", "IMAP_HOST, IMAP_USER and IMAP_PASSWORD in .env (same mailbox)."],
  admin: ["Say where to tell you about interested clients", "ADMIN_EMAIL in .env."],
  facebook: ["Connect your Facebook page", "FB_PAGE_TOKEN in .env. Steps: README, section \"Client outreach\"."],
  profile: ["Describe your business", "Fill in \"Your business\" below, or connect Facebook and Pakhi fills it in."],
};
const ago2 = (iso) => (iso ? ago(iso) : "");
let outTimer = 0;
function outreachChanged() {
  clearTimeout(outTimer);
  outTimer = setTimeout(() => {
    if (state.tab === "outreach") loadOutreach();
    else api("/api/outreach").then((o) => setDraftBadge(o.drafts)).catch(() => {});
  }, 400);
}
function setDraftBadge(n) { const b = $("#draftBadge"); b.hidden = !n; b.textContent = n; }

async function loadOutreach() {
  const [o, drafts, sent, acts, pf] = await Promise.all([
    api("/api/outreach"), api("/api/outreach/outbox?status=draft"), api("/api/outreach/outbox?status=sent"),
    api("/api/outreach/activity"), api("/api/portfolio")]).catch(() => []);
  if (!o) return;
  setDraftBadge(o.drafts);
  $("#autopilot").checked = o.settings.autopilot;
  $("#outNext").textContent = o.error ? `${o.next} Last problem: ${o.error}` : o.next;
  const missing = Object.entries(o.ready).filter(([, ok]) => !ok).map(([k]) => k);
  $("#outSetup").hidden = !missing.length;
  $("#outSetup").replaceChildren(h("strong", {}, "Before Pakhi can run on its own"),
    h("ul", { class: "small" }, missing.map((k) => h("li", {}, h("span", {}, SETUP[k][0]), h("br"), h("span", { class: "muted" }, SETUP[k][1])))));
  $("#outToday").textContent = `Today: ${o.today.sent} of ${o.today.limit} emails sent, ${o.today.found} new leads`;
  const max = Math.max(1, ...STAGES.map(([k]) => o.counts[k] || 0));
  $("#layers").replaceChildren(...STAGES.map(([k, label, c]) => {
    const n = o.counts[k] || 0;
    const bar = h("i", {}); bar.style.width = `${(n / max) * 100}%`; bar.style.setProperty("--c", c);
    return h("div", { class: "layer" }, h("span", { class: n ? "" : "muted" }, label), h("div", { class: "bar" }, bar), h("b", {}, String(n)));
  }));
  const stopped = (o.counts.not_interested || 0) + (o.counts.unsubscribed || 0) + (o.counts.bounced || 0);
  if (stopped) $("#layers").append(h("p", { class: "muted small" }, `${stopped} said no or bounced; Pakhi won't email them again.`));

  $("#draftCount").textContent = drafts.length ? `${drafts.length}` : "";
  $("#drafts").replaceChildren(...(drafts.length ? drafts.map(renderDraft)
    : [h("p", { class: "muted" }, "Nothing needs you. Replies Pakhi can't answer safely land here.")]));
  $("#sentList").replaceChildren(...(sent.slice(0, 12).map((m) => h("li", {},
    h("div", { class: "grow" }, h("strong", {}, m.company || m.email), "  ", h("span", { class: "muted" }, m.subject)),
    h("time", {}, ago2(m.sent_at))))));
  if (!sent.length) $("#sentList").append(h("li", { class: "muted" }, "No emails sent yet."));
  $("#activity").replaceChildren(...(acts.length ? acts.slice(0, 40).map((a) => h("li", { "data-kind": a.kind },
    h("div", { class: "grow" }, a.text), h("time", {}, ago2(a.at)))) : [h("li", { class: "muted" }, "Nothing yet.")]));

  const st = pf.status || {};
  $("#pfStatus").textContent = st.ok ? `${st.page} · ${st.items} photos${st.synced ? `, updated ${ago2(st.synced)}` : ""}`
    : st.detail === "no_token" ? "Not connected" : (st.error || "Not synced yet");
  $("#pfPdf").hidden = !st.pdf;
  $("#pfGrid").replaceChildren(...(pf.items || []).slice(0, 24).map((it) => h("figure", { class: it.featured ? "star" : "" },
    h("img", { src: `/api/portfolio/image/${it.id}`, alt: it.caption.slice(0, 80), loading: "lazy" }),
    (it.title || it.caption) ? h("figcaption", {}, (it.title || it.caption).slice(0, 120)) : null,
    h("button", { title: "Don't show this to clients", onclick: async () => { await api(`/api/portfolio/${it.id}/hide`, { method: "POST" }); loadOutreach(); } }, "Hide"))));
  if (!(pf.items || []).length) $("#pfGrid").append(h("p", { class: "muted" }, "Your work from Facebook shows up here once the page is connected."));

  fillProfile(o.profile, o.settings);
}

function renderDraft(d) {
  const subj = h("input", { value: d.subject, "aria-label": "Subject" });
  const body = h("textarea", { "aria-label": "Email" }); body.value = d.body;
  const pdf = h("input", { type: "checkbox" });
  const send = h("button", { class: "btn primary", onclick: async () => {
    send.disabled = true;
    try { await api(`/api/outreach/outbox/${d.id}/send`, { method: "POST", body: { subject: subj.value, body: body.value, attach_pdf: pdf.checked } });
      toast("Sent", d.company || d.email, "ok"); loadOutreach(); }
    catch (e) { toast("Not sent", e.message, "warn"); send.disabled = false; }
  } }, "Send");
  return h("div", { class: "draft" },
    h("div", {}, h("span", { class: "who" }, d.company || d.name || d.email), "  ", h("span", { class: "muted small" }, d.email)),
    d.note ? h("div", { class: "why" }, d.note) : null, subj, body,
    h("div", { class: "acts" }, send, h("label", { class: "switch" }, pdf, h("span", {}), h("b", {}, "Attach portfolio PDF")),
      h("button", { class: "btn ghost", onclick: async () => { await api(`/api/outreach/outbox/${d.id}/skip`, { method: "POST" }); loadOutreach(); } }, "Don't send")));
}

let profileFilled = false;
function fillProfile(p, s) {
  const f = $("#profileForm");
  if (!profileFilled || !f.contains(document.activeElement)) {
    for (const el of f.elements) {
      if (!el.name) continue;
      if (el.type === "checkbox") el.checked = !!p[el.name];
      else el.value = el.name === "targets" ? (p.targets || []).join("\n") : (p[el.name] ?? "");
    }
    profileFilled = true;
  }
  $("#dailyLimit").value = s.daily_limit; $("#startHour").value = s.start_hour; $("#endHour").value = s.end_hour;
  $("#autoReply").checked = s.auto_reply;
}
$("#profileForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = e.target, body = {};
  for (const el of f.elements) {
    if (!el.name) continue;
    body[el.name] = el.type === "checkbox" ? el.checked : el.name === "targets" ? el.value.split("\n").map((x) => x.trim()).filter(Boolean) : el.value;
  }
  try { await api("/api/outreach/profile", { method: "PUT", body }); $("#profileSaved").textContent = "Saved"; setTimeout(() => ($("#profileSaved").textContent = ""), 2500); }
  catch (err) { $("#profileSaved").textContent = err.message; }
});
const saveSettings = (body) => api("/api/outreach/settings", { method: "PUT", body }).then(loadOutreach)
  .catch((e) => toast("Not saved", e.message, "warn"));
$("#autopilot").addEventListener("change", (e) => saveSettings({ autopilot: e.target.checked }));
$("#autoReply").addEventListener("change", (e) => saveSettings({ auto_reply: e.target.checked }));
for (const [id, key] of [["#dailyLimit", "daily_limit"], ["#startHour", "start_hour"], ["#endHour", "end_hour"]])
  $(id).addEventListener("change", (e) => saveSettings({ [key]: Number(e.target.value) }));
$("#huntBtn").addEventListener("click", async (e) => {
  e.target.disabled = true;
  try { await api("/api/outreach/hunt", { method: "POST" }); toast("Looking for clients", "New leads appear here as Pakhi finds them.", "ok"); }
  catch (err) { toast("Can't search yet", err.message, "warn"); }
  setTimeout(() => (e.target.disabled = false), 5000);
});
$("#pfSync").addEventListener("click", async () => {
  try { await api("/api/portfolio/sync", { method: "POST" }); toast("Updating portfolio", "Reading your Facebook page.", "ok"); }
  catch (err) { toast("Can't update yet", err.message, "warn"); }
});

async function start() {
  $("#shell").hidden = false;
  if (state.started) return;
  state.started = true;
  try {
    const past = await api("/api/chat?limit=150");
    if (!past.length) {
      renderMessage({ role: "assistant", created_at: new Date().toISOString(),
        text: tr("chat.welcome") });
    }
    past.forEach((m) => renderMessage(m));
  } catch { /* handled by api() */ }
  connect();
  heartbeat();
  setInterval(heartbeat, 30000);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") { heartbeat(); refreshPending(); } });
  refreshPending();
  api("/api/remote/status").then(renderRemoteBanner).catch(() => {});
  loadModels();
  outreachChanged();
  showTab(location.hash.slice(1) || "chat");
  if (state.speak) VS.open(false);  // voice was left on: the orb moves quietly behind the app
}

(async function boot() {
  if ("serviceWorker" in navigator && window.isSecureContext) {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  }
  try {
    const me = await api("/api/auth/me");
    state.name = me.name || "Pakhi";
    state.nameBn = me.name_bn || state.name;
    if (!localStorage.getItem("pakhi.lang") && me.lang) state.lang = me.lang;
    applyLang();
    setGlitch($("#brandName"), state.name);
    setGlitch($("#loginTitle"), state.name);
    const tagline = me.meaning || "";  // the interface is English
    $("#loginBn").textContent = tagline;
    $("#brandSub").textContent = tagline;
    $("#brandSub").title = tagline;

    document.title = `${state.name} · Command Center`;
    state.loginMode = me.login || "pin";
    state.thisPc = !!me.this_pc;
    me.authenticated ? start() : showLogin();
  } catch {
    showLogin();
    applyLang();
    $("#loginError").textContent = tr("login.offline");
  }
})();
