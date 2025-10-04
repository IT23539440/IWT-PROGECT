// src/components/finance/FeeForm.jsx
import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addFee, updateFee } from "../../redux/feesSlice";

const FeeForm = ({ editingFee, setEditingFee, students }) => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    studentId: "",
    amount: "",
    status: "pending",
  });
  // Validation error state (frontend only)
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingFee) setFormData(editingFee);
    else setFormData({ studentId: "", amount: "", status: "pending" });
  }, [editingFee]);

  const validate = () => {
    const next = {};
    if (!formData.studentId) next.studentId = "Select a student";
    if (formData.amount === "" || formData.amount === null) next.amount = "Amount required";
    const num = parseFloat(formData.amount);
    if (!isNaN(num)) {
      if (num <= 0) next.amount = "Amount must be > 0";
      else if (num > 1000000) next.amount = "Amount too large";
    } else {
      next.amount = "Amount must be numeric";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    if (editingFee) {
      dispatch(updateFee({ ...formData, id: editingFee.id }));
    } else {
      dispatch(addFee(formData));
    }
    setFormData({ studentId: "", amount: "", status: "pending" });
    setEditingFee(null);
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px", display: "flex", gap: "10px", flexWrap:'wrap', alignItems:'flex-start' }}>
      <select
        value={formData.studentId}
        onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
        required
      >
        <option value="">Select Student</option>
        {students && students.length > 0 ? (
          students.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)
        ) : (
          <option disabled>Loading students...</option>
        )}
      </select>
      {errors.studentId && <div style={{color:'red', fontSize:'12px', width:'100%'}}>{errors.studentId}</div>}
      <input
        type="number"
        min="0"
        step="0.01"
        placeholder="Amount"
        value={formData.amount}
        onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
        required
      />
      {errors.amount && <div style={{color:'red', fontSize:'12px', width:'100%'}}>{errors.amount}</div>}
      <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
        <option value="pending">Pending</option>
        <option value="paid">Paid</option>
        <option value="overdue">Overdue</option>
      </select>
      <button type="submit">{editingFee ? "Update" : "Add"}</button>
    </form>
  );
};

export default FeeForm;
