// src/pages/Categories.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Categories/categories.css";
import {
  Plus,
  Search,
  Pencil,
  Settings,
  Scissors,
  Shirt,
  Package,
  Sparkles,
  Crown,
  Gem,
} from "lucide-react";

// Define icon components separately
const iconMap = {
  Tailoring: <Scissors size={16} />,
  Boutique: <Shirt size={16} />,
  "Fabric Suppliers": <Package size={16} />,
  Embroidery: <Sparkles size={16} />,
  "Bridal Services": <Crown size={16} />,
  Accessories: <Gem size={16} />,
};

const categoriesData = [
  {
    id: 1,
    iconName: "Tailoring",
    name: "Tailoring",
    desc: "Custom stitching and alterations",
    subcategories: 8,
    vendors: 450,
    tags: 24,
    status: "Active",
  },
  {
    id: 2,
    iconName: "Boutique",
    name: "Boutique",
    desc: "Designer wear and readymade clothing",
    subcategories: 6,
    vendors: 320,
    tags: 18,
    status: "Active",
  },
  {
    id: 3,
    iconName: "Fabric Suppliers",
    name: "Fabric Suppliers",
    desc: "Raw materials, cotton, silk, synthetics",
    subcategories: 12,
    vendors: 210,
    tags: 42,
    status: "Active",
  },
  {
    id: 4,
    iconName: "Embroidery",
    name: "Embroidery",
    desc: "Handwork, machine work, maggam",
    subcategories: 4,
    vendors: 150,
    tags: 15,
    status: "Active",
  },
  {
    id: 5,
    iconName: "Bridal Services",
    name: "Bridal Services",
    desc: "Lehengas, gowns, trousseau packing",
    subcategories: 5,
    vendors: 180,
    tags: 22,
    status: "Active",
  },
  {
    id: 6,
    iconName: "Accessories",
    name: "Accessories",
    desc: "Laces, buttons, threads, zippers",
    subcategories: 3,
    vendors: 95,
    tags: 10,
    status: "Inactive",
  },
];

const Categories = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [activeTab, setActiveTab] = useState("main");

  // Filter categories
  const filteredCategories = categoriesData.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.desc.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || item.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  // Handle edit category - pass only serializable data
  const handleEditCategory = (category) => {
    navigate("/category-setting", { 
      state: { 
        category: {
          id: category.id,
          name: category.name,
          desc: category.desc,
          status: category.status
        } 
      } 
    });
  };

  // Handle category settings - pass only serializable data
  const handleCategorySettings = (category) => {
    navigate("/category-setting", { 
      state: { 
        category: {
          id: category.id,
          name: category.name,
          desc: category.desc,
          status: category.status
        } 
      } 
    });
  };

  return (
    <>
      {/* TOPBAR */}
      <div className="categories-topbar-dash">
        <h2 className="dashboard-heading-dash">Category Management</h2>

        <button className="add-category-btn-dash">
          <Plus size={16} />
          Add Category
        </button>
      </div>

      {/* STATS */}
      <div className="stats-grid-dash">
        <div className="stat-card-dash">
          <p>Total Categories</p>
          <h3>12</h3>
          <span>+2 this month</span>
        </div>

        <div className="stat-card-dash">
          <p>Subcategories</p>
          <h3>48</h3>
          <span>+8 added</span>
        </div>

        <div className="stat-card-dash">
          <p>Service Tags</p>
          <h3>156</h3>
          <span>+12 tags</span>
        </div>

        <div className="stat-card-dash">
          <p>Custom Fields</p>
          <h3>24</h3>
          <span>Active fields</span>
        </div>
      </div>

      {/* TABLE */}
      <div className="categories-table-wrapper-dash">
        {/* TABS */}
        <div className="categories-tabs-row-dash">
          <button 
            className={activeTab === "main" ? "active-category-tab-dash" : ""}
            onClick={() => setActiveTab("main")}
          >
            Main Categories
          </button>
          <button 
            onClick={() => setActiveTab("sub")}
            className={activeTab === "sub" ? "active-category-tab-dash" : ""}
          >
            Subcategories
          </button>
          <button 
            onClick={() => setActiveTab("tags")}
            className={activeTab === "tags" ? "active-category-tab-dash" : ""}
          >
            Service Tags
          </button>
          <button 
            onClick={() => setActiveTab("fields")}
            className={activeTab === "fields" ? "active-category-tab-dash" : ""}
          >
            Custom Fields
          </button>
        </div>

        {/* FILTERS */}
        <div className="categories-filter-row-dash">
          <div className="search-box-dash">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search categories..."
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
        </div>

        {/* TABLE */}
        <div className="categories-table-scroll-dash">
          <table className="dashboard-table-dash">
            <thead>
              <tr>
                <th>CATEGORY NAME</th>
                <th>SUBCATEGORIES</th>
                <th>TOTAL VENDORS</th>
                <th>SERVICE TAGS</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredCategories.map((item) => (
                <tr key={item.id}>
                  {/* CATEGORY */}
                  <td>
                    <div className="category-info-box-dash">
                      <div className="category-icon-dash">
                        {iconMap[item.iconName]}
                      </div>
                      <div>
                        <h4>{item.name}</h4>
                        <p>{item.desc}</p>
                      </div>
                    </div>
                    </td>

                  {/* SUBCATEGORIES */}
                  <td>
                    <span className="table-text-dash">{item.subcategories}</span>
                    </td>

                  {/* VENDORS */}
                  <td>
                    <span className="table-text-dash">{item.vendors}</span>
                    </td>

                  {/* TAGS */}
                  <td>
                    <span className="table-light-text-dash">{item.tags} Tags</span>
                    </td>

                  {/* STATUS */}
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

                  {/* ACTIONS */}
                  <td>
                    <div className="category-actions-dash">
                      <button 
                        className="action-btn-dash edit-btn-dash"
                        onClick={() => handleEditCategory(item)}
                        title="Edit Category"
                      >
                        <Pencil size={14} />
                      </button>
                      <button 
                        className="action-btn-dash settings-btn-dash"
                        onClick={() => handleCategorySettings(item)}
                        title="Category Settings"
                      >
                        <Settings size={14} />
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
          <p>Showing 1 to {filteredCategories.length} of {categoriesData.length} categories</p>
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

export default Categories;