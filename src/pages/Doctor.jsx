import React from "react";
import { Link } from "react-router-dom";

export default function Doctor() {
  // Dummy doctor data for UI-only design
  const doctor = {
    _id: "123",
    name: "Dr. John Mathew",
    specialty: "Cardiologist",
    bio: "Experienced cardiologist with 12+ years experience in heart treatments.",
    availableSlots: [
      {
        date: "2025-01-20",
        slots: ["10:00 AM", "11:30 AM", "02:00 PM"],
      },
      {
        date: "2025-01-21",
        slots: ["09:30 AM", "01:00 PM"],
      },
    ],
  };

  return (
    <div className="container mt-4">

      {/* Doctor Info Card */}
      <div className="card shadow-sm p-4 mb-4 border-0 rounded-3 doctor-card">
        <div className="d-flex align-items-start gap-4">
          
          {/* Avatar */}
          <div
            className="rounded-circle bg-primary text-white d-flex justify-content-center align-items-center flex-shrink-0"
            style={{ width: "80px", height: "80px", fontSize: "28px" }}
          >
            {doctor.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </div>

          <div>
            <h2 className="fw-bold text-primary">{doctor.name}</h2>
            <h6 className="text-secondary">{doctor.specialty}</h6>
            <p className="mt-2">{doctor.bio}</p>
          </div>
        </div>
      </div>

      {/* Slots Section */}
      <h4 className="fw-semibold mb-3">Available Slots</h4>

      <div>
        {doctor.availableSlots?.length ? (
          doctor.availableSlots.map((slot) => (
            <div
              key={slot.date}
              className="card p-3 mb-3 slot-card shadow-sm border-0 rounded-3"
            >
              <h6 className="fw-bold mb-2">{slot.date}</h6>

              <div className="d-flex flex-wrap gap-2">
                {slot.slots.map((s) => (
                  <Link
                    key={s}
                    to={`/book/${doctor._id}?date=${slot.date}&time=${s}`}
                    className="btn btn-sm btn-outline-primary slot-btn"
                  >
                    {s}
                  </Link>
                ))}
              </div>
            </div>
          ))
        ) : (
          <p className="text-muted">No slots available</p>
        )}
      </div>

      {/* Extra Styling */}
      <style>{`
        .doctor-card:hover {
          transform: translateY(-3px);
          transition: 0.3s ease;
        }
        .slot-card:hover {
          border-left: 4px solid #0d6efd;
          transition: 0.2s ease;
        }
        .slot-btn:hover {
          background-color: #0d6efd;
          color: white !important;
        }
      `}</style>

    </div>
  );
}
