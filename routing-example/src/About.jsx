import React from "react";
import Cookies from "js-cookie";
import { Navigate } from "react-router-dom";
import Header from "./Header";

function About() {
  return (
    <>
      <Header></Header>
      <div style={{ padding: "20px" }}>
        <h2>About Page</h2>
        <p>
          This is the About page. Here you can share information about your
          website or company.
        </p>
      </div>
    </>
  );
}

export default About;
