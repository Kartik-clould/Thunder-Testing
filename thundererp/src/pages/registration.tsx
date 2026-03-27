import { useState } from "react";
import { Link } from "react-router-dom";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    if (!agreed) {
      alert("Please agree to the terms.");
      return;
    }
    console.log("Register:", form);
    // TODO: Call your register API here
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <h1 style={styles.logo}>ThunderERP</h1>

        <p style={styles.loginText}>
          Artıq bir hesabınız var?{" "}
          <Link to="/login" style={styles.link}>
            Daxil ol
          </Link>
        </p>

        <form onSubmit={handleSubmit}>
          {/* Full Name */}
          <div style={styles.field}>
            <label style={styles.label}>Tam adınız</label>
            <input
              style={styles.input}
              type="text"
              name="fullName"
              placeholder="Full Name..."
              value={form.fullName}
              onChange={handleChange}
              required
            />
          </div>

          {/* Email */}
          <div style={styles.field}>
            <label style={styles.label}>Mail</label>
            <input
              style={styles.input}
              type="email"
              name="email"
              placeholder="Email@email.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password */}
          <div style={styles.field}>
            <label style={styles.label}>Şifrə</label>
            <div style={styles.passwordWrapper}>
              <input
                style={{ ...styles.input, paddingRight: "40px" }}
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange}
                required
              />
              <span
                style={styles.eyeIcon}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "👁" : "🙈"}
              </span>
            </div>
          </div>

          {/* Confirm Password */}
          <div style={styles.field}>
            <label style={styles.label}>Şifrə təkrar</label>
            <div style={styles.passwordWrapper}>
              <input
                style={{ ...styles.input, paddingRight: "40px" }}
                type={showConfirm ? "text" : "password"}
                name="confirmPassword"
                placeholder="••••••••"
                value={form.confirmPassword}
                onChange={handleChange}
                required
              />
              <span
                style={styles.eyeIcon}
                onClick={() => setShowConfirm(!showConfirm)}
              >
                {showConfirm ? "👁" : "🙈"}
              </span>
            </div>
          </div>

          {/* Terms */}
          <div style={styles.checkboxRow}>
            <input
              type="checkbox"
              id="terms"
              checked={agreed}
              onChange={() => setAgreed(!agreed)}
            />
            <label htmlFor="terms" style={styles.checkboxLabel}>
              <span style={styles.link}>Qaydalar</span> və{" "}
              <span style={styles.link}>Məxfilik Siyasəti</span> ilə razıyam
            </label>
          </div>

          {/* Submit */}
          <button type="submit" style={styles.button}>
            Qeydiyyatdan Keç
          </button>
        </form>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  wrapper: {
    minHeight: "100vh",
    backgroundColor: "#dce9f0",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "sans-serif",
  },
  card: {
    width: "380px",
    padding: "40px 30px",
  },
  logo: {
    fontSize: "26px",
    fontWeight: "700",
    color: "#1a5276",
    marginBottom: "6px",
  },
  loginText: {
    fontSize: "13px",
    color: "#555",
    marginBottom: "24px",
  },
  link: {
    color: "#2e86c1",
    textDecoration: "none",
    cursor: "pointer",
  },
  field: {
    marginBottom: "16px",
  },
  label: {
    display: "block",
    fontSize: "13px",
    color: "#2e86c1",
    marginBottom: "6px",
  },
  input: {
    width: "100%",
    padding: "10px 14px",
    border: "1.5px solid #aac4d8",
    borderRadius: "8px",
    fontSize: "14px",
    backgroundColor: "white",
    outline: "none",
    boxSizing: "border-box",
    color: "#333",
  },
  passwordWrapper: {
    position: "relative",
  },
  eyeIcon: {
    position: "absolute",
    right: "12px",
    top: "50%",
    transform: "translateY(-50%)",
    cursor: "pointer",
    fontSize: "14px",
  },
  checkboxRow: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginBottom: "20px",
    fontSize: "13px",
    color: "#444",
  },
  checkboxLabel: {
    fontSize: "13px",
    color: "#444",
  },
  button: {
    width: "100%",
    padding: "12px",
    backgroundColor: "#1a3a5c",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
  },
};

export default Register;