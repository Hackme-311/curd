import React from 'react'
import "./Navbar.css"
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <>
    <nav className="navbar">
    <div className="logo">MyLogo</div>

    <ul className="nav-links">
    <li><a href="#">Home</a></li>
    <li><a href="#">Services</a></li>
    <li><a href="#">Projects</a></li>
    <li><a href="#">Contact</a></li>
    </ul>
    <Link to="/Login"><button>Login</button></Link>
    <div className="menu-btn" id="menuBtn">☰</div>
    </nav>

    </>
  )
}

export default Navbar