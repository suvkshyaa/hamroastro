import React, { useEffect, useRef, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaEye, FaEyeSlash, FaFacebook, FaInstagram } from "react-icons/fa";
import API, { setAuthToken } from "../api";

export default function Login() {
  const navigate = useNavigate();
  const canvasRef = useRef(null);

  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState({});

  // Animated starfield matching Home / Register
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const stars = Array.from({ length: 140 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.4 + 0.3,
      alpha: Math.random(),
      speed: Math.random() * 0.008 + 0.003,
    }));

    let animId;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      stars.forEach((s) => {
        s.alpha += s.speed;
        if (s.alpha > 1 || s.alpha < 0) s.speed *= -1;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200, 190, 255, ${s.alpha})`;
        ctx.fill();
      });
      animId = requestAnimationFrame(draw);
    };
    draw();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
    if (error) setError("");
  };

  // Get admin ID dynamically instead of hardcoding 1
  const getAdminIdAndRedirect = async () => {
    try {
      const res = await API.get("/admin-info");
      const adminId = res.data?.admin_id || 1;
      navigate(`/chat/${adminId}`);
    } catch {
      navigate("/chat/1");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setErrors({});
    setLoading(true);

    if (!form.email || !form.password) {
      setError("Please fill in all fields.");
      setLoading(false);
      return;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      setLoading(false);
      return;
    }

    try {
      const res = await API.post("/login", {
        email: form.email.trim(),
        password: form.password.trim(),
      });

      if (!res.data.token || !res.data.user) {
        setError("Invalid login response");
        setLoading(false);
        return;
      }

      const { token, user } = res.data;
      setAuthToken(token);
      localStorage.setItem("user", JSON.stringify(user));
      const role = user.role?.toLowerCase() === "admin" ? "admin" : "customer";
      localStorage.setItem("role", role);

      if (role === "admin") {
        navigate("/messages");
      } else {
        await getAdminIdAndRedirect();
      }
    } catch (err) {
      if (err.response?.status === 422) {
        setErrors(err.response.data.errors || {});
        setError("Please check your input.");
      } else if (err.response?.status === 401) {
        setError("Invalid email or password.");
      } else if (err.message === "Network Error") {
        setError("Cannot connect to server.");
      } else {
        setError(err.response?.data?.message || "Login failed. Please try again.");
      }
      setLoading(false);
    }
  };

  const inputClass =
    "w-full bg-[#130b29]/80 border border-purple-500/25 rounded-xl px-4 py-3 text-white placeholder-purple-300/35 focus:outline-none focus:border-amber-400/70 focus:ring-2 focus:ring-purple-500/20 transition-all text-sm inter";
  const labelClass =
    "block text-purple-200/80 text-xs font-medium mb-1.5 uppercase tracking-wider inter";

  return (
    <div
      className="min-h-screen relative overflow-hidden flex flex-col justify-between"
      style={{
        background:
          "linear-gradient(135deg, #06040f 0%, #0d0721 40%, #130a2e 70%, #0a0620 100%)",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Inter:wght@300;400;500;600&display=swap');
        .cinzel { font-family: 'Cinzel', serif; }
        .inter { font-family: 'Inter', sans-serif; }
        @keyframes floatUp { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        .float-mark { animation: floatUp 4s ease-in-out infinite; }
      `}</style>

      {/* Starfield canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: 0 }}
      />

      {/* Ambient cosmic glow */}
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }}>
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(139,92,246,0.14) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(251,191,36,0.08) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Top bar */}
      <nav className="relative z-10 max-w-6xl w-full mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          {!logoFailed ? (
            <img
              src="/hamroastrology_logo.png"
              alt="Hamro Astro"
              className="h-9 sm:h-10 w-auto max-w-[160px] object-contain"
              onError={() => setLogoFailed(true)}
            />
          ) : (
            <span className="cinzel text-amber-400 font-semibold tracking-wider text-sm sm:text-base">
              HAMRO ASTRO
            </span>
          )}
        </Link>
        <Link
          to="/"
          className="text-xs sm:text-sm text-purple-300/80 hover:text-white transition-colors inter"
        >
          ← Back to Home
        </Link>
      </nav>

      {/* Center Card */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="text-center mb-7">
            <div className="float-mark inline-flex items-center justify-center mb-3">
              {!logoFailed ? (
                <img
                  src="/hamroastrology_logo.png"
                  alt="Hamro Astro"
                  className="h-14 w-auto max-w-[200px] object-contain"
                  onError={() => setLogoFailed(true)}
                />
              ) : (
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center text-2xl"
                  style={{
                    background: "rgba(139,92,246,0.15)",
                    border: "1px solid rgba(251,191,36,0.35)",
                  }}
                >
                  ✦
                </div>
              )}
            </div>
            
            <p className="text-purple-200/65 text-sm italic mt-1 inter">
              Welcome back to your celestial journey
            </p>
          </div>

          {/* Card */}
          <div
            className="rounded-2xl border overflow-hidden shadow-2xl"
            style={{
              background: "rgba(16, 10, 38, 0.78)",
              borderColor: "rgba(139, 92, 246, 0.25)",
              backdropFilter: "blur(14px)",
            }}
          >
            <div
              className="px-6 py-4 border-b"
              style={{ borderColor: "rgba(139, 92, 246, 0.18)" }}
            >
              <h2 className="cinzel text-white font-semibold text-base tracking-wide">
                Sign In
              </h2>
              <p className="text-purple-200/55 text-xs mt-0.5 inter">
                Enter your credentials to access your account
              </p>
            </div>

            <form onSubmit={handleSubmit} className="px-6 py-6 space-y-5" noValidate>
              {error && (
                <div className="bg-red-500/10 border border-red-400/30 rounded-xl px-4 py-3 text-red-200 text-sm flex items-center gap-2 inter">
                  <span>⚠</span>
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label htmlFor="email" className={labelClass}>
                  Email Address *
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className={inputClass}
                  autoComplete="email"
                  required
                />
                {errors.email && (
                  <p className="text-red-400 text-xs mt-1.5 inter">
                    {Array.isArray(errors.email) ? errors.email[0] : errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="password" className={labelClass}>
                  Password *
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className={`${inputClass} pr-12`}
                    autoComplete="current-password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-purple-300/60 hover:text-amber-300 cursor-pointer transition-colors"
                  >
                    {showPassword ? <FaEyeSlash size={16} /> : <FaEye size={16} />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-red-400 text-xs mt-1.5 inter">
                    {Array.isArray(errors.password)
                      ? errors.password[0]
                      : errors.password}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl text-sm font-semibold uppercase tracking-wider transition-all disabled:opacity-50 disabled:cursor-not-allowed cinzel"
                style={{
                  background: "linear-gradient(135deg, #f59e0b, #fbbf24)",
                  color: "#120926",
                  boxShadow: "0 6px 24px rgba(245, 158, 11, 0.28)",
                }}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-[#120926]/30 border-t-[#120926] rounded-full animate-spin" />
                    Signing in...
                  </span>
                ) : (
                  "Sign In →"
                )}
              </button>
            </form>

            <div
              className="px-6 py-4 border-t text-center"
              style={{ borderColor: "rgba(139, 92, 246, 0.18)" }}
            >
              <p className="text-purple-200/65 text-sm inter">
                Don&apos;t have an account?{" "}
                <Link
                  to="/register"
                  className="text-amber-300 hover:text-amber-200 transition-colors font-medium"
                >
                  Create one
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-5 text-center">
        <p className="text-purple-300/45 text-xs inter">
          © 2026 Hamro Astro. All rights reserved.
        </p>
        <div className="flex justify-center gap-5 mt-3">
          <a href="https://www.instagram.com/hamro_astro/" target="_blank" rel="noopener noreferrer" aria-label="Hamro Astro on Instagram" className="text-purple-300/55 hover:text-amber-300 transition-colors">
            <FaInstagram size={20} />
          </a>
          <a href="https://www.facebook.com/profile.php?id=61596554914355" target="_blank" rel="noopener noreferrer" aria-label="Hamro Astro on Facebook" className="text-purple-300/55 hover:text-amber-300 transition-colors">
            <FaFacebook size={20} />
          </a>
        </div>
      </footer>
    </div>
  );
}