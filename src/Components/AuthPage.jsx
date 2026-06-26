import { useState } from "react";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./AuthPage.css";

const stats = [
  { value: "5+", label: "Years Of Experience" },
  { value: "100+", label: "Projects Delivered" },
  { value: "50+", label: "Happy Clients" },
  { value: "10+", label: "Countries Served" },
];

export default function AuthPage() {
  const [mode, setMode] = useState("login"); // "login" | "signup"
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    agree: false,
  });
  const [error, setError] = useState("");

  const isLogin = mode === "login";

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const switchMode = (next) => {
    setMode(next);
    setError("");
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");

  if (!isLogin) {
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!form.agree) {
      setError("Please accept the Terms of Service.");
      return;
    }
  }

  try {
    const url = isLogin
      ? "http://localhost:5000/api/auth/login"
      : "http://localhost:5000/api/auth/register";

    const body = isLogin
      ? {
          email: form.email,
          password: form.password,
        }
      : {
          fullName: form.fullName,
          email: form.email,
          password: form.password,
        };

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    if (!response.ok) {
      setError(data.message || "Something went wrong");
      return;
    }

    if (isLogin) {
      localStorage.setItem("token", data.token);

      alert("Login Successful");

      navigate("/home");
    } else {
      alert("Account Created Successfully");

      setMode("login");

      setForm({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
        agree: false,
      });
    }
  } catch (error) {
    console.log(error);
    setError("Server Error");
  }
};

  return (
    <section className="auth-page">
      {/* Left — brand panel */}
      <div className="auth-brand">
        <div className="auth-brand-inner">
          <h1 className="auth-logo">
            VEROXA<span>.IO</span>
          </h1>
          <p className="auth-brand-tagline">
            We Build Systems That Scale Businesses.
          </p>
          <p className="auth-brand-desc">
            Custom software, SaaS platforms, CRM automation, and AI-driven
            growth systems — built for businesses that mean to scale.
          </p>

          <div className="auth-stats">
            {stats.map((stat) => (
              <div key={stat.label} className="auth-stat">
                <span className="auth-stat-value">{stat.value}</span>
                <span className="auth-stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right — form panel */}
      <div className="auth-form-side">
        <div className="auth-form-wrapper">

          {/* Tabs */}
          <div className="auth-tabs">
            <button
              type="button"
              className={`auth-tab ${isLogin ? "auth-tab--active" : ""}`}
              onClick={() => switchMode("login")}
            >
              Log In
            </button>
            <button
              type="button"
              className={`auth-tab ${!isLogin ? "auth-tab--active" : ""}`}
              onClick={() => switchMode("signup")}
            >
              Sign Up
            </button>
          </div>

          <h2 className="auth-title">
            {isLogin ? "Welcome back" : "Create your account"}
          </h2>
          <p className="auth-subtitle">
            {isLogin
              ? "Log in to access your dashboard and manage your projects."
              : "Sign up to start building scalable systems with VEROXA.IO."}
          </p>

          <form className="auth-form" onSubmit={handleSubmit}>
            {!isLogin && (
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input
                  className="form-input"
                  name="fullName"
                  required
                  placeholder="John Smith"
                  value={form.fullName}
                  onChange={handleChange}
                />
              </div>
            )}

            <div className="form-group">
              <label className="form-label">Email Address *</label>
              <input
                className="form-input"
                name="email"
                type="email"
                required
                placeholder="john@company.com"
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password *</label>
              <div className="form-password-wrap">
                <input
                  className="form-input"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="••••••••"
                  value={form.password}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  className="form-password-toggle"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {!isLogin && (
              <div className="form-group">
                <label className="form-label">Confirm Password *</label>
                <div className="form-password-wrap">
                  <input
                    className="form-input"
                    name="confirmPassword"
                    type={showConfirm ? "text" : "password"}
                    required
                    placeholder="••••••••"
                    value={form.confirmPassword}
                    onChange={handleChange}
                  />
                  <button
                    type="button"
                    className="form-password-toggle"
                    onClick={() => setShowConfirm((v) => !v)}
                    aria-label={showConfirm ? "Hide password" : "Show password"}
                  >
                    {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
            )}

            {isLogin ? (
              <div className="auth-row-between">
                <label className="auth-checkbox">
                  <input type="checkbox" name="remember" />
                  Remember me
                </label>
                <a href="#forgot-password" className="auth-link">
                  Forgot password?
                </a>
              </div>
            ) : (
              <label className="auth-checkbox">
                <input
                  type="checkbox"
                  name="agree"
                  checked={form.agree}
                  onChange={handleChange}
                />
                I agree to the Terms of Service and Privacy Policy
              </label>
            )}

            {error && <p className="auth-error">{error}</p>}

            <button type="submit" className="auth-submit-btn">
              {isLogin ? "Log In" : "Create Account"}
              <ArrowRight size={16} />
            </button>
          </form>

          <p className="auth-switch-text">
            {isLogin ? (
              <>
                Don't have an account?{" "}
                <button type="button" className="auth-switch-link" onClick={() => switchMode("signup")}>
                  Sign Up
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button type="button" className="auth-switch-link" onClick={() => switchMode("login")}>
                  Log In
                </button>
              </>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
