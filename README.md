# APEX MOTORS — Car Showroom Management System

Full-stack Luxury Car Showroom Website & Management System built with **React 18 + Vite + Tailwind CSS + Axios** on the frontend and **Node.js + Express + SQLite (`sql.js`) + JWT + Multer** on the backend.

## Folder Structure

```text
car-showroom/
├── frontend/
│   ├── public/images/         # Studio automotive photography
│   ├── src/
│   │   ├── components/        # Navbar, Footer, CarCard, EMICalculator, TestDriveModal, EnquiryForm
│   │   ├── pages/             # Home, Catalog, CarDetails, About, Services, Contact, Admin
│   │   ├── services/api.js    # Axios client & API helpers
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── backend/
│   ├── config/env.js
│   ├── controllers/           # Auth, Cars, Bookings, Enquiries, Customers
│   ├── database/database.js   # sql.js SQLite schema, seed data & file persistence
│   ├── middleware/            # JWT auth & Multer image upload
│   ├── routes/
│   ├── uploads/
│   ├── server.js
│   ├── .env
│   └── package.json
├── package.json               # Root concurrently scripts
└── .gitignore
```

## Database Tables (`sql.js`)

- `Admin` — Showroom administrator accounts (`bcryptjs` hashed passwords)
- `Cars` — New, Certified Pre-Owned, and Electric inventory across BMW, Mercedes-Benz, Audi, Toyota, Hyundai, Kia, Tata, Mahindra, and Honda
- `Customers` — Customer profiles automatically synced from bookings & enquiries
- `Bookings` — VIP test drive reservations
- `Enquiries` — Vehicle & general showroom enquiries

## Running Locally

From `car-showroom/`:

```bash
npm run dev
```

- **Frontend (Vite + React)**: http://localhost:5173
- **Backend (Express API)**: http://localhost:5000
- **Health Endpoint**: http://localhost:5000/api/health

### Demo Admin Console (`/admin`)
- **Email**: `admin@apexmotors.com`
- **Password**: `Admin@123`
