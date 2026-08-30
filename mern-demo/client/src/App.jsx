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

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>Quản lý sinh viên</h1>
      <h2>{editingId ? "Cập nhật sinh viên" : "Thêm sinh viên"}</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="MSSV" value={studentId} disabled={!!editingId} onChange={(e) => setStudentId(e.target.value)} />
        <input placeholder="Họ tên" value={name} onChange={(e) => setName(e.target.value)} />
        <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button type="submit">{editingId ? "Cập nhật" : "Thêm sinh viên"}</button>
      </form>

      <h2>Danh sách sinh viên</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {students.map((s) => (
          <li key={s._id} style={{ marginBottom: "8px" }}>
            {s.studentId} - {s.name} - {s.email}{" "}
            <button onClick={() => handleEdit(s)}>Sửa</button>{" "}
            <button onClick={() => handleDelete(s._id)}>Xóa</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;