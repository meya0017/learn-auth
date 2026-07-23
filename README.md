# learn-auth

A beginner full-stack project where I'm learning authentication.

I built this to practice connecting a React frontend to a Node.js backend,
saving users in a SQL database, and protecting pages after login.

## Features

- Signup / Login (JWT auth)
- User dashboard
- Profile page (edit name and email)
- Passwords hashed with bcrypt
- Data stored in SQLite

## Tech

- **Frontend:** React + TypeScript + Vite + Tailwind
- **Backend:** Node.js + Express + TypeScript
- **Database:** SQLite with Prisma

## Project structure

```
learn-auth/
  client/   → React frontend (port 5173)
  server/   → Express backend (port 5000)
```

## Setup

```bash
git clone <your-repo-url>
cd learn-auth
```

### Backend

```bash
cd server
npm install
cp .env.example .env
npx prisma migrate dev
npm run dev
```

### Frontend (new terminal)

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173

Optional — browse the database:

```bash
cd server
npm run db:studio
```

## Pages

| Path | Description |
|------|-------------|
| `/` | Home |
| `/signup` | Create account |
| `/login` | Log in |
| `/dashboard` | Account overview (login required) |
| `/profile` | Edit name/email (login required) |

## What I learned

- How signup and login work with hashed passwords
- How JWT tokens keep a user logged in
- How to protect routes on the frontend
- How to save and update user data in SQL with Prisma

## Note

The `.env` file is not committed (it has secrets).
Copy `server/.env.example` to `server/.env` when you set up the project.
