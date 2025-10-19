// src/pages/Dashboard.js
import React, { useEffect, useState } from "react";
import { verifyUser } from "../api";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [message, setMessage] = useState("Loading...");
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await verifyUser();
        setMessage(`Welcome, ${res.data.username}`);
      } catch (err) {
        // If not authorized, send to signup (since you don't have login)
        navigate("/signup");
      }
    };
    checkAuth();
  }, [navigate]);

  return (
    <div>
      <h2>Dashboard</h2>
      <p>{message}</p>
    </div>
  );
}

export default Dashboard;
