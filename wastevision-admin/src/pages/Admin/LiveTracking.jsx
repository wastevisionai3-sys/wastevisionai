
import { useMemo, useState } from "react";
import "./LiveTracking.css";

function LiveTracking() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Real GPS records will come from the backend/API.
  const collectors = [];

  const filteredCollectors = useMemo(() => {
    return collectors.filter((collector) => {
      const matchesSearch =
        collector.name?.toLowerCase().includes(search.toLowerCase()) ||
        collector.employeeId?.toLowerCase().includes(search.toLowerCase()) ||
        collector.vehicleId?.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || collector.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [collectors, search, statusFilter]);

  return (
    <div className="tracking-page">
      <div className="tracking-header">
        <div>
          <p className="tracking-eyebrow">LOCATION MONITORING</p>
          <h1>Live GPS Tracking</h1>
          <p className="tracking-subtitle">
            Monitor collection teams, vehicle locations and collection routes.
          </p>
        </div>

        <div className="tracking-live-status">
          <span className="status-dot"></span>
          GPS CONNECTION
          <strong>Not Connected</strong>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="tracking-stats">
        <div className="tracking-stat-card">
          <span className="stat-label">Total Collectors</span>
          <h2>0</h2>
          <p>Registered collectors</p>
        </div>

        <div className="tracking-stat-card">
          <span className="stat-label">Currently Tracking</span>
          <h2>0</h2>
          <p>Active GPS connections</p>
        </div>

        <div className="tracking-stat-card">
          <span className="stat-label">Active Routes</span>
          <h2>0</h2>
          <p>Ongoing collection routes</p>
        </div>

        <div className="tracking-stat-card">
          <span className="stat-label">Location Alerts</span>
          <h2>0</h2>
          <p>GPS-related alerts</p>
        </div>
      </div>

      {/* Map Section */}
      <div className="tracking-section">
        <div className="section-heading">
          <div>
            <h2>Collector Location Map</h2>
            <p>Live positions will appear here when GPS is connected.</p>
          </div>

          <span className="map-status">GPS unavailable</span>
        </div>

        <div className="tracking-map">
          <div className="map-grid"></div>

          <div className="map-empty-state">
            <div className="map-pin-icon">⌖</div>
            <h3>Map Waiting for GPS Data</h3>
            <p>
              Collector locations and collection routes will be displayed
              here after connecting the GPS service.
            </p>
            <span className="map-connection-label">
              NO LOCATION DATA RECEIVED
            </span>
          </div>

          <div className="map-footer">
            <span>Map status: Not connected</span>
            <span>Last update: Not available</span>
          </div>
        </div>
      </div>

      {/* Collector Tracking Table */}
      <div className="tracking-section collector-tracking-section">
        <div className="section-heading">
          <div>
            <h2>Collector Tracking Details</h2>
            <p>View collector location and movement information.</p>
          </div>
        </div>

        <div className="tracking-filters">
          <input
            type="text"
            placeholder="Search collector, employee ID or vehicle..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Tracking">Tracking</option>
            <option value="Offline">Offline</option>
          </select>
        </div>

        <div className="tracking-table-wrapper">
          <table className="tracking-table">
            <thead>
              <tr>
                <th>Employee ID</th>
                <th>Collector Name</th>
                <th>Vehicle ID</th>
                <th>Current Location</th>
                <th>GPS Status</th>
                <th>Last Updated</th>
              </tr>
            </thead>

            <tbody>
              {filteredCollectors.length > 0 ? (
                filteredCollectors.map((collector) => (
                  <tr key={collector.employeeId}>
                    <td>{collector.employeeId}</td>
                    <td>{collector.name}</td>
                    <td>{collector.vehicleId}</td>
                    <td>{collector.location || "Unavailable"}</td>
                    <td>
                      <span
                        className={`gps-status ${collector.status?.toLowerCase()}`}
                      >
                        {collector.status}
                      </span>
                    </td>
                    <td>{collector.lastUpdated || "Unavailable"}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="tracking-empty-cell">
                    <div className="tracking-empty-icon">⌖</div>
                    <strong>No GPS records available</strong>
                    <p>
                      Collector tracking information will appear here after
                      GPS integration.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Integration Information */}
      <div className="tracking-note">
        <div className="note-icon">i</div>
        <div>
          <h3>GPS Integration Required</h3>
          <p>
            This page is currently the tracking interface. Live tracking
            requires collector location devices or a mobile GPS service,
            backend APIs and a map provider. No live locations are being
            received yet.
          </p>
        </div>
      </div>
    </div>
  );
}

export default LiveTracking;
