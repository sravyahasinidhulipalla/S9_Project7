import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "../components/styles.css";

function Home() {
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

      <div className="page">
        <h1>This is Home Page!!!!</h1>

        <div className="message-box">
          <h3>Message</h3>
          <p>{msg || "No message yet"}</p>
        </div>
      </div>
    </>
  );
}

export default Home;
