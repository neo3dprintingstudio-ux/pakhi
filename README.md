# Pakhi (পাখি)

Pakhi is an AI assistant for your small business that runs on your own Windows PC. It finds clients, writes and sends outreach emails from your Gmail, watches for replies, builds a portfolio from your Facebook page, and answers in Bangla or English.

## Download

**[Download the latest Pakhi zip](../../releases/latest)** (open "Assets" and click `Pakhi-….zip`)

**[Phone app for Android](../../releases/latest)** (same page, `Pakhi-Android-….apk`). It works together with Pakhi on your PC, so install the PC part first.

## Install (Windows 10/11)

1. Unzip it and keep the `Pakhi` folder somewhere it can stay, such as Documents.
2. Double-click **`Install Pakhi.bat`**. The first run needs internet and takes a few minutes. If Python is missing, the installer adds it.
   If Windows says "Windows protected your PC", click **More info** and then **Run anyway**.
3. Pakhi opens a setup page. Enter your name, your business, and the email and password you'll log in with.
   You can connect Gmail (with an app password), Gemini (a free key) and your Facebook page there too, or later.
4. After that, open Pakhi from the **Pakhi** icon on the Desktop or in the Start menu.

Everything stays on your PC: your data, your keys and your password, which is stored only as a hash.

## Phone

The phone app talks to the Pakhi on your own PC, so the PC has to be on. The two are joined by Tailscale, a private network that is free for personal use.

1. Install [Tailscale](https://tailscale.com/download) on the PC and the phone, and sign in to both with the same account.
2. In the Tailscale admin page, under **DNS**, turn on **MagicDNS** and **HTTPS Certificates**.
3. On the PC, open PowerShell and run `tailscale serve --bg 8765`. It shows your address, like `https://my-pc.tail1234.ts.net`. Don't use `tailscale funnel`: that would open Pakhi to the whole internet.
4. On an Android phone (7 or newer), download `Pakhi-Android-….apk` from the [latest release](../../releases/latest), and install it. Allow "install unknown apps" if the phone asks.
5. Open the app, type the address from step 3, and log in with the same email and password.

On an iPhone there is no app: open the address in Safari, then Share → **Add to Home Screen**.

## Bangla

1. Zip ta unzip kore `Pakhi` folder ta Documents er moto kothao rakhun.
2. **`Install Pakhi.bat`** e double-click korun. Prothom bar internet lagbe, kichu minute lagbe.
   Windows "protected your PC" dekhale **More info** te click kore **Run anyway** din.
3. Setup page e nijer nam, business, ar login er email + password din.
4. Por theke Desktop ba Start menu er **Pakhi** icon diye khulun.

### ফোনে পাখি

ফোনের app আপনার PC-র পাখির সঙ্গে কাজ করে, তাই আগে PC-তে install করুন। PC চালু থাকতে হবে।

1. PC আর ফোন, দুটোতেই [Tailscale](https://tailscale.com/download) install করে একই account দিয়ে login করুন।
2. Tailscale-এর admin page-এ **DNS** থেকে **MagicDNS** আর **HTTPS Certificates** চালু করুন।
3. PC-তে PowerShell খুলে `tailscale serve --bg 8765` চালান। একটা ঠিকানা দেখাবে, যেমন `https://my-pc.tail1234.ts.net`। `tailscale funnel` ব্যবহার করবেন না, তাতে পাখি সবার জন্য খুলে যাবে।
4. Android ফোনে (7 বা নতুন) [এই page](../../releases/latest) থেকে `Pakhi-Android-….apk` নামিয়ে install করুন। ফোন জিজ্ঞেস করলে "install unknown apps" allow করুন।
5. App খুলে ৩ নম্বরের ঠিকানাটা লিখুন, তারপর একই email আর password দিয়ে login করুন।

iPhone-এ আলাদা app নেই। Safari-তে ওই ঠিকানা খুলে Share → **Add to Home Screen** দিন।
