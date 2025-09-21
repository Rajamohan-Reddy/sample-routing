import React from "react";
import Cookies from "js-cookie";
import { Navigate } from "react-router-dom";
import Header from "./Header";

function Contact() {
  return (
    <>
      <Header></Header>
      <div style={{ padding: "20px" }}>
        <h2>Contact Page</h2>
        <p>You can reach us at contact@example.com or call +91 12345 67890.</p>
      </div>
    </>
  );
}

export default Contact;
