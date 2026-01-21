import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import "../components/styles.css";

function Master() {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleUserChoice = () => {
    const choice = message.trim().toLowerCase();

    if (choice === "home") navigate("/home");
    else if (choice === "about") navigate("/about");
    else if (choice === "contact") navigate("/contact");
    else alert("Type home / about / contact in the box");
  };

  return (
    <>
      <div className="head">
        <Link to="/">Main</Link>
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <div className="page">
        <h1>This is Main Page!!!!</h1>

        <textarea
          className="msg-box"
          placeholder="Type home / about / contact"
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            localStorage.setItem("msg", e.target.value); // ✅ SAVE MESSAGE
          }}
        />

        <br /><br />

        <button onClick={() => navigate("/home")}>Go to Home</button>
        <button onClick={() => navigate("/about")} style={{ marginLeft: 10 }}>
          Go to About
        </button>
        <button onClick={() => navigate("/contact")} style={{ marginLeft: 10 }}>
          Go to Contact
        </button>

        <br /><br />

        <button onClick={handleUserChoice}>User’s Choice</button>
      </div>
    </>
  );
}

export default Master;
