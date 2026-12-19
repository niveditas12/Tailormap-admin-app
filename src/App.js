
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./containers/Dashboard/Dashboard";
import Customers from "./containers/Customers/Customers";
import Vendors from "./containers/Vendors/Vendors";
import PendingApprovals from "./containers/PendingApprovals/PendingApprovals";
import Enquiries from "./containers/Enquiries/Enquiries";
import Categories from "./containers/Categories/Categories";
import Reviews from "./containers/Reviews/Reviews";
import Analytics from "./containers/Analytics/Analytics";
import CustomerDetails from "./containers/Customers/CustomerDetails";
import EditCustomerProfile from "./containers/Customers/EditCustomerProfile";
import VendorDetails from "./containers/Vendors/VendorDetails";
import PendingApplicationReview from "./containers/PendingApprovals/PendingApplicationReview";
import EnquiryDetails from "./containers/Enquiries/EnquiryDetails";
import CategorySettings from "./containers/Categories/CategorySettings";
import ReviewDetails from "./containers/Reviews/ReviewDetails";
import Settings from "./containers/Settings/Settings";



function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="customers" element={<Customers />} />
          <Route path="customer-details" element={<CustomerDetails />} />
          <Route path="customer-profile" element={<EditCustomerProfile />} />
          <Route path="vendors" element={<Vendors />} />
          <Route path="vendor-details" element={<VendorDetails />} />
          <Route path="pending-approvals" element={<PendingApprovals />} />
          <Route path="pending-application-details" element={<PendingApplicationReview />} />
          <Route path="enquiries" element={<Enquiries />} />
          <Route path="enquiry-details" element={<EnquiryDetails />} />
          <Route path="categories" element={<Categories />} />
          <Route path="category-setting" element={<CategorySettings />} />
          <Route path="reviews" element={<Reviews />} />
                    <Route path="review-details" element={<ReviewDetails />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;