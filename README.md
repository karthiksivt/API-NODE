# ReqRes API Dashboard (Frontend + Backend Proxy)

A simple project to demonstrate practical API skills:
- Login (POST)
- Token storage (localStorage)
- Logout
- Fetch & render users list (GET)
- Backend proxy to hide API key using Node.js + Express

## Why this project?
When using APIs in a frontend app, API keys should not be exposed in browser code.
This project uses a backend proxy to securely attach the API key server-side.

## Tech Stack
- Frontend: HTML, CSS, JavaScript (Fetch API)
- Backend: Node.js, Express
- API: ReqRes

## Features
- ✅ Login using ReqRes test credentials
- ✅ Save token in localStorage
- ✅ Logout clears token and resets UI
- ✅ Load users list and display as cards
- ✅ API key stored in server `.env` (not in GitHub)

## How it works (Architecture)
Browser (Frontend)
→ calls `http://localhost:3000/api/login` and `http://localhost:3000/api/users`
Backend (Express)
→ forwards requests to ReqRes and adds `x-api-key` using `.env`

## Setup and Run

### 1) Clone repo
```bash
git clone <YOUR_REPO_URL>
cd reqres-api-dashboard



2) Run backend
cd server
npm install
node server.js


Backend runs on:

http://localhost:3000

3) Add .env in server folder

Create server/.env:

REQRES_API_KEY=PASTE_YOUR_REQRES_PUBLIC_KEY
PORT=3000

4) Run frontend

Open index.html using VS Code Live Server (recommended).
Frontend runs on something like:

http://127.0.0.1:5500

Test credentials (ReqRes)