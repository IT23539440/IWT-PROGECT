import React from "react";
import { useNavigate } from "react-router-dom";
import InquiryForm from "../../components/compliance/InquiryForm";
import InquiryTable from "../../components/compliance/InquiryTable";

const CreateInquiry = () => {
  const navigate = useNavigate();
  return (
    <div style={{ padding: "20px" }}>
      <button onClick={() => navigate("/student-dashboard")}>← Back to Dashboard</button>
      <h1>Create Inquiry</h1>
      <InquiryForm />
      <h2>Your Inquiries</h2>
      <InquiryTable />
    </div>
  );
};

export default CreateInquiry;
