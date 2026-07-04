# Titan Fitness Gym & Client Lead CRM

A modern, responsive, production-ready full-stack application featuring:
1. **Titan Fitness Gym**: A premium marketing website with sections (Home, About, Services, Membership Plans, Trainers, BMI Calculator, Gallery with lightbox, Testimonials, FAQ, Contact Form).
2. **Client Lead Management CRM**: An admin dashboard to view, filter, track status, add notes, and delete lead data captured from the Gym website.

---

## Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, Framer Motion, Lucide React, Axios, React Router.
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB (via Mongoose ODM).
- **Authentication**: JWT (JSON Web Tokens) with secure password hashing via `bcryptjs`.

---

## Directory Structure

```text
titan-fitness-crm/
├── backend/            # Express REST API server
│   ├── middleware/     # Auth checks
│   ├── models/         # Mongoose schemas (Lead, User)
│   ├── routes/         # API endpoints (auth, leads)
│   ├── scripts/        # Database seed script
│   ├── server.js       # Main server entrypoint
│   └── package.json
├── frontend/           # React SPA powered by Vite & Tailwind
│   ├── src/
│   │   ├── components/ # Gym and CRM UI components
│   │   ├── index.css   # Custom styles & Tailwind
│   │   ├── App.jsx     # Route router & entry code
│   │   └── main.jsx
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
└── README.md
```

---

## Local Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v16+ recommended)
- [MongoDB](https://www.mongodb.com/) (running locally, or MongoDB Atlas connection URL)

### 1. Set Up the Backend
1. Open a terminal and navigate to the `backend/` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file from the example:
   ```bash
   cp .env.example .env
   ```
   *(Or create it manually and add your variables. Default: `PORT=5000`, `MONGO_URI=mongodb://127.0.0.1:27017/titan_fitness_crm`, `JWT_SECRET=supersecrettokenkey`)*
4. Run the seed script to set up the default admin user and sample leads:
   ```bash
   npm run seed
   ```
5. Start the backend development server:
   ```bash
   npm run dev
   ```
   The backend will run on `http://localhost:5000`.

### 2. Set Up the Frontend
1. Open a new terminal and navigate to the `frontend/` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite React development server:
   ```bash
   npm run dev
   ```
   Open the browser at `http://localhost:5173`.

---

## Testing the Application

1. Go to the Gym landing page: `http://localhost:5173/`.
2. Scroll down to the **Contact Form** or click **Join Now** / **Free Trial** to open the modal.
3. Submit a new lead. You'll see a success toast notification.
4. Navigate to the Admin Login page: `http://localhost:5173/admin/login`.
5. Enter the credentials:
   - **Username**: `admin`
   - **Password**: `admin123`
6. Once logged in, you will be redirected to the **Admin Dashboard** (`http://localhost:5173/admin/dashboard`):
   - Review leads grouped by status.
   - Filter leads by type, search by name.
   - Click "View Details" to view lead messages, and append follow-up notes.
   - Update lead status (e.g. from "New" to "Contacted", "Converted", etc.).
   - Delete leads.

---

## Live Deployment Instructions

### 1. Database (MongoDB Atlas)
1. Sign up for a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a shared (free) cluster.
3. Add a database user with read/write permissions.
4. Allow access from anywhere (`0.0.0.0/0`) under Network Access.
5. Copy the connection string and use it as `MONGO_URI` in the backend's environment variables.

### 2. Backend (Render / Heroku)
1. Push your repository to GitHub.
2. Sign in to [Render](https://render.com/).
3. Create a new **Web Service** and connect your GitHub repository.
4. Set the **Root Directory** to `backend`.
5. Set the **Build Command** to `npm install`.
6. Set the **Start Command** to `node server.js`.
7. In the **Environment** tab, add:
   - `MONGO_URI`: *Your MongoDB Atlas connection string*
   - `JWT_SECRET`: *A secure random string*
   - `PORT`: `5000` (or leave empty, Render assigns it dynamically)
8. Deploy and copy the Web Service URL (e.g., `https://titan-fitness-api.onrender.com`).

### 3. Frontend (Vercel / Netlify)
1. Go to [Vercel](https://vercel.com/) or [Netlify](https://www.netlify.com/).
2. Create a new project and import your GitHub repository.
3. Set the **Root Directory** to `frontend`.
4. Vite build commands are detected automatically:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. In environment variables, add:
   - `VITE_API_URL`: *The URL of your deployed backend service (e.g. `https://titan-fitness-api.onrender.com`)*
6. Deploy! Vercel will automatically configure the routing redirect using the included `vercel.json`.
