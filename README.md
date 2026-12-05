# ProtoScale

**You bring the idea. We build the rest.**

Production-ready website for **ProtoScale** — an engineering studio bridging the gap between AI-generated prototypes and real-world software, AI systems, scalable backends, hardware, embedded systems, IoT, and robotics.

Repository: [github.com/adityamandre25/protoscale](https://github.com/adityamandre25/protoscale)

---

## Tech Stack

- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript
- **Styling**: Tailwind CSS v4 + custom obsidian/charcoal engineering design system
- **Typography**: `Space Grotesk` (display), `Inter` (body), `JetBrains Mono` (telemetry & indices)
- **Contact**: Direct **Connect to** Gmail compose box (`adityamandre133@gmail.com`), plus an optional server-side `POST /api/submit` Resend endpoint
- **Icons**: `lucide-react`

---

## Local Setup

1. **Clone and install dependencies**:
   ```bash
   git clone https://github.com/adityamandre25/protoscale.git
   cd protoscale
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

3. **Optional — Environment variables (only needed if using `POST /api/submit` with Resend)**:
   Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   ```env
   RESEND_API_KEY=re_your_actual_api_key
   RESEND_FROM_EMAIL="ProtoScale <onboarding@resend.dev>"
   CONTACT_TO_EMAIL=adityamandre133@gmail.com
   ```

---

## Verification Commands

```bash
npm run lint          # ESLint
npx tsc --noEmit      # TypeScript typecheck
npm run build         # Production build
npm run start         # Run production server
```

---

## Contact & API

- **Primary Contact Flow (`#build-form`)**: Visitors click the **Connect to → Gmail (`adityamandre133@gmail.com`)** box, which opens Gmail compose directly addressed to `adityamandre133@gmail.com`.
- **Optional Email API (`POST /api/submit`)**: Server-side Resend handler with input validation, honeypot/timing checks, per-IP rate limiting, and SHA-256 duplicate-submission prevention.

---

## Deployment (Vercel / Node)

1. Push to `https://github.com/adityamandre25/protoscale`.
2. Import the repository in Vercel (or your Node hosting provider).
3. Optionally add `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `CONTACT_TO_EMAIL` if you enable `POST /api/submit`.
4. Deploy.
