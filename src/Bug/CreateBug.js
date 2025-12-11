import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../Layout/Header";
import Footer from "../Layout/Footer";

function CreateBug({ projects, user }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    bugName: "",
    description: "",
    state: "To Do",
    project: projects[0].id,
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!formData.bugName.trim()) errs.bugName = "Bug Name is required";
    if (!formData.description.trim())
      errs.description = "Description is required";
    if (!formData.state) errs.state = "State is required";
    if (!formData.project) errs.project = "Project selection required";
    return errs;
  };

  const handleChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    alert(
      `Bug Created:\nName: ${formData.bugName}\nDescription: ${formData.description}\nState: ${formData.state}\nProjectID: ${formData.project}`
    );

    navigate("/");
  };

  return (
    <>
      <Header user={user} />
      <main className="container my-4" style={{ minHeight: "70vh", maxWidth: "600px" }}>
        <h1 className="mb-4">Create New Bug</h1>
        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label htmlFor="bugName" className="form-label">
              Bug Name:
            </label>
            <input
              id="bugName"
              className={`form-control ${errors.bugName ? "is-invalid" : ""}`}
              type="text"
              value={formData.bugName}
              onChange={handleChange("bugName")}
            />
            <div className="invalid-feedback">{errors.bugName}</div>
          </div>

          <div className="mb-3">
            <label htmlFor="description" className="form-label">
              Description:
            </label>
            <textarea
              id="description"
              rows="4"
              className={`form-control ${errors.description ? "is-invalid" : ""}`}
              value={formData.description}
              onChange={handleChange("description")}
            />
            <div className="invalid-feedback">{errors.description}</div>
          </div>

          <div className="mb-3">
            <label htmlFor="state" className="form-label">
              State:
            </label>
            <select
              id="state"
              className={`form-select ${errors.state ? "is-invalid" : ""}`}
              value={formData.state}
              onChange={handleChange("state")}
            >
              <option>To Do</option>
              <option>In Progress</option>
              <option>Done</option>
            </select>
            <div className="invalid-feedback">{errors.state}</div>
          </div>

          <div className="mb-4">
            <label htmlFor="project" className="form-label">
              Project Name:
            </label>
            <select
              id="project"
              className={`form-select ${errors.project ? "is-invalid" : ""}`}
              value={formData.project}
              onChange={handleChange("project")}
            >
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
            <div className="invalid-feedback">{errors.project}</div>
          </div>

          <button type="submit" className="btn btn-success">
            Create Bug
          </button>
          <button
            type="button"
            className="btn btn-link ms-3"
            onClick={() => navigate("/")}
          >
            Cancel
          </button>
        </form>
      </main>
      <Footer />
    </>
  );
}

export default CreateBug;
