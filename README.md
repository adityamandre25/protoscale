# ProtoScale

**You bring the idea. We build the rest.**

Production-ready website for **ProtoScale** — an engineering studio bridging the gap between AI-generated prototypes and real-world software, AI systems, scalable backends, hardware, embedded systems, IoT, and robotics.

---

## Tech Stack

- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript
- **Styling**: Tailwind CSS v4 + custom obsidian/charcoal engineering design system
- **Typography**: `Space Grotesk` (display), `Inter` (body), `JetBrains Mono` (telemetry & indices)
- **Email Delivery**: Resend (`resend` SDK) via server-side Route Handler (`POST /api/submit`)
- **Icons**: `lucide-react`

---

## Local Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   Fill in your Resend credentials in `.env.local`:
   ```env
   RESEND_API_KEY=re_your_actual_api_key
   RESEND_FROM_EMAIL="ProtoScale <onboarding@resend.dev>"
   CONTACT_TO_EMAIL=adityamandre133@gmail.com
   ```
   > **Note on Resend**: With `onboarding@resend.dev`, Resend only allows sending to the email address that owns the Resend account. For production delivery to any recipient, verify your custom domain in the Resend dashboard and update `RESEND_FROM_EMAIL` (e.g., `ProtoScale <hello@yourdomain.com>`).

3. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

---

## Verification Commands

```bash
npm run lint          # ESLint
npx tsc --noEmit      # TypeScript typecheck
npm run build         # Production build
npm run start         # Run production server
```

---

## Form & Security Architecture (`POST /api/submit`)

- **Server-side email delivery** via Resend with `replyTo` set to the submitter's email, including name, email, category, idea, and ISO timestamp.
- **Validation**: Client- and server-side validation for required fields, email format, character bounds, and category allowlist.
- **Spam protection**: Hidden honeypot field (`companyWebsite`), minimum form-fill timing check, and per-IP sliding-window rate limiting (`5` requests / `10` minutes).
- **Duplicate prevention**: Client-side in-flight lock + fingerprint check, plus server-side SHA-256 fingerprint deduplication (`5`-minute window).
- **Honest error handling**: Never fakes successful submissions; returns explicit `503`/`502` errors if `RESEND_API_KEY` is missing or Resend rejects delivery.

---

## Deployment (Vercel / Node)

1. Push this repository to GitHub.
2. Import the repository in Vercel (or your Node hosting provider).
3. Add `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `CONTACT_TO_EMAIL` in Project Environment Variables.
4. Deploy.
