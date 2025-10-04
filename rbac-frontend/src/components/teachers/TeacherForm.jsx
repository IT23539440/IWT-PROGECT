import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addTeacher, updateTeacher } from "../../redux/usersSlice";

const TeacherForm = ({ editingTeacher, setEditingTeacher }) => {
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    dob: "",
    gender: "",
    photo: "",
    email: "",
    phone: "",
    address: "",
    teacherId: "",
    department: "",
    joiningDate: "",
    username: "",
    password: "",
    role: "teacher",
    notes: "",
  });
  // Track validation errors for individual fields (frontend only)
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingTeacher) setFormData(editingTeacher);
  }, [editingTeacher]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const validate = () => {
    const nextErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const phoneRegex = /^[0-9+\-()\s]{7,20}$/;
    if (!formData.firstName.trim()) nextErrors.firstName = "First name required";
    if (!formData.lastName.trim()) nextErrors.lastName = "Last name required";
    if (!formData.email || !emailRegex.test(formData.email)) nextErrors.email = "Valid email required";
    if (formData.phone && !phoneRegex.test(formData.phone)) nextErrors.phone = "Invalid phone";
    if (formData.username && formData.username.length < 3) nextErrors.username = "Min 3 chars";
    if (!editingTeacher && !formData.password) nextErrors.password = "Password required";
    if (formData.password && formData.password.length < 6) nextErrors.password = "Min 6 chars";
    if (formData.teacherId && formData.teacherId.length < 2) nextErrors.teacherId = "Teacher ID too short";
    if (formData.joiningDate) {
      const d = new Date(formData.joiningDate);
      if (d > new Date()) nextErrors.joiningDate = "Joining date cannot be future";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return; // Stop if frontend validation fails
    if (editingTeacher) {
      dispatch(updateTeacher(formData));
      setEditingTeacher(null);
    } else {
      dispatch(addTeacher({ ...formData, id: Date.now() }));
    }
    setFormData({
      firstName: "",
      lastName: "",
      dob: "",
      gender: "",
      photo: "",
      email: "",
      phone: "",
      address: "",
      teacherId: "",
      department: "",
      joiningDate: "",
      username: "",
      password: "",
      role: "teacher",
      notes: "",
    });
    setErrors({});
  };

  const sectionStyle = {
    backgroundColor: "#f0f4ff",
    padding: "15px",
    borderRadius: "10px",
    marginBottom: "20px",
    borderLeft: "5px solid #1976d2",
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px",
  };

  const textareaStyle = { ...inputStyle, minHeight: "60px" };
  const buttonStyle = {
    padding: "12px 20px",
    backgroundColor: "#1976d2",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    marginRight: "10px",
  };
  const cancelStyle = { ...buttonStyle, backgroundColor: "#ccc", color: "#333" };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ marginBottom: "20px", maxWidth: "800px", margin: "auto", fontFamily: "Arial, sans-serif" }}
    >
      <h2 style={{ marginBottom: "20px", color: "#1976d2", textAlign: "center" }}>
        {editingTeacher ? "Edit Teacher" : "Add New Teacher"}
      </h2>

      {/* 1. Basic Personal Details */}
      <div style={sectionStyle}>
        <h3 style={{ color: "#1976d2", marginBottom: "10px" }}>Basic Personal Details</h3>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <input style={inputStyle} name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} required />
          {errors.firstName && <div style={{color:'red', fontSize:'12px'}}>{errors.firstName}</div>}
          <input style={inputStyle} name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} required />
          {errors.lastName && <div style={{color:'red', fontSize:'12px'}}>{errors.lastName}</div>}
        </div>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <input style={inputStyle} type="date" name="dob" value={formData.dob} onChange={handleChange} />
          <select style={inputStyle} name="gender" value={formData.gender} onChange={handleChange}>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <input style={inputStyle} type="url" name="photo" placeholder="Photo URL (optional)" value={formData.photo} onChange={handleChange} />
      </div>

      {/* 2. Contact Information */}
      <div style={sectionStyle}>
        <h3 style={{ color: "#1976d2", marginBottom: "10px" }}>Contact Information</h3>
        <input style={inputStyle} type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
        {errors.email && <div style={{color:'red', fontSize:'12px'}}>{errors.email}</div>}
        <input style={inputStyle} name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} />
        {errors.phone && <div style={{color:'red', fontSize:'12px'}}>{errors.phone}</div>}
        <textarea style={textareaStyle} name="address" placeholder="Address" value={formData.address} onChange={handleChange} />
      </div>

      {/* 3. Professional Details */}
      <div style={sectionStyle}>
        <h3 style={{ color: "#1976d2", marginBottom: "10px" }}>Professional Details</h3>
        <input style={inputStyle} name="teacherId" placeholder="Teacher ID" value={formData.teacherId} onChange={handleChange} />
        {errors.teacherId && <div style={{color:'red', fontSize:'12px'}}>{errors.teacherId}</div>}
        <input style={inputStyle} name="department" placeholder="Department" value={formData.department} onChange={handleChange} />
        <input style={inputStyle} type="date" name="joiningDate" placeholder="Joining Date" value={formData.joiningDate} onChange={handleChange} />
        {errors.joiningDate && <div style={{color:'red', fontSize:'12px'}}>{errors.joiningDate}</div>}
      </div>

      {/* 4. Login Credentials */}
      <div style={sectionStyle}>
        <h3 style={{ color: "#1976d2", marginBottom: "10px" }}>Login Credentials</h3>
        <input style={inputStyle} name="username" placeholder="Username" value={formData.username} onChange={handleChange} required />
        {errors.username && <div style={{color:'red', fontSize:'12px'}}>{errors.username}</div>}
        <input style={inputStyle} type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} required />
        {errors.password && <div style={{color:'red', fontSize:'12px'}}>{errors.password}</div>}
        <input style={{ ...inputStyle, backgroundColor: "#e0e0e0" }} name="role" value="teacher" readOnly />
      </div>

      {/* 5. Optional / Notes */}
      <div style={sectionStyle}>
        <h3 style={{ color: "#1976d2", marginBottom: "10px" }}>Optional Info / Notes</h3>
        <textarea style={textareaStyle} name="notes" placeholder="Notes" value={formData.notes} onChange={handleChange} />
      </div>

      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <button type="submit" style={buttonStyle}>{editingTeacher ? "Update Teacher" : "Add Teacher"}</button>
        {editingTeacher && <button type="button" style={cancelStyle} onClick={() => setEditingTeacher(null)}>Cancel</button>}
      </div>
    </form>
  );
};

export default TeacherForm;
