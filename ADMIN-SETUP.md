# Admin setup (one time)

## A. Create the Supabase project
1. Go to supabase.com, sign up (free), click "New project". Pick a name, a strong database password, and the region nearest to you.
2. Wait for the project to finish setting up.

## B. Create the tables
1. In Supabase open: SQL Editor > New query.
2. Open supabase/schema.sql from this zip, copy everything, paste it in, click Run.
   You should see "Success".

## C. Create the admin login
1. Supabase: Authentication > Users > Add user > Create new user.
2. Enter the admin email and a strong password. Tick "Auto Confirm User". Create.
3. IMPORTANT: Authentication > Sign In / Providers (or Settings) > turn OFF
   "Allow new users to sign up". Otherwise anyone could create an account.

## D. Connect the website
1. Supabase: click "Connect" (top of the dashboard) or Project Settings > API Keys.
   Copy the Project URL and the Publishable key.
2. Copy .env.example to .env.local in the project root and fill in the two Supabase lines.
3. In the project folder run:
      npm install @supabase/supabase-js @supabase/ssr
4. Copy the src folder from this zip into your project (replace when asked).
5. Stop the server (Ctrl + C) and run:  npm run dev

## E. Use it
- Admin login:   http://localhost:3000/admin/login
- Add content there. It appears on the public site within about a minute.

## When you put the site online (Vercel)
Add the same four environment variables in Vercel: Project > Settings > Environment Variables.
