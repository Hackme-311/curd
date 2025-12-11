import React from 'react'
import "./Login.css"
import { Link } from "react-router-dom";
function Login() {
  return (
    <>
    
    <div className="login-container">
    <form className="login-box">
        <h1>Login</h1>

        <input type="text" placeholder="Username" />
        <input type="password" placeholder="Password" />

        
        <button type="submit">Login</button>
       
        <p className="signup-text">
        Don't have an account? <Link to="/Signup"> <span>Sign Up</span></Link>
        </p>
    </form>
    </div>

    </>
  )
}

export default Login