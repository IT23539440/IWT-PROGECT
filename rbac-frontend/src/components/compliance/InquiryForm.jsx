import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addInquiry, fetchInquiries } from "../../redux/inquiriesSlice";

const InquiryForm = () => {
  const dispatch = useDispatch();
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  // Frontend validation errors (not from backend)
  const [validationErrors, setValidationErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const validate = () => {
    const next = {};
    if (!subject.trim()) next.subject = "Subject required";
    if (subject.length > 120) next.subject = "Subject max 120 chars";
    if (!message.trim()) next.message = "Message required";
    if (message.length < 10) next.message = "Message too short (min 10 chars)";
    if (message.length > 1000) next.message = "Message too long (max 1000 chars)";
    setValidationErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return; // stop early if frontend validation fails
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      await dispatch(addInquiry({ subject, message })).unwrap();
      console.log("Inquiry created successfully");
      setSubject("");
      setMessage("");
      setValidationErrors({});
      setSuccess("Inquiry submitted successfully!");
      await dispatch(fetchInquiries());
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      console.error("Failed to submit inquiry:", err);
      setError(err.message || "Failed to submit inquiry. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {error && (
        <div style={styles.error}>
          {error}
        </div>
      )}
      
      {success && (
        <div style={styles.success}>
          {success}
        </div>
      )}
      
      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.field}>
          <label style={styles.label}>Subject:</label>
          <input type="text" value={subject} onChange={(e) => setSubject(e.target.value)} required style={styles.input} placeholder="Enter subject" />
          {validationErrors.subject && <div style={{color:'red', fontSize:'12px'}}>{validationErrors.subject}</div>}
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Message:</label>
          <textarea value={message} onChange={(e) => setMessage(e.target.value)} required style={styles.textarea} placeholder="Enter your inquiry message" />
          {validationErrors.message && <div style={{color:'red', fontSize:'12px'}}>{validationErrors.message}</div>}
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            ...styles.submitBtn,
            background: loading ? "#94a3b8" : "#2563eb",
            cursor: loading ? "not-allowed" : "pointer",
          }}
        >
          {loading ? "Submitting..." : "Submit Inquiry"}
        </button>
      </form>
    </div>
  );
};

const styles = {
  form: {
    marginBottom: "20px",
  },
  field: {
    marginBottom: "15px",
  },
  label: {
    display: "block",
    marginBottom: "5px",
    fontWeight: "500",
    fontSize: "14px",
    color: "#374151",
  },
  input: {
    width: "100%",
    maxWidth: "500px",
    padding: "8px 12px",
    border: "1px solid #d1d5db",
    borderRadius: "4px",
    fontSize: "14px",
  },
  textarea: {
    width: "100%",
    maxWidth: "500px",
    height: "120px",
    padding: "8px 12px",
    border: "1px solid #d1d5db",
    borderRadius: "4px",
    fontSize: "14px",
    resize: "vertical",
  },
  submitBtn: {
    padding: "10px 20px",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontSize: "14px",
    fontWeight: "500",
  },
  error: {
    padding: "10px",
    marginBottom: "15px",
    background: "#fee2e2",
    color: "#dc2626",
    borderRadius: "4px",
    border: "1px solid #fca5a5",
  },
  success: {
    padding: "10px",
    marginBottom: "15px",
    background: "#d1fae5",
    color: "#059669",
    borderRadius: "4px",
    border: "1px solid #6ee7b7",
  },
};

export default InquiryForm;