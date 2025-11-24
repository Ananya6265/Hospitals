import React, { useState } from "react";
import { addDoctorAPI } from "../services/allAPI";

export default function AddDoctorForm() {
  const [form, setForm] = useState({
    name: "",
    specialty: "",
    experience: "",
    fees: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addDoctorAPI(form);
      alert("Doctor Added Successfully!");

      setForm({ name: "", specialty: "", experience: "", fees: "" });

    } catch (error) {
      console.log(error);
      alert("Error adding doctor");
    }
  };

  return (
    <div className="card p-4 shadow-sm">
      <h4 className="text-primary fw-bold">Add Doctor</h4>

      <form onSubmit={handleSubmit}>
        
        <input
          type="text"
          name="name"
          onChange={handleChange}
          value={form.name}
          className="form-control my-2"
          placeholder="Doctor Name"
        />

        <input
          type="text"
          name="specialty"
          onChange={handleChange}
          value={form.specialty}
          className="form-control my-2"
          placeholder="Specialty"
        />

        <input
          type="number"
          name="experience"
          onChange={handleChange}
          value={form.experience}
          className="form-control my-2"
          placeholder="Experience (Years)"
        />

        <input
          type="number"
          name="fees"
          onChange={handleChange}
          value={form.fees}
          className="form-control my-2"
          placeholder="Consultation Fee"
        />

        <button className="btn btn-primary w-100">Save Doctor</button>
      </form>
    </div>
  );
}
