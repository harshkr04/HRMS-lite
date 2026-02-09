import EmptyState from './EmptyState';
import Loading from './Loading';

/**
 * EmployeeTable Component
 * Displays a table of all employees with delete functionality
 */
function EmployeeTable({ employees, loading, onDelete, deletingId }) {
    if (loading) {
        return <Loading message="Loading employees..." />;
    }

    if (!employees || employees.length === 0) {
        return (
            <EmptyState
                icon="👥"
                title="No Employees Yet"
                message="Add your first employee using the form on the left."
            />
        );
    }

    return (
        <div className="table-container">
            <table className="table">
                <thead>
                    <tr>
                        <th>Employee ID</th>
                        <th>Full Name</th>
                        <th>Email</th>
                        <th>Department</th>
                        <th className="text-right">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {employees.map((employee) => (
                        <tr key={employee.id}>
                            <td>
                                <strong>{employee.employee_id}</strong>
                            </td>
                            <td>{employee.full_name}</td>
                            <td>
                                <a href={`mailto:${employee.email}`} style={{ color: 'var(--color-primary)' }}>
                                    {employee.email}
                                </a>
                            </td>
                            <td>
                                <span className="badge" style={{
                                    background: 'var(--color-primary-light)',
                                    color: 'var(--color-primary)'
                                }}>
                                    {employee.department}
                                </span>
                            </td>
                            <td className="text-right">
                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() => onDelete(employee.id)}
                                    disabled={deletingId === employee.id}
                                >
                                    {deletingId === employee.id ? 'Deleting...' : '🗑️ Delete'}
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default EmployeeTable;
