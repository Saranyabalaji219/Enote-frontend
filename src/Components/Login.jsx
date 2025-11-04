import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import "./Login.css";
import axios from "axios";
import { API_URL } from "./Config";

const Login=() => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  
   useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn");
    const userData = sessionStorage.getItem("userData");

    if (loggedIn === "true" && userData) {
      navigate("/notes");
    }
  }, [navigate]);


  const handleLogin = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }
    setError("");
    // localStorage.setItem("isLoggedIn", true); // simple auth
    // navigate("/notes"); // go to notes page

    axios.post(API_URL + "login",{email:email,password:password}, {
    headers: {
      "Content-Type": "application/json"
    }
     }).then((res) =>{
        console.log("Login API response",res)

        if(res.data.status === "Success"){
             localStorage.setItem("isLoggedIn","true")
             sessionStorage.setItem("userData",JSON.stringify(res.data.data))
            navigate("/notes")
        }
        else{
          alert("Login failed! please try again")
        }

    })
    .catch((err)=>{
        console.log("Login API Error",err)
    })

  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleLogin}>
  <h2 className="login-title">Login</h2>

  {error && <p className="error-text">{error}</p>}

  <label>Email</label>
  <input
    type="email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    placeholder="Enter your email"
    className="login-input"
  />

  <label>Password</label>
  <input
    type="password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    placeholder="Enter your password"
    className="login-input"
  />

  <button type="submit" className="login-btn">
    Login
  </button>

  {/* Link to register */}
  <p className="login-footer">
    Don't have an account? <Link to="/register" className="register-link">Register here</Link>
  </p>
</form>
    </div>
  );
}

export default Login;