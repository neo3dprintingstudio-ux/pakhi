# পাখি (Pakhi)

ছোট ব্যবসার জন্য একজন AI সহকারী, যে আপনার নিজের Windows PC-তে চলে। Client খোঁজে, email লেখে, চিঠি আর caption বানায়, মনে করিয়ে দেয়, PC-র কাজে হাত লাগায়। বাংলা, Banglish আর English বোঝে।

[English version below](#pakhi-in-english)

- **[PC-র জন্য নামান](../../releases/latest)**: `Pakhi-….zip`
- **[Android ফোনের জন্য নামান](../../releases/latest)**: `Pakhi-Android-….apk` (আগে PC-রটা লাগবে)
- **[Demo দেখুন](https://neo3dprintingstudio-ux.github.io/pakhi/)**: কিছু install না করেই

## কী কী পারে

**Client আর যোগাযোগ**
- আপনার কাজ শুনে ঠিক করে কোন ধরনের ব্যবসা আপনার client হতে পারে, তারপর internet আর map থেকে খোঁজে।
- আপনার মতো একই ব্যবসার লোকদের বাদ দেয়, আর ছবি দেয় শুধু client-এর কাজের সঙ্গে মিললে।
- আপনার Gmail থেকে email আর follow-up পাঠায়। শুরুতে বন্ধ থাকে, চালু করলে দিনে 20টা পর্যন্ত (কমানো-বাড়ানো যায়)।
- কেউ উত্তর দিলে PC আর ফোনে জানায়, উত্তরের খসড়া লিখে দেয়।
- WhatsApp, Facebook আর Instagram-এর message লিখে দেয়। WhatsApp-এ আপনি অনুমতি দিলে তবে যায়, Facebook আর Instagram-এ আপনি নিজে পাঠান।

**লেখালেখি**
- চিঠি, notice আর company profile, Word ও PDF দুটোতেই।
- Reel-এর title, caption আর hashtag, আপনার video দেখে।
- Facebook page থেকে portfolio page।

**রোজকার কাজ**
- সময়মতো মনে করিয়ে দেয়, ফোনও বাজায়।
- খরচ লিখে রাখে, Excel-এ নামানো যায়।
- যা বলে রাখেন, মনে রাখে।

**PC**
- App খোলা, file খোঁজা, screenshot, PC-র অবস্থা দেখা।
- App, website, YouTube-এর ভিডিও বা app-এর ভেতরের chat, নাম বললেই খোলে। একই site একই tab-এ থাকে।
- এক কথায় কয়েকটা কাজ: "YouTube আর Gmail খোলো"।
- ফোন থেকে PC-র screen দেখা আর চালানো।
- Downloads গুছানো (চালু করলে)।

**3D printing (যাদের লাগে)**
- STL আর 3MF model ফোনেই দেখা, হাতের মুঠো দিয়ে ঘোরানো।
- Slice করা file থেকে print-এর খরচ বলা।
- Camera দিয়ে printer-এ নজর রাখা।

**কথা বলা**
- বাংলায় কথা শোনে আর বলে।
- ফোনের **PC-কে বলুন** বোতাম একবার চাপলে শুনতে থাকে, একটার পর একটা কাজ বলা যায়। "বাস" বললে থামে। PC-তে mic লাগে না।
- খোলা-বন্ধের কাজ চুপচাপ করে। কথা বলে উত্তর দিতে, অনুমতি চাইতে, বা কাজ না হলে।

## কী কী লাগবে

| জিনিস | দরকার? |
|---|---|
| Windows 10 বা 11 PC | লাগবেই |
| Internet | Install, খোঁজা, email আর online AI-এর জন্য |
| [Gemini key](https://aistudio.google.com) | না দিলেও চলে, তবে দিলে অনেক ভালো বোঝে। Free পাওয়া যায়, দিনে কতবার চলবে তার সীমা আছে |
| Gmail আর App Password | Email পাঠাতে চাইলে |
| [Ollama](https://ollama.com) আর Gemma | না দিলেও চলে। Gemini না থাকলে PC-র নিজের AI হিসেবে কাজ করে |
| Tailscale | ফোন থেকে চালাতে চাইলে |

## Install

1. Zip-টা unzip করে `Pakhi` folder-টা এমন জায়গায় রাখুন যেখান থেকে আর সরাবেন না, যেমন Documents।
2. **`Install Pakhi.bat`**-এ double-click করুন। প্রথমবার কয়েক মিনিট লাগে। Python না থাকলে নিজেই বসিয়ে নেয়।
   Windows "protected your PC" দেখালে **More info**, তারপর **Run anyway**।
3. নাম, ব্যবসা, email আর password দিন। এগুলো আপনার নিজের পাখির জন্য, কোথাও account খোলা হয় না।
4. এরপর Desktop বা Start menu-র **Pakhi** icon দিয়ে খুলুন।

## ফোনে পাখি

ফোনের app আপনার PC-র পাখির সঙ্গে কাজ করে, তাই আগে PC-তে install করুন। PC চালু থাকতে হবে।

1. PC আর ফোন, দুটোতেই [Tailscale](https://tailscale.com/download) install করে একই account দিয়ে login করুন।
2. Tailscale-এর admin page-এ **DNS** থেকে **MagicDNS** আর **HTTPS Certificates** চালু করুন।
3. PC-তে PowerShell খুলে `tailscale serve --bg 8765` চালান। একটা ঠিকানা দেখাবে, যেমন `https://my-pc.tail1234.ts.net`। `tailscale funnel` ব্যবহার করবেন না, তাতে পাখি সবার জন্য খুলে যাবে।
4. Android ফোনে (7 বা নতুন) [এই page](../../releases/latest) থেকে `Pakhi-Android-….apk` নামিয়ে install করুন। ফোন জিজ্ঞেস করলে "install unknown apps" allow করুন।
5. App খুলে ৩ নম্বরের ঠিকানাটা লিখুন, তারপর একই email আর password দিয়ে login করুন।

### Tailscale কেন লাগে

আপনার PC-র internet-এ কোনো খোলা ঠিকানা নেই, আর না থাকাই নিরাপদ। তাই বাইরে থেকে ফোন PC-কে সরাসরি খুঁজে পায় না। Tailscale শুধু **আপনার নিজের PC আর ফোনের মধ্যে** একটা তালা দেওয়া রাস্তা বানায়।

- **যেকোনো জায়গা থেকে চলে:** বাসার Wi-Fi, mobile data, সবখানে।
- **নিরাপদ:** যাওয়া-আসার পথে তথ্য encrypted থাকে। বাইরের কেউ ওই ঠিকানায় ঢুকতে পারে না।
- **`https` ঠিকানা দেয়:** Browser-এ mic আর "Add to Home Screen"-এর পুরো সুবিধা `https` ছাড়া চলে না।
- **খরচ নেই:** নিজের ব্যবহারের জন্য free plan আছে।
- নিজেদের server বসাইনি, তাই আপনার client আর chat আমাদের কাছে আসে না।

**Tailscale ছাড়া কি হবে?**

| কোথায় | হবে? |
|---|---|
| শুধু PC-তে পাখি চালানো | হ্যাঁ, Tailscale লাগেই না |
| ফোন থেকে, যেকোনো জায়গায় | না, Tailscale লাগবে |
| ফোন থেকে, শুধু একই Wi-Fi-তে | নিজে setting বদলে করা যায়, কিন্তু আমরা বলি না: তালা (`https`) থাকে না, browser-এ mic চলে না, আর বাইরে গেলে বন্ধ |
| Router-এ port খুলে দেওয়া | **করবেন না।** সারা internet থেকে যে কেউ আপনার পাখির login page-এ আসতে পারবে |

iPhone-এ আলাদা app নেই। Safari-তে ওই ঠিকানা খুলে Share → **Add to Home Screen** দিন।

## কীভাবে কথা বলবেন

যেমন মুখে বলেন তেমনই লিখুন বা বলুন:

| বলুন | কী হয় |
|---|---|
| `ajke koyta email gelo` | আজকের হিসাব |
| `notun client khojo` | নতুন client খোঁজে |
| `kal sokal 10 tay Karim ke phone korte mone koraio` | সময়মতো ফোন বাজায় |
| `aj packing er jonno 500 taka khoroch` | খরচ লিখে রাখে |
| `screenshot nao` | PC-র ছবি দেখায় |
| `youtube e lofi gan chalao` | PC-তে ভিডিওটা খোলে |
| `2 number video ta chalao` | সামনের পেজের দ্বিতীয় ভিডিও |
| `window minimize koro` | সামনের window নামায় |
| `help` | সব command |

মুখের ভাষা বুঝতে Gemini বা Gemma লাগে। App, website আর window-র সোজা কাজ আর `help`-এ লেখা command-গুলো AI ছাড়াই চলে।

## আপনার তথ্য আর নিরাপত্তা

- Client, email, হিসাব আর key আপনার PC-তেই থাকে। Password আসল রূপে রাখা হয় না।
- **Gemini ব্যবহার করলে** আপনার প্রশ্ন, আর যে লেখা বা ছবি নিয়ে জিজ্ঞেস করেন, তা Google-এ যায়। Free key-তে Google সেই লেখা নিজের product ভালো করতে ব্যবহার করতে পারে, তাই গোপন জিনিস দেবেন না।
- File মোছা, program বন্ধ করা, PC restart বা অচেনা command, সবকিছুর আগে অনুমতি চায়। মোছা file Recycle Bin-এ যায়।
- ফোনের যোগাযোগ Tailscale-এর private network দিয়ে, internet-এ কিছু খোলা থাকে না।
- File-এ কারও key বা ব্যবসার তথ্য নেই। সবার পাখি খালি থেকে শুরু হয়।

## যা পারে না

- PC বন্ধ থাকলে ফোনের app কাজ করে না।
- নিজে থেকে Facebook বা Instagram-এ message পাঠায় না।
- দাম নিজে ঠিক করে না।
- নাম ধরে শুধু খোলে। Send, Allow, Delete বা Buy-এর মতো বোতামে ওভাবে চাপে না।
- কোলাহলে বা ফোন ভুল শুনলে ভুল বুঝতে পারে।
- AI ভুল করতে পারে। দরকারি লেখা পাঠানোর আগে একবার পড়ে নিন।
- Mac আর Linux-এ চলে না। iPhone-এ আলাদা app নেই।

## Update

পাখি খুলে **System → Updates → Install update file**-এ নতুন zip-টা দিন, unzip করবেন না। তথ্য থেকে যায়, সমস্যা হলে আগের version-এ ফেরা যায়। ফোনের app এরপর নিজেই নতুনটা চাইবে।

## সমস্যা হলে

- **Password ভুলে গেলে:** tray থেকে পাখি Quit করে folder-এর `Reset login.bat` চালান।
- **ফোনে না খুললে:** PC চালু আছে কি না, আর দুই জায়গাতেই Tailscale connected কি না দেখুন।
- **AI উত্তর না দিলে:** Gemini-র দিনের সীমা শেষ হতে পারে, পরে আবার চেষ্টা করুন।
- অন্য কিছু হলে [Issues](../../issues)-এ লিখুন। Key, password বা client-এর তথ্য দেবেন না, ওটা সবাই দেখতে পায়।

---

# Pakhi in English

An AI assistant for small businesses that runs on your own Windows PC. It understands Bangla, Banglish and English.

**Download:** [`Pakhi-….zip` for the PC, `Pakhi-Android-….apk` for the phone](../../releases/latest). **Try it first:** [demo](https://neo3dprintingstudio-ux.github.io/pakhi/).

## What it does

- **Clients:** works out who could buy what you sell, finds them on the web and the map, and sends emails and follow-ups from your Gmail. It leaves out businesses that do the same work as you, and adds a photo only when it fits the client. This is off until you switch it on, then up to 20 a day (you can change it). It tells you when someone replies and drafts the answer.
- **Messages:** writes WhatsApp, Facebook and Instagram messages. WhatsApp goes out only with your OK; Facebook and Instagram you send yourself.
- **Writing:** letters, notices and company profiles as Word and PDF; titles, captions and hashtags for your reels; a portfolio page from your Facebook page.
- **Every day:** reminders that ring your phone, spending notes with an Excel download, and a memory for what you tell it.
- **Your PC:** opens apps, websites, YouTube videos and chats inside an app by name (the same site stays in the same tab), finds files, takes screenshots, tidies Downloads if you switch that on, and lets you see and control the PC from your phone.
- **3D printing, if you need it:** view STL and 3MF files on the phone, work out print costs from a sliced file, and watch the printer through a camera.
- **Voice:** listens and speaks, in Bangla or English. On the phone, press **Tell the PC** once and give one order after another; say "bas" to stop. The PC needs no microphone. She opens things without talking, and speaks for answers, questions and problems.

## What you need

- Windows 10 or 11, and internet for setup, searching, email and online AI.
- Optional: a [Gemini key](https://aistudio.google.com) (free, with daily limits; it makes Pakhi much smarter), a Gmail App Password for sending email, [Ollama](https://ollama.com) with Gemma for AI on the PC itself, and Tailscale for the phone.

## Install

1. Unzip it and keep the `Pakhi` folder somewhere it can stay, such as Documents.
2. Double-click **`Install Pakhi.bat`**. The first run takes a few minutes and adds Python if it is missing.
   If Windows says "Windows protected your PC", click **More info**, then **Run anyway**.
3. Enter your name, your business, and the email and password you'll log in with. They are only for your own Pakhi.
4. After that, open Pakhi from its icon on the Desktop or in the Start menu.

## Phone

The phone app talks to the Pakhi on your own PC, so the PC has to be on. The two are joined by Tailscale, a private network that is free for personal use.

1. Install [Tailscale](https://tailscale.com/download) on the PC and the phone, and sign in to both with the same account.
2. In the Tailscale admin page, under **DNS**, turn on **MagicDNS** and **HTTPS Certificates**.
3. On the PC, open PowerShell and run `tailscale serve --bg 8765`. It shows your address, like `https://my-pc.tail1234.ts.net`. Don't use `tailscale funnel`: that would open Pakhi to the whole internet.
4. On an Android phone (7 or newer), download `Pakhi-Android-….apk` from the [latest release](../../releases/latest), and install it. Allow "install unknown apps" if the phone asks.
5. Open the app, type the address from step 3, and log in with the same email and password.

### Why Tailscale

Your PC has no open address on the internet, and it is safer that way, so a phone outside can't find it. Tailscale makes a locked path between **your own PC and phone only**.

- It works anywhere: home Wi-Fi or mobile data.
- What travels between them is encrypted, and strangers can't reach the address.
- It gives an `https` address. Without one, a browser blocks the microphone and full home-screen install.
- It has a free plan for personal use. There is no Pakhi server in between, so your clients and chats never come to us.

**Can I do without it?** On the PC alone, yes: Pakhi doesn't need Tailscale there. For the phone away from home, no. On the same Wi-Fi it can be done by changing settings yourself, but we don't recommend it: no `https`, no microphone in the browser, and it stops when you leave. **Never open a router port for Pakhi:** anyone on the internet could then reach your login page.

On an iPhone there is no app: open the address in Safari, then Share → **Add to Home Screen**.

## Your data and safety

- Your clients, emails, notes and keys stay on your PC. Your password is stored only as a hash.
- **If you use Gemini,** your questions and any text or picture you ask about go to Google. With a free key Google may use them to improve its products, so keep secrets out.
- Deleting files, closing programs, restarting the PC and unknown commands wait for your approval. Deleted files go to the Recycle Bin.
- The download has nobody's keys or business data in it.

## What it can't do

- The phone app doesn't work while the PC is off.
- It doesn't send Facebook or Instagram messages itself, and it doesn't set your prices.
- When she opens something by name she never presses buttons like Send, Allow, Delete or Buy.
- AI makes mistakes, and phones mishear: read important text before you send it.
- There is no Mac, Linux or iPhone app.

## Updates and help

- **Update:** in Pakhi, open **System → Updates → Install update file** and choose the new zip without unzipping it. Your data stays, and you can go back to the old version.
- **Forgot the password:** quit Pakhi from the tray and run `Reset login.bat` in its folder.
- **Something else:** open an [issue](../../issues). It is public, so leave out keys, passwords and client details.
