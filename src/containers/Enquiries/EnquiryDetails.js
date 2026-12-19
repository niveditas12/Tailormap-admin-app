// src/pages/EnquiryDetails.jsx
import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../Enquiries/enquirydetails.css";
import {
    ArrowLeft,
    Trash2,
    Pencil,
    Phone,
    Mail,
    MapPin,
    Star,
    User,
    Clock3,
    CheckCircle2,
} from "lucide-react";
import UpdateStatusModal from "./UpdateStatusModal";

const EnquiryDetails = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { enquiry } = location.state || {};
    const [showStatusModal, setShowStatusModal] = useState(false);

    const displayEnquiry = enquiry || {
        id: "#ENQ-8432",
        customer: "Priya S.",
        customerName: "Priya Sharma",
        phone: "+91 9876543210",
        email: "priya.s@example.com",
        vendor: "Ayesha Boutique",
        vendorOwner: "Ayesha Khan",
        vendorPhone: "+91 9123456789",
        vendorRating: "4.8",
        vendorReviews: "124",
        location: "Andheri West, Mumbai",
        vendorLocation: "Bandra West, Mumbai",
        requirement: "Bridal Lehenga Stitching",
        description: "I need a custom bridal lehenga stitched. I have the fabric and the design reference ready. Need high-quality hand embroidery on the blouse. Attached some reference images for the pattern. Please let me know the estimated time and cost.",
        budget: "₹15,000 - ₹20,000",
        neededBy: "25 Oct 2023",
        status: "Pending",
        date: "Oct 12, 2023",
        time: "10:30 AM",
        fullDate: "Oct 12, 2023, 10:30 AM",
    };

    const handleStatusUpdate = (data) => {
        console.log("Status update:", data);
    };

    const handleDelete = () => {
        if (window.confirm(`Delete enquiry ${displayEnquiry.id}?`)) {
            console.log("Delete enquiry:", displayEnquiry.id);
            navigate("/enquiries");
        }
    };

    const handleEditStatus = () => {
        console.log("Edit status for:", displayEnquiry.id);
    };

    return (
        <>
            {/* TOPBAR */}
            <div className="enquiry-details-topbar-dash">
                <div className="enquiry-details-left-dash">
                    <div className="back-row-dash" onClick={() => navigate("/enquiries")}>
                        <ArrowLeft size={16} />
                        <span>Back to Enquiries</span>
                    </div>

                    <div>
                        <div className="enquiry-title-row-dash">
                            <h2 className="dashboard-heading-dash" style={{ marginBottom: 0 }}>
                                Enquiry {displayEnquiry.id}
                            </h2>

                            <span className={`status-badge-dash ${displayEnquiry.status === "Pending"
                                    ? "pending-badge-dash"
                                    : displayEnquiry.status === "Responded"
                                        ? "responded-status-dash"
                                        : "closed-status-dash"
                                }`}>
                                {displayEnquiry.status}
                            </span>
                        </div>

                        <p className="enquiry-date-text">
                            Created on {displayEnquiry.fullDate}
                        </p>
                    </div>
                </div>

                <div className="enquiry-top-actions-dash">
                    <button className="delete-btn-dash" onClick={handleDelete}>
                        <Trash2 size={15} />
                        Delete
                    </button>

                    <button className="edit-status-btn-dash" onClick={() => setShowStatusModal(true)}>
                        <Pencil size={15} />
                        Edit Status
                    </button>
                </div>
            </div>

            {/* GRID */}
            <div className="enquiry-details-grid-dash">
                {/* LEFT SECTION */}
                <div className="enquiry-left-section-dash">
                    {/* REQUIREMENT DETAILS */}
                    <div className="white-box-dash">
                        <h3>Requirement Details</h3>

                        <div className="requirement-details-box-dash">
                            <div className="detail-group-dash">
                                <h5>SERVICE REQUIRED</h5>
                                <p>{displayEnquiry.requirement}</p>
                            </div>

                            <div className="detail-group-dash">
                                <h5>DESCRIPTION</h5>
                                <p className="description-text-dash">
                                    {displayEnquiry.description}
                                </p>
                            </div>

                            <div className="budget-date-grid-dash">
                                <div className="detail-group-dash">
                                    <h5>BUDGET</h5>
                                    <p>{displayEnquiry.budget}</p>
                                </div>

                                <div className="detail-group-dash">
                                    <h5>NEEDED BY</h5>
                                    <p>{displayEnquiry.neededBy}</p>
                                </div>
                            </div>

                            <div className="detail-group-dash">
                                <h5>ATTACHMENTS (2)</h5>
                                <div className="attachments-row-dash">
                                    <div className="attachment-box-dash">
                                        <span>Image 1</span>
                                    </div>
                                    <div className="attachment-box-dash">
                                        <span>Image 2</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* STATUS TIMELINE */}
                    <div className="white-box-dash">
                        <h3>Status Timeline</h3>

                        <div className="timeline-wrapper-dash">
                            <div className="timeline-item-dash">
                                <div className="timeline-icon orange-icon-dash">
                                    <Clock3 size={15} />
                                </div>
                                <div>
                                    <h4>Waiting for Vendor Response</h4>
                                    <p>Current Status</p>
                                </div>
                            </div>

                            <div className="timeline-item-dash">
                                <div className="timeline-icon brown-icon-dash">
                                    <CheckCircle2 size={15} />
                                </div>
                                <div>
                                    <h4>Enquiry Sent to Vendor</h4>
                                    <p>{displayEnquiry.fullDate}</p>
                                </div>
                            </div>

                            <div className="timeline-item-dash">
                                <div className="timeline-icon brown-icon-dash">
                                    <CheckCircle2 size={15} />
                                </div>
                                <div>
                                    <h4>Enquiry Created by Customer</h4>
                                    <p>{displayEnquiry.date}, {displayEnquiry.time}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* RIGHT SECTION */}
                <div className="enquiry-right-section-dash">
                    {/* CUSTOMER INFORMATION */}
                    <div className="white-box-dash">
                        <h3>Customer Information</h3>

                        <div className="profile-box-dashs">
                            <img
                                src={`https://i.pravatar.cc/100?img=5`}
                                alt={displayEnquiry.customerName}
                            />
                            <div>
                                <h4>{displayEnquiry.customerName}</h4>
                                <p>Customer</p>
                            </div>
                        </div>

                        <div className="contact-list-dash">
                            <div>
                                <Phone size={15} />
                                <span>{displayEnquiry.phone}</span>
                            </div>
                            <div>
                                <Mail size={15} />
                                <span>{displayEnquiry.email}</span>
                            </div>
                            <div>
                                <MapPin size={15} />
                                <span>{displayEnquiry.location}</span>
                            </div>
                        </div>
                    </div>

                    {/* VENDOR INFORMATION */}
                    <div className="white-box-dash">
                        <h3>Vendor Information</h3>

                        <div className="profile-box-dashs">
                            <img
                                src={`https://picsum.photos/100/100?random=${displayEnquiry.id}`}
                                alt={displayEnquiry.vendor}
                            />
                            <div>
                                <h4>{displayEnquiry.vendor}</h4>
                                <p>Boutique & Tailoring</p>
                            </div>
                        </div>

                        <div className="contact-list-dash">
                            <div>
                                <User size={15} />
                                <span>{displayEnquiry.vendorOwner}</span>
                            </div>
                            <div>
                                <Phone size={15} />
                                <span>{displayEnquiry.vendorPhone}</span>
                            </div>
                            <div>
                                <MapPin size={15} />
                                <span>{displayEnquiry.vendorLocation}</span>
                            </div>
                            <div className="rating-row-dash">
                                <Star size={15} fill="#f6b100" color="#f6b100" />
                                <span>{displayEnquiry.vendorRating} ({displayEnquiry.vendorReviews} Reviews)</span>
                            </div>
                        </div>

                        <button className="view-vendor-btn-dash">
                            View Vendor Profile
                        </button>
                    </div>
                </div>
                {showStatusModal && (
                    <UpdateStatusModal
                        onClose={() => setShowStatusModal(false)}
                        currentStatus={displayEnquiry.status}
                        onUpdate={handleStatusUpdate}
                    />
                )}
            </div>
        </>
    );
};

export default EnquiryDetails;