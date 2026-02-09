import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = () => {
    if (!email || !password) {
      alert("All fields required");
      return;
    }

    // 🔑 SAVE USER EXACTLY LIKE THIS
    localStorage.setItem(
      "user",
      JSON.stringify({ email, password })
    );

    alert("Signup successful. Please login.");
    navigate("/login");
  };

  return (
    <div className="auth-page">
      <div className="auth-card slide-up">
        <h2>Sign Up</h2>

        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="auth-btn" onClick={handleSignup}>
          Sign Up
        </button>

        <p className="switch-text">
          Already have an account?{" "}
          <span onClick={() => navigate("/login")}>
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default Signup;
