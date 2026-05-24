import { useState } from "react";
import API from "../api/axios";
import "./login.css";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", {
        email,
        password
      });

      console.log(res.data);

      alert("Login Successful");

      localStorage.setItem("token", res.data.token);

    } catch (err) {
      console.log(err);
      alert("Login Failed");
    }
  };

  return (
  <div className="login-container">

    <div className="login-box">

      <h2>Welcome Back 👋</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>
        Login
      </button>

      <p>
        Don't have an account?
        <a href="/register"> Register</a>
      </p>

    </div>

  </div>
);
   
}

export default Login;