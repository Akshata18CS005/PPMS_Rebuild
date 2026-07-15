# NTT DATA - Project Portfolio Management System (PPMS)

A comprehensive Enterprise Project Portfolio Management System similar to PlanView Changepoint and Microsoft EPM, built with the NTT DATA light navy color theme.

## 🚀 Tech Stack

- **Backend**: Node.js + Express.js
- **ORM**: Prisma
- **Database**: Microsoft SQL Server
- **Frontend**: React.js + Vite
- **Charts**: Recharts
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **State Management**: TanStack React Query

## 📋 Features

- **Executive Dashboard** - KPIs, charts, project health, milestones
- **Portfolio Management** - Manage project portfolios and programs
- **Project Management** - Full CRUD with phases, health, budget tracking
- **Task Management** - Tasks with sub-tasks, assignments, progress tracking
- **Resource Management** - Team resources and allocation tracking
- **Timesheet Management** - Time logging, submission, and approval workflow
- **Risk & Issue Tracking** - Per-project risk/issue register
- **Reports & Analytics** - Project status, budget variance, timesheet summary
- **User Management** - Role-based access (Admin, Manager, User)
- **Settings** - Profile management, password change

## ⚙️ Setup Instructions

### Prerequisites

- Node.js v24+ (bundled with Visual Studio 2022)
- Microsoft SQL Server (installed)
- Git

### 1. Database Setup

1. Open SQL Server Management Studio (SSMS)
2. Create a new database named `PPMS_DB`
3. Update the connection string in `server/.env`:

```env
DATABASE_URL="sqlserver://localhost:1433;database=PPMS_DB;user=sa;password=YourPassword123!;encrypt=false;trustServerCertificate=true"
```

### 2. Backend Setup

```bash
cd server
npm install
npx prisma generate
npx prisma migrate dev --name init
node src/seed.js
node src/index.js
```

### 3. Frontend Setup

```bash
cd client
npm install
npm run dev
```

### 4. Quick Start (Windows)

Double-click `start-ppms.bat` to launch both servers.

## 🌐 Access Points

| Service  | URL                       |
| -------- | ------------------------- |
| Frontend | http://localhost:3000     |
| Backend  | http://localhost:5000     |
| API      | http://localhost:5000/api |

## 🔑 Default Login Credentials

| Role    | Email                     | Password  |
| ------- | ------------------------- | --------- |
| Admin   | admin@nttdata.com         | Admin@123 |
| Manager | sarah.johnson@nttdata.com | User@123  |
| Manager | michael.chen@nttdata.com  | User@123  |
| User    | alex.rivera@nttdata.com   | User@123  |
| User    | priya.patel@nttdata.com   | User@123  |
| User    | james.wilson@nttdata.com  | User@123  |

## 📁 Project Structure

```
PPMS/
├── server/                     # Backend API
│   ├── prisma/
│   │   └── schema.prisma       # Database schema
│   ├── src/
│   │   ├── controllers/        # Business logic
│   │   ├── middleware/         # Auth middleware
│   │   ├── routes/             # API routes
│   │   ├── index.js            # Express server
│   │   └── seed.js             # Sample data
│   ├── .env                    # Environment config
│   └── package.json
│
├── client/                     # React Frontend
│   ├── src/
│   │   ├── components/
│   │   │   └── Layout/         # Sidebar, Header
│   │   ├── context/
│   │   │   └── AuthContext.jsx # Authentication
│   │   ├── pages/              # All page components
│   │   ├── utils/
│   │   │   └── api.js          # API client
│   │   ├── App.jsx             # Routes
│   │   ├── main.jsx            # Entry point
│   │   └── index.css           # Global styles + NTT DATA theme
│   ├── .env                    # VITE_API_URL
│   └── package.json
│
├── start-ppms.bat              # Windows quick start
└── README.md
```

## 🎨 Color Theme

Based on NTT DATA Group website (light navy variant):

| Token                  | Color     | Usage             |
| ---------------------- | --------- | ----------------- |
| `--color-primary`      | `#1a3c6e` | Main navy blue    |
| `--color-primary-dark` | `#0f2347` | Sidebar, hover    |
| `--color-accent`       | `#0099dc` | Highlights, CTAs  |
| `--color-success`      | `#16a34a` | On track, done    |
| `--color-warning`      | `#d97706` | At risk, pending  |
| `--color-danger`       | `#dc2626` | Off track, errors |

## 📡 API Endpoints

| Module     | Endpoints                                  |
| ---------- | ------------------------------------------ |
| Auth       | `POST /api/auth/login`, `GET /api/auth/me` |
| Projects   | `GET/POST/PUT/DELETE /api/projects`        |
| Tasks      | `GET/POST/PUT/DELETE /api/tasks`           |
| Portfolios | `GET/POST/PUT/DELETE /api/portfolios`      |
| Resources  | `GET/POST/PUT/DELETE /api/resources`       |
| Timesheets | `GET/POST /api/timesheets`                 |
| Dashboard  | `GET /api/dashboard/summary`               |
| Reports    | `GET /api/reports/project-status`          |

## 🔧 Environment Configuration

### Server `.env`

```env
DATABASE_URL="sqlserver://localhost:1433;database=PPMS_DB;user=sa;password=YourPassword!;encrypt=false;trustServerCertificate=true"
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

### Client `.env`

```env
VITE_API_URL=http://localhost:5000/api
```
