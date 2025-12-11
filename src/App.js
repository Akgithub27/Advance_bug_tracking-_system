import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./Layout/Layout";
import CreateBug from "./Bug/CreateBug";
import Login from "./Layout/Login";
import BugDetail from "./Bug/BugDetail";
import { projects, projectBugData, user as defaultUser } from "./data/data";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [selectedProject, setSelectedProject] = useState(projects[0]);
  const [boardData, setBoardData] = useState(projectBugData[selectedProject.id]);

  useEffect(() => {
    setBoardData(projectBugData[selectedProject.id]);
  }, [selectedProject]);

  const onLoginSuccess = (userInfo) => {
    setIsLoggedIn(true);
    setCurrentUser(userInfo);
  };
  const onLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
  };

  // Route protection
  return (
    <Router>
      <Routes>
        <Route
          path="/login"
          element={
            isLoggedIn ? (
              <Navigate to="/layout" replace />
            ) : (
              <Login onLogin={onLoginSuccess} />
            )
          }
        />
        {/* Main page with tabs */}
        <Route
          path="/layout"
          element={
            isLoggedIn && currentUser ? (
              <Layout
                boardData={boardData}
                setBoardData={setBoardData}
                selectedProject={selectedProject}
                onProjectSelect={setSelectedProject}
                projects={projects}
                user={currentUser}
                onLogout={onLogout}
              />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        {/* Create bug (only logged in) */}
        <Route
          path="/create-bug"
          element={
            isLoggedIn && currentUser ? (
              <CreateBug projects={projects} user={currentUser} selectedProject={selectedProject} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        {/* Detailed bug page route */}
        <Route
          path="/bug/:bugId"
          element={
            isLoggedIn && currentUser ? (
              <BugDetail
                boardData={boardData}
                projects={projects}
                user={currentUser}
                onProjectSelect={setSelectedProject}
                selectedProject={selectedProject}
              />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="*"
          element={<Navigate to={isLoggedIn ? "/layout" : "/login"} replace />}
        />
      </Routes>
    </Router>
  );
}
export default App;
