# EcomNext AI

**AI agents that sit in your courier WhatsApp groups and do the chasing, proving and money checks, so every stuck shipment is driven to done.**

Built for **KartAI × Code to Cart** (AI × E-commerce). Team: Meenakshi Satpathy.

![EcomNext AI: Mission control](docs/screenshots/mission-control.png)

## Screens

| Live room: the agents inside the courier WhatsApp group | Incidents: one cause, one approved fix, verified by scans |
| --- | --- |
| ![Live room](docs/screenshots/live-room.png) | ![Incidents](docs/screenshots/incidents.png) |
| **Sign in:** the parcel journey, with an agent at every stop | **Phone:** the same team in your pocket |
| ![Sign in](docs/screenshots/sign-in.png) | <img src="docs/screenshots/phone.png" alt="Phone" width="300"> |

## The problem

Indian D2C brands coordinate couriers in WhatsApp groups: AWB lists typed by hand, “gentle reminder” for days, “aligned for tomorrow” that nobody holds anyone to, “warehouse closed” excuses nobody checks, and “payment done” screenshots nobody verifies. Our own parcels sat 6 to 10 days unpicked; one order paid to a wrong QR, refunded the same day, still shipped.

## Not another shipping panel

Shipping panels already book parcels, print labels, track and list failed deliveries. We do not claim any of that as new; EcomNext AI runs on top of it. What is new is an AI ops team that does the follow-up work people do by hand today.

| Today, in every shipping panel | With EcomNext AI |
| --- | --- |
| AI answers the seller's questions inside the panel | Agents work **inside the courier WhatsApp group** and act: file, chase, escalate, switch |
| “Warehouse closed” is taken at its word | **Proof** checks the photo's time, the vendor's hours and the courier's own scan |
| Someone types “gentle reminder” for days | **Chaser** holds the named person to their time; two broken promises go to their manager |
| Fourteen stuck parcels are fourteen chases | **One incident**, one ranked cause, one fix you approve, **verified by the scans** |
| A “prepaid” flag is trusted | **Payment** agent ships only when the money is really in your account |

## What EcomNext AI does

| Agent | Job | Where you see it |
| --- | --- | --- |
| **Triage** | Reads every group message and photo (Hindi or English), finds the AWBs, files the ask, promise or excuse on its case | Live room, Chat import |
| **Chaser** | Replies in the group, asks the named person for a time, holds them to it; “checking” does not stop the chase; two broken promises go to their manager | Live room |
| **Proof** | Checks a “warehouse closed” claim: the photo’s own time, the vendor’s hours, and what the photo shows. Closes cases only on a scan | Live room, the case |
| **Payment** | Nothing ships until the money is in our own account and not refunded; catches wrong-QR “I paid” screenshots | Money check, Orders |
| **Incidents** | Many stuck parcels become one incident with a ranked cause and its evidence; a person approves one fix; the pickup scans decide Resolved or Escalated | Incidents |

**AI model:** a free Google Gemini key (`GEMINI_API_KEY`, model `gemini-2.5-flash`), or `ANTHROPIC_API_KEY` + `AGENT_MODEL`. Without a key every agent still runs on its rules.

**AI reads, code decides.** The AI reads messages, photos and screenshots and words the replies; plain rules decide deadlines, whose turn it is and every action, and show confidence as High, Medium or Not sure. No agent refunds money or cancels a paid order.

## Try it in 2 minutes

1. Sign in (see *Sign-in* below): you land in **Mission control**. Press **Watch the agents work**: a courier chat plays through the agents in the **Live room**. Or post yourself in the Live room:
2. Post as *Sakshi Shaw D2c*: `kindly update on pickup <an AWB from Orders>`.
3. Post as the courier: `pickup attempted, warehouse band tha` with a photo. Triage files it, Proof checks it, Chaser answers in the group.
4. Open **Incidents** → *Load the demo scenario* → *Approve and run the fix* → *Demo courier: send the pickup scans*. It turns Resolved only when every parcel is scanned.
5. Open **Money check** → *Customer says I paid*, order `18910`: a wrong-QR payment is called out.

Live WhatsApp: run the bridge in `bridge/` with a spare company number (see `bridge/README.md`); without it the room shows **Simulated group** and messages are posted from the in-app panel.

## Built during the buildathon (28–29 Nov 2026)

The commit history shows what was built when.

| When | What |
| --- | --- |
| Before 28 Nov | The EcomNext shipping platform: booking across 8 couriers, labels, pickups, tracking, issues with owners and promises, reminders and escalation, courier and vendor apps, courier scorecards |
| 28 Nov | Triage agent and its ledger; Payment agent; walkthrough fixes; loopholes closed (no stalling the chase, no partial payment passing as full) |
| 29 Nov | Mission control and the Live room with the agents in the courier group; Chaser replies; Proof agent with photo checks; Incidents with ranked cause and checked fix; WhatsApp bridge |

AI tools were used while building, as the rules allow.

## What is here

