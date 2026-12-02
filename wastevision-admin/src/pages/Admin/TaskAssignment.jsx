
import { useMemo, useState } from "react";
import "./TaskAssignment.css";

function TaskAssignmentManagement() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Task records will be loaded from the backend later.
  const tasks = [];

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        task.taskId?.toLowerCase().includes(searchText) ||
        task.complaintId?.toLowerCase().includes(searchText) ||
        task.collectorName?.toLowerCase().includes(searchText) ||
        task.zone?.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "All" || task.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [tasks, search, statusFilter]);

  return (
    <div className="task-page">

      {/* Header */}
      <div className="task-header">
        <div>
          <p className="task-eyebrow">OPERATIONS MANAGEMENT</p>
          <h1>Task Assignment</h1>
          <p className="task-subtitle">
            Assign waste collection tasks to collectors and monitor their progress.
          </p>
        </div>

        <div className="task-header-status">
          <span className="task-status-dot"></span>
          Assignment System
          <strong>Awaiting Backend</strong>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="task-stats">

        <div className="task-stat-card">
          <span>Total Tasks</span>
          <h2>0</h2>
          <p>All collection tasks</p>
        </div>

        <div className="task-stat-card">
          <span>Pending Tasks</span>
          <h2>0</h2>
          <p>Awaiting assignment</p>
        </div>

        <div className="task-stat-card">
          <span>Assigned Tasks</span>
          <h2>0</h2>
          <p>Allocated to collectors</p>
        </div>

        <div className="task-stat-card">
          <span>Completed Tasks</span>
          <h2>0</h2>
          <p>Successfully completed</p>
        </div>

      </div>

      {/* Assignment Workflow */}
      <div className="task-section">
        <div className="task-section-heading">
          <div>
            <h2>Assignment Workflow</h2>
            <p>How collection tasks will be assigned.</p>
          </div>
        </div>

        <div className="task-workflow">

          <div className="workflow-step">
            <div className="workflow-number">01</div>
            <h3>Review Complaint</h3>
            <p>Review verified citizen waste reports.</p>
          </div>

          <div className="workflow-arrow">→</div>

          <div className="workflow-step">
            <div className="workflow-number">02</div>
            <h3>Select Collector</h3>
            <p>Choose an available collection worker.</p>
          </div>

          <div className="workflow-arrow">→</div>

          <div className="workflow-step">
            <div className="workflow-number">03</div>
            <h3>Assign Vehicle</h3>
            <p>Allocate an appropriate collection vehicle.</p>
          </div>

          <div className="workflow-arrow">→</div>

          <div className="workflow-step">
            <div className="workflow-number">04</div>
            <h3>Track Progress</h3>
            <p>Monitor the task until completion.</p>
          </div>

        </div>
      </div>

      {/* Task Records */}
      <div className="task-section">

        <div className="task-section-heading">
          <div>
            <h2>Collection Task Records</h2>
            <p>Search and monitor assigned collection tasks.</p>
          </div>
        </div>

        <div className="task-filters">
          <input
            type="text"
            placeholder="Search task, complaint, collector or zone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Assigned">Assigned</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div className="task-table-wrapper">
          <table className="task-table">
            <thead>
              <tr>
                <th>Task ID</th>
                <th>Complaint ID</th>
                <th>Collector</th>
                <th>Vehicle ID</th>
                <th>Zone</th>
                <th>Priority</th>
                <th>Scheduled Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredTasks.length > 0 ? (
                filteredTasks.map((task) => (
                  <tr key={task.taskId}>
                    <td>{task.taskId}</td>
                    <td>{task.complaintId}</td>
                    <td>{task.collectorName}</td>
                    <td>{task.vehicleId}</td>
                    <td>{task.zone}</td>
                    <td>{task.priority}</td>
                    <td>{task.scheduledDate}</td>
                    <td>
                      <span className="task-record-status">
                        {task.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="task-empty-cell">
                    <div className="task-empty-icon">▤</div>
                    <h3>No Task Records Available</h3>
                    <p>
                      Collection tasks will appear here after backend
                      integration and task assignment.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>

      {/* Information */}
      <div className="task-information">
        <div className="task-information-icon">i</div>
        <div>
          <h3>Backend Integration Required</h3>
          <p>
            Actual task assignment requires verified complaint records,
            collector availability, vehicle information, administrator
            authorization and database connectivity. This page currently
            provides the frontend interface only.
          </p>
        </div>
      </div>

    </div>
  );
}

export default TaskAssignmentManagement;
