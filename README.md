# Resume / CV Builder - Full Stack Web Application

A production-ready Resume/CV Builder web application that allows users to create, edit, save, and download professional resumes as PDFs.

## 📁 Project Structure

```
CV_RESUME Maker/
├── backend/                    # Node.js + Express Backend
│   ├── config/
│   │   └── db.js              # MongoDB connection configuration
│   ├── controllers/
│   │   ├── authController.js  # Authentication logic
│   │   └── resumeController.js # Resume CRUD operations
│   ├── middleware/
│   │   ├── authMiddleware.js  # JWT verification middleware
│   │   └── errorMiddleware.js # Centralized error handling
│   ├── models/
│   │   ├── User.js            # User mongoose model
│   │   └── Resume.js          # Resume mongoose model
│   ├── routes/
│   │   ├── authRoutes.js      # Authentication routes
│   │   └── resumeRoutes.js    # Resume routes
│   ├── services/
│   │   └── pdfService.js      # Puppeteer PDF generation
│   ├── utils/
│   │   └── validators.js      # Input validation helpers
│   ├── .env.example           # Environment variables template
│   ├── package.json           # Backend dependencies
│   └── server.js              # Express server entry point
│
├── frontend/                   # React + Vite Frontend
│   ├── public/
│   │   └── vite.svg
│   ├── src/
│   │   ├── api/
│   │   │   └── axios.js       # Axios instance configuration
│   │   ├── components/
│   │   │   ├── common/
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── Input.jsx
│   │   │   │   ├── Navbar.jsx
│   │   │   │   └── ProtectedRoute.jsx
│   │   │   ├── resume/
│   │   │   │   ├── ResumeForm.jsx
│   │   │   │   ├── ResumePreview.jsx
│   │   │   │   └── ResumeCard.jsx
│   │   │   └── templates/
│   │   │       ├── StudentTemplate.jsx
│   │   │       ├── ProfessionalTemplate.jsx
│   │   │       └── WorkerTemplate.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx # Authentication context
│   │   ├── hooks/
│   │   │   └── useAuth.js     # Custom auth hook
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── ResumeBuilder.jsx
│   │   │   └── Home.jsx
│   │   ├── App.jsx            # Main app component
│   │   ├── main.jsx           # React entry point
│   │   └── index.css          # Global styles + Tailwind
│   ├── .env.example           # Frontend env template
│   ├── index.html             # HTML entry point
│   ├── package.json           # Frontend dependencies
│   ├── vite.config.js         # Vite configuration
│   ├── tailwind.config.js     # Tailwind configuration
│   └── postcss.config.js      # PostCSS configuration
│
└── README.md                   # This file
```

## 🚀 Features

- **User Authentication**: Secure registration and login with JWT tokens
- **Multiple Templates**: Student, Professional, and Worker resume templates
- **Live Preview**: Real-time preview while editing resume
- **PDF Generation**: Download resumes as professionally formatted PDFs
- **Multiple Resumes**: Create and manage multiple resumes per account
- **Responsive Design**: Works on desktop and mobile devices

## 🛠️ Tech Stack

### Frontend
- React 18 with Vite
- JavaScript (ES6+)
- Tailwind CSS
- Axios
- React Router v6

### Backend
- Node.js + Express
- MongoDB with Mongoose
- JWT Authentication
- bcrypt for password hashing
- Puppeteer for PDF generation

## 📋 Prerequisites

- Node.js 18+ installed
- MongoDB database (local or MongoDB Atlas)
- npm or yarn package manager

## 🏃 Running the Application

### Backend Setup

1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file (copy from `.env.example`):
   ```bash
   cp .env.example .env
   ```

4. Update `.env` with your values:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/resume_builder
   JWT_SECRET=your_super_secret_jwt_key_here
   JWT_EXPIRE=7d
   NODE_ENV=development
   FRONTEND_URL=http://localhost:5173
   ```

5. Start the server:
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

### Frontend Setup

1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file:
   ```bash
   cp .env.example .env
   ```

4. Update `.env`:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

5. Start development server:
   ```bash
   npm run dev
   ```

6. Open http://localhost:5173 in your browser

## 🌐 Deployment

### Deploy Backend to Render

1. Create a new Web Service on [Render](https://render.com)
2. Connect your GitHub repository
3. Configure:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment**: Node
4. Add environment variables:
   - `MONGODB_URI`: Your MongoDB Atlas connection string
   - `JWT_SECRET`: A secure random string
   - `JWT_EXPIRE`: 7d
   - `NODE_ENV`: production
   - `FRONTEND_URL`: Your Vercel frontend URL

### Deploy Frontend to Vercel

1. Create a new project on [Vercel](https://vercel.com)
2. Import your GitHub repository
3. Configure:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Add environment variable:
   - `VITE_API_URL`: Your Render backend URL + `/api`

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Resumes (Protected)
- `GET /api/resumes` - Get all user's resumes
- `GET /api/resumes/:id` - Get single resume
- `POST /api/resumes` - Create new resume
- `PUT /api/resumes/:id` - Update resume
- `DELETE /api/resumes/:id` - Delete resume
- `POST /api/resumes/:id/pdf` - Generate PDF

## 📄 License

MIT License - Feel free to use this project for personal or commercial purposes.
