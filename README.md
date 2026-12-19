# DevTracker — Developer Job Application Tracker

**DevTracker** is a modern, full-stack MERN + TypeScript web application designed to help developers organize job applications, track interview stages, and monitor career progress in one distraction-free workspace.

---

## Key Features

- **Unified Application Dashboard:** View total applications, interviews, offers, and pending statuses at a glance.
- **Pipeline Status Tracking:** Organize opportunities across stages (`Applied`, `Interview`, `Offer`, `Rejected`).
- **Smart Search & Filters:** Filter applications quickly by company, role, work mode, or status.
- **Detailed Job Records:** Save company names, job links, salary details, locations, and personal notes.
- **Secure Authentication:** Private user accounts powered by JWT authentication and password hashing.
- **Modern Glassmorphic UI:** Responsive dark-mode interface built with Tailwind CSS and Lucide icons.

---

## Tech Stack

### Frontend (`client/`)

- **React 19** with **TypeScript**
- **Vite** (Build tool)
- **Tailwind CSS** (Styling)
- **React Router DOM** (Routing)
- **Axios** & **React Hot Toast** (API communication & notifications)
- **Lucide React** (Icons)

### Backend (`server/`)

- **Node.js** & **Express.js**
- **MongoDB** & **Mongoose**
- **JSON Web Tokens (JWT)** & **bcryptjs** (Authentication)
- **CORS** & **dotenv**

---

## Project Structure

```text
devtracker/
├── client/                 # React + TypeScript frontend
│   ├── public/             # Static assets & custom SVG icons
│   └── src/
│       ├── components/     # Reusable UI & landing components
│       ├── context/        # AuthContext for state management
│       ├── pages/          # Landing, Login, Register, Dashboard
│       ├── services/       # Axios API configuration
│       └── types/          # TypeScript interfaces
├── server/                 # Node.js + Express backend
│   └── src/
│       ├── config/         # Database connection
│       ├── controllers/    # Route logic
│       ├── middlewares/    # Auth & error handling
│       ├── models/         # Mongoose schemas
│       └── routes/         # Express API routes
├── .gitignore
└── README.md
```

---

## Getting Started Locally

### 1. Clone the Repository

```bash
git clone https://github.com/ganesh2394/devtracker-job-portal.git
cd devtracker
```

### 2. Setup Backend (`server`)

```bash
cd server
npm install
```

Create a `.env` file inside `server/` and add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_key
CLIENT_URL=http://localhost:5173
```

Start the backend server:

```bash
npm run dev
```

### 3. Setup Frontend (`client`)

Open a new terminal and run:

```bash
cd client
npm install
```

Create a `.env` file inside `client/` and add:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

---

## License

This project is open-source and available under the [MIT License](LICENSE).
