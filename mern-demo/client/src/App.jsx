import { useEffect, useState } from "react";

function App() {
  const [students, setStudents] = useState([]);
  const [studentId, setStudentId] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editingId, setEditingId] = useState(null);

  const fetchStudents = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/students");
      const data = await res.json();
      setStudents(data);
    } catch (err) {
      console.error("Lỗi:", err);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await fetch(`http://localhost:5000/api/students/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email }),
        });
        alert("Cập nhật thành công!");
        setEditingId(null);
      } else {
        const res = await fetch("http://localhost:5000/api/students", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ studentId, name, email }),
        });
        if (!res.ok) return alert("Thêm thất bại");
        alert("Thêm thành công!");
      }
      setStudentId("");
      setName("");
      setEmail("");
      fetchStudents();
    } catch (err) {
      alert("Không thể kết nối Backend");
    }
  };

  const handleEdit = (student) => {
    setEditingId(student._id);
    setStudentId(student.studentId);
    setName(student.name);
    setEmail(student.email);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Xác nhận xóa sinh viên này?")) return;
    try {
      await fetch(`http://localhost:5000/api/students/${id}`, { method: "DELETE" });
      alert("Xóa thành công!");
      fetchStudents();
    } catch (err) {
      alert("Lỗi kết nối Backend");
    }
  };

  // Cấu hình Style giao diện hiện đại
  const styles = {
    container: {
      minHeight: "100vh",
      backgroundColor: "#f1f5f9",
      padding: "40px 20px",
      fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
      color: "#0f172a",
    },
    card: {
      maxWidth: "850px",
      margin: "0 auto",
      backgroundColor: "#ffffff",
      borderRadius: "16px",
      boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.01)",
      padding: "32px",
    },
    header: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "12px",
      marginBottom: "24px",
      borderBottom: "2px solid #f1f5f9",
      paddingBottom: "16px",
    },
    title: {
      fontSize: "26px",
      fontWeight: "700",
      color: "#1e293b",
      margin: 0,
    },
    badge: {
      backgroundColor: "#4f46e5",
      color: "#ffffff",
      fontSize: "12px",
      fontWeight: "600",
      padding: "4px 10px",
      borderRadius: "20px",
    },
    sectionTitle: {
      fontSize: "18px",
      fontWeight: "600",
      color: "#334155",
      marginBottom: "16px",
    },
    form: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
      gap: "12px",
      marginBottom: "32px",
      backgroundColor: "#f8fafc",
      padding: "20px",
      borderRadius: "12px",
      border: "1px solid #e2e8f0",
    },
    input: {
      padding: "10px 14px",
      borderRadius: "8px",
      border: "1px solid #cbd5e1",
      fontSize: "14px",
      outline: "none",
    },
    btnSubmit: {
      backgroundColor: editingId ? "#d97706" : "#4f46e5",
      color: "#ffffff",
      border: "none",
      borderRadius: "8px",
      padding: "10px 18px",
      fontSize: "14px",
      fontWeight: "600",
      cursor: "pointer",
    },
    btnCancel: {
      backgroundColor: "#64748b",
      color: "#ffffff",
      border: "none",
      borderRadius: "8px",
      padding: "10px 14px",
      fontSize: "14px",
      cursor: "pointer",
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
      marginTop: "12px",
    },
    th: {
      textAlign: "left",
      padding: "12px 16px",
      backgroundColor: "#f8fafc",
      color: "#64748b",
      fontSize: "13px",
      fontWeight: "600",
      borderBottom: "2px solid #e2e8f0",
      textTransform: "uppercase",
    },
    td: {
      padding: "14px 16px",
      borderBottom: "1px solid #f1f5f9",
      fontSize: "14px",
      color: "#334155",
    },
    btnEdit: {
      backgroundColor: "#e0e7ff",
      color: "#4338ca",
      border: "none",
      borderRadius: "6px",
      padding: "6px 12px",
      fontSize: "13px",
      fontWeight: "600",
      marginRight: "8px",
      cursor: "pointer",
    },
    btnDelete: {
      backgroundColor: "#ffe4e6",
      color: "#be123c",
      border: "none",
      borderRadius: "6px",
      padding: "6px 12px",
      fontSize: "13px",
      fontWeight: "600",
      cursor: "pointer",
    },
    emptyText: {
      textAlign: "center",
      padding: "24px",
      color: "#94a3b8",
      fontSize: "14px",
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {/* Header Tiêu đề & Version */}
        <div style={styles.header}>
          <h1 style={styles.title}>Quản Lý Sinh Viên</h1>
          <span style={styles.badge}>v2.0</span>
        </div>

        {/* Form Thêm/Sửa */}
        <h2 style={styles.sectionTitle}>
          {editingId ? "✏️ Cập nhật sinh viên" : "➕ Thêm sinh viên mới"}
        </h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            placeholder="MSSV (ví dụ: SV001)"
            value={studentId}
            disabled={!!editingId}
            onChange={(e) => setStudentId(e.target.value)}
            style={{
              ...styles.input,
              backgroundColor: editingId ? "#f1f5f9" : "#ffffff",
            }}
            required
          />
          <input
            placeholder="Họ và tên"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={styles.input}
            required
          />
          <input
            placeholder="Địa chỉ Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
            required
          />
          <div style={{ display: "flex", gap: "8px" }}>
            <button type="submit" style={styles.btnSubmit}>
              {editingId ? "Cập nhật" : "Thêm mới"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setStudentId("");
                  setName("");
                  setEmail("");
                }}
                style={styles.btnCancel}
              >
                Hủy
              </button>
            )}
          </div>
        </form>

        {/* Bảng Danh sách Sinh viên */}
        <h2 style={styles.sectionTitle}>📋 Danh sách sinh viên</h2>
        {students.length === 0 ? (
          <p style={styles.emptyText}>Chưa có sinh viên nào trong danh sách.</p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>MSSV</th>
                  <th style={styles.th}>Họ và tên</th>
                  <th style={styles.th}>Email</th>
                  <th style={{ ...styles.th, textAlign: "center" }}>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s._id}>
                    <td style={{ ...styles.td, fontWeight: "600" }}>{s.studentId}</td>
                    <td style={styles.td}>{s.name}</td>
                    <td style={styles.td}>{s.email}</td>
                    <td style={{ ...styles.td, textAlign: "center" }}>
                      <button onClick={() => handleEdit(s)} style={styles.btnEdit}>
                        Sửa
                      </button>
                      <button onClick={() => handleDelete(s._id)} style={styles.btnDelete}>
                        Xóa
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;