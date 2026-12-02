
import { useState } from "react";
import "./ZoneManagement.css";

function ZoneManagement() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Zone data will be connected to the backend later.
  const zones = [];

  const filteredZones = zones.filter((zone) => {
    const matchesSearch =
      zone.name?.toLowerCase().includes(search.toLowerCase()) ||
      zone.zoneId?.toLowerCase().includes(search.toLowerCase()) ||
      zone.location?.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || zone.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="zone-page">
      <div className="zone-header">
        <div>
          <p className="zone-eyebrow">AREA MANAGEMENT</p>
          <h1>Collection Zone Management</h1>
          <p className="zone-subtitle">
            Manage waste collection areas and their assignments.
          </p>
        </div>

        <div className="zone-preview">
          <span className="zone-status-dot"></span>
          Frontend Preview
        </div>
      </div>

      <div className="zone-stats">
        <div className="zone-stat-card">
          <div className="zone-stat-icon">⌖</div>
          <p>Total Zones</p>
          <h2>{zones.length}</h2>
          <span>Registered collection areas</span>
        </div>

        <div className="zone-stat-card">
          <div className="zone-stat-icon">✓</div>
          <p>Active Zones</p>
          <h2>
            {zones.filter((zone) => zone.status === "Active").length}
          </h2>
          <span>Currently active areas</span>
        </div>

        <div className="zone-stat-card">
          <div className="zone-stat-icon">♙</div>
          <p>Assigned Collectors</p>
          <h2>
            {zones.reduce(
              (total, zone) => total + (zone.collectorCount || 0),
              0
            )}
          </h2>
          <span>Collector assignments</span>
        </div>
      </div>

      <section className="zone-section">
        <div className="zone-section-heading">
          <div>
            <h2>Collection Zone Directory</h2>
            <p>View and search registered waste collection zones.</p>
          </div>

          <span className="zone-count">
            {filteredZones.length} records
          </span>
        </div>

        <div className="zone-filters">
          <div className="zone-search">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search zone, ID or location..."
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

        <div className="zone-table-wrapper">
          <table className="zone-table">
            <thead>
              <tr>
                <th>Zone ID</th>
                <th>Zone Name</th>
                <th>Location</th>
                <th>Collectors</th>
                <th>Bins</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredZones.length > 0 ? (
                filteredZones.map((zone) => (
                  <tr key={zone.id}>
                    <td>{zone.zoneId}</td>
                    <td>{zone.name}</td>
                    <td>{zone.location}</td>
                    <td>{zone.collectorCount ?? "—"}</td>
                    <td>{zone.binCount ?? "—"}</td>
                    <td>
                      <span
                        className={`zone-record-status ${
                          zone.status === "Active"
                            ? "active"
                            : "inactive"
                        }`}
                      >
                        {zone.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="zone-empty-cell">
                    <div className="zone-empty">
                      <div className="zone-empty-icon">⌖</div>
                      <h3>No collection zones found</h3>
                      <p>
                        Collection zone information will appear here
                        after backend integration.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <div className="zone-information">
        <strong>Backend integration required:</strong> Zone creation,
        collector assignment, bin mapping and geographic boundaries
        are not connected yet.
      </div>
    </div>
  );
}

export default ZoneManagement;
