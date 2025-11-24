import React from "react";

export default function Home() {
  return (
    <div className="container mt-4">

     <section
  className="p-5 mb-5 rounded shadow-sm text-white position-relative overflow-hidden"
  style={{
    backgroundImage: "url('https://stgaccinwbsdevlrs01.blob.core.windows.net/newcorporatewbsite/page-banner-details/May2024/7crCna3L6e9ktmjDfhxt.webp?w=828&q=100')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    height: "300px",
  }}
>
  <div
    className="position-absolute top-0 start-0 w-100 h-100"
    style={{
      background: "rgba(0, 0, 0, 0.5)",
      backdropFilter: "blur(1px)",
    }}
  ></div>

  <div className="position-relative text-center" style={{ zIndex: 2 }}>
    <h1 className="fw-bold mb-2 display-6">
      Raynott Multi Speciality Hospital
    </h1>
    <p className="opacity-75 fs-5">
      Compassionate care. Trusted specialists. Book appointments easily online.
    </p>
  </div>
</section>


      <section className="row g-4 mb-5 align-items-center">
        <div className="col-md-6">
          <h2 className="fw-bold text-primary mb-3">About Us</h2>
          <p className="text-muted fs-6">
            Raynott Multi Speciality Hospital is committed to providing high-quality,
            patient-centered healthcare services. With a team of experienced
            doctors, advanced medical technology, and a compassionate support staff,
            we offer treatments across multiple specialties, ensuring safety,
            comfort, and trust.
          </p>

          <p className="text-muted fs-6">
            Our mission is to deliver world-class healthcare that is accessible,
            affordable, and reliable for every individual and family.
          </p>

        </div>

        <div className="col-md-6">
          <div className="rounded shadow-sm overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3"
              alt="Hospital"
              className="w-100"
              style={{ height: "300px", objectFit: "cover" }}
            />
          </div>
        </div>
      </section>

      <section className="row g-4">

        <div className="col-md-4">
          <div className="feature-card p-4 border rounded shadow-sm h-100 bg-white">
            <h4 className="fw-semibold text-primary">Emergency Care</h4>
            <p className="text-muted mt-2">
              24/7 emergency services with quick response teams.
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="feature-card p-4 border rounded shadow-sm h-100 bg-white">
            <h4 className="fw-semibold text-primary">Experienced Doctors</h4>
            <p className="text-muted mt-2">
              Specialists in cardiology, orthopedics, neurology and more.
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="feature-card p-4 border rounded shadow-sm h-100 bg-white">
            <h4 className="fw-semibold text-primary">Online Appointments</h4>
            <p className="text-muted mt-2">
              Book time slots, manage schedules, and receive confirmations.
            </p>
          </div>
        </div>

      </section>

      <style>
        {`
          .feature-card {
            transition: all 0.3s ease;
          }
          .feature-card:hover {
            transform: translateY(-6px);
            box-shadow: 0 6px 20px rgba(0,0,0,0.15) !important;
          }
        `}
      </style>
    </div>
  );
}
