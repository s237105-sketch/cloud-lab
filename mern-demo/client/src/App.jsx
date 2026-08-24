import { useEffect, useState } from "react";

function App() {
  const [students, setStudents] = useState([]);

  const [studentId, setStudentId] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    fetch("/api/students")
      .then((response) => response.json())
      .then((data) => {
        setStudents(data);
      })
      .catch((error) => {
        console.error("Lỗi:", error);
      });
  }, []);

const addStudent = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch("/api/students", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        studentId,
        name,
        email,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || "Thêm sinh viên thất bại");
      return;
    }

    alert("Thêm sinh viên thành công");

    setStudentId("");
    setName("");
    setEmail("");

    // Tải lại danh sách sinh viên
    const studentsResponse = await fetch("/api/students");
    const studentsData = await studentsResponse.json();
    setStudents(studentsData);
  } catch (error) {
    console.error("Lỗi:", error);
    alert("Không thể kết nối Backend");
  }
};

  return (
    <div>
      <h1>Quản lý sinh viên</h1>

      <h2>Thêm sinh viên</h2>

      <form onSubmit={addStudent}>
  <input
    type="text"
    placeholder="MSSV"
    value={studentId}
    onChange={(e) => setStudentId(e.target.value)}
  />

  <input
    type="text"
    placeholder="Họ tên"
    value={name}
    onChange={(e) => setName(e.target.value)}
  />

  <input
    type="email"
    placeholder="Email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
  />

  <button type="submit">Thêm sinh viên</button>
</form>

      <h2>Danh sách sinh viên</h2>

      <ul>
        {students.map((student) => (
          <li key={student._id}>
            {student.studentId} - {student.name} - {student.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;