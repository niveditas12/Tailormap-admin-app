// src/pages/Reviews.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Reviews/reviews.css";
import {
  Download,
  Search,
  Eye,
  Trash2,
  Check,
  X,
  Star,
  Flag,
} from "lucide-react";

const reviewsData = [
  {
    id: 1,
    reviewer: "Anjali Desai",
    email: "anjali@example.com",
    vendor: "Royal Threads Boutique",
    vendorId: 1,
    category: "Boutique",
    rating: 5,
    comment: "Absolutely wonderful stitching! They delivered exactly what I wanted.",
    date: "Oct 24, 2023",
    status: "Published",
  },
  {
    id: 2,
    reviewer: "Rahul Verma",
    email: "rahul@example.com",
    vendor: "Elite Men's Tailors",
    vendorId: 2,
    category: "Tailoring",
    rating: 2,
    comment: "Very rude staff and they ruined my fitting.",
    date: "Oct 22, 2023",
    status: "Flagged",
  },
  {
    id: 3,
    reviewer: "Sneha Patel",
    email: "sneha@example.com",
    vendor: "Mohini Silk Fabrics",
    vendorId: 3,
    category: "Fabric Supplier",
    rating: 4,
    comment: "Great variety of silk materials. Pricing is reasonable.",
    date: "Oct 20, 2023",
    status: "Pending",
  },
  {
    id: 4,
    reviewer: "Kavita Iyer",
    email: "kavita@example.com",
    vendor: "Mahasumi Embroidery Works",
    vendorId: 4,
    category: "Embroidery",
    rating: 4,
    comment: "The maggam work on my bridal blouse is beautiful.",
    date: "Oct 18, 2023",
    status: "Published",
  },
  {
    id: 5,
    reviewer: "Karan Singh",
    email: "karan@example.com",
    vendor: "Vastram Creations",
    vendorId: 5,
    category: "Tailoring",
    rating: 1,
    comment: "Terrible experience. The fitting was completely wrong.",
    date: "Oct 15, 2023",
    status: "Flagged",
  },
];