| Path | What it is |
| --- | --- |
| `apps/web` | Website (Next.js + TypeScript + Tailwind). Login, Today, Shipments (journey board and table), New shipment panel (one order or bulk CSV) |
| `apps/api` | Backend API (NestJS + TypeScript), database layer (Prisma + PostgreSQL) |
| `apps/api/prisma/schema.prisma` | Data model: brands, users, warehouses, couriers, orders, shipments, tracking, pickups, tasks, red flags, messages, audit log |
| `apps/api/src/couriers` | Courier engine. Every courier sits behind one interface; all 8 run in demo mode today |

## Couriers

Delhivery, Ekart, Shadowfax, Blue Dart, Xpressbees, Amazon Shipping, Blitz and Pikndel run in **demo mode**: realistic rates, AWB numbers and tracking, with no outside calls. The recommended courier is the cheapest one with reliable pickups (85%+ on time). Demo rates are illustrative, not real contracted rates. Switching a courier to live replaces its adapter; nothing else changes.

## Run locally

```bash
pnpm install
pnpm db:up                      # PostgreSQL + Redis in Docker
cd apps/api && pnpm exec prisma migrate dev && pnpm exec prisma db seed
pnpm start:dev                  # API on http://localhost:4000
cd ../web && pnpm dev           # Website on http://localhost:3000
```

Copy `apps/api/.env.example` to `apps/api/.env` first.

## Deploy (Render)

One web service runs both the website and the API: the website forwards `/api/*` to the API.

- Build command: `pnpm install --frozen-lockfile && pnpm run build`
- Start command: `pnpm start` (applies database migrations, loads demo data, starts both apps)
- Environment: `DATABASE_URL` (a free PostgreSQL from neon.tech), `NODE_VERSION=22`, `TZ=Asia/Kolkata`
- Health check: `/api/health`

`render.yaml` sets all of this up in one step (Render → New → Blueprint). Every push to `submission` redeploys automatically.

### Sign-in

Team members sign in with work email + password, then a 6-digit code. Until email
delivery is connected (`OTP_DELIVERY=demo`, the default) the code is shown on screen.
Demo logins: `founder@ecomnext.demo`, `ops.manager@ecomnext.demo`, `ops@ecomnext.demo`,
`support@ecomnext.demo`, `finance@ecomnext.demo`, password `D2C@demo2026` (or `DEMO_PASSWORD`).
On Render set `SESSION_SECRET` (any long random text), `REQUIRE_SESSION_SECRET=true`
and `COOKIE_SECURE=true`, and set `DEMO_PASSWORD` to a private value before the first deploy.
Everyone can change their password in Settings; an admin can reset a forgotten one.

### Alerts, vendors and messages

- Every problem goes to its owner (app bell + WhatsApp). Past its deadline it
  climbs: manager → courier account manager (email) → founder.
- 9 pm daily summary to admins; 9 am pickup list to each vendor.
- Vendor partners sign in at `/v` with their mobile number + one-time code and
  see only their own warehouse (demo vendors: `9800000010`–`9800000014`).
- Until WhatsApp (Meta), SMS (DLT) and email accounts are approved
  (`MESSAGING_MODE=DEMO`, the default), messages are kept in **Messages**
  marked Demo instead of being sent. Links in messages use `PUBLIC_URL`
  (Render's own address is used if it is not set).

### Payment check (no order ships on a "payment done")

- A prepaid order, or the advance on a COD order, books only when the payment
  records show the money in **our own account** and **not refunded**. Otherwise
  it waits in Orders with a payment issue, and the customer is told (SMS, demo
  until approved).
- Money comes in from the gateway webhook (`POST /api/payments/events`, header
  `x-payment-token` = `PAYMENT_WEBHOOK_TOKEN`) or the day's gateway / bank / UPI
  statement (Payments → Import). A held order that is now paid books by itself.
- A refund before pickup cancels the booking; after pickup it raises an urgent
  issue to get the parcel back or the money in.
- Payments → "Customer says I paid": checks a screenshot (read by the AI model
  when an AI key is set) or a UTR against our records. A payment into any
  account not listed under **Our accounts** is a wrong-QR payment.
- `PAYMENT_GUARD=off` turns the check off (emergencies only; the tests use it).

### Chat triage (courier WhatsApp groups)

- Chat triage: paste a courier group's chat or upload its WhatsApp export. Every
  AWB is found, asks become cases waiting on the courier, "aligned for tomorrow"
  or "by 4 pm" becomes a promise the chaser holds them to, "warehouse closed" is
  checked against vendor hours, money and "business on hold" open their own
  cases. AWBs still booked outside EcomNext are listed on the courier's case.
- The same chat pasted twice is never filed twice. Every message read is kept in
  the Live room ledger.
- Live groups: a WhatsApp/Telegram bridge posts each message to
  `POST /api/agent/group-message` (header `x-agent-token` = `AGENT_INBOUND_TOKEN`).

### Free plan sleep

The free plan sleeps after 15 idle minutes, which pauses the pickup and tracking
rules. They catch up as soon as the service wakes (they run once at start-up).
To keep it awake, point a free uptime monitor (e.g. UptimeRobot) at
`/api/health` every 10 minutes, or move to a paid instance.

## Checks

```bash
cd apps/api && pnpm lint && pnpm test && pnpm test:e2e && pnpm build
cd apps/web && pnpm lint && pnpm build
```

The same checks run automatically on every push (`.github/workflows/ci.yml`).
