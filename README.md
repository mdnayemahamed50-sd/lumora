# Lumora (Astro + Supabase)

## ১. Supabase সেটআপ
1. supabase.com এ নতুন প্রজেক্ট খুলুন।
2. SQL Editor এ `supabase.sql` এর কোড Run করুন।
3. Authentication > Users > Add user:
   - Email: mdnayemsd2@gmail.com
   - Password: আপনার অ্যাডমিন পাসওয়ার্ড
   - "Auto Confirm User" টিক দিন।
4. Project Settings > API থেকে `Project URL` ও `anon public key` কপি করুন।

## ২. লোকালি চালানো
```
cp .env.example .env   # মান বসান
npm install
npm run dev
```

## ৩. GitHub + ক্লাউড ডেপ্লয় (Cloudflare Pages / Netlify / Vercel)
- কোড GitHub এ push করুন।
- Build command: `npm run build`, Output directory: `dist`
- Environment variables: `PUBLIC_SUPABASE_URL`, `PUBLIC_SUPABASE_ANON_KEY`

## অ্যাডমিন
- হোম পেজে Admin বাটন নেই। সরাসরি `/admin` এ গিয়ে লগইন করুন।
