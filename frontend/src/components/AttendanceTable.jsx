import EmptyState from './EmptyState';
import Loading from './Loading';

/**
 * AttendanceTable Component
 * Displays attendance records for a selected employee
 */
function AttendanceTable({
    attendance,
    loading,
    selectedEmployee,
    employees
}) {
    // Find employee name from ID
    const getEmployeeName = () => {
        if (!selectedEmployee) return '';
        const emp = employees.find(e => e.id === parseInt(selectedEmployee));
        return emp ? `${emp.employee_id} - ${emp.full_name}` : '';
    };

    // Calculate stats
    const calculateStats = () => {
        if (!attendance || attendance.length === 0) {
            return { present: 0, absent: 0, total: 0 };
        }

        const present = attendance.filter(a => a.status === 'Present').length;
        const absent = attendance.filter(a => a.status === 'Absent').length;

        return { present, absent, total: attendance.length };
    };

    const stats = calculateStats();

    if (!selectedEmployee) {
        return (
            <EmptyState
                icon="👆"
                title="Select an Employee"
                message="Choose an employee from the dropdown to view their attendance records."
            />
        );
    }

    if (loading) {
        return <Loading message="Loading attendance records..." />;
    }

    return (
        <div>
            {/* Employee Info Header */}
            <div className="mb-lg">
                <h3 style={{ color: 'var(--color-text-primary)', marginBottom: 'var(--space-sm)' }}>
                    📊 Attendance for: {getEmployeeName()}
                </h3>
            </div>

            {/* Stats Row */}
            {attendance && attendance.length > 0 && (
                <div className="stats-row mb-lg" style={{ marginTop: 0, paddingTop: 0, borderTop: 'none' }}>
                    <div className="stat-item">
                        <div className="stat-value" style={{ color: 'var(--color-success)' }}>
                            {stats.present}
                        </div>
                        <div className="stat-label">Present</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-value" style={{ color: 'var(--color-danger)' }}>
                            {stats.absent}
                        </div>
                        <div className="stat-label">Absent</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-value">
                            {stats.total}
                        </div>
                        <div className="stat-label">Total Records</div>
                    </div>
                </div>
            )}

            {/* Attendance Records */}
            {!attendance || attendance.length === 0 ? (
                <EmptyState
                    icon="📅"
                    title="No Attendance Records"
                    message="No attendance has been marked for this employee yet."
                />
            ) : (
                <div className="table-container">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {attendance.map((record) => (
                                <tr key={record.id}>
                                    <td>
                                        {new Date(record.date).toLocaleDateString('en-US', {
                                            weekday: 'long',
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric'
                                        })}
                                    </td>
                                    <td>
                                        <span className={`badge badge-${record.status.toLowerCase()}`}>
                                            <span className="badge-dot"></span>
                                            {record.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default AttendanceTable;
