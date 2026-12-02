
import { useMemo, useState } from "react";
import "./CollectorManagement.css";

const filterOptions = [
  "All Collectors",
  "Available",
  "On Duty",
  "Unavailable",
  "Inactive",
];

function CollectorManagement() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All Collectors");

  // Real collector records will come from the backend.
  const collectors = [];

  const filteredCollectors = useMemo(() => {
    return collectors.filter((collector) => {
      const searchText = [
        collector.employeeId,
        collector.name,
        collector.phone,
        collector.zone,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchText.includes(search.toLowerCase());

      const matchesFilter =
        filter === "All Collectors" ||
        collector.availability === filter;

      return matchesSearch && matchesFilter;
    });
  }, [collectors, search, filter]);

  const availableCount = collectors.filter(
    (collector) => collector.availability === "Available"
  ).length;

  const dutyCount = collectors.filter(
    (collector) => collector.availability === "On Duty"
  ).length;

  const inactiveCount = collectors.filter(
    (collector) => collector.availability === "Inactive"
  ).length;

  return (
    <div className="collectors-page">

      {/* PAGE HEADER */}

      <div className="collectors-heading">
        <div>
          <span className="eyebrow">
            ADMINISTRATION / COLLECTORS
          </span>

          <h1>Collector Management</h1>

          <p>
            Manage collection workforce, employee details,
            assigned zones and operational availability.
          </p>
        </div>

        <div className="collector-total">
          <span>REGISTERED COLLECTORS</span>
          <strong>{collectors.length}</strong>
        </div>
      </div>

      {/* SUMMARY CARDS */}

      <section className="collector-stats">

        <div className="collector-stat-card">
          <div className="collector-stat-top">
            <span>Total Collectors</span>
            <div className="collector-stat-icon">♙</div>
          </div>

          <h2>{collectors.length}</h2>
          <p>Registered workforce</p>
        </div>

        <div className="collector-stat-card">
          <div className="collector-stat-top">
            <span>Available</span>
            <div className="collector-stat-icon">✓</div>
          </div>

          <h2>{availableCount}</h2>
          <p>Ready for assignments</p>
        </div>

        <div className="collector-stat-card">
          <div className="collector-stat-top">
            <span>On Duty</span>
            <div className="collector-stat-icon">◷</div>
          </div>

          <h2>{dutyCount}</h2>
          <p>Currently assigned to work</p>
        </div>

        <div className="collector-stat-card">
          <div className="collector-stat-top">
            <span>Inactive</span>
            <div className="collector-stat-icon">○</div>
          </div>

          <h2>{inactiveCount}</h2>
          <p>Inactive employee accounts</p>
        </div>

      </section>

      {/* WORKFORCE INFORMATION */}

      <section className="collector-info-panel">

        <div className="collector-section-heading">
          <div>
            <h2>Workforce Overview</h2>
            <p>Information maintained for collection operations</p>
          </div>

          <span className="collector-config-label">
            MANAGEMENT MODULE
          </span>
        </div>

        <div className="collector-info-grid">

          <div className="collector-info-item">
            <span className="info-number">01</span>
            <div>
              <h3>Employee Profiles</h3>
              <p>
                Unique employee IDs, names and verified
                contact information.
              </p>
            </div>
          </div>

          <div className="collector-info-item">
            <span className="info-number">02</span>
            <div>
              <h3>Zone Allocation</h3>
              <p>
                Collection areas and geographical
                responsibility assignments.
              </p>
            </div>
          </div>

          <div className="collector-info-item">
            <span className="info-number">03</span>
            <div>
              <h3>Vehicle Assignment</h3>
              <p>
                Vehicle identification and assigned
                collection resources.
              </p>
            </div>
          </div>

          <div className="collector-info-item">
            <span className="info-number">04</span>
            <div>
              <h3>Duty Monitoring</h3>
              <p>
                Availability, active duty and
                employment status.
              </p>
            </div>
          </div>

        </div>

      </section>

      {/* COLLECTOR TABLE */}

      <section className="collector-table-panel">

        <div className="collector-section-heading">
          <div>
            <h2>Registered Collectors</h2>
            <p>
              Employee directory and operational details
            </p>
          </div>
        </div>

        <div className="collector-toolbar">

          <div className="collector-search">
            <span aria-hidden="true">⌕</span>

            <input
              type="search"
              placeholder="Search by employee ID, name or zone"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search collectors"
            />
          </div>

          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            aria-label="Filter collectors by availability"
          >
            {filterOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>

        </div>

        <div className="collector-table-wrapper">

          <table className="collector-table">

            <thead>
              <tr>
                <th>EMPLOYEE ID</th>
                <th>COLLECTOR NAME</th>
                <th>CONTACT</th>
                <th>ASSIGNED ZONE</th>
                <th>VEHICLE ID</th>
                <th>AVAILABILITY</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>

              {filteredCollectors.length > 0 ? (
                filteredCollectors.map((collector) => (
                  <tr key={collector.id}>
                    <td>{collector.employeeId}</td>
                    <td>{collector.name}</td>
                    <td>{collector.phone}</td>
                    <td>{collector.zone}</td>
                    <td>{collector.vehicleId || "Not assigned"}</td>
                    <td>{collector.availability}</td>
                    <td>
                      <button
                        className="collector-view-button"
                        onClick={() =>
                          console.info(
                            "View collector:",
                            collector.id
                          )
                        }
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7">
                    <div className="collector-empty-state">

                      <div className="collector-empty-icon">
                        ♙
                      </div>

                      <h3>No collector records found</h3>

                      <p>
                        {search || filter !== "All Collectors"
                          ? "No matching collectors. Try changing your search or filter."
                          : "Registered employee profiles will appear here after backend integration."}
                      </p>

                    </div>
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

        <div className="collector-table-footer">
          <span>
            Showing {filteredCollectors.length} of {collectors.length} records
          </span>

          <span>
            Employee database not connected
          </span>
        </div>

      </section>

    </div>
  );
}

export default CollectorManagement;
