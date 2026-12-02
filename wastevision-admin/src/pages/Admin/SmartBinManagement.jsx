
import { useMemo, useState } from "react";
import "./SmartBinManagement.css";

const filterOptions = ["All Bins", "Connected", "Disconnected", "Maintenance"];

function SmartBinManagement() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All Bins");

  // No sample bins. Real devices will load from the backend API.
  const bins = [];

  const filteredBins = useMemo(() => {
    return bins.filter((bin) => {
      const matchesSearch = [
        bin.binId,
        bin.location,
        bin.area,
      ]
        .filter(Boolean)
        .some((value) =>
          value.toLowerCase().includes(search.toLowerCase())
        );

      const matchesFilter =
        filter === "All Bins" || bin.connectionStatus === filter;

      return matchesSearch && matchesFilter;
    });
  }, [bins, search, filter]);

  return (
    <div className="smart-bins-page">

      <div className="smart-bins-heading">
        <div>
          <span className="eyebrow">ADMINISTRATION / SMART BINS</span>
          <h1>Smart Bin Management</h1>
          <p>
            Monitor registered waste bins, sensor connectivity and fill levels.
          </p>
        </div>

        <div className="bin-total-card">
          <span>REGISTERED DEVICES</span>
          <strong>{bins.length}</strong>
        </div>
      </div>

      <section className="bin-metrics">
        <div className="bin-metric-card">
          <span>Total Registered Bins</span>
          <strong>{bins.length}</strong>
          <small>Devices in the system</small>
        </div>

        <div className="bin-metric-card">
          <span>Connected Devices</span>
          <strong>
            {bins.filter((bin) => bin.connectionStatus === "Connected").length}
          </strong>
          <small>Communicating with server</small>
        </div>

        <div className="bin-metric-card">
          <span>Critical Fill Alerts</span>
          <strong>
            {bins.filter((bin) => Number(bin.fillLevel) >= 80).length}
          </strong>
          <small>Fill level at or above 80%</small>
        </div>

        <div className="bin-metric-card">
          <span>Maintenance Required</span>
          <strong>
            {bins.filter((bin) => bin.connectionStatus === "Maintenance").length}
          </strong>
          <small>Devices needing attention</small>
        </div>
      </section>

      <section className="bin-threshold-panel">
        <div className="bin-section-heading">
          <div>
            <h2>Fill-Level Alert Configuration</h2>
            <p>System alert thresholds for smart waste bins</p>
          </div>
          <span className="configuration-label">PROJECT RULES</span>
        </div>

        <div className="threshold-list">
          <div className="threshold-item">
            <span className="threshold-marker threshold-low"></span>
            <div>
              <strong>20% — Initial Alert</strong>
              <p>Bin has reached the first monitoring threshold.</p>
            </div>
          </div>

          <div className="threshold-item">
            <span className="threshold-marker threshold-medium"></span>
            <div>
              <strong>50% — Medium Alert</strong>
              <p>Bin has reached the medium fill threshold.</p>
            </div>
          </div>

          <div className="threshold-item">
            <span className="threshold-marker threshold-high"></span>
            <div>
              <strong>80% — Critical Alert</strong>
              <p>Collection notification should be triggered.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bin-table-panel">
        <div className="bin-section-heading">
          <div>
            <h2>Registered Smart Bins</h2>
            <p>Device inventory and current monitoring information</p>
          </div>
        </div>

        <div className="bin-toolbar">
          <div className="bin-search">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              placeholder="Search by Bin ID or location"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search smart bins"
            />
          </div>

          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            aria-label="Filter smart bins"
          >
            {filterOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="bin-table-wrapper">
          <table className="bin-table">
            <thead>
              <tr>
                <th>BIN ID</th>
                <th>LOCATION</th>
                <th>FILL LEVEL</th>
                <th>DEVICE STATUS</th>
                <th>LAST UPDATED</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {filteredBins.length > 0 ? (
                filteredBins.map((bin) => (
                  <tr key={bin.id}>
                    <td>{bin.binId}</td>
                    <td>{bin.location}</td>
                    <td>{bin.fillLevel}%</td>
                    <td>{bin.connectionStatus}</td>
                    <td>{bin.lastUpdated}</td>
                    <td>
                      <button
                        className="bin-view-button"
                        onClick={() =>
                          console.info("View smart bin:", bin.id)
                        }
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6">
                    <div className="bin-empty-state">
                      <div className="bin-empty-icon">▥</div>
                      <h3>No smart bins registered</h3>
                      <p>
                        Registered devices and sensor readings will appear
                        here after device registration and backend integration.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="bin-table-footer">
          <span>
            Showing {filteredBins.length} of {bins.length} devices
          </span>
          <span>Sensor connection not configured</span>
        </div>
      </section>

    </div>
  );
}

export default SmartBinManagement;
