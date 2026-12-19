// src/pages/ReviewDetails.jsx
import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../Reviews/reviewdetails.css";
import {
  ArrowLeft,
  Star,
  Flag,
  Check,
  Trash2,
  ExternalLink,
} from "lucide-react";

const ReviewDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { review } = location.state || {};

  const displayReview = review || {
    id: 2,
    reviewer: "Rahul Verma",
    email: "rahul.verma@example.com",
    phone: "+91 98765 43210",
    vendor: "Elite Men's Tailors",
    vendorId: 2,
    category: "Tailoring",
    location: "Andheri West, Mumbai",
    rating: 2,
    comment: "Very rude staff and they ruined my expensive suit fabric. They are refusing to refund or fix the issue. Do not visit! I gave them a premium Italian wool blend fabric for a 3-piece suit for my brother's wedding, and the jacket is completely misaligned at the shoulders. When I confronted the owner, he dismissed my concerns and said it was the fabric's fault.",
    date: "Oct 22, 2023",
    time: "14:30 PM",
    status: "Flagged",
    flagReason: "False allegations / Defamation, claims the customer provided insufficient fabric and was warned beforehand.",
  };

  const handleApprove = () => {
    if (window.confirm("Approve and publish this review?")) {
      console.log("Approve review:", displayReview.id);
      navigate("/reviews");
    }
  };

  const handleDelete = () => {
    if (window.confirm("Delete this review permanently?")) {
      console.log("Delete review:", displayReview.id);
      navigate("/reviews");
    }
  };

  const handleKeepFlagged = () => {
    console.log("Keep flagged:", displayReview.id);
    navigate("/reviews");
  };

  return (
    <>
      {/* TOPBAR */}
      <div className="review-details-topbar-dash">
        <div className="back-row-dash" onClick={() => navigate("/reviews")}>
          <ArrowLeft size={16} />
          <span>Back to Reviews</span>
        </div>

        <h2 className="dashboard-heading-dash" style={{ marginBottom: 0 }}>
          Review Details
        </h2>
      </div>

      {/* CARD */}
      <div className="white-box-dash">
        {/* HEADER */}
        <div className="review-details-header-dash">
          <div className="review-stars-row-dash">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={18}
                fill={star <= displayReview.rating ? "#f59e0b" : "none"}
                color="#f59e0b"
              />
            ))}
          </div>

          <span className={`status-badge-dash ${
            displayReview.status === "Published"
              ? "active-status-dash"
              : displayReview.status === "Flagged"
              ? "flagged-status-dash"
              : "pending-badge-dash"
          }`}>
            {displayReview.status}
          </span>
        </div>

        <p className="review-posted-date-dash">
          Posted on {displayReview.date} at {displayReview.time}
        </p>

        {/* USER & VENDOR */}
        <div className="review-user-vendor-grid-dash">
          {/* CUSTOMER */}
          <div className="review-profile-box-dash">
            <h5>REVIEW BY CUSTOMER</h5>

            <div className="review-profile-card-dash">
              <div className="review-profile-info-dash">
                <img
                  src={`https://i.pravatar.cc/100?img=${displayReview.id + 10}`}
                  alt={displayReview.reviewer}
                />
                <div>
                  <h4>{displayReview.reviewer}</h4>
                  <p>{displayReview.email}</p>
                  <span>{displayReview.phone}</span>
                </div>
              </div>
              <button className="external-link-btn-dash">
                <ExternalLink size={15} />
              </button>
            </div>
          </div>

          {/* VENDOR */}
          <div className="review-profile-box-dash">
            <h5>REVIEW FOR VENDOR</h5>

            <div className="review-profile-card-dash">
              <div className="review-profile-info-dash">
                <img
                  src={`https://picsum.photos/100/100?random=${displayReview.vendorId}`}
                  alt={displayReview.vendor}
                />
                <div>
                  <h4>{displayReview.vendor}</h4>
                  <p>{displayReview.category}</p>
                  <span>{displayReview.location}</span>
                </div>
              </div>
              <button className="external-link-btn-dash">
                <ExternalLink size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* COMMENT */}
        <div className="review-comment-section-dash">
          <h4>Review Comment</h4>
          <p>"{displayReview.comment}"</p>
        </div>

        {/* FLAG BOX - Only show if flagged */}
        {displayReview.status === "Flagged" && (
          <div className="flagged-review-box-dash">
            <div className="flagged-review-title-dash">
              <Flag size={16} />
              <h4>Flagged by Vendor</h4>
            </div>
            <p>{displayReview.flagReason}</p>
          </div>
        )}

        {/* FOOTER ACTIONS */}
        <div className="review-footer-actions-dash">
          {displayReview.status === "Flagged" && (
            <button className="keep-flagged-btn-dash" onClick={handleKeepFlagged}>
              Keep Flagged
            </button>
          )}
          <button className="approve-review-btn-dash" onClick={handleApprove}>
            <Check size={15} />
            Approve & Publish
          </button>
          <button className="delete-review-btn-dash" onClick={handleDelete}>
            <Trash2 size={15} />
            Delete Review
          </button>
        </div>
      </div>
    </>
  );
};

export default ReviewDetails;