const Reviews = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [ratingFilter, setRatingFilter] = useState("all");
  const [activeTab, setActiveTab] = useState("all");

  // Filter reviews
  const filteredReviews = reviewsData.filter(item => {
    const matchesSearch = item.reviewer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.vendor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.comment.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || item.status.toLowerCase() === statusFilter.toLowerCase();
    const matchesRating = ratingFilter === "all" || item.rating === parseInt(ratingFilter);
    const matchesTab = activeTab === "all" || 
                      (activeTab === "flagged" && item.status === "Flagged") ||
                      (activeTab === "pending" && item.status === "Pending") ||
                      (activeTab === "published" && item.status === "Published");
    return matchesSearch && matchesStatus && matchesRating && matchesTab;
  });

  // Handle view review
  const handleViewReview = (review) => {
    navigate("/review-details", { state: { review } });
  };

  // Handle approve review
  const handleApprove = (reviewId) => {
    if (window.confirm("Approve this review?")) {
      console.log("Approve review:", reviewId);
    }
  };

  // Handle flag review
  const handleFlag = (reviewId) => {
    if (window.confirm("Flag this review for inappropriate content?")) {
      console.log("Flag review:", reviewId);
    }
  };

  // Handle delete review
  const handleDelete = (reviewId) => {
    if (window.confirm("Delete this review permanently?")) {
      console.log("Delete review:", reviewId);
    }
  };

  return (
    <>
      {/* TOPBAR */}
      <div className="reviews-topbar-dash">
        <h2 className="dashboard-heading-dash">Review Management</h2>

        <button className="export-btn-dash">
          <Download size={15} />
          Export Report
        </button>
      </div>

      {/* STATS */}
      <div className="stats-grid-dash">
        <div className="stat-card-dash">
          <p>Total Reviews</p>
          <h3>4,285</h3>
          <span>+342 this month</span>
        </div>

        <div className="stat-card-dash">
          <p>Average Rating</p>
          <h3>4.3</h3>
          <div className="rating-stars-small-dash">
            <Star size={14} fill="#f59e0b" color="#f59e0b" />
            <Star size={14} fill="#f59e0b" color="#f59e0b" />
            <Star size={14} fill="#f59e0b" color="#f59e0b" />
            <Star size={14} fill="#f59e0b" color="#f59e0b" />
            <Star size={14} fill="none" color="#f59e0b" />
          </div>
        </div>

        <div className="stat-card-dash">
          <p>Flagged Reviews</p>
          <h3>34</h3>
          <span className="warning-text-dash">Requires attention</span>
        </div>

        <div className="stat-card-dash">
          <p>Pending Moderation</p>
          <h3>18</h3>
          <span className="warning-text-dash">Needs review</span>
        </div>
      </div>

      {/* TABLE */}
      <div className="reviews-table-wrapper-dash">
        {/* TABS */}
        <div className="reviews-tabs-row-dash">
          <button 
            className={activeTab === "all" ? "active-review-tab-dash" : ""}
            onClick={() => setActiveTab("all")}
          >
            All Reviews
          </button>
          <button 
            className={activeTab === "flagged" ? "active-review-tab-dash" : ""}
            onClick={() => setActiveTab("flagged")}
          >
            Flagged
          </button>
          <button 
            className={activeTab === "pending" ? "active-review-tab-dash" : ""}
            onClick={() => setActiveTab("pending")}
          >
            Pending Moderation
          </button>
          <button 
            className={activeTab === "published" ? "active-review-tab-dash" : ""}
            onClick={() => setActiveTab("published")}
          >
            Published
          </button>
        </div>

        {/* FILTERS */}
        <div className="reviews-filter-row-dash">
          <div className="search-box-dash">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search by user or vendor..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select 
            className="filter-select-dash"
            value={ratingFilter}
            onChange={(e) => setRatingFilter(e.target.value)}
          >
            <option value="all">Rating: All</option>
            <option value="5">5 Stars</option>
            <option value="4">4 Stars</option>
            <option value="3">3 Stars</option>
            <option value="2">2 Stars</option>
            <option value="1">1 Star</option>
          </select>

          <select 
            className="filter-select-dash"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">Sort By: Newest</option>
            <option value="oldest">Oldest First</option>
            <option value="highest">Highest Rating</option>
            <option value="lowest">Lowest Rating</option>
          </select>
        </div>

        {/* TABLE */}
        <div className="reviews-table-scroll-dash">
          <table className="dashboard-table-dash">
            <thead>
              <tr>
                <th>REVIEWER</th>
                <th>VENDOR</th>
                <th>RATING</th>
                <th>COMMENT</th>
                <th>DATE</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredReviews.map((item) => (
                <tr key={item.id}>
                  {/* REVIEWER */}
                  <td>
                    <div className="review-user-box-dash">
                      <img
                        src={`https://i.pravatar.cc/100?img=${item.id + 5}`}
                        alt={item.reviewer}
                      />
                      <div>
                        <h4>{item.reviewer}</h4>
                        <p>{item.email}</p>
                      </div>
                    </div>
                   </td>

                  {/* VENDOR */}
                  <td>
                    <div className="review-vendor-box-dash">
                      <h4>{item.vendor}</h4>
                      <p>{item.category}</p>
                    </div>
                   </td>

                  {/* RATING */}
                  <td>
                    <div className="rating-stars-row-dash">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={14}
                          fill={star <= item.rating ? "#f59e0b" : "none"}
                          color="#f59e0b"
                        />
                      ))}
                    </div>
                   </td>

                  {/* COMMENT */}
                  <td>
                    <p className="review-comment-dash">
                      {item.comment.length > 60 
                        ? item.comment.substring(0, 60) + "..." 
                        : item.comment}
                    </p>
                   </td>

                  {/* DATE */}
                  <td>
                    <span className="review-date-dash">{item.date}</span>
                   </td>

                  {/* STATUS */}
                  <td>
                    <span
                      className={`status-badge-dash ${
                        item.status === "Published"
                          ? "active-status-dash"
                          : item.status === "Pending"
                          ? "pending-badge-dash"
                          : "flagged-status-dash"
                      }`}
                    >
                      {item.status}
                    </span>
                   </td>

                  {/* ACTIONS */}
                  <td>
                    <div className="review-actions-dash">
                      <button 
                        className="action-btn-dash view-btn-dash"
                        onClick={() => handleViewReview(item)}
                        title="View Details"
                      >
                        <Eye size={14} />
                      </button>
                      <button 
                        className="action-btn-dash approve-btn-dash"
                        onClick={() => handleApprove(item.id)}
                        title="Approve Review"
                      >
                        <Check size={14} />
                      </button>
                      <button 
                        className="action-btn-dash flag-btn-dash"
                        onClick={() => handleFlag(item.id)}
                        title="Flag Review"
                      >
                        <Flag size={14} />
                      </button>
                      <button 
                        className="action-btn-dash delete-btn-dash"
                        onClick={() => handleDelete(item.id)}
                        title="Delete Review"
                      >
                        <Trash2 size={14} />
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
          <p>Showing 1 to {filteredReviews.length} of {reviewsData.length} reviews</p>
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

export default Reviews;