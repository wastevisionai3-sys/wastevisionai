
import { useState } from "react";
import "./CitizenManagement.css";

function CitizenManagement() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Real citizen data will come from the backend.
  const citizens = [];

  const filteredCitizens = citizens.filter((citizen) => {
    const matchesSearch =
      citizen.name?.toLowerCase().includes(search.toLowerCase()) ||
      citizen.email?.toLowerCase().includes(search.toLowerCase()) ||
      citizen.phone?.includes(search);

    const matchesStatus =
      statusFilter === "All" || citizen.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="citizen-page">
      <div className="citizen-header">
        <div>
          <p className="citizen-eyebrow">COMMUNITY MANAGEMENT</p>
          <h1>Citizen Management</h1>
          <p className="citizen-subtitle">
            View and manage citizens registered on WasteVision AI.
          </p>
        </div>

        <span className="citizen-preview-label">
          <span className="citizen-status-dot"></span>
          Frontend Preview
        </span>
      </div>

      <div className="citizen-stats">
        <div className="citizen-stat-card">
          <div className="citizen-stat-icon">♙</div>
          <p>Total Citizens</p>
          <h2>{citizens.length}</h2>
          <span>Registered accounts</span>
        </div>

        <div className="citizen-stat-card">
          <div className="citizen-stat-icon">✓</div>
          <p>Active Citizens</p>
          <h2>
            {citizens.filter((c) => c.status === "Active").length}
          </h2>
          <span>Active accounts</span>
        </div>

        <div className="citizen-stat-card">
          <div className="citizen-stat-icon">◷</div>
          <p>Inactive Citizens</p>
          <h2>
            {citizens.filter((c) => c.status === "Inactive").length}
          </h2>
          <span>Inactive accounts</span>
        </div>
      </div>

      <section className="citizen-section">
        <div className="citizen-section-heading">
          <div>
            <h2>Citizen Directory</h2>
            <p>Search and view registered citizen accounts.</p>
          </div>

          <span className="citizen-count">
            {filteredCitizens.length} records
          </span>
        </div>

        <div className="citizen-filters">
          <div className="citizen-search">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search by name, email or phone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <div className="citizen-table-wrapper">
          <table className="citizen-table">
            <thead>
              <tr>
                <th>Citizen</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Registration Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredCitizens.length > 0 ? (
                filteredCitizens.map((citizen) => (
                  <tr key={citizen.id}>
                    <td>{citizen.name}</td>
                    <td>{citizen.email}</td>
                    <td>{citizen.phone}</td>
                    <td>{citizen.registrationDate}</td>
                    <td>
                      <span
                        className={`citizen-record-status ${
                          citizen.status === "Active"
                            ? "active"
                            : "inactive"
                        }`}
                      >
                        {citizen.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="citizen-empty-cell">
                    <div className="citizen-empty">
                      <div className="citizen-empty-icon">♙</div>
                      <h3>No citizen records found</h3>
                      <p>
                        Citizen information will appear here when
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

      <div className="citizen-information">
        <strong>Backend integration required:</strong> Citizen registration,
        account management and live account information are not connected yet.
      </div>
    </div>
  );
}

export default CitizenManagement;
