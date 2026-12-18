# Shared DSA Study Tracker

A small React + Supabase app for Samarth and Ankita.

## Features
- Person switch: Samarth / Ankita
- M1-M3 and E1-E4 study slots; each slot counts as 2 hours
- Prevents overlapping morning selections (M1+M2 and M2+M3)
- Two stat cards: hours this week, all-time hours, days logged this week, current streak
- Daily comparison charts for this week and the last 14 days
- Shared log, with edit/delete controls shown for the currently selected person
- Topic suggestions based on the supplied 17-week SigmaX roadmap, plus custom topics
- Date, topic and notes/comments for every entry

## Important privacy note
This version has no login or PIN by design. The "I'm Samarth / I'm Ankita" switch is a convenience, not identity verification. Anyone who can access the app can switch names and edit/delete records. The Supabase table is configured for public access so the app can work without accounts. Do not put sensitive information in it.

## 1. Create the Supabase table
1. Open your Supabase project.
2. Go to **SQL Editor** -> **New query**.
3. Paste the full contents of `supabase-setup.sql`.
4. Click **Run**.

## 2. Get Supabase configuration
In Supabase, open **Project Settings** -> **API** (or **API Keys**).
Copy:
- Project URL
- Publishable key (or legacy `anon` public key)

Do NOT use the `service_role` or secret key in the browser.

## 3. Run locally (optional)
Install Node.js LTS first: https://nodejs.org/
Then, in this project folder:

```bash
npm install
```

Copy `.env.example` to `.env` and fill in the Supabase URL and publishable/anon key.

```bash
npm run dev
```

Open the local URL printed by Vite.

## 4. Deploy with GitHub + Vercel
1. Create a new GitHub repository, e.g. `shared-dsa-study-tracker`.
2. Upload the contents of this folder to the repository (not the outer ZIP folder).
3. In Vercel, choose **Add New** -> **Project**, import that GitHub repository.
4. In Vercel's **Environment Variables**, add:
   - `VITE_SUPABASE_URL` = your Supabase Project URL
   - `VITE_SUPABASE_ANON_KEY` = your Supabase publishable/anon key
5. Deploy.

When you push code changes to the connected GitHub branch, Vercel will automatically redeploy. Adding/editing study logs does NOT require a redeployment; it saves directly to Supabase.

## 5. Test
- Add one test entry for Samarth.
- Open the deployed URL in another browser/device.
- Confirm the entry appears there.
- Add an Ankita entry and confirm both stat cards/charts update.

## Slot definitions
- M1: 9 AM-11 AM
- M2: 10 AM-12 PM
- M3: 11 AM-1 PM
- E1: 5 PM-7 PM
- E2: 7 PM-9 PM
- E3: 9 PM-11 PM
- E4: 3 PM-5 PM

M1 and M3 do not overlap; M1+M2 and M2+M3 do overlap.
