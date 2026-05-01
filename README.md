# Full Stack Authentication System

A professional authentication starter built with Next.js App Router, MongoDB, JWT cookies, email verification, Tailwind CSS, and Mailtrap-compatible email delivery.

## Features

- User registration with hashed passwords
- Email verification token flow
- Secure login with HTTP-only cookies
- Protected profile routes via middleware
- Logout with cookie invalidation
- Server-side input validation and sanitized responses
- Responsive Tailwind UI for login, signup, verification, and profile screens

## Tech Stack

- Next.js 13
- React 18
- TypeScript
- MongoDB and Mongoose
- JWT
- bcryptjs
- Nodemailer
- Tailwind CSS

## Getting Started

Install dependencies:

```bash
npm install
```

Create `.env` from `sample.env` and fill in your values:

```bash
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/<database-name>
TOKEN_SECRET=replace-with-a-long-random-secret
DOMAIN=http://localhost:3000
MAILTRAP_USER=
MAILTRAP_PASS=
MAIL_FROM="Auth System <no-reply@example.com>"
```

Run the development server:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Scripts

```bash
npm run dev
npm run lint
npm run build
npm run start
```

## Notes

If Mailtrap credentials are not configured, verification links are printed to the server console so the local flow can still be tested.
