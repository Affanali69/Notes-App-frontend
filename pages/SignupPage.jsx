import React, { useState } from "react";
import api from "../api";
import { useNavigate, Link } from "react-router-dom";
import Swal from "sweetalert2";

const SignupPage = () => {
  const [formData, setFormData] = useState({ username: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/auth/signup", formData, { withCredentials: true });

      Swal.fire({
        icon: "success",
        title: "Account Created!",
        text: "Signup successful! Please log in to continue.",
        confirmButtonColor: "#3085d6",
      });

      navigate("/login");
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Signup Failed!",
        text: err.response?.data?.msg || "Something went wrong. Please try again.",
        confirmButtonColor: "#d33",
      });
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center min-vh-100"
      style={{ background: "linear-gradient(135deg, #1e3c72, #2a5298)" }}
    >
      <div
        className="card p-4 rounded-4 shadow-lg"
        style={{
          maxWidth: "400px",
          width: "90%",
          background: "#ffffff",
          transform: "perspective(1000px) rotateY(-3deg)",
        }}
      >
        <h2 className="text-center mb-4 text-primary fw-bold" style={{ textShadow: "1px 1px 3px #888" }}>
          📝 Create Account
        </h2>

        <form onSubmit={handleSubmit}>
          {["username", "email", "password"].map((field) => (
            <div className="mb-3" key={field}>
              <label htmlFor={field} className="form-label fw-semibold">
                {field.charAt(0).toUpperCase() + field.slice(1)}
              </label>
              <input
                type={field === "password" ? "password" : "text"}
                className="form-control form-control-lg shadow-sm"
                id={field}
                name={field}
                value={formData[field]}
                onChange={handleChange}
                required
                style={{
                  borderRadius: "12px",
                  transition: "0.3s",
                }}
                onFocus={(e) => (e.target.style.boxShadow = "0 0 10px rgba(0, 123, 255, 0.6)")}
                onBlur={(e) => (e.target.style.boxShadow = "0 0 5px rgba(0,0,0,0.1)")}
              />
            </div>
          ))}

          <button
            type="submit"
            className="btn btn-primary w-100 py-2 fw-bold shadow"
            style={{
              borderRadius: "12px",
              transform: "translateZ(5px)",
            }}
          >
            Sign Up
          </button>
        </form>

        <p className="text-center mt-4 mb-0">
          Already have an account?{" "}
          <Link to="/login" className="text-decoration-none fw-semibold text-primary">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;
