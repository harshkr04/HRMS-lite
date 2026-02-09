# HRMS Lite 🏢

A lightweight Human Resource Management System for managing employees and attendance. Single-admin application with no authentication required.

🔗 **Live Demo:** [https://hrms-lite-xi-ten.vercel.app](https://hrms-lite-xi-ten.vercel.app)

---

## ✨ Features

### Employee Management
- Add employees (ID, Name, Email, Department)
- View all employees
- Delete employees
- Duplicate ID prevention
- Email validation

### Attendance Management
- Mark attendance (Present/Absent)
- Date picker
- View attendance history per employee

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18 + Vite |
| Backend | FastAPI (Python) |
| Database | SQLite |
| Deployment | Vercel (Frontend) + Render (Backend) |

---

## 🚀 Local Setup

### Backend
```bash
cd backend
pip install -r requirements.txt
python main.py
# Runs on http://localhost:8000
```

### Frontend
```bash
cd frontend
npm install
npm run dev
# Runs on http://localhost:5173
```

---

## 📚 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/employees` | Get all employees |
| POST | `/employees` | Create employee |
| DELETE | `/employees/{id}` | Delete employee |
| POST | `/attendance` | Mark attendance |
| GET | `/attendance/{id}` | Get attendance records |

API Docs: `{backend-url}/docs`

---

## ⚠️ Assumptions & Limitations

- **Single admin** – No authentication/login
- **SQLite** – Data resets on Render redeploy (ephemeral storage)
- **No edit** – Employees can only be deleted, not updated
- **No bulk operations** – One record at a time

---

## 📁 Project Structure

```
HRMS-Lite/
├── backend/          # FastAPI + SQLAlchemy
├── frontend/         # React + Vite
├── README.md
└── DEPLOYMENT_GUIDE.md
```

---

**Built with React & FastAPI**
