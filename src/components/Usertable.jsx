import React, { useState } from "react";
import "./Usertable.css";


function Usertable() {
  const users = [
    {
      id: 1,
      username: "veer",
      email: "veer@gmail.com",
      city: "Indore",
      phone: "9876543210",
      dob: "2004-06-21",
      password: "123456",
    },
    {
      id: 2,
      username: "rahul",
      email: "rahul@gmail.com",
      city: "Mumbai",
      phone: "9874501258",
      dob: "2003-09-10",
      password: "2345674",
    },
    {
      id: 3,
      username: "karan",
      email: "kran@gmail.com",
      city: "agra",
      phone: "9874897589",
      dob: "2003-09-20",
      password: "game over",
    },
  ];

  // POPUP STATE
  const [showPopup, setShowPopup] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  // EDIT BUTTON CLICK
  const handleEdit = (user) => {
    setSelectedUser(user);
    setShowPopup(true);
  };

  return (
    <>
      <div className="table-container">
        <h2>User Details</h2>

        <table className="user-table">
          <thead>
            <tr>
              <th>Username</th>
              <th>Email</th>
              <th>City</th>
              <th>Phone</th>
              <th>DOB</th>
              <th>Password</th>
              <th>Actions</th> 
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.username}</td>
                <td>{u.email}</td>
                <td>{u.city}</td>
                <td>{u.phone}</td>
                <td>{u.dob}</td>
                <td>{"•".repeat(8)}</td>
                <td>
                  <div id="buttoncontain">
                  <button className="edit-btn" onClick={() => handleEdit(u)}> Edit</button>
                   <button className="edit-btn" onClick={() => handleEdit(u)}> Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ================= POPUP ================= */}
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-box">

            <h2>Edit User</h2>

            <div className="popupinfo">
            <label id="labelright">Username</label>  
            <input type="text" defaultValue={selectedUser.username} />
            <label id="labelleft">Email</label> 
            <input type="email" defaultValue={selectedUser.email} />
            </div>

            <div className="popupinfo">
            <label id="labelright">Contact no.</label> 
            <input type="text" defaultValue={selectedUser.phone} />
            <label id="labelleft">City</label> 
            <input type="text" defaultValue={selectedUser.city} />
            </div>

            <div className="popupinfo">
            <label id="labelright">Date of birth</label> 
            <input type="date" defaultValue={selectedUser.dob} />
            <label id="labelleft">Password</label> 
            <input type="text" defaultValue={selectedUser.password} />
            </div>

          

            <div className="popup-buttons">
              <button className="cancel-btn" onClick={() => setShowPopup(false)}>
                Close
              </button>

              <button className="save-btn">
                Save Changes
              </button>
            </div>

          </div>
        </div>
      )}
      {/* ========================================= */}

    </>
  );
}

export default Usertable;
