import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaAngleRight, FaAngleDown, FaBug, FaCheckSquare } from "react-icons/fa";
import "./SprintTaskList.css";

const statusOptions = ["To Do", "In Progress", "Done"];
const statusColors = {
  "To Do": "#adb5bd",
  "In Progress": "#228be6",
  Done: "#51cf66",
};
const taskIcon = <FaCheckSquare className="text-warning me-1" />;

function StatusDot({ status }) {
  return (
    <span
      className="status-dot"
      style={{ backgroundColor: statusColors[status] || "#ccc" }}
      aria-label={`Status: ${status}`}
      role="img"
    />
  );
}

function SprintTaskList({ boardData, onCreateBug, onIssueClick, onUpdateStatus = () => {} }) {
  const [expanded, setExpanded] = useState({});
  const navigate = useNavigate();

  const bugIds = boardData.columnOrder.flatMap((col) => boardData.columns[col].issueIds);

  const toggleExpanded = (bugId) => {
    setExpanded((prev) => ({ ...prev, [bugId]: !prev[bugId] }));
  };

  const handleStatusChange = (id, parentBugId, newStatus, isTask) => {
    onUpdateStatus(id, parentBugId, newStatus, isTask);
  };

  return (
    <section className="sprint-task-section">
      <div className="sprint-task-header">
        <h3 className="fw-bold mb-0">Sprint Tasks</h3>
        <button className="btn btn-outline-primary" onClick={onCreateBug}>
          + Create Bug
        </button>
      </div>

      <div className="table-responsive">
        <table className="sprint-task-table">
          <thead>
            <tr>
              <th style={{ width: 38 }}></th>
              <th style={{ width: 92 }}>Type</th>
              <th style={{ width: 120 }}>ID</th>
              <th>Title / Task</th>
              <th style={{ width: 150 }}>Assignee</th>
              <th style={{ width: 120 }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {bugIds.length === 0 && (
              <tr>
                <td colSpan={6} className="text-muted text-center">
                  No bugs for this project!
                </td>
              </tr>
            )}
            {bugIds.map((id) => {
              const bug = boardData.issues[id];
              const isOpen = !!expanded[bug.id];
              return (
                <React.Fragment key={bug.id}>
                  {/* Bug summary row */}
                  <tr
                    className="bg-light"
                    style={{ cursor: "pointer", fontWeight: 500 }}
                    onClick={() => toggleExpanded(bug.id)}
                    aria-expanded={isOpen}
                    aria-controls={`bug-tasks-${bug.id}`}
                  >
                    <td
                      className="text-secondary"
                      aria-label={isOpen ? "Collapse" : "Expand"}
                    >
                      {isOpen ? (
                        <FaAngleDown style={{ fontSize: 18 }} />
                      ) : (
                        <FaAngleRight style={{ fontSize: 18 }} />
                      )}
                    </td>
                    <td style={{ color: "#c92a2a" }}>
                      <FaBug className="me-2" />
                      Bug
                    </td>
                    <td>{bug.id}</td>
                    <td>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/bug/${bug.id}`);
                        }}
                        className="bug-title-button"
                      >
                        {bug.title}
                      </button>
                    </td>
                    <td>{bug.createdBy}</td>
                    <td>
                      <div className="status-cell">
                        <StatusDot status={bug.status} />
                        <select
                          aria-label={`Change status of bug ${bug.title}`}
                          value={bug.status}
                          onChange={(e) => {
                            e.stopPropagation();
                            handleStatusChange(bug.id, null, e.target.value, false);
                          }}
                          className="form-select form-select-sm dropdown-status"
                        >
                          {statusOptions.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                      </div>
                    </td>
                  </tr>

                  {/* Bug sub-tasks */}
                  {isOpen &&
                    bug.tasks &&
                    bug.tasks.map((task) => (
                      <tr
                        key={task.id}
                        className="bg-white"
                        style={{ borderTop: "1px solid #e9ecef" }}
                      >
                        <td></td>
                        <td>
                          {taskIcon}
                          {task.type}
                        </td>
                        <td>{task.id}</td>
                        <td>
                          <span className="fw-normal text-secondary">
                            {task.type === "Dev" ? "Development" : "QA"}
                          </span>
                        </td>
                        <td>{task.assignee}</td>
                        <td>
                          <div className="status-cell">
                            <StatusDot status={task.status} />
                            <select
                              aria-label={`Change status of task ${task.type} ${task.id}`}
                              value={task.status}
                              onChange={(e) => {
                                e.stopPropagation();
                                handleStatusChange(task.id, bug.id, e.target.value, true);
                              }}
                              className="form-select form-select-sm dropdown-status"
                            >
                              {statusOptions.map((status) => (
                                <option key={status} value={status}>
                                  {status}
                                </option>
                              ))}
                            </select>
                          </div>
                        </td>
                      </tr>
                    ))}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default SprintTaskList;
