// src/pages/CategorySettings.jsx
import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../Categories/categorysettings.css";
import {
  ArrowLeft,
  Plus,
  Upload,
  Scissors,
  X,
} from "lucide-react";

const tagsData = [
  "Blouse Stitching",
  "Suit Alteration",
  "Bridal Wear",
  "Pico & Fall",
  "Kurti Stitching",
];

const subcategoriesData = [
  {
    id: 1,
    name: "Blouses",
    vendors: 120,
    status: "Active",
  },
  {
    id: 2,
    name: "Kurtis & Suits",
    vendors: 85,
    status: "Active",
  },
  {
    id: 3,
    name: "Men's Wear",
    vendors: 64,
    status: "Active",
  },
];

const CategorySettings = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { category } = location.state || {};

  const [formData, setFormData] = useState({
    name: category?.name || "Tailoring",
    description: category?.desc || "Custom stitching and alterations for all kinds of garments.",
    status: "Active",
    featured: true,
    displayOrder: 1,
    iconName: "lucide:scissors",
  });

  const [tags, setTags] = useState(tagsData);
  const [newTag, setNewTag] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleToggle = () => {
    setFormData(prev => ({ ...prev, featured: !prev.featured }));
  };

  const handleAddTag = () => {
    if (newTag.trim()) {
      setTags([...tags, newTag]);
      setNewTag("");
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleSave = () => {
    console.log("Saved:", { ...formData, tags });
    navigate("/categories");
  };

  const handleDiscard = () => {
    if (window.confirm("Discard all changes?")) {
      navigate("/categories");
    }
  };

  return (
    <>
      {/* TOPBAR */}
      <div className="category-settings-topbar-dash">
        <div className="category-settings-left-dash">
          <div className="back-row-dash" onClick={() => navigate("/categories")}>
            <ArrowLeft size={16} />
            <span>Back to Categories</span>
          </div>

          <h2 className="dashboard-heading-dash" style={{ marginBottom: 0 }}>
            Category Settings: {formData.name}
          </h2>
        </div>

        <div className="category-settings-actions-dash">
          <button className="discard-btn-dash" onClick={handleDiscard}>
            Discard Changes
          </button>
          <button className="save-settings-btn-dash" onClick={handleSave}>
            Save Changes
          </button>
        </div>
      </div>

      {/* GRID */}
      <div className="category-settings-grid-dash">
        {/* LEFT SECTION */}
        <div className="category-settings-left-section-dash">
          {/* GENERAL INFO */}
          <div className="white-box-dash">
            <h3>General Information</h3>

            <div className="form-group-dash">
              <label>Category Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="form-group-dash">
              <label>Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
              ></textarea>
            </div>
          </div>

          {/* SERVICE TAGS */}
          <div className="white-box-dash">
            <div className="card-header-row-dash">
              <h3>Service Tags Mapping</h3>
              <div className="add-tag-input-dash">
                <input
                  type="text"
                  placeholder="Add new tag..."
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddTag()}
                />
                <button className="small-action-btn-dash" onClick={handleAddTag}>
                  <Plus size={14} />
                  Add Tag
                </button>
              </div>
            </div>

            <div className="service-tags-wrapper-dash">
              {tags.map((tag, index) => (
                <div className="service-tag-chip-dash" key={index}>
                  {tag}
                  <span onClick={() => handleRemoveTag(tag)}>
                    <X size={12} />
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* SUBCATEGORY */}
          <div className="white-box-dash">
            <div className="card-header-row-dash">
              <h3>Subcategories (8)</h3>
              <button className="small-action-btn-dash">
                Manage Subcategories
              </button>
            </div>

            <div className="subcategory-table-wrapper-dash">
              <table className="dashboard-table-dash">
                <thead>
                  <tr>
                    <th>NAME</th>
                    <th>VENDORS</th>
                    <th>STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {subcategoriesData.map((item) => (
                    <tr key={item.id}>
                      <td>{item.name}</td>
                      <td>{item.vendors}</td>
                      <td>
                        <span className="status-badge-dash active-status-dash">
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="category-settings-right-section-dash">
          {/* VISIBILITY */}
          <div className="white-box-dash">
            <h3>Visibility Settings</h3>

            <div className="form-group-dash">
              <label>Category Status</label>
              <select name="status" value={formData.status} onChange={handleChange}>
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>

            {/* TOGGLE */}
            <div className="featured-toggle-row-dash">
              <div>
                <h4>Featured Category</h4>
                <p>Show on the homepage grid</p>
              </div>
              <div 
                className={`toggle-switch-dash ${formData.featured ? 'active-toggle-dash' : ''}`}
                onClick={handleToggle}
              >
                <div className="toggle-circle-dash"></div>
              </div>
            </div>

            <div className="form-group-dash">
              <label>Display Order</label>
              <input
                type="number"
                name="displayOrder"
                value={formData.displayOrder}
                onChange={handleChange}
              />
              <span className="input-helper-text-dash">Lower numbers appear first</span>
            </div>
          </div>

          {/* ICON & MEDIA */}
          <div className="white-box-dash">
            <h3>Icon & Media</h3>

            <div className="form-group-dash">
              <label>Icon Name</label>
              <div className="icon-input-wrapper-dash">
                <div className="icon-preview-box-dash">
                  <Scissors size={16} />
                </div>
                <input
                  type="text"
                  name="iconName"
                  value={formData.iconName}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group-dash">
              <label>Cover Image (Optional)</label>
              <div className="upload-box-dash">
                <Upload size={24} />
                <h4>Click to upload image</h4>
                <p>PNG, JPG up to 2MB (800×600px)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CategorySettings;