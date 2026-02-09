"""
HRMS Lite - FastAPI Backend
A lightweight Human Resource Management System API.

Features:
- Employee Management (Create, Read, Delete)
- Attendance Management (Mark, View)
"""
from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from typing import List
import os

from database import engine, get_db, Base
from models import Employee, Attendance
from schemas import (
    EmployeeCreate,
    EmployeeResponse,
    EmployeeListResponse,
    AttendanceCreate,
    AttendanceResponse,
    AttendanceListResponse,
    MessageResponse,
    ErrorResponse
)
import crud

# Create database tables
Base.metadata.create_all(bind=engine)

# Initialize FastAPI app
app = FastAPI(
    title="HRMS Lite API",
    description="A lightweight Human Resource Management System API",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# CORS Configuration - Allow all origins for development
# In production, replace "*" with specific frontend URL
origins = os.getenv("CORS_ORIGINS", "*").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ==================== Health Check ====================

@app.get("/", tags=["Health"])
async def root():
    """Health check endpoint."""
    return {
        "status": "healthy",
        "message": "HRMS Lite API is running",
        "version": "1.0.0"
    }


@app.get("/health", tags=["Health"])
async def health_check():
    """Detailed health check endpoint."""
    return {
        "status": "healthy",
        "database": "connected",
        "version": "1.0.0"
    }


# ==================== Employee Endpoints ====================

@app.post(
    "/employees",
    response_model=EmployeeResponse,
    status_code=status.HTTP_201_CREATED,
    tags=["Employees"],
    responses={
        201: {"description": "Employee created successfully"},
        400: {"description": "Duplicate Employee ID"},
        422: {"description": "Validation error"}
    }
)
async def create_employee(
    employee: EmployeeCreate,
    db: Session = Depends(get_db)
):
    """
    Create a new employee.
    
    - **employee_id**: Unique employee identifier (required)
    - **full_name**: Employee's full name (required)
    - **email**: Valid email address (required)
    - **department**: Department name (required)
    """
    # Check if employee_id already exists
    existing_employee = crud.get_employee_by_employee_id(db, employee.employee_id)
    if existing_employee:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Employee ID '{employee.employee_id}' already exists"
        )
    
    try:
        db_employee = crud.create_employee(db, employee)
        return db_employee
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Failed to create employee. Please try again."
        )


@app.get(
    "/employees",
    response_model=EmployeeListResponse,
    tags=["Employees"],
    responses={
        200: {"description": "List of all employees"}
    }
)
async def get_employees(db: Session = Depends(get_db)):
    """
    Get all employees.
    
    Returns a list of all employees ordered by creation date (newest first).
    """
    employees = crud.get_all_employees(db)
    return EmployeeListResponse(
        employees=employees,
        total=len(employees)
    )


@app.get(
    "/employees/{employee_id}",
    response_model=EmployeeResponse,
    tags=["Employees"],
    responses={
        200: {"description": "Employee found"},
        404: {"description": "Employee not found"}
    }
)
async def get_employee(
    employee_id: int,
    db: Session = Depends(get_db)
):
    """
    Get a specific employee by database ID.
    
    - **employee_id**: Employee's database ID (primary key)
    """
    employee = crud.get_employee_by_id(db, employee_id)
    if not employee:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Employee with ID {employee_id} not found"
        )
    return employee


@app.delete(
    "/employees/{employee_id}",
    response_model=MessageResponse,
    tags=["Employees"],
    responses={
        200: {"description": "Employee deleted successfully"},
        404: {"description": "Employee not found"}
    }
)
async def delete_employee(
    employee_id: int,
    db: Session = Depends(get_db)
):
    """
    Delete an employee by database ID.
    
    This also deletes all associated attendance records.
    
    - **employee_id**: Employee's database ID (primary key)
    """
    success = crud.delete_employee(db, employee_id)
    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Employee with ID {employee_id} not found"
        )
    return MessageResponse(
        message=f"Employee with ID {employee_id} deleted successfully",
        success=True
    )


# ==================== Attendance Endpoints ====================

@app.post(
    "/attendance",
    response_model=AttendanceResponse,
    status_code=status.HTTP_201_CREATED,
    tags=["Attendance"],
    responses={
        201: {"description": "Attendance marked successfully"},
        400: {"description": "Attendance already marked for this date"},
        404: {"description": "Employee not found"},
        422: {"description": "Validation error"}
    }
)
async def mark_attendance(
    attendance: AttendanceCreate,
    db: Session = Depends(get_db)
):
    """
    Mark attendance for an employee.
    
    - **employee_id**: Employee's database ID (required)
    - **date**: Date of attendance (YYYY-MM-DD format, required)
    - **status**: Attendance status - "Present" or "Absent" (required)
    
    Note: Only one attendance record is allowed per employee per day.
    If attendance already exists for the date, it will be updated.
    """
    # Check if employee exists
    employee = crud.get_employee_by_id(db, attendance.employee_id)
    if not employee:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Employee with ID {attendance.employee_id} not found"
        )
    
    # Check if attendance already exists for this date
    existing_attendance = crud.get_attendance_by_employee_and_date(
        db, attendance.employee_id, attendance.date
    )
    
    if existing_attendance:
        # Update existing attendance
        updated = crud.update_attendance(
            db, existing_attendance.id, attendance.status.value
        )
        return updated
    
    # Create new attendance record
    db_attendance = crud.create_attendance(db, attendance)
    return db_attendance


@app.get(
    "/attendance/{employee_id}",
    response_model=AttendanceListResponse,
    tags=["Attendance"],
    responses={
        200: {"description": "Attendance records found"},
        404: {"description": "Employee not found"}
    }
)
async def get_attendance(
    employee_id: int,
    db: Session = Depends(get_db)
):
    """
    Get all attendance records for an employee.
    
    - **employee_id**: Employee's database ID (primary key)
    
    Returns attendance records ordered by date (newest first).
    """
    # Check if employee exists
    employee = crud.get_employee_by_id(db, employee_id)
    if not employee:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Employee with ID {employee_id} not found"
        )
    
    attendance_records = crud.get_attendance_by_employee(db, employee_id)
    return AttendanceListResponse(
        attendance_records=attendance_records,
        total=len(attendance_records)
    )


# Run the application
if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8000))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=True)
