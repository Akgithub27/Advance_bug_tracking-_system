import React from "react";

function Footer() {
  return (
      <footer
        style={{
          flexShrink: 0,
          position: "sticky",
          bottom: 0,
          zIndex: 1000,
          background:
            "rgba(25,7,107,0.97)",
          color: "#e0e7ff",
          height: "54px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          letterSpacing: 1,
          fontSize: 15,
        }}
      >
        © {new Date().getFullYear()} Advance Bug Tracker. Built with React & Bootstrap.
      </footer>
  );
}
export default Footer;
