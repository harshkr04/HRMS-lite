# HRMS Lite 🏢

A lightweight Human Resource Management System for managing employees and attendance. Built with **FastAPI** (Python) backend and **React + Vite** frontend.

![HRMS Lite](https://img.shields.io/badge/version-1.0.0-blue.svg)
![FastAPI](https://img.shields.io/badge/FastAPI-0.109.0-009688.svg)
![React](https://img.shields.io/badge/React-18.2.0-61DAFB.svg)
![SQLite](https://img.shields.io/badge/SQLite-3-003B57.svg)

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Local Development Setup](#-local-development-setup)
- [API Documentation](#-api-documentation)
- [Deployment](#-deployment)
- [Database Schema](#-database-schema)
- [Screenshots](#-screenshots)
- [Assumptions & Limitations](#-assumptions--limitations)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

### Employee Management
- ✅ Add new employees with unique Employee ID
- ✅ View all employees in a sortable table
- ✅ Delete employees (with cascade delete for attendance)
- ✅ Prevent duplicate Employee IDs
- ✅ Form validation for all required fields
- ✅ Email format validation

### Attendance Management
- ✅ Mark attendance for any employee
- ✅ Select from Present/Absent status
- ✅ Date picker for attendance date
- ✅ View attendance history per employee
- ✅ Attendance statistics (Present/Absent counts)
- ✅ Update attendance if already marked for a date

### User Experience
- ✅ Modern, professional dark theme UI
- ✅ Responsive design (mobile-friendly)
- ✅ Loading states for all operations
- ✅ Empty states with helpful messages
- ✅ Success/Error alerts with auto-dismiss
- ✅ Confirmation dialogs for destructive actions

---

## 🛠 Tech Stack

### Backend
| Technology | Purpose |
|------------|---------|
| **FastAPI** | REST API framework |
| **SQLAlchemy** | ORM for database operations |
| **SQLite** | Lightweight database |
| **Pydantic** | Data validation and serialization |
| **Uvicorn** | ASGI server |

### Frontend
| Technology | Purpose |
|------------|---------|
| **React 18** | UI library |
| **Vite** | Build tool and dev server |
| **Axios** | HTTP client for API calls |
| **CSS3** | Styling (custom design system) |

---

## 📁 Project Structure

```
HRMS-Lite/
├── backend/
│   ├── main.py           # FastAPI app & routes
│   ├── database.py       # Database configuration
│   ├── models.py         # SQLAlchemy models
│   ├── schemas.py        # Pydantic schemas
│   ├── crud.py           # Database operations
│   └── requirements.txt  # Python dependencies
│
├── frontend/
│   ├── public/
│   │   └── vite.svg      # App icon
│   ├── src/
│   │   ├── components/
│   │   │   ├── Alert.jsx
│   │   │   ├── Loading.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   ├── EmployeeForm.jsx
│   │   │   ├── EmployeeTable.jsx
│   │   │   ├── AttendanceForm.jsx
│   │   │   └── AttendanceTable.jsx
│   │   ├── pages/
│   │   │   ├── EmployeeManagement.jsx
│   │   │   └── AttendanceManagement.jsx
│   │   ├── services/
│   │   │   └── api.js    # Axios API client
│   │   ├── App.jsx       # Main app component
│   │   ├── main.jsx      # React entry point
│   │   └── index.css     # Global styles
│   ├── index.html        # HTML template
│   ├── vite.config.js    # Vite configuration
│   ├── package.json      # Node dependencies
│   ├── .env              # Environment variables
│   └── .env.example      # Example env file
│
└── README.md             # This file
```

---

## 🚀 Local Development Setup

### Prerequisites

- **Python 3.9+** ([Download](https://www.python.org/downloads/))
- **Node.js 18+** ([Download](https://nodejs.org/))
- **Git** ([Download](https://git-scm.com/))

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd HRMS-Lite
```

### Step 2: Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the backend server
python main.py
```

The backend will start at: **http://localhost:8000**

API Documentation available at:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

### Step 3: Frontend Setup

Open a **new terminal** and run:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Run the development server
npm run dev
```

The frontend will start at: **http://localhost:5173**

### Step 4: Open the Application

Open your browser and go to: **http://localhost:5173**

---

## 📚 API Documentation

### Base URL
- Local: `http://localhost:8000`
- Production: Your Render backend URL

### Endpoints

#### Health Check
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Basic health check |
| GET | `/health` | Detailed health status |

#### Employees
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/employees` | Get all employees |
| POST | `/employees` | Create a new employee |
| GET | `/employees/{id}` | Get employee by ID |
| DELETE | `/employees/{id}` | Delete an employee |

#### Attendance
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/attendance` | Mark attendance |
| GET | `/attendance/{employee_id}` | Get attendance records |

### Request/Response Examples

#### Create Employee
```http
POST /employees
Content-Type: application/json

{
  "employee_id": "EMP001",
  "full_name": "John Doe",
  "email": "john.doe@company.com",
  "department": "Engineering"
}
```

Response (201 Created):
```json
{
  "id": 1,
  "employee_id": "EMP001",
  "full_name": "John Doe",
  "email": "john.doe@company.com",
  "department": "Engineering",
  "created_at": "2024-01-15T10:30:00"
}
```

#### Mark Attendance
```http
POST /attendance
Content-Type: application/json

{
  "employee_id": 1,
  "date": "2024-01-15",
  "status": "Present"
}
```

Response (201 Created):
```json
{
  "id": 1,
  "employee_id": 1,
  "date": "2024-01-15",
  "status": "Present",
  "created_at": "2024-01-15T10:35:00"
}
```

---

## 🌐 Deployment

### Backend Deployment (Render)

1. **Create a Render Account**
   - Go to [render.com](https://render.com) and sign up

2. **Create New Web Service**
   - Click "New" → "Web Service"
   - Connect your GitHub/GitLab repository
   - Select the repository containing your code

3. **Configure the Service**
   - **Name**: `hrms-lite-backend`
   - **Root Directory**: `backend`
   - **Environment**: `Python 3`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`

4. **Environment Variables** (Optional)
   - `DATABASE_URL`: Leave empty for SQLite (default)
   - `CORS_ORIGINS`: Your frontend URL (e.g., `https://your-app.vercel.app`)

5. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment to complete
   - Note down your backend URL (e.g., `https://hrms-lite-backend.onrender.com`)

### Frontend Deployment (Vercel)

1. **Create a Vercel Account**
   - Go to [vercel.com](https://vercel.com) and sign up

2. **Import Project**
   - Click "Add New" → "Project"
   - Import your Git repository

3. **Configure the Project**
   - **Root Directory**: `frontend`
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `dist` (default)

4. **Environment Variables**
   - Add: `VITE_API_URL` = `https://your-render-backend-url.onrender.com`

5. **Deploy**
   - Click "Deploy"
   - Your frontend will be available at `https://your-project.vercel.app`

> 📖 **For detailed step-by-step deployment instructions with troubleshooting tips, see [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)**

---

## 🗄 Database Schema

### Employees Table
| Column | Type | Constraints |
|--------|------|-------------|
| id | INTEGER | PRIMARY KEY, AUTOINCREMENT |
| employee_id | VARCHAR(50) | UNIQUE, NOT NULL, INDEX |
| full_name | VARCHAR(100) | NOT NULL |
| email | VARCHAR(100) | NOT NULL |
| department | VARCHAR(100) | NOT NULL |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP |

### Attendance Table
| Column | Type | Constraints |
|--------|------|-------------|
| id | INTEGER | PRIMARY KEY, AUTOINCREMENT |
| employee_id | INTEGER | FOREIGN KEY → employees.id, ON DELETE CASCADE |
| date | DATE | NOT NULL |
| status | VARCHAR(20) | NOT NULL (Present/Absent) |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP |

### Entity Relationship Diagram
```
┌─────────────────────┐         ┌─────────────────────┐
│     EMPLOYEES       │         │     ATTENDANCE      │
├─────────────────────┤         ├─────────────────────┤
│ id (PK)             │───┐     │ id (PK)             │
│ employee_id (UK)    │   │     │ employee_id (FK)────│
│ full_name           │   └────>│ date                │
│ email               │         │ status              │
│ department          │         │ created_at          │
│ created_at          │         └─────────────────────┘
└─────────────────────┘
```

---

## 📸 Screenshots

### Employee Management
- Add new employees with validated forms
- View all employees in a professional table
- Delete employees with confirmation

### Attendance Management
- Mark attendance with employee dropdown
- Select date and status (Present/Absent)
- View attendance history with statistics

---

## ⚠️ Assumptions & Limitations

### Assumptions
1. **Single Admin System**: No authentication required - designed for single admin use
2. **Local SQLite**: Uses SQLite for simplicity; can be upgraded to PostgreSQL for production
3. **Daily Attendance**: One attendance record per employee per day
4. **Simple Workflow**: Basic CRUD operations without complex business logic

### Limitations
1. **No Authentication**: No user login/logout functionality
2. **No Multi-tenancy**: Single organization support only
3. **No Reporting**: No advanced analytics or report generation
4. **No Bulk Operations**: Add/mark employees one at a time
5. **No Edit Employee**: Employees can only be deleted, not edited
6. **SQLite Constraints**: Not suitable for high-concurrency production environments

### Future Enhancements
- [ ] Add user authentication
- [ ] Employee edit functionality
- [ ] Bulk attendance marking
- [ ] Export reports (PDF/Excel)
- [ ] Dashboard with analytics
- [ ] PostgreSQL support for production
- [ ] Leave management
- [ ] Department management

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).

---

## 🙏 Acknowledgments

- [FastAPI](https://fastapi.tiangolo.com/) - Modern Python web framework
- [React](https://react.dev/) - UI library
- [Vite](https://vitejs.dev/) - Next-generation frontend tooling
- [SQLAlchemy](https://www.sqlalchemy.org/) - Python SQL toolkit

---

**Built with ❤️ using React & FastAPI**
