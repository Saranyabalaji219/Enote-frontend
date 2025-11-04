import React from "react";
import { useNavigate } from "react-router-dom";
import "./Welcomepage.css";
import Nav from "./Nav";

const Welcomepage = () => {
  

  return ( 
    <div>
    <Nav/>
      <div className="welcome-header">
        <div className="welcome">
          <h1>Welcome!!! to this enote website</h1>
          <p className="welcome-para">
            Your space to capture ideas, stay organized, and never lose a thought again.
          </p>
        </div>    
    </div>

      <div className="about-header">
        <h2>About us</h2>
        <div className="about">
          <p>
          Every great idea starts with a note. enote was created with a simple mission: to give people a space where thoughts are never lost, and creativity has no limits.
          We know how messy life can get — ideas scribbled on paper, reminders scattered across apps, and tasks slipping through the cracks. That’s why we built a clean, easy-to-use note platform where everything stays in one place, always ready for you.
          Here, notes aren’t just words. They’re your goals, your plans, your reminders, and your sparks of inspiration. Whether it’s for study, work, or personal growth, enote is your trusted companion in organizing your mind and unlocking your potential.
          ✨ Simple. Secure. Always with you.
        </p>
        </div> 
      </div>

      <div className="footer-section">
        <h3 className="footer-title">Contact Us</h3>
        <div className="footer-main">
          <p>📧 saranyabalaji219@gmail.com</p>
        <p>© {new Date().getFullYear()} enote. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default Welcomepage;
