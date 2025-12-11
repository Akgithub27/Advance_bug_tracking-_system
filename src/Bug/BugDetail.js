import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../Layout/Header";
import Sidebar from "../Layout/Sidebar";
import Footer from "../Layout/Footer";

function BugDetail({ boardData, projects, user, selectedProject, onProjectSelect }) {
  const { bugId } = useParams();
  const navigate = useNavigate();
  const bug = boardData.issues[bugId];

  // Local states for editable fields
  const [stepsToRepro, setStepsToRepro] = useState(bug?.reproSteps || "");
  const [description, setDescription] = useState(bug?.description || "");

  // Sync local state when bug changes (e.g., on project switch)
  useEffect(() => {
    if (bug) {
      setStepsToRepro(bug.reproSteps || "");
      setDescription(bug.description || "");
    }
  }, [bug]);

  if (!bug) {
    return (
      <div className="container py-5">
        <h2>Bug Not Found</h2>
        <button className="btn btn-secondary" onClick={() => navigate(-1)}>
          Go Back
        </button>
      </div>
    );
  }

  // Handle Save click - update bug data upstream as needed
  const handleSave = () => {
    // Construct updated bug object
    const updatedBug = {
      ...bug,
      reproSteps: stepsToRepro,
      description: description,
    };

    // TODO: Replace this alert with real update logic or prop callback
    alert("Changes saved (implement actual save functionality)");

    // Optionally navigate back or show feedback
    // navigate(-1);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        background:
          'url("https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1400&q=80") center/cover fixed',
      }}
    >
      <Header user={user} />
      <div style={{ display: "flex", flexGrow: 1 }}>
        <Sidebar projects={projects} selected={selectedProject} onSelect={onProjectSelect} />
        <main
          className="flex-grow-1 py-4 px-4"
          style={{ backgroundColor: "#fff", minHeight: "80vh", maxWidth: 900, margin: "auto", borderRadius: 10 }}
        >
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2 className="mb-0">
              BUG {bug.id}: {bug.title}
            </h2>
            <span
              className={`badge ${
                bug.status === "Done"
                  ? "bg-success"
                  : bug.status === "In Progress"
                  ? "bg-warning text-dark"
                  : "bg-secondary"
              }`}
              style={{ fontSize: "1rem" }}
            >
              {bug.status}
            </span>
          </div>

          <div className="mb-4 text-muted">
            Created By: <b>{bug.createdBy || "Unknown"}</b>
          </div>

          <hr />

          {/* Steps to Reproduce */}
          <div className="mb-4">
            <label htmlFor="stepsToRepro" className="form-label fw-bold">
              Steps to Reproduce
            </label>
            <textarea
              id="stepsToRepro"
              className="form-control"
              rows={5}
              value={stepsToRepro}
              onChange={(e) => setStepsToRepro(e.target.value)}
              placeholder="Enter steps to reproduce the bug..."
            />
          </div>

          {/* Description */}
          <div className="mb-4">
            <label htmlFor="description" className="form-label fw-bold">
              Description
            </label>
            <textarea
              id="description"
              className="form-control"
              rows={5}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter detailed description here..."
            />
          </div>

          {/* Tasks List */}
          <div className="mb-4">
            <h5>Related Tasks</h5>
            {bug.tasks && bug.tasks.length > 0 ? (
              <table className="table table-sm table-bordered rounded">
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Task ID</th>
                    <th>Assignee</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {bug.tasks.map((task) => (
                    <tr key={task.id}>
                      <td>{task.type}</td>
                      <td>{task.id}</td>
                      <td>{task.assignee}</td>
                      <td>
                        <span
                          className={`badge ${
                            task.status === "Done"
                              ? "bg-success"
                              : task.status === "In Progress"
                              ? "bg-warning text-dark"
                              : "bg-secondary"
                          }`}
                        >
                          {task.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p>No tasks assigned.</p>
            )}
          </div>

          {/* Comments */}
          <div className="mb-4">
            <h5>Comments</h5>
            {bug.comments && bug.comments.length > 0 ? (
              bug.comments.map((c) => (
                <div key={c.id} className="mb-2 p-2 border rounded">
                  <small>
                    <b>{c.author}</b> wrote:
                  </small>
                  <p className="mb-0">{c.text}</p>
                </div>
              ))
            ) : (
              <p>No comments.</p>
            )}
          </div>

          {/* Save & Cancel buttons */}
          <div className="d-flex gap-3 justify-content-end">
            <button className="btn btn-secondary" onClick={() => navigate(-1)}>
              Cancel
            </button>
            <button className="btn btn-primary" onClick={handleSave}>
              Save Changes
            </button>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default BugDetail;
