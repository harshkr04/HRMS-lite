import { useState } from 'react';

/**
 * EmployeeForm Component
 * Form for adding new employees with validation
 */
function EmployeeForm({ onSubmit, loading }) {
    const [formData, setFormData] = useState({
        employee_id: '',
        full_name: '',
        email: '',
        department: ''
    });

    const [errors, setErrors] = useState({});

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        // Clear error when user starts typing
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

        if (!formData.employee_id.trim()) {
            newErrors.employee_id = 'Employee ID is required';
        }

        if (!formData.full_name.trim()) {
            newErrors.full_name = 'Full name is required';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }

        if (!formData.department.trim()) {
            newErrors.department = 'Department is required';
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

        const success = await onSubmit(formData);

        if (success) {
            // Reset form on successful submission
            setFormData({
                employee_id: '',
                full_name: '',
                email: '',
                department: ''
            });
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="form-group">
                <label className="form-label" htmlFor="employee_id">
                    Employee ID
                </label>
                <input
                    type="text"
                    id="employee_id"
                    name="employee_id"
                    className={`form-input ${errors.employee_id ? 'error' : ''}`}
                    placeholder="e.g., EMP001"
                    value={formData.employee_id}
                    onChange={handleChange}
                    disabled={loading}
                />
                {errors.employee_id && (
                    <p className="form-error">{errors.employee_id}</p>
                )}
            </div>

            <div className="form-group">
                <label className="form-label" htmlFor="full_name">
                    Full Name
                </label>
                <input
                    type="text"
                    id="full_name"
                    name="full_name"
                    className={`form-input ${errors.full_name ? 'error' : ''}`}
                    placeholder="e.g., John Doe"
                    value={formData.full_name}
                    onChange={handleChange}
                    disabled={loading}
                />
                {errors.full_name && (
                    <p className="form-error">{errors.full_name}</p>
                )}
            </div>

            <div className="form-group">
                <label className="form-label" htmlFor="email">
                    Email Address
                </label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    className={`form-input ${errors.email ? 'error' : ''}`}
                    placeholder="e.g., john.doe@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={loading}
                />
                {errors.email && (
                    <p className="form-error">{errors.email}</p>
                )}
            </div>

            <div className="form-group">
                <label className="form-label" htmlFor="department">
                    Department
                </label>
                <input
                    type="text"
                    id="department"
                    name="department"
                    className={`form-input ${errors.department ? 'error' : ''}`}
                    placeholder="e.g., Engineering"
                    value={formData.department}
                    onChange={handleChange}
                    disabled={loading}
                />
                {errors.department && (
                    <p className="form-error">{errors.department}</p>
                )}
            </div>

            <button
                type="submit"
                className="btn btn-primary btn-full"
                disabled={loading}
            >
                {loading ? 'Adding...' : '➕ Add Employee'}
            </button>
        </form>
    );
}

export default EmployeeForm;
