# DSA Friends Portal

A separate React + Supabase community portal. It shares the original tracker's Supabase project but uses its own frontend and its own community tables for new members.

## What it does
- Username + password registration and login (username is converted to a synthetic internal email; no email field is requested).
- All signed-in community members can view the registered member list and community study history.
- Each member can create, edit, and delete their own community study logs.
- Samarth and Ankita can use their names to write to the original `study_logs` table, so their entries appear in both portals.
- Other members' logs stay in `community_study_logs` and do not appear in the original Samarth × Ankita portal.
- Realtime refresh for both study tables.

## Setup
1. Use the SAME Supabase project as the original portal.
2. Open Supabase SQL Editor and run `supabase-setup.sql` in this folder.
3. In Supabase Authentication settings, turn OFF email confirmations. This portal uses internal username aliases, not real email addresses.
4. Create a Vercel project from this same GitHub repository, with the Root Directory set to `friends-portal`.
5. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` using the same values as the original portal.
6. Deploy.

## Important limitations to resolve before inviting people
- The original portal currently uses a hardcoded Samarth/Ankita passphrase screen and the original `study_logs` table has public RLS policies. Therefore the shared Samarth/Ankita records are not protected by account-level ownership. The new portal's UI limits editing to the signed-in username, but the original public table policies are not a security boundary. A follow-up migration should move both portals to Supabase Auth and owner-based RLS before treating the records as private.
- Reserve the usernames Samarth and Ankita for the two existing owners. Do not let other people register those names. The current app uses those names to route writes into the original shared table.
- New friends use separate community rows. Their study entries are visible to everyone signed in to this portal, but not to the original portal.
- Synthetic username aliases are not email addresses. Email confirmation must be disabled for this flow. Passwords are handled by Supabase Auth, not stored in app tables.
- Existing historical Samarth/Ankita records remain unchanged.

## Build locally
```bash
cd friends-portal
npm install
cp .env.example .env
# Fill in the two Supabase variables
npm run dev
```
