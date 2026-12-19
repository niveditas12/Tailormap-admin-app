// src/pages/PendingApprovals.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../PendingApprovals/pendingapprovals.css";
import {
  Download,
  Search,
  Check,
  X,
  Eye,
} from "lucide-react";

const pendingData = [
  {
    id: 1,
    vendor: "A-1 Fabrics Wholesale",
    owner: "Prakash Chand",
    category: "Fabric Suppliers",
    location: "Chickpet, Bangalore",
    phone: "+91 88888 44444",
    date: "12 Oct, 2023",
    time: "10:30 AM",
    status: "Verified",
  },
  {
    id: 2,
    vendor: "Vibrant Prints Hub",
    owner: "Amit Patel",
    category: "Printing",
    location: "Narol, Ahmedabad",
    phone: "+91 88888 22222",
    date: "11 Oct, 2023",
    time: "04:15 PM",
    status: "Pending Review",
  },
  {
    id: 3,
    vendor: "Silk Route Boutique",
    owner: "Meera Reddy",
    category: "Boutique",
    location: "Jubilee Hills, Hyderabad",
    phone: "+91 99999 11111",
    date: "10 Oct, 2023",
    time: "11:00 AM",
    status: "Missing Docs",
  },
  {
    id: 4,
    vendor: "Gupta Tailor Works",
    owner: "Suresh Gupta",
    category: "Tailoring",
    location: "Karol Bagh, Delhi",
    phone: "+91 98765 43210",
    date: "09 Oct, 2023",
    time: "02:45 PM",
    status: "Verified",
  },
];

const PendingApprovals = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");

  // Get unique categories
  const categories = ["all", ...new Set(pendingData.map(item => item.category))];

  // Filter pending approvals
  const filteredData = pendingData.filter(item => {
    const matchesSearch = item.vendor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.owner.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || item.status.toLowerCase() === statusFilter.toLowerCase();
    const matchesCategory = categoryFilter === "all" || item.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  // Handle approve
  const handleApprove = (id) => {
    if (window.confirm("Approve this vendor application?")) {
      console.log("Approve:", id);
    }
  };

  // Handle reject
  const handleReject = (id) => {
    if (window.confirm("Reject this vendor application?")) {
      console.log("Reject:", id);
    }
  };

  // Handle view details
  const handleViewDetails = (item) => {
    navigate("/pending-application-details", { state: { vendor: item } });
  };

  return (
    <>
      {/* TOPBAR */}
      <div className="pending-topbar-dash">
        <h2 className="dashboard-heading-dash">Pending Approvals</h2>

        <button className="export-btn-dash">
          <Download size={16} />
          Export CSV
        </button>
      </div>

      {/* STATS */}
      <div className="stats-grid-dash">
        <div className="stat-card-dash">
          <p>Total Pending</p>
          <h3>12</h3>
          <span className="warning-text-dash">Requires attention</span>
        </div>

        <div className="stat-card-dash">
          <p>Ready for Review</p>
          <h3>5</h3>
          <span>KYC verified</span>
        </div>

        <div className="stat-card-dash">
          <p>Submitted This Week</p>
          <h3>8</h3>
          <span>Consistent volume</span>
        </div>

        <div className="stat-card-dash">
          <p>Awaiting Documents</p>
          <h3>7</h3>
          <span className="danger-text-dash">Incomplete profiles</span>
        </div>
      </div>

      {/* TABLE */}
      <div className="pending-table-wrapper-dash">
        <div className="table-header-dash">
          <h3>Pending Applications</h3>
        </div>

        {/* FILTERS */}
        <div className="pending-filter-row-dash">
          <div className="search-box-dash">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search by vendor name or owner..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select 
            className="filter-select-dash"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">Status: All</option>
            <option value="verified">Verified</option>
            <option value="pending review">Pending Review</option>
            <option value="missing docs">Missing Docs</option>
          </select>

          <select 
            className="filter-select-dash"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>
                Category: {cat === "all" ? "All" : cat}
              </option>
            ))}
          </select>

          <select className="filter-select-dash">
            <option>Sort by: Oldest First</option>
            <option>Newest First</option>
          </select>
        </div>

        {/* TABLE */}
        <div className="pending-table-scroll-dash">
          <table className="dashboard-table-dash">
            <thead>
              <tr>
                <th>VENDOR DETAILS</th>
                <th>CATEGORY</th>
                <th>LOCATION & CONTACT</th>
                <th>SUBMISSION DATE</th>
                <th>KYC STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredData.map((item) => (
                <tr key={item.id}>
                  {/* VENDOR */}
                  <td>
                    <div 
                      className="pending-vendor-info-dash"
                      style={{ cursor: "pointer" }}
                      onClick={() => handleViewDetails(item)}
                    >
                      <img
                        src={`https://picsum.photos/80/80?random=${item.id}`}
                        alt={item.vendor}
                      />
                      <div>
                        <h4>{item.vendor}</h4>
                        <p>{item.owner}</p>
                      </div>
                    </div>
                  </td>

                  {/* CATEGORY */}
                  <td>
                    <span className="pending-category-badge-dash">
                      {item.category}
                    </span>
                  </td>

                  {/* LOCATION */}
                  <td>
                    <div className="pending-location-box-dash">
                      <h5>{item.location}</h5>
                      <p>{item.phone}</p>
                    </div>
                  </td>

                  {/* DATE */}
                  <td>
                    <div className="pending-date-box-dash">
                      <h5>{item.date}</h5>
                      <p>{item.time}</p>
                    </div>
                  </td>

                  {/* STATUS */}
                  <td>
                    <span
                      className={`status-badge-dash ${
                        item.status === "Verified"
                          ? "active-status-dash"
                          : item.status === "Pending Review"
                          ? "pending-badge-dash"
                          : "inactive-status-dash"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>

                  {/* ACTIONS */}
                  <td>
                    <div className="pending-actions-dash">
                      <button 
                        className="action-btn-dash approve-btn-dash"
                        onClick={() => handleApprove(item.id)}
                        title="Approve"
                      >
                        <Check size={15} />
                      </button>
                      <button 
                        className="action-btn-dash reject-btn-dash"
                        onClick={() => handleReject(item.id)}
                        title="Reject"
                      >
                        <X size={15} />
                      </button>
                      <button 
                        className="action-btn-dash view-btn-dash"
                        onClick={() => handleViewDetails(item)}
                        title="View Details"
                      >
                        <Eye size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div className="pagination-row-dash">
          <p>Showing 1 to {filteredData.length} of {pendingData.length} pending applications</p>
          <div className="pagination-btns-dash">
            <button className="pagination-btn-dash">{"<"}</button>
            <button className="pagination-btn-dash active-page-dash">1</button>
            <button className="pagination-btn-dash">2</button>
            <button className="pagination-btn-dash">3</button>
            <button className="pagination-btn-dash">{">"}</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default PendingApprovals;