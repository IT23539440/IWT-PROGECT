// src/pages/student/StudentDashboard.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { 
  MdDashboard, MdBook, MdOutlineQuiz, MdPayment, MdQuestionAnswer, MdPerson 
} from "react-icons/md";
import { FaEnvelopeOpenText, FaMoneyCheckAlt, FaUserEdit, FaClipboardList } from "react-icons/fa";

const StudentDashboard = () => {
  const navigate = useNavigate();

  const quickActions = [
    { name: "Create Inquiry ✉️", action: () => navigate("/student/create-inquiry"), icon: <FaEnvelopeOpenText color="#0288D1"/> },
    { name: "Make Payment 💳", action: () => navigate("/student/payment"), icon: <FaMoneyCheckAlt color="#03A9F4"/> },
    { name: "View Grades 📊", action: () => navigate("/student/grades"), icon: <FaClipboardList color="#29B6F6"/> },
    { name: "Edit Profile 🖊️", action: () => navigate("/student/profile"), icon: <FaUserEdit color="#0288D1"/> },
  ];

  const enrolledSubjects = ["Mathematics 🧮", "Physics ⚛️", "Chemistry 🔬"];
  const upcomingExams = [
    { subject: "Mathematics", date: "2025-10-15" },
    { subject: "Physics", date: "2025-10-20" },
  ];

  const feeStatus = {
    total: 5000,
    paid: 3000,
    pending: 2000,
    lastPayment: "2025-09-28",
  };

  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#fff" }}>Menu</h2>
        <SidebarButton icon={<MdDashboard color="#03A9F4"/>} label="Dashboard" onClick={() => navigate("/student/dashboard")} />
        <SidebarButton icon={<MdBook color="#0288D1"/>} label="Subjects" onClick={() => navigate("/student/subjects")} />
        <SidebarButton icon={<MdOutlineQuiz color="#29B6F6"/>} label="Exams" onClick={() => navigate("/student/exams")} />
        <SidebarButton icon={<MdPayment color="#03A9F4"/>} label="Fees" onClick={() => navigate("/student/fees")} />
        <SidebarButton icon={<MdQuestionAnswer color="#0288D1"/>} label="Inquiries" onClick={() => navigate("/student/inquiries")} />
        <SidebarButton icon={<MdPerson color="#29B6F6"/>} label="Profile" onClick={() => navigate("/student/profile")} />
      </div>

      {/* Main Content */}
      <div style={styles.mainContent}>
        {/* Motivational Header */}
        <div style={styles.motivationalHeader}>
          <h1 style={{ fontSize: "2rem", color: "#0288D1" }}>Welcome Back! 🌟</h1>
          <p style={{ fontSize: "1.2rem", color: "#0277BD" }}>“Keep pushing forward, your hard work will pay off!” 💪</p>
        </div>

        {/* Cards */}
        <div style={styles.cardsContainer}>
          <FloatingCard title="Enrolled Subjects" bgColor="#B3E5FC">
            <ul>
              {enrolledSubjects.map((sub, idx) => <li key={idx}>{sub}</li>)}
            </ul>
          </FloatingCard>

          <FloatingCard title="Upcoming Exams" bgColor="#64B5F6">
            <ul>
              {upcomingExams.map((exam, idx) => <li key={idx}>{exam.subject} - {exam.date}</li>)}
            </ul>
          </FloatingCard>

          <FloatingCard title="Quick Actions" bgColor="#B3E5FC">
            <div style={styles.quickActions}>
              {quickActions.map((action, idx) => (
                <button key={idx} onClick={action.action} style={styles.quickActionButton}>
                  <span style={{ marginRight: "8px", fontSize: "22px" }}>{action.icon}</span>
                  {action.name}
                </button>
              ))}
            </div>
          </FloatingCard>
        </div>
      </div>

      {/* Right Sidebar */}
      <div style={styles.rightSidebar}>
        <FloatingCard title="Fee Status" bgColor="#E1F5FE">
          <p><strong>Total:</strong> ${feeStatus.total}</p>
          <p><strong>Paid:</strong> ${feeStatus.paid}</p>
          <p><strong>Pending:</strong> ${feeStatus.pending}</p>
          <p><strong>Last Payment:</strong> {feeStatus.lastPayment}</p>
        </FloatingCard>
      </div>
    </div>
  );
};

// Sidebar Button
const SidebarButton = ({ icon, label, onClick }) => (
  <button
    onClick={onClick}
    style={{
      background: "transparent",
      color: "#fff",
      border: "none",
      padding: "12px 16px",
      display: "flex",
      alignItems: "center",
      gap: "10px",
      textAlign: "left",
      cursor: "pointer",
      borderRadius: "12px",
      fontSize: "16px",
      marginBottom: "10px",
      transition: "0.3s",
    }}
    onMouseEnter={e => e.currentTarget.style.background = "#81D4FA"}
    onMouseLeave={e => e.currentTarget.style.background = "transparent"}
  >
    {icon} {label}
  </button>
);

// Floating Card
const FloatingCard = ({ title, children, bgColor }) => (
  <div style={{
    backgroundColor: bgColor,
    borderRadius: "20px",
    padding: "25px",
    marginBottom: "25px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
    transition: "0.3s",
    cursor: "pointer",
  }}
  onMouseEnter={e => e.currentTarget.style.transform = "translateY(-5px)"}
  onMouseLeave={e => e.currentTarget.style.transform = "translateY(0px)"}
  >
    <h3 style={{ marginBottom: "15px", color: "#01579B" }}>{title}</h3>
    {children}
  </div>
);

const styles = {
  container: {
    display: "flex",
    minHeight: "100vh",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#E0F7FA",
    flexWrap: "wrap",
  },
  sidebar: {
    width: "220px",
    backgroundColor: "#0288D1",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
  },
  mainContent: {
    flex: 1,
    padding: "30px",
    minWidth: "300px",
  },
  rightSidebar: {
    width: "250px",
    padding: "30px",
    minWidth: "250px",
  },
  motivationalHeader: {
    marginBottom: "25px",
    textAlign: "center",
    padding: "20px",
    borderRadius: "20px",
    backgroundColor: "#B3E5FC",
    boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
  },
  cardsContainer: {
    display: "flex",
    flexDirection: "column",
  },
  quickActions: {
    display: "flex",
    gap: "14px",
    flexWrap: "wrap",
  },
  quickActionButton: {
    backgroundColor: "#0288D1",
    color: "#fff",
    border: "none",
    borderRadius: "15px",
    padding: "12px 20px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    fontWeight: "bold",
    transition: "0.3s",
  },
};

export default StudentDashboard;
