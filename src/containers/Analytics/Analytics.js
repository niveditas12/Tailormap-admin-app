// src/pages/Analytics.jsx
import React, { useState } from "react";
import "../Analytics/analytics.css";
import {
  Users,
  Store,
  MessageSquare,
  TrendingUp,
  Download,
  CalendarDays,
} from "lucide-react";

const categoryData = [
  { name: "Bridal Wear", percentage: "34%", width: "34%" },
  { name: "Boutiques", percentage: "28%", width: "28%" },
  { name: "Custom Tailoring", percentage: "20%", width: "20%" },
  { name: "Fabric Suppliers", percentage: "12%", width: "12%" },
  { name: "Embroidery", percentage: "6%", width: "6%" },
];

const cityData = [
  { city: "Mumbai", vendors: 420, enquiries: "3,240", growth: "+12%" },
  { city: "Delhi NCR", vendors: 385, enquiries: "2,890", growth: "+8%" },
  { city: "Bangalore", vendors: 210, enquiries: "1,450", growth: "+15%" },
  { city: "Hyderabad", vendors: 155, enquiries: "920", growth: "+5%" },
];

const Analytics = () => {
  const [dateRange, setDateRange] = useState("Last 30 Days");

  return (
    <>
      {/* TOPBAR */}
      <div className="analytics-topbar-dash">
        <h2 className="dashboard-heading-dash">Analytics & Reports</h2>

        <div className="analytics-topbar-actions-dash">
          <button className="analytics-filter-btn-dash">
            <CalendarDays size={15} />
            {dateRange}
          </button>

          <button className="export-btn-dash">
            <Download size={15} />
            Export CSV
          </button>
        </div>
      </div>

      {/* STATS */}
      <div className="stats-grid-dash">
        <div className="stat-card-dash">
          <div className="analytics-stat-icon-dash pink-icon-dash">
            <Users size={18} />
          </div>
          <p>Total Customers</p>
          <div className="analytics-stat-row-dash">
            <h3>12,450</h3>
            <span className="positive-growth-dash">+15%</span>
          </div>
        </div>

        <div className="stat-card-dash">
          <div className="analytics-stat-icon-dash orange-icon-dash">
            <Store size={18} />
          </div>
          <p>Active Vendors</p>
          <div className="analytics-stat-row-dash">
            <h3>1,240</h3>
            <span className="positive-growth-dash">+5%</span>
          </div>
        </div>

        <div className="stat-card-dash">
          <div className="analytics-stat-icon-dash blue-icon-dash">
            <MessageSquare size={18} />
          </div>
          <p>Total Enquiries</p>
          <div className="analytics-stat-row-dash">
            <h3>8,500</h3>
            <span className="positive-growth-dash">+22%</span>
          </div>
        </div>

        <div className="stat-card-dash">
          <div className="analytics-stat-icon-dash green-icon-dash">
            <TrendingUp size={18} />
          </div>
          <p>Avg. Conversion Rate</p>
          <div className="analytics-stat-row-dash">
            <h3>64.2%</h3>
            <span className="negative-growth-dash">-2%</span>
          </div>
        </div>
      </div>

      {/* CHART GRID */}
      <div className="analytics-chart-grid-dash">
        {/* USER GROWTH */}
        <div className="white-box-dash">
          <div className="analytics-card-header-dash">
            <h3>User Growth (Last 6 Months)</h3>
            <span className="more-options-dash">...</span>
          </div>

          <div className="analytics-chart-wrapper-dash">
            <div className="analytics-bar-chart-dash">
              {[
                { month: "May", customers: 45, vendors: 25 },
                { month: "Jun", customers: 58, vendors: 30 },
                { month: "Jul", customers: 50, vendors: 35 },
                { month: "Aug", customers: 70, vendors: 40 },
                { month: "Sep", customers: 85, vendors: 45 },
                { month: "Oct", customers: 100, vendors: 58 },
              ].map((item, index) => (
                <div className="analytics-chart-column-dash" key={index}>
                  <div className="analytics-bars-wrapper-dash">
                    <div
                      className="customer-bar-dash"
                      style={{ height: `${item.customers}px` }}
                    ></div>
                    <div
                      className="vendor-bar-dash"
                      style={{ height: `${item.vendors}px` }}
                    ></div>
                  </div>
                  <span>{item.month}</span>
                </div>
              ))}
            </div>

            <div className="analytics-chart-legend-dash">
              <div>
                <span className="legend-dot-customer-dash"></span>
                Customers
              </div>
              <div>
                <span className="legend-dot-vendor-dash"></span>
                Vendors
              </div>
            </div>
          </div>
        </div>

        {/* TOP CATEGORIES */}
        <div className="white-box-dash">
          <div className="analytics-card-header-dash">
            <h3>Top Categories</h3>
            <span className="more-options-dash">...</span>
          </div>

          <div className="top-categories-list-dash">
            {categoryData.map((item, index) => (
              <div className="top-category-item-dash" key={index}>
                <div className="category-row-dash">
                  <h4>{item.name}</h4>
                  <span>{item.percentage}</span>
                </div>
                <div className="category-progressbar-dash">
                  <div className="category-progress-fill-dash" style={{ width: item.width }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* BOTTOM GRID */}
      <div className="analytics-bottom-grid-dash">
        {/* FUNNEL */}
        <div className="white-box-dash">
          <div className="analytics-card-header-dash">
            <h3>Enquiry Lead Funnel</h3>
            <button className="small-action-btn-dash">All Categories</button>
          </div>

          <div className="lead-funnel-wrapper-dash">
            <div className="funnel-step-one-dash">
              <span>1. Enquiries Created</span>
              <strong>8,500</strong>
            </div>
            <div className="funnel-step-two-dash">
              <span>2. Vendors Responded</span>
              <strong>6,800 (80%)</strong>
            </div>
            <div className="funnel-step-three-dash">
              <span>3. Negotiation Started</span>
              <strong>4,420 (52%)</strong>
            </div>
            <div className="funnel-step-four-dash">
              <span>4. Successfully Closed</span>
              <strong>2,830 (33%)</strong>
            </div>
          </div>
        </div>

        {/* CITY PERFORMANCE */}
        <div className="white-box-dash">
          <div className="analytics-card-header-dash">
            <h3>City-wise Performance</h3>
            <button className="small-action-btn-dash">View All</button>
          </div>

          <div className="city-table-wrapper-dash">
            <table className="dashboard-table-dash">
              <thead>
                <tr>
                  <th>CITY</th>
                  <th>VENDORS</th>
                  <th>ENQUIRIES</th>
                  <th>GROWTH</th>
                </tr>
              </thead>
              <tbody>
                {cityData.map((item, index) => (
                  <tr key={index}>
                    <td><strong>{item.city}</strong></td>
                    <td>{item.vendors}</td>
                    <td>{item.enquiries}</td>
                    <td>
                      <span className={`growth-badge-dash ${item.growth.includes('+') ? 'positive-growth' : 'negative-growth'}`}>
                        {item.growth}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default Analytics;