// src/pages/Dashboard.jsx
import React from "react";
import "../Dashboard/dashboard.css";

const Dashboard = () => {
  return (
    <>
      <h2 className="dashboard-heading-dash">Dashboard Overview</h2>

      {/* CARDS */}
      <div className="stats-grid-dash">
        <div className="stat-card-dash">
          <p>Total Customers</p>
          <h3>12,450</h3>
          <span>+12% from last month</span>
        </div>

        <div className="stat-card-dash">
          <p>Total Vendors</p>
          <h3>1,240</h3>
          <span>+5% from last month</span>
        </div>

        <div className="stat-card-dash">
          <p>Active Vendors</p>
          <h3>980</h3>
          <span>+2% from last month</span>
        </div>

        <div className="stat-card-dash">
          <p>Total Enquiries</p>
          <h3>8,432</h3>
          <span>+18% from last month</span>
        </div>
      </div>

      {/* CHART */}
      <div className="chart-section-dash">
        <div className="chart-box-dash">
          <div className="bar-chart-dash">
            <div className="bar-dash h1-dash"></div>
            <div className="bar-dash h2-dash"></div>
            <div className="bar-dash h3-dash"></div>
            <div className="bar-dash h4-dash"></div>
            <div className="bar-dash h5-dash"></div>
            <div className="bar-dash h6-dash"></div>
          </div>
        </div>

        <div className="category-box-dash">
          <h3>Category Usage</h3>

          <div className="progress-item-dash">
            <p>Tailoring</p>
            <div className="progress-bar-dash">
              <span style={{ width: "75%" }}></span>
            </div>
          </div>

          <div className="progress-item-dash">
            <p>Boutiques</p>
            <div className="progress-bar-dash">
              <span style={{ width: "60%" }}></span>
            </div>
          </div>

          <div className="progress-item-dash">
            <p>Fabric Suppliers</p>
            <div className="progress-bar-dash">
              <span style={{ width: "45%" }}></span>
            </div>
          </div>
        </div>
      </div>

      {/* TABLES */}
      <div className="table-grid-dash">
        <div className="table-box-dash">
          <h3>Pending Vendor Approvals</h3>

          <table className="dashboard-table-dash">
            <thead>
              <tr>
                <th>Vendor</th>
                <th>Location</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Ayesha Boutique</td>
                <td>Mumbai</td>
                <td>
                  <span className="pending-badge-dash">Pending</span>
                </td>
              </tr>
              <tr>
                <td>Rajesh Tailors</td>
                <td>Delhi</td>
                <td>
                  <span className="pending-badge-dash">Pending</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="table-box-dash">
          <h3>Recent Enquiries</h3>

          <table className="dashboard-table-dash">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Requirement</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Priya S.</td>
                <td>Bridal Lehenga</td>
                <td>2 hrs ago</td>
              </tr>
              <tr>
                <td>Vikram M.</td>
                <td>Custom Men Suit</td>
                <td>5 hrs ago</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default Dashboard;