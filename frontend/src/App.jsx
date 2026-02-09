import { useState } from 'react'
import EmployeeManagement from './pages/EmployeeManagement'
import AttendanceManagement from './pages/AttendanceManagement'

function App() {
    const [activeTab, setActiveTab] = useState('employees')

    return (
        <div className="app">
            {/* Header */}
            <header className="header">
                <div className="header-content">
                    <div className="logo">
                        <div className="logo-icon">HR</div>
                        <span className="logo-text">HRMS Lite</span>
                    </div>

                    <nav className="nav">
                        <button
                            className={`nav-btn ${activeTab === 'employees' ? 'active' : ''}`}
                            onClick={() => setActiveTab('employees')}
                        >
                            👥 Employees
                        </button>
                        <button
                            className={`nav-btn ${activeTab === 'attendance' ? 'active' : ''}`}
                            onClick={() => setActiveTab('attendance')}
                        >
                            📅 Attendance
                        </button>
                    </nav>
                </div>
            </header>

            {/* Main Content */}
            <main className="main-content">
                {activeTab === 'employees' ? (
                    <EmployeeManagement />
                ) : (
                    <AttendanceManagement />
                )}
            </main>

            {/* Footer */}
            <footer className="footer">
                <p>HRMS Lite v1.0.0 • Built with ❤️ using React & FastAPI</p>
            </footer>
        </div>
    )
}

export default App
