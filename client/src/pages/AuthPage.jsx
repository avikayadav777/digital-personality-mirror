import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AuthPage({ mode }) {
  const isSignup = mode === "signup";
  const navigate = useNavigate();
  const { login, signup } = useAuth();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (isSignup) {
        await signup(form);
      } else {
        await login({
          email: form.email,
          password: form.password,
        });
      }

      // 🔥 IMPORTANT FIX: wait a tick for auth state update
      setTimeout(() => {
        navigate("/dashboard", { replace: true });
      }, 100);

    } catch (err) {
      setError(err.response?.data?.message || "Request failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page page-center">
      <form className="glass-card auth-card" onSubmit={onSubmit}>
        <h2>{isSignup ? "Create account" : "Welcome back"}</h2>

        {isSignup && (
          <input
            placeholder="Full name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            required
          />
        )}

        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
          required
        />

        {error && <p className="error">{error}</p>}

        <button
          disabled={loading}
          className="btn primary"
          type="submit"
        >
          {loading
            ? "Please wait..."
            : isSignup
            ? "Sign up"
            : "Login"}
        </button>

        {!isSignup && (
          <p className="subtle">
            <Link to="/forgot-password">
              Forgot password?
            </Link>
          </p>
        )}

        <p className="subtle">
          {isSignup
            ? "Already have an account?"
            : "Need an account?"}{" "}
          <Link to={isSignup ? "/login" : "/signup"}>
            {isSignup ? "Login" : "Sign up"}
          </Link>
        </p>
      </form>
    </div>
  );
}