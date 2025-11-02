import React from "react";
import indiaFlag from "../assets/india.png";
import "./Header.css";

export default function Header({ short }) {
  return (
    <div className={`header ${short ? "header-short" : ""}`}>
      <div className="nav-bar">
        <a href="/"target="_blank"><img
          src="https://farefirst-web-clone.vercel.app/static/media/logo-image.eeba4fd7fd9a816a2158b19b00c79da4.svg"
          className="logo"
          alt="Logo"
        /></a>
        <ul className="nav-menu">
          <li><a href="/"target="_blank">Flights</a></li>
          <li><a href="https://www.farefirst.com/hotels">Hotels</a></li>
          <li><a href="https://www.farefirst.com/cars">Cars</a></li>
          <li><a href="https://www.farefirst.com/nomad">Nomad</a></li>
          <li><a href="https://www.farefirst.com/esim">eSIM <span className="badge">New</span></a></li>
          <li><a href="https://www.farefirst.com/visa">Visa</a></li>
          <li><a href="https://www.farefirst.com/experience">Experience</a></li>
        </ul>
        <ul className="nav-deals">
          <li><a href="https://www.farefirst.com/in/offers">Offers</a></li>
          <li>
            <a href="https://www.farefirst.com/#">
              <img src={indiaFlag} alt="Indian Flag" className="flag" /> INR
            </a>
          </li>
          <li><a href="https://www.farefirst.com/login">Login</a></li>
        </ul>
        <hr />
      </div>
    </div>
  );
}
