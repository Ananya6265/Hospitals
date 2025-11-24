import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { bookAppointmentAPI } from "../services/allAPI";
import { getAllDoctorsAPI } from "../services/allAPI";

export default function BookAppointment() {
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [notes, setNotes] = useState("");

  // Load all doctors from backend
  useEffect(() => {
    loadDoctors();
  }, []);

  const loadDoctors = async () => {
    try {
      const res = await getAllDoctorsAPI();
      setDoctors(res.data);
    } catch (err) {
      toast.error("Failed to load doctors");
    }
  };

  // BOOK APPOINTMENT
  const handleSubmit = async () => {
    if (!selectedDoctor || !date || !time) {
      toast.error("Please fill all fields");
      return;
    }

    const reqBody = {
      doctorId: selectedDoctor,
      date,
      time,
      notes,
    };

    try {
      const response = await bookAppointmentAPI(reqBody);

      if (response.status === 201) {
        toast.success("Appointment booked successfully!");
        setDate("");
        setTime("");
        setNotes("");
        setSelectedDoctor("");
      } else {
        toast.error(response.data?.message || "Failed to book appointment");
      }
    } catch (err) {
      toast.error("Server error");
    }
  };

  return (
    <div className="container mt-5">

      <h2 className="fw-bold mb-4">Book Appointment</h2>

      {/* Doctor Dropdown */}
      <div className="mb-4">
        <label className="form-label fw-semibold">Select Doctor</label>
        <select
          className="form-control form-control-lg"
          value={selectedDoctor}
          onChange={(e) => setSelectedDoctor(e.target.value)}
        >
          <option value="">-- Select Doctor --</option>
          {doctors.map((doc) => (
            <option key={doc._id} value={doc._id}>
              {doc.name} — {doc.specialty}
            </option>
          ))}
        </select>
      </div>

      <div className="card shadow-lg border-0" style={{ borderRadius: "12px" }}>
        <div className="card-body p-4">

          <div className="mb-4">
            <label className="form-label fw-semibold">Select Date</label>
            <input
              type="date"
              className="form-control form-control-lg"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold">Select Time</label>
            <input
              type="time"
              className="form-control form-control-lg"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
          </div>
          <div className="mb-4">

            <label className="form-label fw-semibold">Notes / Reason</label>
            <textarea
              className="form-control"
              rows="4"
              placeholder="Write your symptoms or concerns"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              style={{ resize: "none" }}
            ></textarea>
          </div>

          <button
            className="btn btn-primary w-100 py-2 fs-5"
            onClick={handleSubmit}
            style={{ borderRadius: "8px" }}
          >
            Confirm Appointment
          </button>

        </div>
      </div>
    </div>
  );
}
