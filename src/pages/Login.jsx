import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginAPI } from "../services/allAPI";
import { toast } from "react-toastify";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  const submit = async () => {
    if (!email || !password) {
      toast.error("Please enter email and password");
      return;
    }

    const reqBody = { email, password };
    const result = await loginAPI(reqBody);

    if (result.status === 200) {
      // Save token + role
      localStorage.setItem("token", result.data.token);
      localStorage.setItem("role", result.data.user.role);

      toast.success("Login Successful!");

      // Redirect based on role
      if (result.data.user.role === "admin") {
        nav("/dashboard");
      } else {
        nav("/");
      }

    } else {
      toast.error(result?.response?.data?.message || "Invalid Credentials");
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
          WELCOME
        </h2>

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
          Login
        </button>

        <p className="text-center mt-4 text-muted">
          Don’t have an account?{" "}
          <span
            className="fw-semibold"
            style={{ color: "#06139fff", cursor: "pointer" }}
            onClick={() => nav("/register")}
          >
            Register
          </span>
        </p>
      </div>
    </div>
  );
}
