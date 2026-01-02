import React from "react";
import { HashLoader } from "react-spinners";

export default function Preloader({
  loading,
  color = "#0A9D96",
  size = 80,
  speedMultiplier = 1,
  backgroundColor = "#ffffff",
}) {
  if (!loading) return null;

  return (
    <div
      style={{
        height: "100vh",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: backgroundColor,
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 9999,
      }}
    >
      <HashLoader
        color={color}
        size={size}
        speedMultiplier={speedMultiplier}
        loading={loading}
      />
    </div>
  );
}
