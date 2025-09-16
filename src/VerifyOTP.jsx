import React, { useRef, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";

const VerifyOTP = () => {
  const inputsRef = [useRef(null), useRef(null), useRef(null), useRef(null)];
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(300); // 5 minutes in seconds
  const [resendLoading, setResendLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e, idx) => {
    const value = e.target.value.replace(/[^0-9]/g, "");
    const newOtp = [...otp];
    if (value) {
      newOtp[idx] = value;
      setOtp(newOtp);
      if (value.length === 1 && idx < inputsRef.length - 1) {
        inputsRef[idx + 1].current.focus();
      }
    } else {
      newOtp[idx] = "";
      setOtp(newOtp);
      if (idx > 0) {
        inputsRef[idx - 1].current.focus();
      }
    }
  };

  const handleKeyDown = (e, idx) => {
    if (e.key === "Backspace") {
      if (otp[idx]) {
        const newOtp = [...otp];
        newOtp[idx] = "";
        setOtp(newOtp);
        e.preventDefault();
      } else if (idx > 0) {
        
        inputsRef[idx - 1].current.focus();
        const newOtp = [...otp];
        newOtp[idx - 1] = "";
        setOtp(newOtp);
        e.preventDefault();
      }
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    const code = otp.join("");
    if (code.length !== 4) {
      setError("Please enter the 4-digit OTP.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const email = localStorage.getItem("user_email");
      if (!email) {
        setError("No email found. Please register again.");
        setLoading(false);
        return;
      }
      const response = await axios.post(
        "https://api-dev.fivani.com/api/verify",
        { email, verification_code: code },
        { headers: { "Content-Type": "application/json" } }
      );
      alert("OTP verified successfully!");
      console.log("OTP verified:", response.data);
      // Save token and redirect to dashboard
      if (response.data?.token) {
        localStorage.setItem("user_token", response.data.token);
        // navigate("/homepage");
      } else {
        setError("No token received. Please try again.");
      }
    } catch (err) {
      console.error("API error:", err.response?.data); // Optional: log for debugging
      if (err.response && err.response.data) {
        setError(
          err.response.data?.message ||
            err.response.data?.error ||
            (err.response.data?.errors
              ? Object.entries(err.response.data.errors)
                  .map(
                    ([field, messages]) =>
                      `${field}: ${
                        Array.isArray(messages) ? messages.join(", ") : messages
                      }`
                  )
                  .join(" | ")
              : JSON.stringify(err.response.data)) ||
            "Verification failed"
        );
      } else {
        setError("Failed to verify OTP. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setError("");
    setResendLoading(true);
    try {
      const email = localStorage.getItem("user_email");
      if (!email) {
        setError("No email found. Please register again.");
        setResendLoading(false);
        return;
      }
      const response = await axios.post(
        "https://api-dev.fivani.com/api/resend", // <-- Make sure this matches your backend
        { email },
        { headers: { "Content-Type": "application/json" } }
      );
      setOtp(["", "", "", ""]);
      setTimer(300); // Reset timer to 5 minutes
      if (inputsRef[0].current) inputsRef[0].current.focus();
      alert(
        response.data?.message ||
        "A new OTP has been sent to your email."
      );
    } catch (err) {
      if (err.response && err.response.data) {
        setError(
          err.response.data?.message ||
          err.response.data?.error ||
          (err.response.data?.errors
            ? Object.entries(err.response.data.errors)
                .map(
                  ([field, messages]) =>
                    `${field}: ${
                      Array.isArray(messages) ? messages.join(", ") : messages
                    }`
                )
                .join(" | ")
            : JSON.stringify(err.response.data)) ||
          "Failed to resend OTP. Please try again."
        );
      } else {
        setError("Failed to resend OTP. Please try again.");
      }
    } finally {
      setResendLoading(false);
    }
  };

  useEffect(() => {
    inputsRef[0].current.focus();
  }, []);

  useEffect(() => {
    if (timer <= 0) return;
    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timer]);

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60)
      .toString()
      .padStart(2, "0");
    const s = (secs % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div className="Verifyinputs">
      <h2>Verify Your OTP</h2>
      <div
        style={{
          marginBottom: 16,
          color: timer <= 30 ? "#e53935" : "#222",
          fontWeight: 600,
        }}
      >
        {timer > 0
          ? `Time left: ${formatTime(timer)}`
          : (
            <>
              OTP expired. Please request a new code.<br />
              <button
                type="button"
                onClick={handleResend}
                disabled={resendLoading}
                style={{
                  marginTop: 12,
                  padding: "8px 18px",
                  borderRadius: 6,
                  border: "none",
                  background: "#4f8cff",
                  color: "#fff",
                  fontWeight: 600,
                  fontSize: "1em",
                  cursor: "pointer"
                }}
              >
                {resendLoading ? "Resending..." : "Resend OTP"}
              </button>
            </>
          )
        }
      </div>
      <form className="form" onSubmit={handleVerify} autoComplete="off">
        {inputsRef.map((ref, idx) => (
          <input
            key={idx}
            type="password"
            maxLength={1}
            ref={ref}
            value={otp[idx]}
            onChange={(e) => handleChange(e, idx)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            inputMode="numeric"
            autoComplete="one-time-code"
            style={{
              width: "3em",
              textAlign: "center",
              fontSize: "1.5em",
              marginRight: "8px",
            }}
          />
        ))}
        <button
          type="submit"
          style={{ marginLeft: 0, marginTop: 20 }}
          disabled={loading || timer <= 0}
        >
          {loading ? "Verifying..." : "Verify"}
        </button>
        {error && <div className="error_text">{error}</div>}
      </form>
    </div>
  );
};

export default VerifyOTP;
