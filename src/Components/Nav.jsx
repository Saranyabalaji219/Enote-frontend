import React from 'react'
import {  useNavigate } from 'react-router-dom'
import Logo from '../assets/Logo.png'
const Nav = () => {
    const navigate = useNavigate();
  return (
    <>
      <div className="nav">
        <div className="nav-img">
             <img src={Logo} className='welcome-Logo' alt="" />
        </div>
        <div className="nav-button">
           <button
          className="login-btn"
          onClick={() => navigate("/login")} > Login </button>
          {/* <button
            className="register-btn"
            onClick={() => navigate("/register")}> Register </button> */}
        </div>
         
      </div>
    </>
  )
}

export default Nav