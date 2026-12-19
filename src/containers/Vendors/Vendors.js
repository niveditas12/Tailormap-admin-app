// src/pages/Vendors.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Vendors/vendors.css";
import {
  Download,
  Search,
  Eye,
  Pencil,
  Check,
  X,
  Star,
} from "lucide-react";

const vendorsData = [
  {
    id: 1,
    name: "Kala Threads Boutique",
    owner: "Ritu Maheshwari",
    category: "Boutique",
    location: "Bandra West, Mumbai",
    phone: "+91 98222 11100",
    rating: "4.8",
    reviews: "124",
    enquiries: "342",
    status: "Active",
  },
  {
    id: 2,
    name: "The Royal Stitch",
    owner: "Vikram Rathore",
    category: "Tailoring",
    location: "Connaught Place, Delhi",
    phone: "+91 91111 22233",
    rating: "4.9",
    reviews: "89",
    enquiries: "215",
    status: "Active",
  },
  {
    id: 3,
    name: "A-1 Fabrics Wholesale",
    owner: "Prakash Chand",
    category: "Fabric Suppliers",
    location: "Chickpet, Bangalore",
    phone: "+91 88888 44444",
    rating: "0.0",
    reviews: "0",
    enquiries: "0",
    status: "Pending",
  },
  {
    id: 4,
    name: "Zari Arts & Crafts",
    owner: "Salma Begum",
    category: "Embroidery",
    location: "Charminar, Hyderabad",
    phone: "+91 77777 99999",
    rating: "4.5",
    reviews: "45",
    enquiries: "112",
    status: "Active",
  },
];

const Vendors = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");

  // Get unique categories for filter
  const categories = ["all", ...new Set(vendorsData.map(vendor => vendor.category))];

  // Filter vendors based on search and status
  const filteredVendors = vendorsData.filter(vendor => {
    const matchesSearch = vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vendor.owner.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vendor.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vendor.phone.includes(searchTerm);
    const matchesStatus = statusFilter === "all" || vendor.status.toLowerCase() === statusFilter.toLowerCase();
    const matchesCategory = categoryFilter === "all" || vendor.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  // Handle view vendor details
  const handleViewVendor = (vendor) => {
    navigate("/vendor-details", { state: { vendor } });
  };

  // Handle edit vendor
  const handleEditVendor = (vendor) => {
    navigate("/vendor-details", { state: { vendor } });
  };

  // Handle approve vendor
  const handleApproveVendor = (vendorId) => {
    if (window.confirm("Approve this vendor?")) {
      console.log("Approve vendor:", vendorId);
    }
  };

  // Handle reject vendor
  const handleRejectVendor = (vendorId) => {
    if (window.confirm("Reject this vendor?")) {
      console.log("Reject vendor:", vendorId);
    }
  };

  return (
    <>
      {/* TOPBAR */}
      <div className="vendors-topbar-dash">
        <h2 className="dashboard-heading-dash">Vendor Management</h2>

        <button className="export-btn-dash">
          <Download size={16} />
          Export CSV
        </button>
      </div>

      {/* STATS */}
      <div className="stats-grid-dash">
        <div className="stat-card-dash">
          <p>Total Vendors</p>
          <h3>2,845</h3>
          <span>+45 this month</span>
        </div>

        <div className="stat-card-dash">
          <p>Active Vendors</p>
          <h3>2,150</h3>
          <span>75% operational</span>
        </div>

        <div className="stat-card-dash">
          <p>Pending Approvals</p>
          <h3>142</h3>
          <span className="warning-text-dash">Review needed</span>
        </div>

        <div className="stat-card-dash">
          <p>Verified Partners</p>
          <h3>1,890</h3>
          <span>High conversion</span>
        </div>
      </div>

      {/* TABLE */}
      <div className="vendor-table-wrapper-dash">
        <div className="table-header-dash">
          <h3>All Vendors</h3>
        </div>

        {/* FILTERS */}
        <div className="vendor-filter-row-dash">
          <div className="search-box-dash">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search vendors by name, owner, location..."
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
            <option value="active">Active</option>
            <option value="pending">Pending</option>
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
            <option>Sort by: Newest First</option>
            <option>Oldest First</option>
            <option>Rating: High to Low</option>
          </select>
        </div>

        {/* TABLE */}
        <div className="vendor-table-scroll-dash">
          <table className="dashboard-table-dash">
            <thead>
              <tr>
                <th>VENDOR DETAILS</th>
                <th>CATEGORY</th>
                <th>LOCATION & CONTACT</th>
                <th>PERFORMANCE</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredVendors.map((vendor) => (
                <tr key={vendor.id}>
                  {/* DETAILS */}
                  <td>
                    <div 
                      className="vendor-info-dash"
                      style={{ cursor: "pointer" }}
                      onClick={() => handleViewVendor(vendor)}
                    >
                      <img
                        src={`https://picsum.photos/80/80?random=${vendor.id}`}
                        alt={vendor.name}
                      />
                      <div>
                        <h4>
                          {vendor.name}
                          {vendor.rating > 4 && (
                            <span className="verified-star-dash">
                              <Star size={12} fill="#f6b100" color="#f6b100" />
                            </span>
                          )}
                        </h4>
                        <p>{vendor.owner}</p>
                      </div>
                    </div>
                   </td>

                  {/* CATEGORY */}
                  <td>
                    <span className="vendor-category-badge-dash">
                      {vendor.category}
                    </span>
                   </td>

                  {/* LOCATION */}
                  <td>
                    <div className="vendor-location-box-dash">
                      <h5>{vendor.location}</h5>
                      <p>{vendor.phone}</p>
                    </div>
                   </td>

                  {/* PERFORMANCE */}
                  <td>
                    <div className="vendor-performance-box-dash">
                      <h5>
                        <Star size={13} fill="#f6b100" color="#f6b100" />
                        {vendor.rating}
                        <span>({vendor.reviews} reviews)</span>
                      </h5>
                      <p>{vendor.enquiries} Enquiries</p>
                    </div>
                   </td>

                  {/* STATUS */}
                  <td>
                    <span
                      className={`status-badge-dash ${
                        vendor.status === "Active"
                          ? "active-status-dash"
                          : vendor.status === "Pending"
                          ? "pending-badge-dash"
                          : "inactive-status-dash"
                      }`}
                    >
                      {vendor.status}
                    </span>
                   </td>

                  {/* ACTIONS */}
                  <td>
                    <div className="vendor-actions-dash">
                      {vendor.status === "Pending" && (
                        <>
                          <button 
                            className="action-btn-dash approve-btn-dash"
                            onClick={() => handleApproveVendor(vendor.id)}
                            title="Approve"
                          >
                            <Check size={15} />
                          </button>
                          <button 
                            className="action-btn-dash reject-btn-dash"
                            onClick={() => handleRejectVendor(vendor.id)}
                            title="Reject"
                          >
                            <X size={15} />
                          </button>
                        </>
                      )}
                      <button 
                        className="action-btn-dash view-btn-dash"
                        onClick={() => handleViewVendor(vendor)}
                        title="View Details"
                      >
                        <Eye size={15} />
                      </button>
                      <button 
                        className="action-btn-dash edit-btn-dash"
                        onClick={() => handleEditVendor(vendor)}
                        title="Edit Vendor"
                      >
                        <Pencil size={15} />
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
          <p>Showing 1 to {filteredVendors.length} of {vendorsData.length} vendors</p>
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

export default Vendors;