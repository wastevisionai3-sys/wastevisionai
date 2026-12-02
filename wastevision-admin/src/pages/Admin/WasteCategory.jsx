
import { useState } from "react";
import "./WasteCategory.css";

function WasteCategory() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  // Categories will be loaded from the backend later.
  const categories = [];

  const filteredCategories = categories.filter((category) => {
    const matchesSearch =
      category.name?.toLowerCase().includes(search.toLowerCase()) ||
      category.description?.toLowerCase().includes(search.toLowerCase());

    const matchesType =
      filter === "All" || category.type === filter;

    return matchesSearch && matchesType;
  });

  return (
    <div className="waste-category-page">
      <div className="waste-category-header">
        <div>
          <p className="waste-category-eyebrow">WASTE CLASSIFICATION</p>
          <h1>Waste Category Management</h1>
          <p className="waste-category-subtitle">
            Organize and manage waste classification categories.
          </p>
        </div>

        <div className="waste-category-preview">
          <span></span>
          Frontend Preview
        </div>
      </div>

      <div className="waste-category-stats">
        <div className="waste-category-stat">
          <div className="waste-category-icon">♻</div>
          <p>Total Categories</p>
          <h2>{categories.length}</h2>
          <span>Registered categories</span>
        </div>

        <div className="waste-category-stat">
          <div className="waste-category-icon">✓</div>
          <p>Active Categories</p>
          <h2>
            {categories.filter((c) => c.status === "Active").length}
          </h2>
          <span>Currently active</span>
        </div>

        <div className="waste-category-stat">
          <div className="waste-category-icon">◈</div>
          <p>Recyclable Categories</p>
          <h2>
            {categories.filter((c) => c.recyclable).length}
          </h2>
          <span>Marked recyclable</span>
        </div>
      </div>

      <section className="waste-category-section">
        <div className="waste-category-section-heading">
          <div>
            <h2>Waste Categories</h2>
            <p>View and search available waste classifications.</p>
          </div>

          <span className="waste-category-count">
            {filteredCategories.length} records
          </span>
        </div>

        <div className="waste-category-filters">
          <input
            type="text"
            placeholder="Search waste categories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All Types</option>
            <option value="Dry">Dry Waste</option>
            <option value="Wet">Wet Waste</option>
            <option value="Hazardous">Hazardous Waste</option>
            <option value="E-Waste">E-Waste</option>
          </select>
        </div>

        <div className="waste-category-table-wrapper">
          <table className="waste-category-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Description</th>
                <th>Waste Type</th>
                <th>Recyclable</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredCategories.length > 0 ? (
                filteredCategories.map((category) => (
                  <tr key={category.id}>
                    <td>{category.name}</td>
                    <td>{category.description}</td>
                    <td>{category.type}</td>
                    <td>{category.recyclable ? "Yes" : "No"}</td>
                    <td>{category.status}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="waste-category-empty-cell">
                    <div className="waste-category-empty">
                      <div className="waste-category-empty-icon">♻</div>
                      <h3>No waste categories found</h3>
                      <p>
                        Category records will appear here when
                        connected to the backend.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <div className="waste-category-information">
        <strong>Backend integration required:</strong> Adding, editing,
        deleting and storing waste categories are not connected yet.
      </div>
    </div>
  );
}

export default WasteCategory;
