# LaundryLink Awareness Website

A professional one-page landing website for LaundryLink awareness and waitlist collection.

## What this site does

- Introduces LaundryLink to customers, vendors, and early supporters.
- Explains the problem LaundryLink solves.
- Shows the planned platform features.
- Collects waitlist signups through a secure server-side API route.
- Uses the LaundryLink logo and brand colors.

## Tech stack

- Next.js App Router
- TypeScript
- CSS
- Supabase for waitlist storage
- Vercel-ready deployment

## Setup

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

## Supabase setup

1. Create a Supabase project.
2. Open the Supabase SQL editor.
3. Run the SQL file:

```text
supabase/waitlist.sql
```

4. Copy `.env.example` to `.env.local`.

```bash
cp .env.example .env.local
```

5. Add your Supabase values:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
WAITLIST_SOURCE=landing_page
```

Important: never expose `SUPABASE_SERVICE_ROLE_KEY` in client-side code. It is only used inside the API route.

## Deployment on Vercel

1. Push this project to GitHub.
2. Import the GitHub repository into Vercel.
3. Add the same environment variables in Vercel.
4. Deploy.

## Editing the page

Main page:

```text
app/page.tsx
```

Styles:

```text
app/globals.css
```

Waitlist form:

```text
components/WaitlistForm.tsx
```

Waitlist API route:

```text
app/api/waitlist/route.ts
```

Logo:

```text
public/laundrylink-logo.png
```

## Suggested launch message

LaundryLink is coming soon — a trusted platform to book laundry pickup, track orders, pay securely, and connect with verified laundry vendors.

Book. Track. Clean. Delivered.
