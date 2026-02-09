import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("No account found. Please sign up first.");
      return;
    }

    if (
      email === user.email &&
      password === user.password
    ) {
      localStorage.setItem("isLoggedIn", "true");
      navigate("/quiz");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
  <div className="auth-page">
    <div className="auth-card slide-up">
      <h2>Login</h2>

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

      <button className="auth-btn" onClick={handleLogin}>
        Login
      </button>

      <p className="switch-text">
        Don’t have an account?{" "}
        <span onClick={() => navigate("/signup")}>
          Sign up
        </span>
      </p>
    </div>
  </div>
);

};

export default Login;
