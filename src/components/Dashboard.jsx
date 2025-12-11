import React, { useState } from 'react'
import "./Dashboard.css"
import Navbar from './Navbar'
import Usertable from './Usertable'
import Home from './Home'


function Dashboard() {
  const  [activeScreen, setActiveScreen] = useState("home")

  return (
    <>
    <Navbar/>
    <div className='section1'>
    <div className='adminpanel'>
    <div className='textandimg'>
    <img src="./src/assets/avtar.jpg" alt="" />
    <h1>hii im kv</h1>
    </div>
    <div className='line'></div>
    <div className='sidepanel'>
    <div className='sidetext1' onClick={() => setActiveScreen("home")}>
    <img src="./src/assets/dashboard.png" alt="" />
    <h1>Dashboard</h1>
    </div>
    <div className='sidetext1' onClick={() => setActiveScreen("users")}>
    <img src="./src/assets/login_user.png" alt="" />
    <h1>Login_users_status</h1>
    </div>
    </div>
    </div>

    <div className='canvas'>
    {activeScreen === "home" && <Home />}
    {activeScreen === "users" && <Usertable />}
    </div>
    </div>


    </>
  )
}

export default Dashboard