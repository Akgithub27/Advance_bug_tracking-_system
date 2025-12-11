import React from "react";

function Header({ user, rightContent, showLogo = true, heading = "" }) {
  return (
    <header
      className="d-flex justify-content-between align-items-center px-4"
      style={{
        height: 70,
        background: "rgba(25, 7, 107, 0.97)",
        color: "#fff",
        letterSpacing: 1.2,
        boxShadow: "0 2px 10px #574fcf22",
      }}
    >
      <div className="d-flex align-items-center">
        {showLogo && (
          <img
            alt="logo"
            src="https://cdn-icons-png.flaticon.com/512/5881/5881108.png"
            width={42}
            height={42}
            className="me-2"
            style={{ borderRadius: 8, background: "#fff" }}
          />
        )}
      </div>
      <h1 className="fs-3 fw-bold flex-grow-1 text-center mb-0">
        {heading}
      </h1>
      {rightContent}
    </header>
  );
}

export default Header;
