# learn-auth

A student full-stack project for learning authentication — signup, login, a protected dashboard, and a profile page, with users saved in SQL.

Built to practice connecting a React frontend to a Node.js backend, hashing passwords, and protecting routes with JWT.

---

## Live Demo

Live demo coming soon.

---

## Screenshots

### Home

![Home page](docs/screenshots/home.png)

### Login

![Login page](docs/screenshots/login.png)

### Dashboard

![Dashboard page](docs/screenshots/dashboard.png)

### Profile

![Profile page](docs/screenshots/profile.png)

---

## Features

- Signup and login with JWT authentication
- Passwords hashed with bcrypt (never stored as plain text)
- Protected dashboard (login required)
- Profile page to update name and email
- User data stored in a SQL database (SQLite + Prisma)

## Tech Stack

| Layer | Tools |
|-------|--------|
| Frontend | React, TypeScript, Vite, Tailwind CSS |
| Backend | Node.js, Express, TypeScript |
| Auth | JWT, bcrypt |
| Database | SQLite + Prisma |

## What I Learned

- How signup and login work with hashed passwords
- How JWT tokens keep a user logged in
- How to protect routes on the frontend
- How to save and update user data in SQL with Prisma

## Future Improvements

- Add email verification
- Add password reset functionality
- Add role-based access control
- Deploy frontend and backend online

---

## Run Locally

```bash
git clone https://github.com/meya0017/learn-auth.git
cd learn-auth
```

**Backend**

```bash
cd server
npm install
cp .env.example .env
npx prisma migrate dev
npm run dev
```

**Frontend** (new terminal)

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

### Project structure

```
learn-auth/
  client/   → React frontend (port 5173)
  server/   → Express backend (port 5000)
```
