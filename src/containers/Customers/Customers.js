// src/pages/Customers.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Customers/customers.css";
import {
  Eye,
  Pencil,
  Trash2,
  Search,
  Download,
} from "lucide-react";

const customerData = [
  {
    id: 1,
    name: "Sneha Patel",
    email: "sneha.patel@example.com",
    phone: "+91 98765 43210",
    location: "Mumbai, MH",
    date: "Oct 24, 2023",
    enquiries: 12,
    status: "Active",
  },
  {
    id: 2,
    name: "Rahul Verma",
    email: "rahul.v@example.com",
    phone: "+91 91234 56789",
    location: "Delhi, DL",
    date: "Nov 02, 2023",
    enquiries: 5,
    status: "Active",
  },
  {
    id: 3,
    name: "Anita Desai",
    email: "anita.d@example.com",
    phone: "+91 99887 76655",
    location: "Bangalore, KA",
    date: "Sep 15, 2023",
    enquiries: 28,
    status: "Active",
  },
  {
    id: 4,
    name: "Karan Singh",
    email: "karan99@example.com",
    phone: "+91 98765 00000",
    location: "Pune, MH",
    date: "Dec 01, 2023",
    enquiries: 0,
    status: "Inactive",
  },
];

const Customers = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Filter customers based on search and status
  const filteredCustomers = customerData.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.phone.includes(searchTerm);
    const matchesStatus = statusFilter === "all" || customer.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  // Handle view customer details - navigate to customer details page
  const handleViewCustomer = (customer) => {
    // Store customer data in state or pass via navigate
    navigate("/customer-details", { state: { customer } });
  };

  // Handle edit customer
  const handleEditCustomer = (customer) => {
    navigate("/customer-details", { state: { customer, isEdit: true } });
  };

  // Handle delete customer
  const handleDeleteCustomer = (customerId, customerName) => {
    if (window.confirm(`Are you sure you want to delete ${customerName}?`)) {
      // Add your delete logic here
      console.log("Delete customer:", customerId);
    }
  };

  return (
    <>
      {/* TOP */}
      <div className="customers-topbar-dash">
        <h2 className="dashboard-heading-dash">Customer Management</h2>

        <button className="export-btn-dash">
          <Download size={16} />
          Export CSV
        </button>
      </div>

      {/* STATS */}
      <div className="stats-grid-dash">
        <div className="stat-card-dash">
          <p>Total Customers</p>
          <h3>12,450</h3>
          <span>+342 this month</span>
        </div>

        <div className="stat-card-dash">
          <p>Active Users</p>
          <h3>8,124</h3>
          <span>+65% engagement rate</span>
        </div>

        <div className="stat-card-dash">
          <p>Total Enquiries Sent</p>
          <h3>24,892</h3>
          <span>Avg 21 per user</span>
        </div>

        <div className="stat-card-dash">
          <p>Suspended Accounts</p>
          <h3>42</h3>
          <span className="danger-text-dash">Requires attention</span>
        </div>
      </div>

      {/* TABLE BOX */}
      <div className="customer-table-wrapper-dash">
        <div className="table-header-dash">
          <h3>All Customers</h3>
        </div>

        {/* FILTERS */}
        <div className="customer-filter-row-dash">
          <div className="search-box-dash">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search by name, email or phone..."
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
            <option value="inactive">Inactive</option>
          </select>

          <select className="filter-select-dash">
            <option>Location: All Cities</option>
            <option>Mumbai</option>
            <option>Delhi</option>
            <option>Bangalore</option>
            <option>Pune</option>
          </select>

          <select className="filter-select-dash">
            <option>Sort by: Newest First</option>
            <option>Oldest First</option>
            <option>Most Enquiries</option>
          </select>
        </div>

        {/* TABLE */}
        <div className="customer-table-scroll-dash">
          <table className="dashboard-table-dash">
            <thead>
              <tr>
                <th>CUSTOMER DETAILS</th>
                <th>CONTACT INFO</th>
                <th>LOCATION</th>
                <th>JOINED DATE</th>
                <th>ENQUIRIES</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredCustomers.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div 
                      className="customer-user-info-dash"
                      style={{ cursor: "pointer" }}
                      onClick={() => handleViewCustomer(item)}
                    >
                      <img
                        src={`https://i.pravatar.cc/150?img=${item.id + 5}`}
                        alt={item.name}
                      />
                      <div>
                        <h4>{item.name}</h4>
                        <p>{item.email}</p>
                      </div>
                    </div>
                   </td>
                    <td>{item.phone}</td>
                    <td>{item.location}</td>
                    <td>{item.date}</td>
                    <td>{item.enquiries}</td>
                    <td>
                      <span
                        className={`status-badge-dash ${
                          item.status === "Active"
                            ? "active-status-dash"
                            : "inactive-status-dash"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td>
                      <div className="action-btns-dash">
                        <button 
                          className="action-btn-dash view-btn-dash"
                          onClick={() => handleViewCustomer(item)}
                          title="View Details"
                        >
                          <Eye size={16} />
                        </button>
                        <button 
                          className="action-btn-dash edit-btn-dash"
                          onClick={() => handleEditCustomer(item)}
                          title="Edit Customer"
                        >
                          <Pencil size={16} />
                        </button>
                        <button 
                          className="action-btn-dash delete-btn-dash"
                          onClick={() => handleDeleteCustomer(item.id, item.name)}
                          title="Delete Customer"
                        >
                          <Trash2 size={16} />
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
          <p>Showing 1 to {filteredCustomers.length} of {customerData.length} customers</p>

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

export default Customers;