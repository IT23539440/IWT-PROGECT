// src/pages/finance/FinanceDashboard.jsx
import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import FeeForm from "../../components/finance/FeeForm";
import FeeTable from "../../components/finance/FeeTable";

import {
  DollarSign,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Users,
  FileText,
  Menu,
  X
} from "lucide-react";

import { fetchFees } from "../../redux/feesSlice";
import { fetchStudents } from "../../redux/studentsSlice";

const FinanceDashboard = () => {
  const dispatch = useDispatch();
  const [editingFee, setEditingFee] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Redux selectors
  const fees = useSelector((state) => state.fees?.list || []);
  const students = useSelector((state) => state.students?.list || []);

  // Fetch data on mount
  useEffect(() => {
    dispatch(fetchFees());
    dispatch(fetchStudents());
  }, [dispatch]);

  const stats = {
    totalFees: fees.reduce((sum, fee) => sum + fee.amount, 0),
    totalPaid: fees.reduce((sum, fee) => sum + (fee.amountPaid || 0), 0),
    pending: fees.filter(f => f.status === "pending").length,
    overdue: fees.filter(f => f.status === "overdue").length,
  };

  const tabs = [
    { key: "overview", icon: <TrendingUp size={18} />, label: "Overview" },
    { key: "manage", icon: <FileText size={18} />, label: "Manage Fees" },
    { key: "students", icon: <Users size={18} />, label: "Students" },
    { key: "reports", icon: <AlertCircle size={18} />, label: "Reports" },
  ];

  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <aside style={{ ...styles.sidebar, width: sidebarOpen ? 260 : 0 }}>
        <div style={styles.sidebarHeader}>
          <div style={styles.logo}>
            <DollarSign size={28} color="#3b82f6" />
            <h2 style={styles.logoText}>Finance Hub</h2>
          </div>
          <button onClick={() => setSidebarOpen(false)} style={styles.closeSidebarBtn}>
            <X size={20} />
          </button>
        </div>

        <nav style={styles.nav}>
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              style={{ ...styles.navItem, ...(activeTab === tab.key ? styles.navItemActive : {}) }}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>

        <div style={styles.sidebarFooter}>
          <div style={styles.userCard}>
            <div style={styles.avatar}>F</div>
            <div>
              <div style={styles.userName}>Finance Manager</div>
              <div style={styles.userRole}>Administrator</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main style={styles.main}>
        {/* Header */}
        <header style={styles.header}>
          {!sidebarOpen && (
            <button onClick={() => setSidebarOpen(true)} style={styles.menuBtn}>
              <Menu size={24} />
            </button>
          )}
          <div>
            <h1 style={styles.pageTitle}>
              {activeTab === "overview" && "Financial Overview"}
              {activeTab === "manage" && "Manage Fees & Payments"}
              {activeTab === "students" && "Student Records"}
              {activeTab === "reports" && "Financial Reports"}
            </h1>
            <p style={styles.pageSubtitle}>
              {new Date().toLocaleDateString("en-US", {
                weekday: "long", year: "numeric", month: "long", day: "numeric"
              })}
            </p>
          </div>
        </header>

        {/* Content */}
        <div style={styles.content}>
          {/* Overview Tab */}
          {activeTab === "overview" && (
            <>
              {/* Stats Cards */}
              <div style={styles.statsGrid}>
                <div style={{ ...styles.statCard, borderLeft: "5px solid #3b82f6" }}>
                  <DollarSign size={24} color="#3b82f6" />
                  <div>
                    <div style={styles.statLabel}>Total Fees</div>
                    <div style={styles.statValue}>${stats.totalFees.toFixed(2)}</div>
                  </div>
                </div>
                <div style={{ ...styles.statCard, borderLeft: "5px solid #10b981" }}>
                  <CheckCircle size={24} color="#10b981" />
                  <div>
                    <div style={styles.statLabel}>Total Collected</div>
                    <div style={styles.statValue}>${stats.totalPaid.toFixed(2)}</div>
                  </div>
                </div>
                <div style={{ ...styles.statCard, borderLeft: "5px solid #f59e0b" }}>
                  <AlertCircle size={24} color="#f59e0b" />
                  <div>
                    <div style={styles.statLabel}>Pending Payments</div>
                    <div style={styles.statValue}>{stats.pending}</div>
                  </div>
                </div>
                <div style={{ ...styles.statCard, borderLeft: "5px solid #ef4444" }}>
                  <AlertCircle size={24} color="#ef4444" />
                  <div>
                    <div style={styles.statLabel}>Overdue</div>
                    <div style={styles.statValue}>{stats.overdue}</div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div style={styles.actionsGrid}>
                <button style={styles.actionCard} onClick={() => setActiveTab("manage")}>
                  <FileText size={32} color="#3b82f6" />
                  <h3>Add / Record Fee</h3>
                </button>
                <button style={styles.actionCard}>
                  <TrendingUp size={32} color="#8b5cf6" />
                  <h3>View Reports</h3>
                </button>
              </div>
            </>
          )}

          {/* Manage Tab */}
          {activeTab === "manage" && (
            <>
              <FeeForm editingFee={editingFee} setEditingFee={setEditingFee} students={students} />
              <FeeTable setEditingFee={setEditingFee} />
            </>
          )}

          {/* Students Tab */}
          {activeTab === "students" && (
            <div style={styles.comingSoon}>
              <Users size={64} color="#94a3b8" />
              <h2>Student Records</h2>
            </div>
          )}

          {/* Reports Tab */}
          {activeTab === "reports" && (
            <div style={styles.comingSoon}>
              <TrendingUp size={64} color="#94a3b8" />
              <h2>Financial Reports</h2>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

// ====================== Styles ======================
const styles = {
  container: { display: "flex", fontFamily: "Inter, sans-serif", minHeight: "100vh" },
  sidebar: { background: "#fff", boxShadow: "2px 0 5px rgba(0,0,0,0.1)", flexDirection: "column", display: "flex" },
  sidebarHeader: { padding: "20px", borderBottom: "1px solid #eee", display: "flex", justifyContent: "space-between" },
  logo: { display: "flex", alignItems: "center", gap: 10 },
  logoText: { fontSize: 18, fontWeight: 600 },
  closeSidebarBtn: { background: "none", border: "none", cursor: "pointer" },
  nav: { padding: 20, flex: 1, display: "flex", flexDirection: "column", gap: 8 },
  navItem: { display: "flex", alignItems: "center", gap: 10, padding: 10, borderRadius: 6, cursor: "pointer", background: "#f8fafc", fontWeight: 500 },
  navItemActive: { background: "#3b82f6", color: "#fff" },
  sidebarFooter: { padding: 16, borderTop: "1px solid #eee" },
  userCard: { display: "flex", alignItems: "center", gap: 10 },
  avatar: { width: 36, height: 36, borderRadius: "50%", background: "#3b82f6", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" },
  main: { flex: 1, background: "#f1f5f9", overflowY: "auto" },
  header: { padding: 20, background: "#fff", boxShadow: "0 1px 3px rgba(0,0,0,0.1)", display: "flex", alignItems: "center", gap: 10 },
  pageTitle: { fontSize: 24, fontWeight: 600 },
  pageSubtitle: { fontSize: 12, color: "#64748b" },
  content: { padding: 20 },
  statsGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 20, marginBottom: 20 },
  statCard: { background: "#fff", borderRadius: 8, padding: 16, display: "flex", alignItems: "center", gap: 12, boxShadow: "0 1px 3px rgba(0,0,0,0.1)" },
  statLabel: { fontSize: 12, color: "#64748b" },
  statValue: { fontSize: 18, fontWeight: 600 },
  actionsGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 20, marginTop: 20 },
  actionCard: { background: "#fff", borderRadius: 8, padding: 20, textAlign: "center", cursor: "pointer", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" },
  comingSoon: { background: "#fff", borderRadius: 8, padding: 60, textAlign: "center" },
};

export default FinanceDashboard;
