"""
Pydantic schemas for HRMS Lite.
Defines request/response models with validation.
"""
from pydantic import BaseModel, EmailStr, Field, ConfigDict
from datetime import date, datetime
from typing import Optional, List
from enum import Enum


class AttendanceStatusEnum(str, Enum):
    """Enum for attendance status validation."""
    PRESENT = "Present"
    ABSENT = "Absent"


# ==================== Employee Schemas ====================

class EmployeeBase(BaseModel):
    """Base schema for Employee with common attributes."""
    employee_id: str = Field(min_length=1, max_length=50)
    full_name: str = Field(min_length=1, max_length=100)
    email: EmailStr
    department: str = Field(min_length=1, max_length=100)


class EmployeeCreate(EmployeeBase):
    """Schema for creating a new employee."""
    pass


class EmployeeResponse(EmployeeBase):
    """Schema for employee response."""
    id: int
    created_at: datetime | None = None

    model_config = ConfigDict(from_attributes=True)


class EmployeeListResponse(BaseModel):
    """Schema for list of employees response."""
    employees: list[EmployeeResponse]
    total: int


# ==================== Attendance Schemas ====================

class AttendanceBase(BaseModel):
    """Base schema for Attendance with common attributes."""
    date: date
    status: AttendanceStatusEnum


class AttendanceCreate(AttendanceBase):
    """Schema for creating a new attendance record."""
    employee_id: int = Field(gt=0)


class AttendanceResponse(AttendanceBase):
    """Schema for attendance response."""
    id: int
    employee_id: int
    created_at: datetime | None = None

    model_config = ConfigDict(from_attributes=True)


class AttendanceWithEmployee(AttendanceResponse):
    """Schema for attendance response with employee details."""
    employee_name: str | None = None


class AttendanceListResponse(BaseModel):
    """Schema for list of attendance records response."""
    attendance_records: list[AttendanceResponse]
    total: int


# ==================== Message Schemas ====================

class MessageResponse(BaseModel):
    """Schema for simple message responses."""
    message: str
    success: bool = True


class ErrorResponse(BaseModel):
    """Schema for error responses."""
    detail: str
    success: bool = False
