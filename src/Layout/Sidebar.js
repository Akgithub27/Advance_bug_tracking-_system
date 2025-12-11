import React from "react";

function Sidebar({ projects, selected, onSelect }) {
  return (
    <aside
      className="d-flex flex-column align-items-center py-4"
      style={{
        width: 220,
        background: "rgba(22,34,62,0.92)",
        color: "#eee",
        minHeight: 0,
        borderRight: "2px solid #dbeafe",
      }}
    >
      <h5 className="mb-4 fw-bold text-info">Projects</h5>
      <nav className="nav flex-column w-100 px-3">
        {projects.map((project) => (
          <button
            key={project.id}
            onClick={() => onSelect(project)}
            className={`btn w-100 text-start my-2 shadow-sm ${
              project.id === selected.id ? "btn-info fw-bold" : "btn-outline-light"
            }`}
            style={{ borderRadius: 8, fontSize: 17 }}
          >
            {project.name}
          </button>
        ))}
      </nav>
    </aside>
  );
}
export default Sidebar;
