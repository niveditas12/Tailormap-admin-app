// src/pages/Enquiries.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Enquiries/enquiries.css";
import {
  Download,
  Search,
  SlidersHorizontal,
  Eye,
} from "lucide-react";

const enquiriesData = [
  {
    id: "#ENQ-8432",
    customer: "Priya S.",
    customerName: "Priya Sharma",
    phone: "+91 9876543210",
    vendor: "Ayesha Boutique",
    location: "Mumbai",
    requirement: "Bridal Lehenga Stitching with heavy embroidery work",
    status: "Pending",
    date: "2 hrs ago",
    fullDate: "Dec 12, 2023 at 10:30 AM",
  },
  {
    id: "#ENQ-8431",
    customer: "Vikram M.",
    customerName: "Vikram Mehta",
    phone: "+91 8765432109",
    vendor: "Rajesh Tailors",
    location: "Delhi",
    requirement: "Custom Men's Suit for wedding",
    status: "Responded",
    date: "5 hrs ago",
    fullDate: "Dec 12, 2023 at 07:15 AM",
  },
  {
    id: "#ENQ-8430",
    customer: "Neha K.",
    customerName: "Neha Kapoor",
    phone: "+91 7654321098",
    vendor: "Silk Route Fabrics",
    location: "Surat",
    requirement: "Bulk Cotton Fabric for retail shop",
    status: "Closed",
    date: "1 day ago",
    fullDate: "Dec 11, 2023 at 02:30 PM",
  },
  {
    id: "#ENQ-8429",
    customer: "Amit Patel",
    customerName: "Amit Patel",
    phone: "+91 9988776655",
    vendor: "Manish Fashion",
    location: "Ahmedabad",
    requirement: "School Uniform Bulk Order for 500 students",
    status: "Pending",
    date: "1 day ago",
    fullDate: "Dec 11, 2023 at 09:00 AM",
  },
];

const Enquiries = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Filter enquiries
  const filteredEnquiries = enquiriesData.filter(item => {
    const matchesSearch = item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.vendor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.requirement.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || item.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  // Handle view enquiry details
  const handleViewEnquiry = (enquiry) => {
    navigate("/enquiry-details", { state: { enquiry } });
  };

  return (
    <>
      {/* TOPBAR */}
      <div className="enquiries-topbar-dash">
        <h2 className="dashboard-heading-dash">Enquiry Management</h2>

        <button className="export-btn-dash">
          <Download size={16} />
          Export CSV
        </button>
      </div>

      {/* STATS */}
      <div className="stats-grid-dash">
        <div className="stat-card-dash">
          <p>Total Enquiries</p>
          <h3>8,432</h3>
          <span>+18% from last month</span>
        </div>

        <div className="stat-card-dash">
          <p>Pending</p>
          <h3>145</h3>
          <span className="warning-text-dash">Requires attention</span>
        </div>

        <div className="stat-card-dash">
          <p>Responded</p>
          <h3>5,210</h3>
          <span>62% conversion rate</span>
        </div>

        <div className="stat-card-dash">
          <p>Closed</p>
          <h3>3,077</h3>
          <span>36% completed</span>
        </div>
      </div>

      {/* TABLE */}
      <div className="enquiries-table-wrapper-dash">
        <div className="table-header-dash">
          <h3>All Enquiries</h3>
        </div>

        {/* FILTERS */}
        <div className="enquiries-filter-row-dash">
          <div className="search-box-dash">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search by ID, customer, vendor..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select 
            className="filter-select-dash"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="responded">Responded</option>
            <option value="closed">Closed</option>
          </select>

          <select className="filter-select-dash">
            <option>All Categories</option>
            <option>Bridal Wear</option>
            <option>Tailoring</option>
            <option>Fabrics</option>
          </select>

          <button className="more-filter-btn-dash">
            <SlidersHorizontal size={15} />
            More Filters
          </button>
        </div>

        {/* TABLE */}
        <div className="enquiries-table-scroll-dash">
          <table className="dashboard-table-dash">
            <thead>
              <tr>
                <th>ID</th>
                <th>CUSTOMER</th>
                <th>VENDOR</th>
                <th>REQUIREMENT</th>
                <th>STATUS</th>
                <th>DATE</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredEnquiries.map((item, index) => (
                <tr key={item.id}>
                  {/* ID */}
                  <td>
                    <span className="enquiry-id-dash">{item.id}</span>
                  </td>

                  {/* CUSTOMER */}
                  <td>
                    <div 
                      className="enquiry-customer-box-dash"
                      style={{ cursor: "pointer" }}
                      onClick={() => handleViewEnquiry(item)}
                    >
                      <img
                        src={`https://i.pravatar.cc/100?img=${index + 10}`}
                        alt={item.customer}
                      />
                      <div>
                        <h4>{item.customerName}</h4>
                        <p>{item.phone}</p>
                      </div>
                    </div>
                  </td>

                  {/* VENDOR */}
                  <td>
                    <div className="enquiry-vendor-box-dash">
                      <img
                        src={`https://picsum.photos/60/60?random=${index}`}
                        alt={item.vendor}
                      />
                      <div>
                        <h4>{item.vendor}</h4>
                        <p>{item.location}</p>
                      </div>
                    </div>
                  </td>

                  {/* REQUIREMENT */}
                  <td>
                    <p className="requirement-text-dash">
                      {item.requirement.length > 50 
                        ? item.requirement.substring(0, 50) + "..." 
                        : item.requirement}
                    </p>
                  </td>

                  {/* STATUS */}
                  <td>
                    <span
                      className={`status-badge-dash ${
                        item.status === "Pending"
                          ? "pending-badge-dash"
                          : item.status === "Responded"
                          ? "responded-status-dash"
                          : "closed-status-dash"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>

                  {/* DATE */}
                  <td>
                    <span className="enquiry-date-dash">{item.date}</span>
                  </td>

                  {/* ACTION */}
                  <td>
                    <button 
                      className="action-btn-dash view-btn-dash"
                      onClick={() => handleViewEnquiry(item)}
                      title="View Details"
                    >
                      <Eye size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div className="pagination-row-dash">
          <p>Showing 1 to {filteredEnquiries.length} of {enquiriesData.length} enquiries</p>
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

export default Enquiries;