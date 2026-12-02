
import { useState } from "react";
import "./ReportsAnalytics.css";

function ReportsAnalytics() {
  const [period, setPeriod] = useState("Monthly");

  const reportSections = [
    {
      title: "Waste Collection",
      description: "Review collected waste and collection completion.",
      icon: "♻",
    },
    {
      title: "Citizen Complaints",
      description: "Review submitted, verified and resolved complaints.",
      icon: "▤",
    },
    {
      title: "Smart Bin Monitoring",
      description: "Review bin capacity alerts and fill-level history.",
      icon: "▣",
    },
    {
      title: "Collector Performance",
      description: "Review assigned and completed collection tasks.",
      icon: "♙",
    },
  ];

  return (
    <div className="reports-page">
      <div className="reports-header">
        <div>
          <p className="reports-eyebrow">DATA & PERFORMANCE</p>
          <h1>Reports & Analytics</h1>
          <p className="reports-subtitle">
            Review waste management activity and operational performance.
          </p>
        </div>

        <div className="reports-period">
          <label htmlFor="report-period">Report Period</label>
          <select
            id="report-period"
            value={period}
            onChange={(event) => setPeriod(event.target.value)}
          >
            <option value="Weekly">Weekly</option>
            <option value="Monthly">Monthly</option>
            <option value="Quarterly">Quarterly</option>
            <option value="Yearly">Yearly</option>
          </select>
        </div>
      </div>

      <div className="reports-notice">
        <span className="reports-notice-icon">i</span>
        <div>
          <strong>Analytics data is not connected yet</strong>
          <p>
            Reports will be calculated from verified complaint, smart-bin,
            collector and task records after database integration.
          </p>
        </div>
      </div>

      <div className="reports-summary-grid">
        <div className="reports-summary-card">
          <span>Total Complaints</span>
          <h2>—</h2>
          <p>For selected {period.toLowerCase()} period</p>
        </div>

        <div className="reports-summary-card">
          <span>Waste Collected</span>
          <h2>—</h2>
          <p>Recorded collection quantity</p>
        </div>

        <div className="reports-summary-card">
          <span>Tasks Completed</span>
          <h2>—</h2>
          <p>Verified completed tasks</p>
        </div>

        <div className="reports-summary-card">
          <span>Bin Alerts</span>
          <h2>—</h2>
          <p>Recorded fill-level alerts</p>
        </div>
      </div>

      <div className="reports-content-grid">
        <section className="reports-panel">
          <div className="reports-panel-heading">
            <div>
              <h2>Waste Collection Trend</h2>
              <p>Collection quantity over the selected period</p>
            </div>
            <span className="reports-panel-tag">{period}</span>
          </div>

          <div className="reports-chart-placeholder">
            <div className="reports-chart-lines">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div className="reports-chart-empty">
              <span className="reports-chart-icon">▥</span>
              <strong>No collection data available</strong>
              <p>
                The chart will appear when verified collection records
                are available.
              </p>
            </div>
          </div>
        </section>

        <section className="reports-panel">
          <div className="reports-panel-heading">
            <div>
              <h2>Complaint Overview</h2>
              <p>Complaint status distribution</p>
            </div>
            <span className="reports-panel-tag">{period}</span>
          </div>

          <div className="reports-donut-area">
            <div className="reports-donut">
              <div className="reports-donut-center">
                <strong>—</strong>
                <span>Records</span>
              </div>
            </div>
            <div className="reports-legend">
              <span><i className="legend-dot pending"></i>Pending</span>
              <span><i className="legend-dot verified"></i>Verified</span>
              <span><i className="legend-dot resolved"></i>Resolved</span>
            </div>
          </div>
          <p className="reports-chart-footnote">
            Complaint statistics will appear after complaint data is connected.
          </p>
        </section>
      </div>

      <section className="reports-panel report-types-panel">
        <div className="reports-panel-heading">
          <div>
            <h2>Available Report Categories</h2>
            <p>Data that will be included in the analytics dashboard.</p>
          </div>
        </div>

        <div className="report-category-grid">
          {reportSections.map((section) => (
            <div className="report-category-card" key={section.title}>
              <div className="report-category-icon">{section.icon}</div>
              <div>
                <h3>{section.title}</h3>
                <p>{section.description}</p>
                <span>Awaiting data integration</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="reports-panel report-table-panel">
        <div className="reports-panel-heading">
          <div>
            <h2>Report History</h2>
            <p>Previously generated reports will be listed here.</p>
          </div>
        </div>

        <div className="report-history-empty">
          <span>▤</span>
          <strong>No reports generated yet</strong>
          <p>
            Report history will be available after report generation
            and database storage are implemented.
          </p>
        </div>
      </section>
    </div>
  );
}

export default ReportsAnalytics;
