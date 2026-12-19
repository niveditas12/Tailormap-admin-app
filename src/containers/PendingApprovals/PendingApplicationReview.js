// src/pages/PendingApplicationReview.jsx
import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../PendingApprovals/pendingapplicationreview.css";
import {
  ArrowLeft,
  Check,
  X,
  Eye,
  FileText,
  MapPin,
  Mail,
  Phone,
  Clock3,
  Star,
} from "lucide-react";

const PendingApplicationReview = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { application } = location.state || {};

  const displayApplication = application || {
    id: 1,
    vendor: "A-1 Fabrics Wholesale",
    owner: "Prakash Chand",
    category: "Fabric Suppliers",
    location: "Chickpet, Bangalore",
    phone: "+91 88888 44444",
    email: "prakash@a1fabrics.com",
    date: "12 Oct, 2023",
    time: "10:30 AM",
    status: "Pending Review",
    description: "Leading wholesale fabric supplier with over 15 years of experience. Specializing in premium quality cotton, silk, and synthetic fabrics for retail and bulk orders.",
  };

  const documents = [
    { id: 1, name: "GST Certificate", status: "Verified", needsReview: false },
    { id: 2, name: "PAN Card", status: "Verified", needsReview: false },
    { id: 3, name: "Shop & Establishment License", status: "Under Review", needsReview: true },
    { id: 4, name: "Bank Account Proof", status: "Under Review", needsReview: true },
  ];

  const galleryImages = [
    "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=400",
    "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400",
    "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400",
  ];

  const handleApprove = () => {
    if (window.confirm("Approve this vendor application?")) {
      console.log("Application approved");
      navigate("/pending-approvals");
    }
  };

  const handleReject = () => {
    if (window.confirm("Reject this vendor application?")) {
      console.log("Application rejected");
      navigate("/pending-approvals");
    }
  };

  const handleRequestReupload = () => {
    if (window.confirm("Request vendor to re-upload documents?")) {
      console.log("Reupload requested");
    }
  };

  const handleViewDocument = (docName) => {
    console.log("View document:", docName);
  };

  return (
    <>
      {/* HEADER */}
      <div className="application-review-header-dash">
        <div className="back-row-dash" onClick={() => navigate("/pending-approvals")}>
          <ArrowLeft size={16} />
          <span>Back to Pending Approvals</span>
        </div>

        <div className="application-review-title-dash">
          <h2 className="dashboard-heading-dash">Application Review</h2>
          <div className="application-subtitle-row-dash">
            <p>Vendor ID: APP-{displayApplication.id} • Submitted {displayApplication.date}</p>
            <span className={`status-badge-dash pending-badge-dash`}>
              {displayApplication.status}
            </span>
          </div>
        </div>
      </div>

      {/* GRID */}
      <div className="application-review-grid-dash">
        {/* LEFT SECTION */}
        <div className="application-left-dash">
          {/* BUSINESS DETAILS */}
          <div className="white-box-dash">
            <h3>Business Details</h3>

            <div className="business-info-wrapper-dash">
              <img
                src={`https://picsum.photos/200/200?random=${displayApplication.id}`}
                alt={displayApplication.vendor}
                className="business-image-dash"
              />

              <div className="business-details-dash">
                <div className="business-grid-dash">
                  <div>
                    <h5>BUSINESS NAME</h5>
                    <p>{displayApplication.vendor}</p>
                  </div>
                  <div>
                    <h5>OWNER NAME</h5>
                    <p>{displayApplication.owner}</p>
                  </div>
                  <div>
                    <h5>CATEGORY</h5>
                    <p className="business-category-badge-dash">{displayApplication.category}</p>
                  </div>
                  <div>
                    <h5>ESTABLISHED YEAR</h5>
                    <p>2010</p>
                  </div>
                </div>

                <div className="business-description-box-dash">
                  <h5>ABOUT BUSINESS</h5>
                  <p>{displayApplication.description}</p>
                </div>
              </div>
            </div>
          </div>

          {/* DOCUMENTS */}
          <div className="white-box-dash">
            <div className="documents-header-dash">
              <h3>Submitted Documents</h3>
              <p>{documents.filter(d => d.status === "Verified").length}/{documents.length} Verified</p>
            </div>

            <div className="documents-list-dash">
              {documents.map((doc) => (
                <div 
                  key={doc.id} 
                  className={`document-item-dash ${doc.needsReview ? 'needs-review-border-dash' : ''}`}
                >
                  <div className="document-left-dash">
                    <div className="document-icon-dash">
                      <FileText size={20} />
                    </div>
                    <div>
                      <h4>{doc.name}</h4>
                      <p>{doc.needsReview ? "Needs verification" : "Document uploaded"}</p>
                    </div>
                  </div>

                  <div className="document-right-dash">
                    <span className={`document-status-dash ${
                      doc.status === "Verified" ? "verified-doc-dash" : "review-doc-dash"
                    }`}>
                      {doc.status}
                    </span>
                    <button 
                      className="view-doc-btn-dash"
                      onClick={() => handleViewDocument(doc.name)}
                      title="View Document"
                    >
                      <Eye size={14} />
                      View
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* GALLERY */}
          <div className="white-box-dash">
            <h3>Portfolio Gallery</h3>
            <div className="gallery-grid-dash">
              {galleryImages.map((img, index) => (
                <img key={index} src={img} alt={`Portfolio ${index + 1}`} />
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="application-right-dash">
          {/* REVIEW ACTIONS */}
          <div className="review-actions-card-dash">
            <button className="approve-application-btn-dash" onClick={handleApprove}>
              <Check size={18} />
              Approve Application
            </button>

            <button className="reupload-btn-dash" onClick={handleRequestReupload}>
              <Clock3 size={18} />
              Request Re-upload
            </button>

            <button className="reject-application-btn-dash" onClick={handleReject}>
              <X size={18} />
              Reject Application
            </button>
          </div>

          {/* CONTACT INFORMATION */}
          <div className="white-box-dash">
            <h3>Contact Information</h3>

            <div className="contact-info-dash">
              <div>
                <h5>PHONE NUMBER</h5>
                <p><Phone size={14} /> {displayApplication.phone}</p>
              </div>

              <div>
                <h5>EMAIL ADDRESS</h5>
                <p><Mail size={14} /> {displayApplication.email}</p>
              </div>

              <div>
                <h5>BUSINESS ADDRESS</h5>
                <p><MapPin size={14} /> {displayApplication.location}</p>
              </div>
            </div>

            <div className="location-map-box-dash">
              <MapPin size={32} />
              <p>Location Map Preview</p>
              <span>Click to view full map</span>
            </div>
          </div>

          {/* ADDITIONAL INFO */}
          <div className="white-box-dash">
            <h3>Additional Information</h3>

            <div className="contact-info-dash">
              <div>
                <h5>GST NUMBER</h5>
                <p>27AAACA1234B1Z</p>
              </div>

              <div>
                <h5>PAN NUMBER</h5>
                <p>ABCDE1234F</p>
              </div>

              <div>
                <h5>EMPLOYEE COUNT</h5>
                <p>15-20 Employees</p>
              </div>

              <div>
                <h5>EXPERIENCE</h5>
                <p>15+ Years in Industry</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PendingApplicationReview;