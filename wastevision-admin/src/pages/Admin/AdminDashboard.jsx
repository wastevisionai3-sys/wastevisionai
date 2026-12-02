
import "./AdminDashboard.css";

const metrics = [
  {
    title: "Total Complaints",
    icon: "▤",
    description: "Registered waste reports",
  },
  {
    title: "Pending Reports",
    icon: "◷",
    description: "Awaiting administrative review",
  },
  {
    title: "Connected Smart Bins",
    icon: "▥",
    description: "Connected sensor devices",
  },
  {
    title: "Active Collectors",
    icon: "♙",
    description: "Registered collection workforce",
  },
];

function AdminDashboard() {
  return (
    <div className="dashboard">

      <div className="dashboard-heading">
        <div>
          <span className="eyebrow">ADMINISTRATION / OVERVIEW</span>

          <h1>Dashboard Overview</h1>

          <p>
            Monitor waste reports, smart bins and collection operations.
          </p>
        </div>

        <div className="dashboard-date">
          WASTEVISION AI
        </div>
      </div>

      {/* STATISTICS */}

      <div className="stats-grid">

        {metrics.map((item) => (
          <div className="stat-card" key={item.title}>

            <div className="stat-top">
              <span>{item.title}</span>

              <div className="stat-icon">
                {item.icon}
              </div>
            </div>

            <h2>—</h2>

            <p>{item.description}</p>

            <div className="data-note">
              Awaiting database integration
            </div>

          </div>
        ))}

      </div>

      {/* DASHBOARD PANELS */}

      <div className="dashboard-content">

        <section className="dashboard-panel">

          <div className="panel-heading">

            <div>
              <h2>Recent Complaints</h2>
              <p>Latest citizen waste reports</p>
            </div>

            <span className="panel-label">
              DATA PENDING
            </span>

          </div>

          <div className="empty-state">

            <div className="empty-icon">▤</div>

            <h3>No complaint records loaded</h3>

            <p>
              Complaint records will appear here when the
              backend database is connected.
            </p>

          </div>

        </section>

        <section className="dashboard-panel">

          <div className="panel-heading">

            <div>
              <h2>Smart Bin Monitoring</h2>
              <p>Device connectivity and fill levels</p>
            </div>

          </div>

          <div className="empty-state">

            <div className="empty-icon">▥</div>

            <h3>No sensor data available</h3>

            <p>
              Real-time bin readings will appear here after
              the sensor devices are connected.
            </p>

          </div>

        </section>

      </div>

      <footer className="dashboard-footer">
        <span>WasteVision AI</span>
        <span>Smart Monitoring. Cleaner Cities.</span>
      </footer>

    </div>
  );
}

export default AdminDashboard;
