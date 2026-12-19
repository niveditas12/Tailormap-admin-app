// src/pages/CustomerDetails.jsx
import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../Customers/customerdetails.css";
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Pencil,
  Ban,
  Clock3,
} from "lucide-react";

const enquiries = [
  {
    id: 1,
    title: "Bridal Lehenga Customization",
    vendor: "Royal Threads Boutique",
    date: "Nov 12, 2023 at 10:30 AM",
    status: "Pending",
  },
  {
    id: 2,
    title: "Silk Saree Blouse Stitching",
    vendor: "Kavya Tailors",
    date: "Nov 05, 2023 at 04:15 PM",
    status: "Responded",
  },
  {
    id: 3,
    title: "Bulk Fabric Inquiry for Event",
    vendor: "Mumbai Fabrics Co.",
    date: "Oct 28, 2023 at 11:00 AM",
    status: "Closed",
  },
];

const vendors = [
  {
    id: 1,
    name: "Royal Threads Boutique",
    type: "Bridal Wear",
    img: "https://i.pravatar.cc/100?img=21",
  },
  {
    id: 2,
    name: "Kavya Tailors",
    type: "Custom Tailoring",
    img: "https://i.pravatar.cc/100?img=31",
  },
  {
    id: 3,
    name: "Mumbai Fabrics Co.",
    type: "Fabric Supplier",
    img: "https://i.pravatar.cc/100?img=41",
  },
];

const CustomerDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { customer } = location.state || {};

  // If no customer data is passed, show message or use default data
  const displayCustomer = customer || {
    id: 1,
    name: "Sneha Patel",
    email: "sneha.patel@example.com",
    phone: "+91 98765 43210",
    location: "Mumbai, MH",
    date: "Oct 24, 2023",
    status: "Active"
  };

  // Handle edit profile navigation
  const handleEditProfile = () => {
    navigate("/customer-profile", { state: { customer: displayCustomer } });
  };

  return (
    <>
      {/* BACK BUTTON */}
      <div className="back-row-dash" onClick={() => navigate('/customers')}>
        <ArrowLeft size={16} />
        <span>Back to Customers</span>
      </div>

      {/* PROFILE CARD */}
      <div className="customer-profile-card-dash">
        <div className="profile-left-dash">
          <img
            src={`https://i.pravatar.cc/150?img=${displayCustomer.id + 5}`}
            alt={displayCustomer.name}
            className="customer-profile-img-dash"
          />

          <div>
            <div className="name-row-dash">
              <h2 className="dashboard-heading-dash" style={{ marginBottom: 0 }}>
                {displayCustomer.name}
              </h2>

              <span className={`active-badge-dash ${displayCustomer.status === "Active" ? "active-status-dash" : "inactive-status-dash"}`}>
                {displayCustomer.status}
              </span>
            </div>

            <div className="profile-info-row-dash">
              <div>
                <Mail size={14} />
                {displayCustomer.email}
              </div>

              <div>
                <Phone size={14} />
                {displayCustomer.phone}
              </div>

              <div>
                <MapPin size={14} />
                {displayCustomer.location}
              </div>
            </div>

            <div className="joined-date-dash">
              <Calendar size={14} />
              Joined {displayCustomer.date}
            </div>
          </div>
        </div>

        <div className="profile-actions-dash">
          <button className="edit-profile-btn-dash" onClick={handleEditProfile}>
            <Pencil size={15} />
            Edit Profile
          </button>

          <button className="suspend-profile-btn-dash">
            <Ban size={15} />
            Suspend
          </button>
        </div>
      </div>

      {/* REST OF YOUR COMPONENT REMAINS SAME */}
      <div className="customer-grid-layout-dash">
        {/* LEFT SECTION */}
        <div className="customer-left-section-dash">
          {/* ENQUIRIES */}
          <div className="white-box-dash">
            <div className="box-header-dash">
              <h3>Recent Enquiries</h3>
              <button className="view-all-btn-dash">View All</button>
            </div>

            <div className="enquiry-list-dash">
              {enquiries.map((item) => (
                <div className="enquiry-card-dash" key={item.id}>
                  <div className="enquiry-info-dash">
                    <h4>{item.title}</h4>
                    <p>{item.vendor}</p>
                    <span className="enquiry-date-dash">
                      <Clock3 size={12} />
                      {item.date}
                    </span>
                  </div>

                  <div
                    className={`enquiry-status-dash ${
                      item.status === "Pending"
                        ? "pending-dash"
                        : item.status === "Responded"
                        ? "responded-dash"
                        : "closed-dash"
                    }`}
                  >
                    {item.status}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ACTIVITY LOG */}
          <div className="white-box-dash">
            <div className="box-header-dash">
              <h3>Recent Activity Log</h3>
            </div>

            <div className="activity-list-dash">
              <div className="activity-item-dash">
                <div className="activity-dot-dash"></div>
                <div className="activity-content-dash">
                  <h4>Searched for "Bridal tailors in Andheri"</h4>
                  <p>2 hours ago</p>
                </div>
              </div>

              <div className="activity-item-dash">
                <div className="activity-dot-dash"></div>
                <div className="activity-content-dash">
                  <h4>Added Royal Threads Boutique to favorites</h4>
                  <p>Yesterday at 06:45 PM</p>
                </div>
              </div>

              <div className="activity-item-dash">
                <div className="activity-dot-dash"></div>
                <div className="activity-content-dash">
                  <h4>Submitted enquiry to Kavya Tailors</h4>
                  <p>Nov 05, 2023</p>
                </div>
              </div>

              <div className="activity-item-dash">
                <div className="activity-dot-dash"></div>
                <div className="activity-content-dash">
                  <h4>Viewed 5 vendor profiles</h4>
                  <p>Nov 03, 2023</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="customer-right-section-dash">
          {/* STATS */}
          <div className="white-box-dash">
            <h3 className="side-heading-dash">Customer Stats</h3>

            <div className="stats-list-dash">
              <div className="stat-item-dash">
                <p>TOTAL ENQUIRIES</p>
                <h4>{displayCustomer.enquiries || 12}</h4>
              </div>

              <div className="stat-item-dash">
                <p>SAVED VENDORS</p>
                <h4>8</h4>
              </div>

              <div className="stat-item-dash">
                <p>REVIEWS WRITTEN</p>
                <h4>2</h4>
              </div>

              <div className="stat-item-dash">
                <p>LAST ACTIVE</p>
                <h4>Today, 09:42 AM</h4>
              </div>

              <div className="stat-item-dash">
                <p>DEVICE PLATFORM</p>
                <h4>iPhone 13 Pro (iOS App)</h4>
              </div>
            </div>
          </div>

          {/* FAVORITE VENDORS */}
          <div className="white-box-dash">
            <h3 className="side-heading-dash">Favorite Vendors</h3>

            <div className="favorite-vendors-dash">
              {vendors.map((vendor) => (
                <div className="favorite-vendor-card-dash" key={vendor.id}>
                  <img src={vendor.img} alt={vendor.name} />
                  <div className="favorite-vendor-info-dash">
                    <h4>{vendor.name}</h4>
                    <p>{vendor.type}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* QUICK ACTIONS */}
          <div className="white-box-dash">
            <h3 className="side-heading-dash">Quick Actions</h3>
            
            <div className="quick-actions-dash">
              <button className="quick-action-btn-dash">
                <Mail size={16} />
                Send Email
              </button>
              <button className="quick-action-btn-dash">
                <Phone size={16} />
                Call Customer
              </button>
              <button className="quick-action-btn-dash">
                <Ban size={16} />
                Block Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CustomerDetails;