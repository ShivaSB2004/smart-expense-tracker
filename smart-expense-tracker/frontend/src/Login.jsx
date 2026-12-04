
import { useState } from "react";
import { loginUser } from "./services/authService";
import "./Login.css";

function Login({ onLoginSuccess, onGoToRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      await loginUser({ email, password });

      onLoginSuccess();
    } catch (err) {
      console.error("Login failed:", err);

      setError(
        err.response?.data?.message ||
        "Invalid email or password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>SpendWise</h1>
        <p className="login-subtitle">
          Welcome back! Sign in to manage your finances.
        </p>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && (
            <p className="form-error">{error}</p>
          )}

          <button
            type="submit"
            className="login-button"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

       
<p className="login-footer">
  Don't have an account?{" "}
  <button
    type="button"
    onClick={onGoToRegister}
    style={{
      border: "none",
      background: "none",
      color: "#6366f1",
      fontWeight: "600",
      cursor: "pointer",
    }}
  >
    Create Account
  </button>
</p>

      </div>
    </div>
  );
}

export default Login;
