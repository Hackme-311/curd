import React from 'react'
import "./Home.css";

function Home() {
  return (
    <>
      <div className="dashboard">

        {/* Main Content */}
        <div className="main">
          
          <h1>Welcome, Admin</h1>

          {/* Top Cards */}
          <div className="cards">
            <div className="card">
              <h3>Total Users</h3>
              <p>120</p>
            </div>

            <div className="card">
              <h3>Total Sales</h3>
              <p>$4500</p>
            </div>

            <div className="card">
              <h3>Visitors</h3>
              <p>8,912</p>
            </div>

            <div className="card">
              <h3>New Orders</h3>
              <p>56</p>
            </div>
          </div>

          {/* Content Wrapper */}
          <div className="content-section">

            {/* Recent Users Table */}
            <div className="table-box">
              <h2>Recent Users</h2>

              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>City</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td>Veer</td>
                    <td>veer@gmail.com</td>
                    <td>Indore</td>
                    <td className="active-status">Active</td>
                  </tr>

                  <tr>
                    <td>Karan</td>
                    <td>karan@gmail.com</td>
                    <td>Delhi</td>
                    <td className="inactive-status">Inactive</td>
                  </tr>

                  <tr>
                    <td>Aditi</td>
                    <td>aditi@gmail.com</td>
                    <td>Mumbai</td>
                    <td className="active-status">Active</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Announcements */}
            <div className="announce-box">
              <h2>Announcements</h2>

              <div className="note">
                <h4>⚡ Server Maintenance</h4>
                <p>Our server will be down on Sunday for upgrades.</p>
              </div>

              <div className="note">
                <h4>📢 New Feature Released</h4>
                <p>Dark Mode is now available in settings.</p>
              </div>

              <div className="note">
                <h4>🛒 Sales Report</h4>
                <p>The new sales dashboard is live!</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </>
  )
}

export default Home;
