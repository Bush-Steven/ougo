# OUgo Immigration & Relocation Services – Platform
*From Arrival to Belonging.*

## Layout
- `frontend/` React + TypeScript + Vite + Tailwind (public site, `/portal`, `/admin`)
- `backend/` Express + TypeScript REST API
- `database/prisma/schema.prisma` PostgreSQL schema (Prisma). Client is generated into `backend/src/generated/client`.
- `documentation/` architecture and policy notes

## First-time setup (Kali / Debian Linux)
```bash
sudo apt update && sudo apt install -y nodejs npm docker.io docker-compose-v2   # Node 20+ required
sudo systemctl enable --now docker
cd ougo-platform
cp .env.example backend/.env
# generate real secrets and paste them into backend/.env
openssl rand -hex 48   # JWT_ACCESS_SECRET
openssl rand -hex 48   # JWT_REFRESH_SECRET
openssl rand -hex 32   # DATA_ENCRYPTION_KEY
sudo docker compose up -d db                 # PostgreSQL 16 (change the password in both files)
cd backend && npm install
npm run prisma:generate && npm run prisma:validate
npm run prisma:migrate -- --name init        # creates the first migration in database/migrations
cd ../frontend && npm install
```

## Run
```bash
cd backend  && npm run dev      # http://localhost:4000/api/health  and /api/health/db
cd frontend && npm run dev      # http://localhost:5173  (proxies /api to :4000)
```
