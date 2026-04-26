import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [rooms, setRooms] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [user, setUser] = useState("");

  // Fetch rooms
  useEffect(() => {
    fetch("http://localhost:5000/api/rooms")
      .then(res => res.json())
      .then(data => setRooms(data))
      .catch(err => console.error(err));
  }, []);

  // Add room
  const addRoom = () => {
    if (!name || !price) {
      alert("Enter all details");
      return;
    }

    fetch("http://localhost:5000/api/rooms", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name,
        price,
        type: "Standard",
        available: true
      })
    })
      .then(res => res.json())
      .then(data => {
        setRooms(prev => [...prev, data]);
        setName("");
        setPrice("");
      })
      .catch(err => console.error(err));
  };

  // Delete room
  const deleteRoom = (id) => {
    fetch(`http://localhost:5000/api/rooms/${id}`, {
      method: "DELETE"
    })
      .then(() => {
        setRooms(prev => prev.filter(r => r._id !== id));
      })
      .catch(err => console.error(err));
  };

  // Book room
  const bookRoom = (roomId) => {
    fetch("http://localhost:5000/api/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        username: user,
        roomId: roomId,
        date: new Date().toLocaleDateString()
      })
    })
      .then(() => alert("Room Booked Successfully!"))
      .catch(err => console.error(err));
  };

  // Login screen
  if (!loggedIn) {
    return (
      <div className="login-container">
        <h2>Login</h2>
        <input
          placeholder="Enter name"
          onChange={(e) => setUser(e.target.value)}
        />
        <button onClick={() => setLoggedIn(true)}>Login</button>
      </div>
    );
  }

  return (
    <div className="container">
      <h1 className="title">🏨 StayEase Hotel Management</h1>

      {/* Add Room */}
      <div className="form">
        <input
          placeholder="Room Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <button className="btn add-btn" onClick={addRoom}>
          Add Room
        </button>
      </div>

      {/* Room Cards */}
      <div className="card-container">
        {rooms.map((room) => (
          <div className="card" key={room._id}>
            <h3>Room {room.name}</h3>
            <p>₹{room.price}</p>

            <button
              className="btn book-btn"
              onClick={() => bookRoom(room._id)}
            >
              Book
            </button>

            <button
              className="btn delete-btn"
              onClick={() => deleteRoom(room._id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;