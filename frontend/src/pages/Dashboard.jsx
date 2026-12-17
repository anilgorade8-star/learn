import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import PostList from "../components/PostList";

const Dashboard = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <div className="container">
            <nav className="navbar">
                <h2>Dashboard</h2>
                <div className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to="/create">Create Post</Link>
                    <Link to="/profile">Profile</Link>
                    <button type="button" className="btn-danger" onClick={handleLogout}>
                        Logout
                    </button>
                </div>
            </nav>

            <PostList />
        </div>
    );
};

export default Dashboard;
