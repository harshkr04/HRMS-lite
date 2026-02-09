import { useState, useEffect } from 'react';

/**
 * AttendanceForm Component
 * Form for marking employee attendance
 */
function AttendanceForm({ employees, onSubmit, loading }) {
    const [formData, setFormData] = useState({
        employee_id: '',
        date: new Date().toISOString().split('T')[0],
        status: 'Present'
    });

    const [errors, setErrors] = useState({});

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        // Clear error when user makes selection
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    // Validate form
    const validateForm = () => {
        const newErrors = {};

        if (!formData.employee_id) {
            newErrors.employee_id = 'Please select an employee';
        }

        if (!formData.date) {
            newErrors.date = 'Please select a date';
        }

        if (!formData.status) {
            newErrors.status = 'Please select attendance status';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        await onSubmit({
            ...formData,
            employee_id: parseInt(formData.employee_id)
        });
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="form-group">
                <label className="form-label" htmlFor="attendance_employee">
                    Select Employee
                </label>
                <select
                    id="attendance_employee"
                    name="employee_id"
                    className={`form-select ${errors.employee_id ? 'error' : ''}`}
                    value={formData.employee_id}
                    onChange={handleChange}
                    disabled={loading || employees.length === 0}
                >
                    <option value="">-- Select Employee --</option>
                    {employees.map((emp) => (
                        <option key={emp.id} value={emp.id}>
                            {emp.employee_id} - {emp.full_name}
                        </option>
                    ))}
                </select>
                {errors.employee_id && (
                    <p className="form-error">{errors.employee_id}</p>
                )}
            </div>

            <div className="form-group">
                <label className="form-label" htmlFor="attendance_date">
                    Date
                </label>
                <input
                    type="date"
                    id="attendance_date"
                    name="date"
                    className={`form-input ${errors.date ? 'error' : ''}`}
                    value={formData.date}
                    onChange={handleChange}
                    disabled={loading}
                />
                {errors.date && (
                    <p className="form-error">{errors.date}</p>
                )}
            </div>

            <div className="form-group">
                <label className="form-label">
                    Attendance Status
                </label>
                <div className="radio-group">
                    <div className="radio-option">
                        <input
                            type="radio"
                            id="status_present"
                            name="status"
                            value="Present"
                            className="radio-input"
                            checked={formData.status === 'Present'}
                            onChange={handleChange}
                            disabled={loading}
                        />
                        <label htmlFor="status_present" className="radio-label present">
                            ✓ Present
                        </label>
                    </div>
                    <div className="radio-option">
                        <input
                            type="radio"
                            id="status_absent"
                            name="status"
                            value="Absent"
                            className="radio-input"
                            checked={formData.status === 'Absent'}
                            onChange={handleChange}
                            disabled={loading}
                        />
                        <label htmlFor="status_absent" className="radio-label absent">
                            ✕ Absent
                        </label>
                    </div>
                </div>
                {errors.status && (
                    <p className="form-error">{errors.status}</p>
                )}
            </div>

            <button
                type="submit"
                className="btn btn-primary btn-full"
                disabled={loading || employees.length === 0}
            >
                {loading ? 'Marking...' : '📝 Mark Attendance'}
            </button>

            {employees.length === 0 && (
                <p className="form-error mt-md text-center">
                    Please add employees first before marking attendance.
                </p>
            )}
        </form>
    );
}

export default AttendanceForm;
