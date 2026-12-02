
import { useMemo, useState } from "react";
import "./ComplaintManagement.css";

// Real complaint records will come from the backend API.
const complaints = [];

const statusOptions = [
  "All Statuses",
  "Pending",
  "Under Review",
  "Approved",
  "Assigned",
  "Resolved",
  "Rejected",
];

function ComplaintManagement() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All Statuses");
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  const filteredComplaints = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    return complaints.filter((complaint) => {
      const searchableFields = [
        complaint.complaintId,
        complaint.citizenName,
        complaint.area,
        complaint.wasteType,
      ];

      const matchesSearch =
        !searchText ||
        searchableFields.some((value) =>
          String(value ?? "").toLowerCase().includes(searchText)
        );

      const matchesStatus =
        status === "All Statuses" || complaint.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [search, status]);

  const pendingCount = complaints.filter(
    (item) => item.status === "Pending"
  ).length;

  const approvedCount = complaints.filter(
    (item) => item.status === "Approved"
  ).length;

  const resolvedCount = complaints.filter(
    (item) => item.status === "Resolved"
  ).length;

  function clearFilters() {
    setSearch("");
    setStatus("All Statuses");
  }

  function closeDetails() {
    setSelectedComplaint(null);
  }

  return (
    <div className="complaints-page">

      {/* PAGE HEADER */}
      <div className="complaints-heading">
        <div>
          <span className="eyebrow">
            ADMINISTRATION / COMPLAINTS
          </span>

          <h1>Complaint Management</h1>

          <p>
            Review citizen reports, verify waste incidents and manage
            collection requests.
          </p>
        </div>

        <div className="complaints-count">
          <span className="count-label">TOTAL RECORDS</span>
          <strong>{complaints.length}</strong>
        </div>
      </div>

      {/* SUMMARY CARDS */}
      <section className="complaint-summary">

        <div>
          <span className="summary-label">All complaints</span>
          <strong>{complaints.length}</strong>
        </div>

        <div>
          <span className="summary-label">Pending review</span>
          <strong>{pendingCount}</strong>
        </div>

        <div>
          <span className="summary-label">Approved</span>
          <strong>{approvedCount}</strong>
        </div>

        <div>
          <span className="summary-label">Resolved</span>
          <strong>{resolvedCount}</strong>
        </div>

      </section>

      {/* COMPLAINT TABLE */}
      <section className="complaint-table-panel">

        <div className="complaint-panel-heading">
          <div>
            <h2>Citizen Waste Reports</h2>
            <p>Search and filter submitted complaints</p>
          </div>
        </div>

        {/* SEARCH AND FILTER */}
        <div className="complaint-toolbar">

          <div className="complaint-search">
            <span aria-hidden="true">⌕</span>

            <input
              type="search"
              placeholder="Search by complaint ID, citizen or area"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search complaints"
            />
          </div>

          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            aria-label="Filter by complaint status"
          >
            {statusOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>

          {(search || status !== "All Statuses") && (
            <button
              type="button"
              className="clear-complaint-filters"
              onClick={clearFilters}
            >
              Clear Filters ×
            </button>
          )}

        </div>

        {/* TABLE */}
        <div className="complaint-table-wrapper">

          <table className="complaint-table">

            <thead>
              <tr>
                <th>COMPLAINT ID</th>
                <th>CITIZEN</th>
                <th>LOCATION</th>
                <th>WASTE TYPE</th>
                <th>AI SEVERITY</th>
                <th>SUBMITTED</th>
                <th>STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>

              {filteredComplaints.length > 0 ? (
                filteredComplaints.map((complaint) => (
                  <tr key={complaint.id}>
                    <td>{complaint.complaintId || "—"}</td>
                    <td>{complaint.citizenName || "—"}</td>
                    <td>{complaint.area || "—"}</td>
                    <td>{complaint.wasteType || "—"}</td>
                    <td>{complaint.aiSeverity || "—"}</td>
                    <td>{complaint.submittedAt || "—"}</td>
                    <td>{complaint.status || "—"}</td>

                    <td>
                      <button
                        type="button"
                        className="view-complaint-button"
                        onClick={() => setSelectedComplaint(complaint)}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8">

                    <div className="complaint-empty-state">
                      <div className="complaint-empty-icon">▤</div>

                      <h3>
                        {search || status !== "All Statuses"
                          ? "No matching complaints"
                          : "No complaint records found"}
                      </h3>

                      <p>
                        {search || status !== "All Statuses"
                          ? "Try changing your search or status filter."
                          : "Submitted citizen reports will appear here after the complaint API and database are connected."}
                      </p>

                      {(search || status !== "All Statuses") && (
                        <button
                          type="button"
                          className="clear-complaint-filters"
                          onClick={clearFilters}
                        >
                          Clear Filters
                        </button>
                      )}
                    </div>

                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

        {/* TABLE FOOTER */}
        <div className="complaint-table-footer">
          <span>
            Showing {filteredComplaints.length} of {complaints.length} records
          </span>

          <span>
            Complaint records are not connected yet
          </span>
        </div>

      </section>

      {/* COMPLAINT DETAILS POPUP */}
      {selectedComplaint && (
        <div
          className="complaint-modal-overlay"
          onClick={closeDetails}
        >
          <section
            className="complaint-details-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="complaint-modal-title"
            onClick={(event) => event.stopPropagation()}
          >

            <div className="complaint-modal-header">
              <div>
                <span className="eyebrow">
                  COMPLAINT DETAILS
                </span>

                <h2 id="complaint-modal-title">
                  {selectedComplaint.complaintId || "Complaint"}
                </h2>
              </div>

              <button
                type="button"
                className="complaint-modal-close"
                onClick={closeDetails}
                aria-label="Close complaint details"
              >
                ×
              </button>
            </div>

            <div className="complaint-details-grid">

              <div>
                <span>Citizen Name</span>
                <strong>{selectedComplaint.citizenName || "—"}</strong>
              </div>

              <div>
                <span>Location</span>
                <strong>{selectedComplaint.area || "—"}</strong>
              </div>

              <div>
                <span>Waste Type</span>
                <strong>{selectedComplaint.wasteType || "—"}</strong>
              </div>

              <div>
                <span>AI Severity</span>
                <strong>{selectedComplaint.aiSeverity || "—"}</strong>
              </div>

              <div>
                <span>Submitted Date</span>
                <strong>{selectedComplaint.submittedAt || "—"}</strong>
              </div>

              <div>
                <span>Current Status</span>
                <strong>{selectedComplaint.status || "—"}</strong>
              </div>

              <div className="complaint-detail-full">
                <span>Description</span>
                <strong>
                  {selectedComplaint.description || "No description provided."}
                </strong>
              </div>

            </div>

            <div className="complaint-modal-footer">
              <button
                type="button"
                onClick={closeDetails}
              >
                Close
              </button>
            </div>

          </section>
        </div>
      )}

    </div>
  );
}

export default ComplaintManagement;
