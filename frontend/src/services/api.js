import axios from 'axios';

// Get API URL from environment variable with fallback
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

// Create axios instance with base configuration
const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000, // 10 second timeout
});

// ==================== Employee API ====================

/**
 * Get all employees
 * @returns {Promise<{employees: Array, total: number}>}
 */
export const getEmployees = async () => {
    const response = await api.get('/employees');
    return response.data;
};

/**
 * Create a new employee
 * @param {Object} employeeData - Employee data
 * @param {string} employeeData.employee_id - Unique employee ID
 * @param {string} employeeData.full_name - Full name
 * @param {string} employeeData.email - Email address
 * @param {string} employeeData.department - Department
 * @returns {Promise<Object>} Created employee
 */
export const createEmployee = async (employeeData) => {
    const response = await api.post('/employees', employeeData);
    return response.data;
};

/**
 * Delete an employee
 * @param {number} employeeId - Employee database ID
 * @returns {Promise<Object>} Deletion confirmation
 */
export const deleteEmployee = async (employeeId) => {
    const response = await api.delete(`/employees/${employeeId}`);
    return response.data;
};

// ==================== Attendance API ====================

/**
 * Get attendance records for an employee
 * @param {number} employeeId - Employee database ID
 * @returns {Promise<{attendance_records: Array, total: number}>}
 */
export const getAttendance = async (employeeId) => {
    const response = await api.get(`/attendance/${employeeId}`);
    return response.data;
};

/**
 * Mark attendance for an employee
 * @param {Object} attendanceData - Attendance data
 * @param {number} attendanceData.employee_id - Employee database ID
 * @param {string} attendanceData.date - Date (YYYY-MM-DD)
 * @param {string} attendanceData.status - Status (Present/Absent)
 * @returns {Promise<Object>} Created/updated attendance record
 */
export const markAttendance = async (attendanceData) => {
    const response = await api.post('/attendance', attendanceData);
    return response.data;
};

// ==================== Health Check API ====================

/**
 * Check API health
 * @returns {Promise<Object>} Health status
 */
export const checkHealth = async () => {
    const response = await api.get('/health');
    return response.data;
};

export default api;
