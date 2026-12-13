import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const emptyForm = {
  login_name: "",
  password: "",
  confirm_password: "",
  first_name: "",
  last_name: "",
  location: "",
  description: "",
  occupation: "",
};

export default function LoginRegister() {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleLogin(event) {
    event.preventDefault();
    setError("");

    try {
      await login({
        login_name: form.login_name,
        password: form.password,
      });
      navigate("/users");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleRegister(event) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (form.password !== form.confirm_password) {
      setError("Passwords do not match");
      return;
    }

    try {
      await register(form);
      setForm(emptyForm);
      setMessage("Registration successful. You can now login.");
      setIsRegister(false);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="auth-page">
      <h2>{isRegister ? "Register" : "Login"}</h2>

      {error && <p className="error">{error}</p>}
      {message && <p className="success">{message}</p>}

      {isRegister ? (
        <form onSubmit={handleRegister}>
          <input name="login_name" placeholder="Login name" value={form.login_name} onChange={handleChange} required />
          <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
          <input name="confirm_password" type="password" placeholder="Confirm password" value={form.confirm_password} onChange={handleChange} required />
          <input name="first_name" placeholder="First name" value={form.first_name} onChange={handleChange} required />
          <input name="last_name" placeholder="Last name" value={form.last_name} onChange={handleChange} required />
          <input name="location" placeholder="Location" value={form.location} onChange={handleChange} />
          <input name="description" placeholder="Description" value={form.description} onChange={handleChange} />
          <input name="occupation" placeholder="Occupation" value={form.occupation} onChange={handleChange} />

          <div className="actions">
            <button type="submit">Register Me</button>
            <button type="button" onClick={() => setIsRegister(false)}>Back to Login</button>
          </div>
        </form>
      ) : (
        <form onSubmit={handleLogin}>
          <input name="login_name" placeholder="Login name" value={form.login_name} onChange={handleChange} required />
          <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />

          <div className="actions">
            <button type="submit">Login</button>
            <button type="button" onClick={() => setIsRegister(true)}>Register</button>
          </div>
        </form>
      )}
    </section>
  );
}
