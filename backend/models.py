"""
SQLAlchemy models for HRMS Lite.
Defines the database schema for Employee and Attendance tables.
"""
from sqlalchemy import Column, Integer, String, Date, ForeignKey, Enum, DateTime
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
import enum

from database import Base


class AttendanceStatus(str, enum.Enum):
    """Enum for attendance status."""
    PRESENT = "Present"
    ABSENT = "Absent"


class Employee(Base):
    """
    Employee model representing the employees table.
    
    Attributes:
        id: Primary key (auto-incremented)
        employee_id: Unique employee identifier (business key)
        full_name: Employee's full name
        email: Employee's email address
        department: Employee's department
        created_at: Timestamp when record was created
    """
    __tablename__ = "employees"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    employee_id = Column(String(50), unique=True, index=True, nullable=False)
    full_name = Column(String(100), nullable=False)
    email = Column(String(100), nullable=False)
    department = Column(String(100), nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    # Relationship with Attendance
    attendance_records = relationship(
        "Attendance",
        back_populates="employee",
        cascade="all, delete-orphan"
    )


class Attendance(Base):
    """
    Attendance model representing the attendance table.
    
    Attributes:
        id: Primary key (auto-incremented)
        employee_id: Foreign key to employees table
        date: Date of attendance
        status: Attendance status (Present/Absent)
        created_at: Timestamp when record was created
    """
    __tablename__ = "attendance"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    employee_id = Column(
        Integer,
        ForeignKey("employees.id", ondelete="CASCADE"),
        nullable=False
    )
    date = Column(Date, nullable=False)
    status = Column(String(20), nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    # Relationship with Employee
    employee = relationship("Employee", back_populates="attendance_records")
