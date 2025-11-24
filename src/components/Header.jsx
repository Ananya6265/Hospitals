import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Header() {
  const location = useLocation();
  const navigate = useNavigate();

  // State to track login
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check login status whenever route changes
  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token); // convert to true/false
  }, [location]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("name");

    setIsLoggedIn(false);

    navigate("/");
  };

  const isActive = (path) =>
    location.pathname === path ? "active-nav text-primary fw-semibold" : "";

  return (
    <header className="shadow-sm">
      <div className="w-100" style={{ height: "4px", background: "#f3f6fbff" }}></div>

      <nav className="navbar navbar-expand-lg py-3" style={{ background: "rgba(27, 38, 252, 1)" }}>
        <div className="container">

          <Link to="/" className="navbar-brand fw-bold text-light fs-3">
            Raynott Hospital
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navMenu"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navMenu">
            <ul className="navbar-nav ms-auto align-items-center gap-3">

              <li className="nav-item">
                <Link className={`nav-link fw-bold ${isActive("/doctors")}`} to="/doctors" style={{ color: "white" }}>
                  Doctors
                </Link>
              </li>

              <li className="nav-item">
                <Link className={`nav-link fw-bold ${isActive("/appointments")}`} to="/appointments" style={{ color: "white" }}>
                  Appointments
                </Link>
              </li>

              
              {!isLoggedIn && (
                <>
                  <li className="nav-item">
                    <Link className="btn btn-outline-light px-4 rounded-pill" to="/login">
                      Login
                    </Link>
                  </li>

                  <li className="nav-item">
                    <Link className="btn btn-primary px-4 rounded-pill" to="/register">
                      Register
                    </Link>
                  </li>
                </>
              )}

            
              {isLoggedIn && (
                <li className="nav-item">
                  <button className="btn btn-danger px-4 rounded-pill" onClick={logout}>
                    Logout
                  </button>
                </li>
              )}

            </ul>
          </div>

        </div>
      </nav>
    </header>
  );
}
