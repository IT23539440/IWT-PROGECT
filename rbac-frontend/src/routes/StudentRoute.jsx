import React from "react";
import { Navigate } from "react-router-dom";

const StudentRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user || user.role !== "student") {
    return <Navigate to="/" />;
  }

  return children;
};

export default StudentRoute;
