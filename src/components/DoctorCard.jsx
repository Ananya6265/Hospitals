import React from "react";
import { Link } from "react-router-dom";

export default function DoctorCard({ doctor }) {
  const initials = doctor?.name
    ? doctor.name.split(" ").map((n) => n[0]).join("")
    : "DR";

  return (
    <div
      className="card shadow-sm mb-3 border-0 doctor-card"
      style={{ borderRadius: "12px" }}
    >
      <div className="card-body d-flex align-items-center">

        <div
          className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-3 shadow"
          style={{ width: "70px", height: "70px", fontSize: "20px" }}
        >
          {initials}
        </div>

        <div className="flex-grow-1">
          <h5 className="card-title mb-1 text-dark fw-bold">
            {doctor?.name || "Unknown Doctor"}
          </h5>

          <p className="text-primary fw-semibold mb-1">
            {doctor?.specialization || "Specialty not available"}
          </p>
          

          <p className="text-muted small mb-0" style={{ maxWidth: "350px" }}>
            {doctor?.bio
              ? doctor.bio.length > 90
                ? doctor.bio.slice(0, 90) + "..."
                : doctor.bio
              : "No description available"}
          </p>
        </div>

        <div>
          <Link
            to={`/doctors/${doctor?._id}`}
            className="btn btn-outline-primary btn-sm px-3"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
}
