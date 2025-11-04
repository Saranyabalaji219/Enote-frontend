import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Register.css";
import axios from "axios";
import { API_URL } from "./Config";

const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    if (!email || !password || !confirmPassword) {
      setError("Please fill in all fields");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setError("");
    
    console.log("Register successful with:", { email, password });
    axios.post(API_URL + "register",{email:email,password:password}, {
    headers: {
      "Content-Type": "application/json"
    }
  }).then((res) =>{
        console.log("Register API response",res)

        if(res.data.status === "Success"){
            navigate("/login")
        }
        else{
          alert("Register failed! please try again")
        }

    })
    .catch((err)=>{
        console.log("Register API Error",err)
    })

//     const response = await axios.post(
//   "https://example.com/api/user",
//   {
//     name: "Vigneshwaran",
//     age: 24,
//   },
//   {
//     headers: {
//       "Content-Type": "application/json"
//     }
//   }
// );
   
   
  };

  return (
    <div className="register-container">
      <form className="register-form" onSubmit={handleRegister}>
        <h2 className="register-title">Register</h2>

        {error && <p className="error-text">{error}</p>}

        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="register-input"
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          className="register-input"
        />

        <label>Confirm Password</label>
        <input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="Confirm your password"
          className="register-input"
        />

        <button type="submit" className="register-btn">
          Register
        </button>
      </form>
    </div>
  );
}
export default Register;
