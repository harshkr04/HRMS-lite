"""
CRUD operations for HRMS Lite.
Contains database operations for Employee and Attendance models.
"""
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from typing import List, Optional

from models import Employee, Attendance
from schemas import EmployeeCreate, AttendanceCreate


# ==================== Employee CRUD ====================

def get_employee_by_id(db: Session, employee_db_id: int) -> Optional[Employee]:
    """
    Get an employee by database ID.
    
    Args:
        db: Database session
        employee_db_id: Employee's database ID (primary key)
    
    Returns:
        Employee object or None if not found
    """
    return db.query(Employee).filter(Employee.id == employee_db_id).first()


def get_employee_by_employee_id(db: Session, employee_id: str) -> Optional[Employee]:
    """
    Get an employee by their employee ID (business key).
    
    Args:
        db: Database session
        employee_id: Employee's unique identifier (business key)
    
    Returns:
        Employee object or None if not found
    """
    return db.query(Employee).filter(Employee.employee_id == employee_id).first()


def get_all_employees(db: Session) -> List[Employee]:
    """
    Get all employees ordered by creation date (newest first).
    
    Args:
        db: Database session
    
    Returns:
        List of all Employee objects
    """
    return db.query(Employee).order_by(Employee.created_at.desc()).all()


def create_employee(db: Session, employee: EmployeeCreate) -> Employee:
    """
    Create a new employee.
    
    Args:
        db: Database session
        employee: EmployeeCreate schema with employee data
    
    Returns:
        Created Employee object
    
    Raises:
        IntegrityError: If employee_id already exists
    """
    db_employee = Employee(
        employee_id=employee.employee_id,
        full_name=employee.full_name,
        email=employee.email,
        department=employee.department
    )
    db.add(db_employee)
    db.commit()
    db.refresh(db_employee)
    return db_employee


def delete_employee(db: Session, employee_db_id: int) -> bool:
    """
    Delete an employee by database ID.
    Also deletes associated attendance records (cascade).
    
    Args:
        db: Database session
        employee_db_id: Employee's database ID
    
    Returns:
        True if deleted, False if not found
    """
    employee = get_employee_by_id(db, employee_db_id)
    if employee:
        db.delete(employee)
        db.commit()
        return True
    return False


# ==================== Attendance CRUD ====================

def get_attendance_by_employee(
    db: Session,
    employee_db_id: int
) -> List[Attendance]:
    """
    Get all attendance records for an employee.
    
    Args:
        db: Database session
        employee_db_id: Employee's database ID
    
    Returns:
        List of Attendance objects ordered by date (newest first)
    """
    return db.query(Attendance)\
        .filter(Attendance.employee_id == employee_db_id)\
        .order_by(Attendance.date.desc())\
        .all()


def get_attendance_by_employee_and_date(
    db: Session,
    employee_db_id: int,
    attendance_date
) -> Optional[Attendance]:
    """
    Get attendance record for a specific employee and date.
    
    Args:
        db: Database session
        employee_db_id: Employee's database ID
        attendance_date: Date of attendance
    
    Returns:
        Attendance object or None if not found
    """
    return db.query(Attendance)\
        .filter(
            Attendance.employee_id == employee_db_id,
            Attendance.date == attendance_date
        )\
        .first()


def create_attendance(db: Session, attendance: AttendanceCreate) -> Attendance:
    """
    Create a new attendance record.
    
    Args:
        db: Database session
        attendance: AttendanceCreate schema with attendance data
    
    Returns:
        Created Attendance object
    """
    db_attendance = Attendance(
        employee_id=attendance.employee_id,
        date=attendance.date,
        status=attendance.status.value
    )
    db.add(db_attendance)
    db.commit()
    db.refresh(db_attendance)
    return db_attendance


def update_attendance(
    db: Session,
    attendance_id: int,
    status: str
) -> Optional[Attendance]:
    """
    Update an existing attendance record.
    
    Args:
        db: Database session
        attendance_id: Attendance record ID
        status: New status value
    
    Returns:
        Updated Attendance object or None if not found
    """
    attendance = db.query(Attendance).filter(Attendance.id == attendance_id).first()
    if attendance:
        attendance.status = status
        db.commit()
        db.refresh(attendance)
    return attendance
