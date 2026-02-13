import React from "react";
import { Link } from "react-router-dom";
import "./home.css";

function Home() {
  return (
    <div className="App">

      {/* Navbar */}
      <nav className="navbar">
        <h1 className="logo">
          Procure<span>Smart</span>
        </h1>

        <div className="nav-buttons">
          <Link to="/login">
            <button className="login-btn">Login</button>
          </Link>

          <Link to="/register">
            <button className="register-btn">Register</button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <h2>Smart Procurement Made Powerful</h2>
        <p>
          Compare vendors, optimize costs, and make better purchasing decisions
          with one intelligent platform.
        </p>

        <div className="search-box">
          <input type="text" placeholder="Search product or vendor..." />
          <button>Search</button>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Key Features</h2>

        <div className="feature-grid">
          <div className="card">
            <h3>Price Comparison</h3>
            <p>Compare Amazon, Flipkart and supplier prices instantly.</p>
          </div>

          <div className="card">
            <h3>Cost Optimization</h3>
            <p>Automatically detect lowest total purchase cost.</p>
          </div>

          <div className="card">
            <h3>Analytics Dashboard</h3>
            <p>Track spending, savings and vendor performance.</p>
          </div>
        </div>

        <div className="center-card">
          <div className="card">
            <h3>Bulk Procurement</h3>
            <p>Smart recommendations for large quantity purchases.</p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <h2>How It Works</h2>

        <div className="works-grid">
          <div className="work-card">
            <h3>Vendor Search</h3>
            <p>Search and compare products from multiple suppliers instantly.</p>
          </div>

          <div className="work-card">
            <h3>Smart Comparison</h3>
            <p>AI analyzes pricing, shipping and bulk discounts.</p>
          </div>

          <div className="work-card">
            <h3>Cost Optimization</h3>
            <p>System suggests the best purchasing strategy.</p>
          </div>

          <div className="work-card">
            <h3>Analytics Tracking</h3>
            <p>Monitor spending, vendor performance and savings.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <h3>Procure<span>Smart</span></h3>
        <p>© 2026 ProcureSmart. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default Home;
