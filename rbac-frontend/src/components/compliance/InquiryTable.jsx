import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchInquiries, updateInquiry, deleteInquiry } from "../../redux/inquiriesSlice";

const InquiryTable = ({ role }) => {
  const dispatch = useDispatch();
  const inquiries = useSelector((state) => state.inquiries.list || []);
  const loading = useSelector((state) => state.inquiries.loading);

  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({ subject: "", message: "" });

  // Fetch inquiries on mount
  useEffect(() => {
    dispatch(fetchInquiries());
  }, [dispatch]);

  // Re-render table whenever inquiries list changes (auto-refresh)
  useEffect(() => {
    if (editId && !inquiries.find((inq) => inq._id === editId)) {
      setEditId(null);
      setFormData({ subject: "", message: "" });
    }
  }, [inquiries, editId]);

  const handleEdit = (inquiry) => {
    setEditId(inquiry._id);
    setFormData({ subject: inquiry.subject, message: inquiry.message });
  };

  const handleCancel = () => {
    setEditId(null);
    setFormData({ subject: "", message: "" });
  };

  const handleUpdate = async (id) => {
    try {
      await dispatch(updateInquiry({ id, data: formData })).unwrap();
      setEditId(null);
      setFormData({ subject: "", message: "" });
      // Refresh the list
      await dispatch(fetchInquiries());
    } catch (error) {
      console.error("Failed to update inquiry:", error);
      alert("Failed to update inquiry: " + (error.message || "Unknown error"));
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this inquiry?")) {
      try {
        await dispatch(deleteInquiry(id)).unwrap();
        // Refresh the list
        await dispatch(fetchInquiries());
      } catch (error) {
        console.error("Failed to delete inquiry:", error);
        alert("Failed to delete inquiry: " + (error.message || "Unknown error"));
      }
    }
  };

  if (loading) return <p style={{ padding: "20px" }}>Loading inquiries...</p>;

  // No need to filter - backend already returns only student's inquiries
  const displayInquiries = inquiries;

  return (
    <div style={styles.tableWrapper}>
      {displayInquiries.length === 0 ? (
        <div style={styles.emptyState}>
          <p>No inquiries found. Create your first inquiry above!</p>
        </div>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr style={styles.headerRow}>
              <th style={styles.th}>Subject</th>
              <th style={styles.th}>Message</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {displayInquiries.map((inq) => (
              <tr key={inq._id} style={styles.row}>
                <td style={styles.td}>
                  {editId === inq._id ? (
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      style={styles.input}
                    />
                  ) : (
                    inq.subject
                  )}
                </td>
                <td style={styles.td}>
                  {editId === inq._id ? (
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      style={styles.textarea}
                    />
                  ) : (
                    inq.message
                  )}
                </td>
                <td style={styles.td}>
                  <span
                    style={{
                      ...styles.statusBadge,
                      background: inq.status === "pending" ? "#fef3c7" : "#d1fae5",
                      color: inq.status === "pending" ? "#92400e" : "#065f46",
                    }}
                  >
                    {inq.status || "pending"}
                  </span>
                </td>
                <td style={styles.td}>
                  {editId === inq._id ? (
                    <div style={styles.buttonGroup}>
                      <button onClick={() => handleUpdate(inq._id)} style={styles.saveBtn}>
                        Save
                      </button>
                      <button onClick={handleCancel} style={styles.cancelBtn}>
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div style={styles.buttonGroup}>
                      <button onClick={() => handleEdit(inq)} style={styles.editBtn}>
                        Edit
                      </button>
                      <button onClick={() => handleDelete(inq._id)} style={styles.deleteBtn}>
                        Delete
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

const styles = {
  tableWrapper: {
    overflowX: "auto",
    border: "1px solid #e5e7eb",
    borderRadius: "8px",
    marginTop: "20px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    background: "#fff",
  },
  headerRow: {
    background: "#f9fafb",
    borderBottom: "2px solid #e5e7eb",
  },
  th: {
    padding: "12px 16px",
    textAlign: "left",
    fontWeight: "600",
    fontSize: "13px",
    color: "#374151",
    border: "1px solid #e5e7eb",
  },
  row: {
    borderBottom: "1px solid #e5e7eb",
  },
  td: {
    padding: "12px 16px",
    fontSize: "14px",
    color: "#111827",
    border: "1px solid #e5e7eb",
  },
  input: {
    width: "100%",
    padding: "6px",
    border: "1px solid #d1d5db",
    borderRadius: "4px",
    fontSize: "14px",
  },
  textarea: {
    width: "100%",
    padding: "6px",
    border: "1px solid #d1d5db",
    borderRadius: "4px",
    fontSize: "14px",
    minHeight: "80px",
    resize: "vertical",
  },
  statusBadge: {
    padding: "4px 10px",
    borderRadius: "12px",
    fontSize: "12px",
    fontWeight: "500",
    display: "inline-block",
    textTransform: "capitalize",
  },
  buttonGroup: {
    display: "flex",
    gap: "8px",
  },
  editBtn: {
    background: "#3b82f6",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    padding: "6px 12px",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: "500",
  },
  deleteBtn: {
    background: "#ef4444",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    padding: "6px 12px",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: "500",
  },
  saveBtn: {
    background: "#10b981",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    padding: "6px 12px",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: "500",
  },
  cancelBtn: {
    background: "#6b7280",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    padding: "6px 12px",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: "500",
  },
  emptyState: {
    padding: "40px",
    textAlign: "center",
    background: "#f9fafb",
    color: "#6b7280",
  },
};

export default InquiryTable;