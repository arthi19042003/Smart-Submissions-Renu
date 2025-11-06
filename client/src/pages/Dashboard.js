import React from "react";
import { Link } from "react-router-dom";
import "./Dashboard.css";

const Dashboard = () => {
  return (
    <div className="dashboard-wrapper">

      <h2 className="dash-heading">Welcome to Your Dashboard</h2>
      <div className="dash-line"></div>
      <p className="dash-subtitle">Manage your profile, resume, and interviews</p>

      <div className="dashboard-grid">

        <div className="dashboard-card">
          <h3>Profile</h3>
          <p>Manage your personal information and work experience</p>
          <Link to="/profile">
            <button className="purple-btn">Edit Profile</button>
          </Link>
        </div>

        <div className="dashboard-card">
          <h3>Resume</h3>
          <p>Upload and manage your resume documents</p>
          <Link to="/resume">
            <button className="purple-btn">Manage Resume</button>
          </Link>
        </div>

        <div className="dashboard-card">
          <h3>Profile Completion</h3>
          <p>✅ Profile information added</p>
        </div>

        <div className="dashboard-card">
          <h3>Interview Details</h3>
          <p>Update and track candidate interview information</p>
          <Link to="/interviews">
            <button className="purple-btn">View Interviews</button>
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
