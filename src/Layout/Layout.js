import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import Footer from "./Footer";
import Board from "../Board/Board";
import SprintTaskList from "../SprintTaskList/SprintTaskList";
import { useNavigate } from "react-router-dom";

function Layout({
  projects,
  selectedProject,
  onProjectSelect,
  boardData,
  setBoardData,
  user,
  onLogout,
  onIssueClick,
}) {
  // Tab state: "board" or "sprint"
  const [activeTab, setActiveTab] = useState("board");
  const navigate = useNavigate();

  // Handler to update bug or task status
  const handleUpdateStatus = (id, parentBugId, newStatus, isTask) => {
    setBoardData((prev) => {
      const newIssues = { ...prev.issues };

      if (isTask) {
        const parentBug = newIssues[parentBugId];
        if (!parentBug) return prev;
        const newTasks = parentBug.tasks.map((task) =>
          task.id === id ? { ...task, status: newStatus } : task
        );
        newIssues[parentBugId] = { ...parentBug, tasks: newTasks };
      } else {
        if (newIssues[id]) {
          newIssues[id] = { ...newIssues[id], status: newStatus };
        }
      }

      return { ...prev, issues: newIssues };
    });
  };

  // Top right: User details and logout
  const topRight = (
    <div className="d-flex align-items-center gap-3">
      <span>
        <b>Hi,</b> {user.name}
      </span>
      <button className="btn btn-outline-danger btn-sm" onClick={onLogout}>
        Logout
      </button>
    </div>
  );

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
      <Header
        user={user}
        rightContent={topRight}
        showLogo={true}
        heading="ADVANCE BUG TRACKER"
      />

      <div style={{ display: "flex", flexGrow: 1, minHeight: 0, overflow: "hidden" }}>
        {/* Sidebar: Projects list */}
        <Sidebar
          projects={projects}
          selected={selectedProject}
          onSelect={onProjectSelect}
          style={{ flexShrink: 0 }}
        />

        {/* Main content area including tab bar */}
        <main
          style={{
            flexGrow: 1,
            overflowY: "auto",
            backgroundColor: "rgba(255,255,255,0.85)",
            padding: "1rem",
            minHeight: 0,
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Tab bar */}
          <div className="d-flex justify-content-between align-items-center mb-3">
            <div className="d-flex">
              <button
                className={`btn btn-link px-4 py-2 ${
                  activeTab === "board" ? "fw-bold text-primary" : "text-dark"
                }`}
                onClick={() => setActiveTab("board")}
              >
                Board View
              </button>
              <button
                className={`btn btn-link px-4 py-2 ${
                  activeTab === "sprint" ? "fw-bold text-primary" : "text-dark"
                }`}
                onClick={() => setActiveTab("sprint")}
              >
                Sprint Task
              </button>
            </div>
          </div>
          <div style={{ flexGrow: 1, minHeight: 0 }}>
            {activeTab === "board" && (
              <Board
                boardData={boardData}
                setBoardData={setBoardData}
                selectedProject={selectedProject}
                onIssueClick={onIssueClick}
              />
            )}
            {activeTab === "sprint" && (
              <SprintTaskList
                boardData={boardData}
                selectedProject={selectedProject}
                onCreateBug={() => navigate("/create-bug")}
                onIssueClick={onIssueClick}
                onUpdateStatus={handleUpdateStatus}
              />
            )}
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default Layout;
