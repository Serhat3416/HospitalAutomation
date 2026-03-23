import { useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://127.0.0.1:8000";

function App() {
  // Patients
  const [patients, setPatients] = useState([]);
  const [patientForm, setPatientForm] = useState({ name: "", age: "", phone: "", gender: "" });

  // Doctors
  const [doctors, setDoctors] = useState([]);
  const [doctorForm, setDoctorForm] = useState({ name: "", specialty: "" });

  // Diseases
  const [diseases, setDiseases] = useState([]);
  const [diseaseForm, setDiseaseForm] = useState({ name: "", description: "" });

  // Prescriptions
  const [prescriptions, setPrescriptions] = useState([]);
  const [prescriptionForm, setPrescriptionForm] = useState({ patientId: "", doctorId: "", medicine: "" });

  // Submit handlers
  const handlePatientSubmit = (e) => {
    e.preventDefault();
    const newPatient = { id: patients.length + 1, ...patientForm };
    setPatients([...patients, newPatient]);
    setPatientForm({ name: "", age: "", phone: "", gender: "" });
  };

  const handleDoctorSubmit = (e) => {
    e.preventDefault();
    const newDoctor = { id: doctors.length + 1, ...doctorForm };
    setDoctors([...doctors, newDoctor]);
    setDoctorForm({ name: "", specialty: "" });
  };

  const handleDiseaseSubmit = (e) => {
    e.preventDefault();
    const newDisease = { id: diseases.length + 1, ...diseaseForm };
    setDiseases([...diseases, newDisease]);
    setDiseaseForm({ name: "", description: "" });
  };

  const handlePrescriptionSubmit = (e) => {
    e.preventDefault();
    const newPrescription = { id: prescriptions.length + 1, ...prescriptionForm };
    setPrescriptions([...prescriptions, newPrescription]);
    setPrescriptionForm({ patientId: "", doctorId: "", medicine: "" });
  };

  return (
    <div className="container">
      <h1>🏥 Hospital Management System</h1>

      {/* Patient Form */}
      <form className="entity-form" onSubmit={handlePatientSubmit}>
        <h2>Add Patient</h2>
        <input type="text" placeholder="Name" value={patientForm.name} onChange={e => setPatientForm({...patientForm, name:e.target.value})}/>
        <input type="number" placeholder="Age" value={patientForm.age} onChange={e => setPatientForm({...patientForm, age:e.target.value})}/>
        <input type="text" placeholder="Phone" value={patientForm.phone} onChange={e => setPatientForm({...patientForm, phone:e.target.value})}/>
        <select value={patientForm.gender} onChange={e => setPatientForm({...patientForm, gender:e.target.value})}>
          <option value="">Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
        <button type="submit">Add</button>
      </form>

      <table className="entity-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Phone</th>
            <th>Gender</th>
          </tr>
        </thead>
        <tbody>
          {patients.map(p => <tr key={p.id}><td>{p.id}</td><td>{p.name}</td><td>{p.age}</td><td>{p.phone}</td><td>{p.gender}</td></tr>)}
        </tbody>
      </table>

      {/* Doctor Form */}
      <form className="entity-form" onSubmit={handleDoctorSubmit}>
        <h2>Add Doctor</h2>
        <input type="text" placeholder="Name" value={doctorForm.name} onChange={e => setDoctorForm({...doctorForm, name:e.target.value})}/>
        <input type="text" placeholder="Specialty" value={doctorForm.specialty} onChange={e => setDoctorForm({...doctorForm, specialty:e.target.value})}/>
        <button type="submit">Add</button>
      </form>

      <table className="entity-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Specialty</th>
          </tr>
        </thead>
        <tbody>
          {doctors.map(d => <tr key={d.id}><td>{d.id}</td><td>{d.name}</td><td>{d.specialty}</td></tr>)}
        </tbody>
      </table>

      {/* Disease Form */}
      <form className="entity-form" onSubmit={handleDiseaseSubmit}>
        <h2>Add Disease</h2>
        <input type="text" placeholder="Disease Name" value={diseaseForm.name} onChange={e => setDiseaseForm({...diseaseForm, name:e.target.value})}/>
        <input type="text" placeholder="Description" value={diseaseForm.description} onChange={e => setDiseaseForm({...diseaseForm, description:e.target.value})}/>
        <button type="submit">Add</button>
      </form>

      <table className="entity-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Disease</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          {diseases.map(d => <tr key={d.id}><td>{d.id}</td><td>{d.name}</td><td>{d.description}</td></tr>)}
        </tbody>
      </table>

      {/* Prescription Form */}
      <form className="entity-form" onSubmit={handlePrescriptionSubmit}>
        <h2>Add Prescription</h2>
        <select value={prescriptionForm.patientId} onChange={e => setPrescriptionForm({...prescriptionForm, patientId:e.target.value})}>
          <option value="">Select Patient</option>
          {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
        <select value={prescriptionForm.doctorId} onChange={e => setPrescriptionForm({...prescriptionForm, doctorId:e.target.value})}>
          <option value="">Select Doctor</option>
          {doctors.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
        </select>
        <input type="text" placeholder="Medicine" value={prescriptionForm.medicine} onChange={e => setPrescriptionForm({...prescriptionForm, medicine:e.target.value})}/>
        <button type="submit">Add</button>
      </form>

      <table className="entity-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Medicine</th>
          </tr>
        </thead>
        <tbody>
          {prescriptions.map(p => {
            const patient = patients.find(pa => pa.id === parseInt(p.patientId));
            const doctor = doctors.find(d => d.id === parseInt(p.doctorId));
            return <tr key={p.id}><td>{p.id}</td><td>{patient?.name}</td><td>{doctor?.name}</td><td>{p.medicine}</td></tr>
          })}
        </tbody>
      </table>
    </div>
  );
}

export default App;