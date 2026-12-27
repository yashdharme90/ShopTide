import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const VerifyOtp = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || "";

  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVerify = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");
    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp }),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Verification failed");

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data));

      setMessage("Email verified! Redirecting...");
      setTimeout(() => navigate("/"), 1200);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setError("");
    setMessage("");
    try {
      const res = await fetch("/api/auth/resend-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to resend");
      setMessage("A new OTP has been sent to your email.");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-form panel">
        <img src="/ShopTideLogo.svg" alt="ShopTide" width="46" />
        <h1>Verify your email</h1>
        <p>Enter the six-digit code sent to <strong>{email}</strong>.</p>
        <form onSubmit={handleVerify}>
          <input className="otp" type="text" inputMode="numeric" autoComplete="one-time-code"
            maxLength={6} value={otp} onChange={e => setOtp(e.target.value.replace(/\D/g, ""))}
            aria-label="Verification code" placeholder="Enter OTP" required />
          <button className="btn" type="submit" disabled={loading || otp.length !== 6}>
            {loading ? "Verifying..." : "Verify"}
          </button>
        </form>
        {message && <p role="status" style={{ color: "#057352" }}>{message}</p>}
        {error && <p role="alert" style={{ color: "#bb2441" }}>{error}</p>}
        <p>Didn't get a code? <button className="text-link" onClick={handleResend} type="button">Resend OTP</button></p>
      </div>
    </div>
  );
};

export default VerifyOtp;
