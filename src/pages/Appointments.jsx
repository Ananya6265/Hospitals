import React, { useState, useEffect } from "react";
import { FaUserMd, FaClock, FaCalendarAlt } from "react-icons/fa";
import { toast } from "react-toastify";

function Appointments() {
  const [appts] = useState([
     {
       _id: "1",
       doctor: { name: "Dr. John Mathew" },
       date: "2025-01-12",
       time: "10:30 AM",
       status: "booked",
     },
     {
       _id: "2",
       doctor: { name: "Dr. Priya Sharma" },
       date: "2025-01-15",
       time: "02:00 PM",
       status: "cancelled",
     },
   ]);
 
   // 🔔 Toast for no appointments
   useEffect(() => {
     if (appts.length === 0) {
       toast.info("No appointments yet.");
     }
   }, [appts]);
 
   return (
     <div className="container mt-4">
       <h2 className="fw-bold mb-4 text-primary">My Appointments</h2>
 
       <div className="d-flex flex-column gap-4">
         {/* Removed alert completely */}
 
         {appts.map((a) => (
           <div
             key={a._id}
             className="card p-4 shadow-lg border-0 appointment-card"
             style={{
               borderRadius: "15px",
               background: "#ffffff",
               borderLeft: "8px solid #0d6efd",
               transition: "transform 0.2s ease, box-shadow 0.2s ease",
             }}
             onMouseEnter={(e) => {
               e.currentTarget.style.transform = "scale(1.02)";
               e.currentTarget.style.boxShadow =
                 "0px 6px 18px rgba(0,0,0,0.15)";
             }}
             onMouseLeave={(e) => {
               e.currentTarget.style.transform = "scale(1)";
               e.currentTarget.style.boxShadow =
                 "0px 3px 10px rgba(0,0,0,0.10)";
             }}
           >
             <div className="d-flex justify-content-between align-items-center">
               {/* Left */}
               <div>
                 <h5 className="fw-bold mb-2 d-flex align-items-center gap-2 text-primary">
                   <FaUserMd size={18} /> {a.doctor?.name}
                 </h5>
 
                 <p className="mb-1 text-muted d-flex align-items-center gap-2">
                   <FaCalendarAlt /> {a.date}
                 </p>
 
                 <p className="mb-2 text-muted d-flex align-items-center gap-2">
                   <FaClock /> {a.time}
                 </p>
 
                 <span
                   className={
                     "badge px-3 py-2 " +
                     (a.status === "booked"
                       ? "bg-success"
                       : "bg-danger")
                   }
                   style={{
                     fontSize: "0.75rem",
                     letterSpacing: "0.5px",
                   }}
                 >
                   {a.status.toUpperCase()}
                 </span>
               </div>
 
               {/* Cancel Button
               {a.status === "booked" && (
                 <button className="btn btn-outline-danger btn-sm px-3" disabled>
                   Cancel
                 </button>
               )} */}
             </div>
           </div>
         ))}
       </div>
     </div>
   
  )
}

export default Appointments