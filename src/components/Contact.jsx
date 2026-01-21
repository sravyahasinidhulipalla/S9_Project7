import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "./contact.css";
import profile from "../assets/profile.jpeg";

function Contact() {
  const [msg, setMsg] = useState("");

  useEffect(() => {
    setMsg(localStorage.getItem("msg"));
  }, []);

  return (
    <>
      <div className="head">
        <Link to="/">Main</Link>
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <div className="contact-container">
        <div className="contact-card">
          <img src={profile} alt="Profile" />

          <h2>Contact Details</h2>

          <p><b>ID:</b> 2500031374</p>
          <p><b>Name:</b> Sravya Hasini</p>
          <p><b>Email:</b> sravya@gmail.com</p>
          <p><b>Phone:</b> 1233456789</p>
          <p><b>Address:</b> Vijayawada, AP</p>

          {/* MESSAGE BOX */}
          <div className="message-box">
            <h3>Message</h3>
            <p>{msg || "No message yet"}</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Contact;
