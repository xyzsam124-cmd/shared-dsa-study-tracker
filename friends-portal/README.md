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

### 1. Configure the shared Supabase project
1. Use the SAME Supabase project as the original portal.
2. Open Supabase SQL Editor and run `supabase-setup.sql` in this folder.
3. In Supabase Authentication settings, turn OFF email confirmations. This portal uses internal username aliases, not real email addresses.
4. Create the Samarth and Ankita Auth users in Supabase Dashboard → Authentication → Users. Use emails `samarth@dsa-friends.com` and `ankita@dsa-friends.com`, and set passwords for them. These are login aliases, not mailboxes.
5. In the SQL Editor, run the following to attach those Auth users to their existing display names:

   ```sql
   insert into public.community_profiles (id, username)
   select id, 'Samarth' from auth.users where email = 'samarth@dsa-friends.com'
   on conflict (id) do nothing;

   insert into public.community_profiles (id, username)
   select id, 'Ankita' from auth.users where email = 'ankita@dsa-friends.com'
   on conflict (id) do nothing;
   ```

### 2. Deploy both websites through GitHub Pages
The repository's existing GitHub Pages workflow builds the original app and this app into one Pages deployment. It keeps them at separate paths:

- Original portal: `https://xyzsam124-cmd.github.io/shared-dsa-study-tracker/`
- Friends portal: `https://xyzsam124-cmd.github.io/shared-dsa-study-tracker/friends-portal/`

The workflow reads the existing repository Actions secrets `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` for both builds. No separate hosting project or second Pages deployment is needed.

The workflow now runs a build check for pull requests. It deploys the combined site only after changes reach `main`. This branch is not live until the pull request is merged.

## Important limitations to resolve before inviting people
- The original portal still uses a hardcoded Samarth/Ankita passphrase screen and its `study_logs` table has public RLS write policies. The new portal's database policies enforce ownership for friends' own community logs, but writes to the original shared table are not protected against direct API calls. A follow-up migration must move the original portal to Supabase Auth and owner-based RLS before claiming that Samarth/Ankita records are protected.
- The usernames Samarth and Ankita are reserved in both the signup UI and database profile policies. Their Auth users must be provisioned by the owner as described above.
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
