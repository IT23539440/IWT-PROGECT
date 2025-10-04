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

  useEffect(() => {
    if (editingFee) setFormData(editingFee);
    else setFormData({ studentId: "", amount: "", status: "pending" });
  }, [editingFee]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingFee) {
      dispatch(updateFee({ ...formData, id: editingFee.id }));
    } else {
      dispatch(addFee(formData));
    }
    setFormData({ studentId: "", amount: "", status: "pending" });
    setEditingFee(null);
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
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

      <button type="submit">{editingFee ? "Update" : "Add"}</button>
    </form>
  );
};

export default FeeForm;
