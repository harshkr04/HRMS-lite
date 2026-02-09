import { useState, useEffect } from 'react';
import { getEmployees, getAttendance, markAttendance } from '../services/api';
import AttendanceForm from '../components/AttendanceForm';
import AttendanceTable from '../components/AttendanceTable';
import Alert from '../components/Alert';
import Loading from '../components/Loading';

/**
 * AttendanceManagement Page
 * Handles attendance marking and viewing
 */
function AttendanceManagement() {
    const [employees, setEmployees] = useState([]);
    const [attendance, setAttendance] = useState([]);
    const [selectedEmployee, setSelectedEmployee] = useState('');
    const [loadingEmployees, setLoadingEmployees] = useState(true);
    const [loadingAttendance, setLoadingAttendance] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [alert, setAlert] = useState({ type: '', message: '' });

    // Fetch employees on mount
    useEffect(() => {
        fetchEmployees();
    }, []);

    // Auto-dismiss alerts after 5 seconds
    useEffect(() => {
        if (alert.message) {
            const timer = setTimeout(() => {
                setAlert({ type: '', message: '' });
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [alert]);

    // Fetch all employees
    const fetchEmployees = async () => {
        try {
            setLoadingEmployees(true);
            const data = await getEmployees();
            setEmployees(data.employees || []);
        } catch (error) {
            console.error('Error fetching employees:', error);
            setAlert({
                type: 'error',
                message: error.response?.data?.detail || 'Failed to load employees. Please check if the backend is running.'
            });
        } finally {
            setLoadingEmployees(false);
        }
    };

    // Fetch attendance for selected employee
    const fetchAttendance = async (employeeId) => {
        if (!employeeId) {
            setAttendance([]);
            return;
        }

        try {
            setLoadingAttendance(true);
            const data = await getAttendance(employeeId);
            setAttendance(data.attendance_records || []);
        } catch (error) {
            console.error('Error fetching attendance:', error);
            setAlert({
                type: 'error',
                message: error.response?.data?.detail || 'Failed to load attendance records.'
            });
            setAttendance([]);
        } finally {
            setLoadingAttendance(false);
        }
    };

    // Handle marking attendance
    const handleMarkAttendance = async (attendanceData) => {
        try {
            setSubmitting(true);
            await markAttendance(attendanceData);

            const emp = employees.find(e => e.id === attendanceData.employee_id);
            const empName = emp ? emp.full_name : 'Employee';

            setAlert({
                type: 'success',
                message: `Attendance marked as "${attendanceData.status}" for ${empName} on ${attendanceData.date}`
            });

            // Update selected employee and refresh attendance
            setSelectedEmployee(attendanceData.employee_id.toString());
            await fetchAttendance(attendanceData.employee_id);

            return true;
        } catch (error) {
            console.error('Error marking attendance:', error);
            setAlert({
                type: 'error',
                message: error.response?.data?.detail || 'Failed to mark attendance. Please try again.'
            });
            return false;
        } finally {
            setSubmitting(false);
        }
    };

    // Handle employee selection for viewing attendance
    const handleEmployeeSelect = (e) => {
        const employeeId = e.target.value;
        setSelectedEmployee(employeeId);
        if (employeeId) {
            fetchAttendance(employeeId);
        } else {
            setAttendance([]);
        }
    };

    if (loadingEmployees) {
        return (
            <div className="page-grid">
                <div className="page-header">
                    <h1 className="page-title">📅 Attendance Management</h1>
                    <p className="page-subtitle">
                        Mark and track employee attendance
                    </p>
                </div>
                <Loading message="Loading employees..." />
            </div>
        );
    }

    return (
        <div className="page-grid">
            {/* Page Header */}
            <div className="page-header">
                <h1 className="page-title">📅 Attendance Management</h1>
                <p className="page-subtitle">
                    Mark and track employee attendance
                </p>
            </div>

            {/* Alert Messages */}
            <Alert
                type={alert.type}
                message={alert.message}
                onClose={() => setAlert({ type: '', message: '' })}
            />

            {/* Two Column Layout */}
            <div className="two-column-layout">
                {/* Left Column - Mark Attendance Form */}
                <div className="card">
                    <div className="card-header">
                        <h2 className="card-title">
                            <span className="card-title-icon">📝</span>
                            Mark Attendance
                        </h2>
                    </div>
                    <AttendanceForm
                        employees={employees}
                        onSubmit={handleMarkAttendance}
                        loading={submitting}
                    />
                </div>

                {/* Right Column - Attendance Records */}
                <div className="card">
                    <div className="card-header">
                        <h2 className="card-title">
                            <span className="card-title-icon">📊</span>
                            Attendance Records
                        </h2>
                    </div>

                    {/* Employee Selector for Viewing */}
                    <div className="form-group">
                        <label className="form-label" htmlFor="view_employee">
                            View Attendance For
                        </label>
                        <select
                            id="view_employee"
                            className="form-select"
                            value={selectedEmployee}
                            onChange={handleEmployeeSelect}
                            disabled={employees.length === 0}
                        >
                            <option value="">-- Select Employee --</option>
                            {employees.map((emp) => (
                                <option key={emp.id} value={emp.id}>
                                    {emp.employee_id} - {emp.full_name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <AttendanceTable
                        attendance={attendance}
                        loading={loadingAttendance}
                        selectedEmployee={selectedEmployee}
                        employees={employees}
                    />
                </div>
            </div>
        </div>
    );
}

export default AttendanceManagement;
