import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerAPI } from "../services/allAPI";
import { toast } from "react-toastify";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  const submit = async () => {
    if (!name || !email || !password) {
      toast.error("All fields are required");
      return;
    }

    const reqBody = { name, email, password };

    try {
      const result = await registerAPI(reqBody);

      if (result.status === 200 || result.status === 201) {
        toast.success("Registration Successful!");
        setTimeout(() => nav("/login"), 1500); // redirect after toast
      } else {
        toast.error(result.response?.data?.message || "Registration failed");
      }
    } catch (err) {
      toast.error("Error connecting to backend");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
      <div
        className="bg-white p-5 rounded-4 shadow-lg"
        style={{ width: "100%", maxWidth: "450px" }}
      >
        <h2
          className="text-center fw-bold mb-5"
          style={{ color: "#06139fff", letterSpacing: "2px" }}
        >
          REGISTER
        </h2>

        <input
          type="text"
          className="form-control mb-3 py-2 rounded-3"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          className="form-control mb-3 py-2 rounded-3"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="form-control mb-4 py-2 rounded-3"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={submit}
          className="btn w-100 py-2 rounded-3 text-white fw-semibold"
          style={{ backgroundColor: "#06139fff" }}
        >
          Register
        </button>

        <p className="text-center mt-4 text-muted">
          Already have an account?{" "}
          <span
            className="fw-semibold"
            style={{ color: "#06139fff", cursor: "pointer" }}
            onClick={() => nav("/login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}
