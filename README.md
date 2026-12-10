# TechTutor – Learn • Build • Grow

TechTutor is a frontend prototype for a one-on-one learning and coding mentorship platform. Students can create a demo account, view a dashboard, book sample mentor sessions, and use a local learning room with a code pad and chat.

## Tech stack
- Next.js 14, React 18, TypeScript
- Tailwind CSS
- Lucide React
- Browser localStorage for demo data

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Important prototype limitations
This is a frontend-only demo. Authentication is not secure; user, booking, code, and chat data stay in the current browser. Bookings do not contact mentors or check availability. Chat is not real-time, video is a placeholder, and the code pad does not execute code. Production use requires a backend, secure authentication, database access policies, real-time messaging, mentor availability, and a safe code execution service.
