import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addUser, updateUser } from "../../redux/usersSlice";

const UserForm = ({ editingUser, setEditingUser }) => {
  const dispatch = useDispatch();
  const userRole = localStorage.getItem("userRole") || "student";
  const isAdmin = userRole === "admin" || userRole === "owner";

  const [formData, setFormData] = useState({ name: "", email: "", role: "" });
  // Simple validation error state
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingUser) setFormData(editingUser);
  }, [editingUser]);

  if (!isAdmin) return <p>You do not have permission to manage users.</p>;

  const handleChange = e =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const validate = () => {
    const next = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!formData.name.trim()) next.name = "Name required";
    if (!formData.email || !emailRegex.test(formData.email)) next.email = "Valid email required";
    if (!formData.role.trim()) next.role = "Role required";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!validate()) return; // block submit if invalid
    if (editingUser) {
      dispatch(updateUser(formData));
      setEditingUser(null);
    } else {
      dispatch(addUser({ ...formData, id: Date.now() }));
    }
    setFormData({ name: "", email: "", role: "" });
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
      {errors.name && <div style={{color:'red', fontSize:'12px'}}>{errors.name}</div>}
      <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
      {errors.email && <div style={{color:'red', fontSize:'12px'}}>{errors.email}</div>}
      <input name="role" placeholder="Role" value={formData.role} onChange={handleChange} required />
      {errors.role && <div style={{color:'red', fontSize:'12px'}}>{errors.role}</div>}
      <button type="submit">{editingUser ? "Update User" : "Add Userr"}</button>
      {editingUser && <button onClick={() => setEditingUser(null)}>Cancel</button>}
    </form>
  );
};

export default UserForm;
