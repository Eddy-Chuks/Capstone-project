# EDDY'S COLLEGE School Management System

A school website and management portal for EDDY'S COLLEGE. The project includes public-facing school pages, student and administrator portals, and an API for school records and payments.

## Features

- Public home, about, academics, admissions, campus life, and contact pages
- Student portal for profile details, attendance, report cards, invoices, and announcements
- Administrator portal for students, admissions, classes, attendance, grades, invoices, visits, and announcements
- Student password-change enforcement and role-protected routes
- Paystack invoice payments
- Supabase-backed file storage
- Cloudinary-hosted background videos and campus imagery

## Technology

- Frontend: React, Vite, React Router, Tailwind CSS, Framer Motion
- Backend: Node.js, Express
- Data: MongoDB with Mongoose
- File storage: Supabase Storage
- Payments: Paystack

## Requirements

- Node.js 20.19+ (or 22.12+) and npm
- MongoDB connection string
- Supabase project URL and service-role key
- Paystack secret key for payment features

## Configuration

Create `backend/.env` with the following values:

```env
PORT=5000
MONGO_DB_URL=mongodb+srv://<username>:<password>@<cluster>/<database>
JWT_SECRET=<a-long-random-secret>
CLIENT_URL=http://localhost:5173
SUPABASE_URL=https://<project-ref>.supabase.co
SUPABASE_SERVICE_ROLE_KEY=<supabase-service-role-key>
SUPABASE_STORAGE_BUCKET=school-uploads

# Required only for the related features
PAYSTACK_SECRET_KEY=<paystack-secret-key>
EMAIL_USER=<smtp-account>
EMAIL_PASS=<smtp-password>
CONTACT_EMAIL=<school-contact-address>
```

Keep real credentials private; do not commit `.env` files. The backend requires MongoDB, Supabase settings, and `JWT_SECRET` to start. `PORT` defaults to `5000`, and the storage bucket defaults to `school-uploads`.

Create `frontend/ui_work/.env` and point the frontend at the backend API:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

The frontend's Vite development proxy can also be used instead by setting `VITE_API_PROXY_TARGET=http://localhost:5000` and leaving `VITE_API_BASE_URL` unset. `CLIENT_URL` should contain the deployed frontend origin in production; multiple allowed origins can be comma-separated.

The deployed frontend defaults to `https://capstone-project-2egb.onrender.com/api`. To override it, set `VITE_API_BASE_URL` to an absolute backend URL in the frontend deployment environment and rebuild. Relative values such as `/api` are only used during local development.

## Run locally

Start the backend in one terminal:

```powershell
cd backend
npm install
npm run dev
```

Start the frontend in another terminal:

```powershell
cd frontend/ui_work
npm install
npm run dev
```

Vite prints the local frontend URL when it starts. The backend health endpoint is available at `http://localhost:5000/api/health`.

## Build and preview

From `frontend/ui_work`:

```powershell
npm run build
npm run preview
```

The backend can be started for production with `npm start` from `backend`.

## API areas

The backend exposes `/api` routes for authentication, students, classes, attendance, grades, invoices, payments, announcements, admissions, contact messages, visits, dashboard data, and health checks. Most portal endpoints require authentication; administrator routes require the administrator role.

## Seed data warning

`backend/seed.js` is destructive: it deletes all documents in the `User`, `StudentProfile`, and `Class` collections before creating development sample data. Run `npm run seed` only against a disposable local database, never against a shared or production database. Development account details are defined in the seed script; change sample passwords before using any seeded account outside local development.

## Media and ignored assets

Video URLs are maintained in `frontend/ui_work/src/data/media.js`. The frontend `.gitignore` excludes `frontend/ui_work/src/assets/`; some pages still import local photographs from that directory. Keep those required image files available in a fresh checkout, or update those image references before building without them.
