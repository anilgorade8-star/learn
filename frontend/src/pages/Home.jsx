import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
    return (
        <div className="container">
            <nav className="navbar">
                <h2>PostApp</h2>
                <div className="nav-links">
                    <Link to="/login">Login</Link>
                    <Link to="/register">Register</Link>
                    <Link to="/dashboard">Dashboard</Link>
                </div>
            </nav>

            <div className="card">
                <h1>Welcome</h1>
                <p>Create, view, edit, and manage your posts.</p>
                <div className="nav-links">
                    <Link to="/login">Login</Link>
                    <Link to="/register">Create an Account</Link>
                </div>
            </div>
        </div>
    );
};

export default Home;
