import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { api } from "../services/api";
import { ensureCsrfToken } from "../services/csrf";

export default function ForgotResetPage() {
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [resetTokenPreview, setResetTokenPreview] = useState("");
  const [status, setStatus] = useState("");
  const [resetLinkPreview, setResetLinkPreview] = useState("");

  useEffect(() => {
    const tokenFromUrl = searchParams.get("token");
    if (tokenFromUrl) setToken(tokenFromUrl);
  }, [searchParams]);

  const generateToken = async (event) => {
    event.preventDefault();
    setStatus("");
    try {
      await ensureCsrfToken();
      const { data } = await api.post("/auth/forgot-password", { email });
      setResetTokenPreview(data.resetToken || "");
      setResetLinkPreview(data.resetUrl || "");
      setStatus("If the account exists, password reset instructions were sent.");
    } catch (error) {
      setStatus(error.response?.data?.message || "Failed to generate reset token.");
    }
  };

  const resetPassword = async (event) => {
    event.preventDefault();
    setStatus("");
    try {
      await ensureCsrfToken();
      await api.post("/auth/reset-password", { token, newPassword });
      setStatus("Password updated. You can now login.");
      setToken("");
      setNewPassword("");
    } catch (error) {
      setStatus(error.response?.data?.message || "Failed to reset password.");
    }
  };

  return (
    <div className="page page-center">
      <div className="glass-card auth-card">
        <h2>Forgot Password</h2>
        <form onSubmit={generateToken} className="stack">
          <input
            type="email"
            placeholder="Your account email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button className="btn" type="submit">
            Generate Reset Token
          </button>
        </form>

        {resetTokenPreview && (
          <>
            <p className="subtle">
              Demo reset token: <code>{resetTokenPreview}</code>
            </p>
            {resetLinkPreview && (
              <p className="subtle">
                Demo reset link: <a href={resetLinkPreview}>{resetLinkPreview}</a>
              </p>
            )}
          </>
        )}

        <h3>Reset Password</h3>
        <form onSubmit={resetPassword} className="stack">
          <input
            placeholder="Reset token"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="New password (min 8 chars)"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
          <button className="btn primary" type="submit">
            Reset Password
          </button>
        </form>
        {status && <p className="subtle">{status}</p>}
        <p className="subtle">
          Back to <Link to="/login">login</Link>
        </p>
      </div>
    </div>
  );
}
