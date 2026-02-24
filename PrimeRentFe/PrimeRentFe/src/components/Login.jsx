import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ setIsLoggedIn }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    setError("");

    if (form.username === "admin" && form.password === "1234") {
      localStorage.setItem("isLoggedIn", "true");
      setIsLoggedIn(true);
      navigate("/"); // يروح للداشبورد
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="form-page">
      <div className="form-card">
        <h2>Admin Login</h2>
        {error && <p style={{ color: "red" }}>{error}</p>}

        <div className="mb-3">
          <label>Username</label>
          <input type="text" name="username" className="form-control" value={form.username} onChange={handleChange} />
        </div>

        <div className="mb-3">
          <label>Password</label>
          <input type="password" name="password" className="form-control" value={form.password} onChange={handleChange} />
        </div>

        <button className="btn btn-primary" onClick={handleSubmit}>Login</button>
      </div>
    </div>
  );
}

export default Login;