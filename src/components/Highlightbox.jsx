import React from "react";

const HighlightBox = ({ title, value, Icon }) => {
  return (
    <div
      style={{
        backgroundColor: "#374151",
        color: "white",
        padding: "1rem",
        borderRadius: "0.5rem",
        width: "180px",
        height: "100px", // tăng chiều cao để hiển thị đẹp
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div style={{ fontSize: "16px", fontWeight: "500" }}>{title}</div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: "5px",
        }}
      >
        <Icon style={{ fontSize: "28px" }} />
        <p style={{ fontSize: "28px", fontWeight: "600", margin: 0 }}>{value}</p>
      </div>
    </div>
  );
};

export default HighlightBox;
