import React, { useState } from 'react'
import { Link } from "react-router-dom";
import axios from "axios";


function Signup() {

  const[form , setform] = useState({
    username:"",
    email:"",
    phone:"",
    city:"",
    dob:"",
    password:"",

  });

  const handleChange =(e) =>{
    setform({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const res = await axios.post("http://localhost:5000/api/signup", form);
    console.log(res.data);
    alert("User registered successfully");
  } catch (err) {
    console.log(err);
    alert("Error while registering user");
  }
};


  return (
    <>
      <div className="login-container">
      <form className="login-box" onSubmit={handleSubmit}>
        <h1>Signup</h1>

        <input type="text" name='username' placeholder="Username" onChange={handleChange} />
        <input type="email" name='email' placeholder="Email" onChange={handleChange} />
        <input type="text" name='city' placeholder="City" onChange={handleChange} />
        <input type="del" name='phone' placeholder="Phone no." onChange={handleChange} />
        <input type="date" name='dob' placeholder="Date of Birth" onChange={handleChange} />
        <input type="password" name='password' placeholder="Password" onChange={handleChange} />

        
        <button type="submit">Signup</button>

        <p className="signup-text">
         You have an account  <Link to="/Login"> <span>Login</span></Link> 
        </p>
    </form>
    </div>
    
    </>
  )
}

export default Signup