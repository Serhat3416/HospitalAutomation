from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import models, schemas, crud
from database import SessionLocal, engine

models.Base.metadata.create_all(bind=engine)

app = FastAPI()

# CORS
origins = ["http://localhost:5173"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# ----------------- Patient -----------------
@app.get("/patients", response_model=list[schemas.Patient])
def read_patients(db: Session = Depends(get_db)):
    return crud.get_patients(db)

@app.post("/patients", response_model=schemas.Patient)
def add_patient(patient: schemas.PatientCreate, db: Session = Depends(get_db)):
    return crud.create_patient(db, patient)

# ----------------- Doctor -----------------
@app.get("/doctors", response_model=list[schemas.Doctor])
def read_doctors(db: Session = Depends(get_db)):
    return crud.get_doctors(db)

@app.post("/doctors", response_model=schemas.Doctor)
def add_doctor(doctor: schemas.DoctorCreate, db: Session = Depends(get_db)):
    return crud.create_doctor(db, doctor)

# ----------------- Department -----------------
@app.get("/departments", response_model=list[schemas.Department])
def read_departments(db: Session = Depends(get_db)):
    return crud.get_departments(db)

@app.post("/departments", response_model=schemas.Department)
def add_department(department: schemas.DepartmentCreate, db: Session = Depends(get_db)):
    return crud.create_department(db, department)

# ----------------- Appointment -----------------
@app.get("/appointments", response_model=list[schemas.Appointment])
def read_appointments(db: Session = Depends(get_db)):
    return crud.get_appointments(db)

@app.post("/appointments", response_model=schemas.Appointment)
def add_appointment(appointment: schemas.AppointmentCreate, db: Session = Depends(get_db)):
    return crud.create_appointment(db, appointment)

# ----------------- Prescription -----------------
@app.get("/prescriptions", response_model=list[schemas.Prescription])
def read_prescriptions(db: Session = Depends(get_db)):
    return crud.get_prescriptions(db)

@app.post("/prescriptions", response_model=schemas.Prescription)
def add_prescription(prescription: schemas.PrescriptionCreate, db: Session = Depends(get_db)):
    return crud.create_prescription(db, prescription)