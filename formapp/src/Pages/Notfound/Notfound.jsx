import React from "react";
import { Button } from "antd";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: "80vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "80px", marginBottom: 0 }}>404</h1>
      <h3>Page Not Found</h3>
      <p>The page you are looking for does not exist.</p>

      <Button
  type="primary"
  style={{
    backgroundColor: "#2E6143",
    borderColor: "#2E6143",
  }}
>
  <Link
    to="/"
    style={{
      color: "#fff",
      textDecoration: "none",
    }}
  >
    Go Home
  </Link>
</Button>
    </div>
  );
}
