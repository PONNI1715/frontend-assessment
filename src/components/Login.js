import { useDispatch } from "react-redux";
import { setUser } from "../redux/userSlice";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./Login.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = () => {
    
    if (!username.trim() || !password.trim()) {
      setError("Username and Password are required");
      return;
    }

    if (password.length < 4) {
      setError("Password must be at least 4 characters");
      return;
    }

    const userData = {
      name: username,
      email: username + "@mail.com",
    };

    dispatch(setUser(userData));
    localStorage.setItem("user", JSON.stringify(userData));

    navigate("/dashboard");
  };

  return (
    <div className="login-container">
  <div className="login-card">
    <h2>Login</h2>

    <div>

    <input
      className="login-input"
      placeholder="Username"
      value={username}
      onChange={(e) => {
        setUsername(e.target.value);
        setError("");
      }}
    />
    </div>

    <div>

    <input
      className="login-input"
      type="password"
      placeholder="Password"
      value={password}
      onChange={(e) => {
        setPassword(e.target.value);
        setError("");
      }}
    />

    </div>

    {error && <p className="login-error">{error}</p>}

    <button className="login-button" onClick={handleLogin}>
      Login
    </button>
  </div>
</div>
  );
}



export default Login;