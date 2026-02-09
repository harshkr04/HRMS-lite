import { useState, useEffect } from 'react';
import { getEmployees, createEmployee, deleteEmployee } from '../services/api';
import EmployeeForm from '../components/EmployeeForm';
import EmployeeTable from '../components/EmployeeTable';
import Alert from '../components/Alert';

/**
 * EmployeeManagement Page
 * Handles employee CRUD operations
 */
function EmployeeManagement() {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [deletingId, setDeletingId] = useState(null);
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
            setLoading(true);
            const data = await getEmployees();
            setEmployees(data.employees || []);
        } catch (error) {
            console.error('Error fetching employees:', error);
            setAlert({
                type: 'error',
                message: error.response?.data?.detail || 'Failed to load employees. Please check if the backend is running.'
            });
        } finally {
            setLoading(false);
        }
    };

    // Handle adding a new employee
    const handleAddEmployee = async (employeeData) => {
        try {
            setSubmitting(true);
            await createEmployee(employeeData);
            setAlert({
                type: 'success',
                message: `Employee "${employeeData.full_name}" added successfully!`
            });
            await fetchEmployees();
            return true;
        } catch (error) {
            console.error('Error creating employee:', error);
            setAlert({
                type: 'error',
                message: error.response?.data?.detail || 'Failed to add employee. Please try again.'
            });
            return false;
        } finally {
            setSubmitting(false);
        }
    };

    // Handle deleting an employee
    const handleDeleteEmployee = async (employeeId) => {
        if (!window.confirm('Are you sure you want to delete this employee? This will also delete all their attendance records.')) {
            return;
        }

        try {
            setDeletingId(employeeId);
            await deleteEmployee(employeeId);
            setAlert({
                type: 'success',
                message: 'Employee deleted successfully!'
            });
            await fetchEmployees();
        } catch (error) {
            console.error('Error deleting employee:', error);
            setAlert({
                type: 'error',
                message: error.response?.data?.detail || 'Failed to delete employee. Please try again.'
            });
        } finally {
            setDeletingId(null);
        }
    };

    return (
        <div className="page-grid">
            {/* Page Header */}
            <div className="page-header">
                <h1 className="page-title">👥 Employee Management</h1>
                <p className="page-subtitle">
                    Add, view, and manage your organization's employees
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
                {/* Left Column - Add Employee Form */}
                <div className="card">
                    <div className="card-header">
                        <h2 className="card-title">
                            <span className="card-title-icon">➕</span>
                            Add Employee
                        </h2>
                    </div>
                    <EmployeeForm
                        onSubmit={handleAddEmployee}
                        loading={submitting}
                    />
                </div>

                {/* Right Column - Employee Table */}
                <div className="card">
                    <div className="card-header">
                        <h2 className="card-title">
                            <span className="card-title-icon">📋</span>
                            Employee Directory
                        </h2>
                        <span style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-size-sm)' }}>
                            {employees.length} {employees.length === 1 ? 'employee' : 'employees'}
                        </span>
                    </div>
                    <EmployeeTable
                        employees={employees}
                        loading={loading}
                        onDelete={handleDeleteEmployee}
                        deletingId={deletingId}
                    />
                </div>
            </div>
        </div>
    );
}

export default EmployeeManagement;
