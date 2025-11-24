import React, { useEffect, useState } from "react";
import { getAllDoctorsAPI } from "../services/allAPI";
import DoctorCard from "../components/DoctorCard";

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    loadDoctors();
  }, []);

  const loadDoctors = async () => {
    try {
      const response = await getAllDoctorsAPI();
      setDoctors(response.data);
    } catch (error) {
      console.log("Error loading doctors", error);
    }
  };

  return (
    <div className="container py-3">
      <h2 className="fw-bold mb-3">Our Doctors</h2>

      {doctors.length === 0 ? (
        <p>No doctors added yet.</p>
      ) : (
        doctors.map((d) => <DoctorCard key={d._id} doctor={d} />)
      )}
    </div>
  );
}
