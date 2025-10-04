// src/components/finance/FeeTable.jsx
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { deleteFee } from "../../redux/feesSlice";

const FeeTable = ({ setEditingFee }) => {
  const dispatch = useDispatch();
  const fees = useSelector(state => state.fees.list);
  const students = useSelector(state => state.students.list);

  const getStudentName = (id) => students.find(s => s.id === id)?.name || "Unknown";

  return (
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr>
          <th>Student</th>
          <th>Amount</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {fees.map(f => (
          <tr key={f.id}>
            <td>{getStudentName(f.studentId)}</td>
            <td>${f.amount}</td>
            <td>{f.status}</td>
            <td>
              <button onClick={() => setEditingFee(f)}>Edit</button>
              <button onClick={() => dispatch(deleteFee(f.id))}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default FeeTable;
