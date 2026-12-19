// src/pages/VendorDetails.jsx
import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../Vendors/vendordetails.css";
import {
  ArrowLeft,
  Pencil,
  Ban,
  Star,
  Mail,
  Phone,
  MapPin,
  Clock3,
} from "lucide-react";

const enquiries = [
  {
    id: 1,
    customer: "Priya Mehta",
    text: "Need a custom bridal lehenga stitched by next month...",
    time: "2 hours ago",
    status: "Responded",
  },
  {
    id: 2,
    customer: "Sneha Patil",
    text: "Looking for alterations for 3 party wear dresses.",
    time: "Yesterday",
    status: "Pending",
  },
  {
    id: 3,
    customer: "Ananya Singh",
    text: "Enquiry about custom embroidery on saree borders.",
    time: "2 days ago",
    status: "Closed",
  },
];

const galleryImages = [
  "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=400",
  "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=400",
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400",
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400",
];

const VendorDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { vendor } = location.state || {};

  const displayVendor = vendor || {
    id: 1,
    name: "Kala Threads Boutique",
    owner: "Ritu Maheshwari",
    category: "Boutique",
    location: "Bandra West, Mumbai",
    phone: "+91 98222 11100",
    email: "ritu@kalathreads.in",
    rating: "4.8",
    reviews: "124",
    enquiries: "342",
    status: "Active",
    joined: "12 Jan 2024",
  };

  const handleEditVendor = () => {
    navigate("/vendor-details", { state: { vendor: displayVendor } });
  };

  const handleSuspendVendor = () => {
    if (window.confirm(`Are you sure you want to suspend ${displayVendor.name}?`)) {
      console.log("Suspend vendor:", displayVendor.id);
    }
  };

  return (
    <>
      {/* TOPBAR */}
      <div className="vendor-details-topbar-dash">
        <div className="vendor-details-left-dash">
          <div className="back-row-dash" onClick={() => navigate("/vendors")}>
            <ArrowLeft size={16} />
            <span>Back to Vendors</span>
          </div>
        </div>

        <div className="vendor-top-actions-dash">
          <button className="suspend-vendor-btn-dash" onClick={handleSuspendVendor}>
            <Ban size={15} />
            Suspend Vendor
          </button>

          <button className="edit-vendor-btn-dash" onClick={handleEditVendor}>
            <Pencil size={15} />
            Edit Profile
          </button>
        </div>
      </div>

      {/* GRID */}
      <div className="vendor-details-grid-dash">
        {/* LEFT SECTION */}
        <div className="vendor-left-section-dash">
          {/* PROFILE CARD */}
          <div className="vendor-profile-card-dash">
            <div className="vendor-cover-dash"></div>

            <div className="vendor-profile-content-dash">
              <img
                src={`https://picsum.photos/200/200?random=${displayVendor.id}`}
                alt={displayVendor.name}
                className="vendor-profile-img-dash"
              />

              <div className="vendor-main-info-dash">
                <div className="vendor-name-row-dash">
                  <h3>{displayVendor.name}</h3>
                  <span className={`status-badge-dash ${
                    displayVendor.status === "Active" ? "active-status-dash" : "pending-badge-dash"
                  }`}>
                    {displayVendor.status}
                  </span>
                </div>

                <p className="vendor-owner-text">
                  Owned by {displayVendor.owner} • Joined {displayVendor.joined}
                </p>

                <div className="vendor-tags-row-dash">
                  <span>{displayVendor.category}</span>
                  <span>Bridal Services</span>
                </div>

                <div className="vendor-info-grid-dash">
                  <div>
                    <h5>CONTACT DETAILS</h5>
                    <p><Phone size={12} /> {displayVendor.phone}</p>
                    <p><Mail size={12} /> {displayVendor.email}</p>
                  </div>

                  <div>
                    <h5>STORE LOCATION</h5>
                    <p><MapPin size={12} /> {displayVendor.location}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* BUSINESS DETAILS */}
          <div className="vendor-white-box-dash">
            <h3>Business Details & Services</h3>

            <p className="business-description-dash">
              Kala Threads is a premium boutique specializing in custom bridal wear,
              ethnic dresses, and modern fusion outfits. With over 10 years of experience
              in the fashion industry, we ensure the perfect fit and high-quality fabrics
              for every occasion.
            </p>

            <h5 className="services-heading-dash">OFFERED SERVICES</h5>

            <div className="services-tags-dash">
              <span>Bridal Wear</span>
              <span>Custom Tailoring</span>
              <span>Hand Embroidery</span>
              <span>Alterations</span>
              <span>Saree Draping</span>
            </div>
          </div>

          {/* GALLERY */}
          <div className="vendor-white-box-dash">
            <h3>Gallery Portfolio</h3>

            <div className="vendor-gallery-grid-dash">
              {galleryImages.map((img, index) => (
                <img key={index} src={img} alt={`Gallery ${index + 1}`} />
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="vendor-right-section-dash">
          {/* METRICS */}
          <div className="vendor-white-box-dash">
            <h3>Performance Metrics</h3>

            <div className="metrics-grid-dash">
              <div className="metric-card-dash">
                <h4>
                  {displayVendor.rating} <Star size={14} fill="#f6b100" color="#f6b100" />
                </h4>
                <p>From {displayVendor.reviews} Reviews</p>
              </div>

              <div className="metric-card-dash">
                <h4>{displayVendor.enquiries}</h4>
                <p>Total Enquiries</p>
              </div>

              <div className="metric-card-dash">
                <h4>85%</h4>
                <p>Conversion Rate</p>
              </div>

              <div className="metric-card-dash">
                <h4>2.4h</h4>
                <p>Avg. Response Time</p>
              </div>
            </div>
          </div>

          {/* ENQUIRIES */}
          <div className="vendor-white-box-dash">
            <div className="box-header-dash">
              <h3>Recent Enquiries</h3>
              <button className="view-all-btn-dash">View All</button>
            </div>

            <div className="recent-enquiries-list-dash">
              {enquiries.map((item) => (
                <div key={item.id} className="enquiry-card-dash">
                  <div className="enquiry-info-dash">
                    <h4>{item.customer}</h4>
                    <p>{item.text}</p>
                    <span className="enquiry-time-dash">
                      <Clock3 size={12} />
                      {item.time}
                    </span>
                  </div>
                  <div
                    className={`enquiry-status-dash ${
                      item.status === "Responded"
                        ? "responded-dash"
                        : item.status === "Pending"
                        ? "pending-dash"
                        : "closed-dash"
                    }`}
                  >
                    {item.status}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default VendorDetails;