import React from "react";

const RestaurantCategories = ({ data }) => {
  console.log("Data passed", data);

  return (
    <div>
      {/* Header */}
      <div
        style={{
          width: "50%",
          marginLeft: "auto",
          marginRight: "auto",
          marginTop: "1rem",
          marginBottom: "1rem",
          backgroundColor: "#f9fafb",
          boxShadow:
            "0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)",
          padding: "1rem",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <span>{data.title}</span>
        <span>↓</span>
      </div>
    </div>
  );
};
export default RestaurantCategories;
