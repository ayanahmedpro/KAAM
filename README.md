# Kaam (کام)

Kaam is a bilingual (Urdu and English) marketplace that connects skilled workers in Pakistan with people who need work done at home. Plumbers, electricians, carpenters, cleaners and other tradespeople no longer have to wait at a labour spot hoping to get picked, and households no longer have to guess where to find reliable help.

## The problem

In Pakistan, skilled workers often gather at a known spot each morning and wait for someone to hire them. Only a few get work. The rest go home with no pay and a wasted day. Meanwhile, people who need a repair or want to build something don't know where to find good labour.

## How it works

1. A customer posts a job with the task details and the price they are offering.
2. Nearby workers get a notification and send an offer.
3. The customer compares offers and worker ratings, then accepts one.
4. A 4-digit arrival PIN is generated. The worker matches it at the door to start the job.
5. The worker uploads an after photo. The customer confirms and pays.

## Features

**Kaam AI**
- Chat assistant in English, Roman Urdu and Urdu. It works out the repair problem, gives price guidance in rupees, warns about hazards like gas leaks or bare wires, and drafts the job post.
- Job matching for workers. Skills and past jobs are matched against nearby listings and shown as "Suggested for You".
- Before and after photo check using Gemini vision. The result is one of three: looks done, unclear (the worker is asked for a better photo), or doesn't match (flagged for manual dispute review).
- Voice note transcription for Urdu and Roman Urdu messages in the inbox.

**Trust and safety**
- CNIC front and back verification, reviewed by staff in a moderation console.
- Worker ratings and reviews. Only the customer of a completed job can leave one.
- Safety Shield: share a live visit with trusted contacts.
- Worker and client policies, a dispute report flow, and a cancellation flow with reasons.

**For customers**
- Services: plumber, carpenter, cleaner, ironer, electrician, painter, AC repair, handyman, or any custom service under "Other".
- Saved places, favorite workers for quick rebooking, and recurring jobs.
- Live worker location on a map, an inbox for messages, voice notes and photos, and downloadable job receipts.
- Pay the agreed amount in cash, JazzCash, Easypaisa or bank transfer.

**For workers**
- Worker portal with offers, accepted jobs and an earnings dashboard with charts.
- Verified worker badge and credential uploads.

**Everything else**
- Urdu and English interface, with a Kaam Rewards referral program.
- Installable as a PWA, with push notifications and an offline indicator.

## Tech stack

- React 19, TypeScript, Vite, Tailwind CSS 4
- Express server (`server.ts`) that serves the app and calls Gemini on the server side
- Google Gemini API through `@google/genai`
- Firebase Auth, Firestore and Cloud Messaging
- Google Maps through `@vis.gl/react-google-maps`
- Recharts and Motion for charts and animation
- Built for Google Cloud Run

## Run locally

**Prerequisites:** Node.js

1. Install dependencies:
   ```
   npm install
   ```
2. Create a `.env.local` file from `.env.example` and fill in the values below.
3. Start the dev server:
   ```
   npm run dev
   ```
   The app runs on port 3000 unless `PORT` is set.

### Environment variables

| Variable | Required | What it's for |
| --- | --- | --- |
| `GEMINI_API_KEY` | Yes | Gemini calls for chat, job matching, photo checks and transcription |
| `APP_URL` | On deploy | The URL where the app is hosted |
| `VITE_FIREBASE_VAPID_KEY` | Optional | Web push key for Firebase Cloud Messaging |

The Firebase project settings are in `firebase-applet-config.json`.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Build the client and the server-rendered bundle |
| `npm start` | Run the server |
| `npm run lint` | Type check with TypeScript |

## Security

Private data such as phone numbers, emails, addresses and CNIC images is kept out of public listings and is readable only by its owner or the assigned worker. The full rules are in `firestore.rules` and `security_spec.md`.

## Project structure

```
src/
  pages/        Landing, marketplace, Kaam AI, login, signup, admin, policies
  components/   Job builder, inbox, maps, verification, Safety Shield
  context/      Auth, language and theme
  services/     Firestore, push notifications, storage
  utils/        Kaam logic, Kaam AI helpers, SEO
  types/        Shared types
server.ts       Express server and Kaam AI API routes
```
