# Kigali Express Bus Company

Full-stack bus booking management system for Kigali Express Bus Company in Nyarugenge.

## Project Structure

- `database/btbms.sql` creates the `btbms` MySQL database, tables, keys, indexes, and seed routes.
- `backend` contains the Node.js Express REST API with session login.
- `frontend` contains the React, Axios, and Tailwind CSS user interface.

## Database Setup

Run this script in MySQL:

```sql
SOURCE database/btbms.sql;
```

The seeded routes are:

- `kgl-msz`: Kigali to Musanze, 3000 RWF, service tax 200 RWF
- `kgl-huy`: Kigali to Huye, 2500 RWF, service tax 150 RWF
- `kgl-rbv`: Kigali to Rubavu, 4000 RWF, service tax 300 RWF
- `kgl-rwm`: Kigali to Rwamagana, 1500 RWF, service tax 100 RWF

Default login:

- Username: `admin`
- Password: `admin123`

## Backend Setup

```bash
cd backend
npm install
copy .env.example .env
npm run dev
```

Update `.env` with your MySQL username and password.

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

## Main Features

- Register, login, and logout with server-side sessions.
- CRUD for passengers, routes, and bookings.
- Duplicate seat protection by route and travel date.
- Monthly passenger booking report with CSV download.
- Dashboard layout with sidebar navigation, Tailwind CSS transitions, and responsive tables.
