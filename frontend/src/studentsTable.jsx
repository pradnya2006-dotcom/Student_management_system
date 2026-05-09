import React, { useEffect, useState } from "react";
import axios from "axios";

const StudentsTable = () => {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    roll_number: "",
    name: "",
    contact: "",
    email: "",
    course: "",
    year: "",
  });
  const [editId, setEditId] = useState(null);

  const fetchStudents = async () => {
    const res = await axios.get("http://localhost:5000/students");
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) {
      await axios.put(`http://localhost:5000/students/${editId}`, form);
    } else {
      await axios.post("http://localhost:5000/students", form);
    }
    setForm({ roll_number: "", name: "", contact: "", email: "", course: "", year: "" });
    setEditId(null);
    fetchStudents();
  };

  const handleEdit = (student) => {
    setEditId(student.student_id);
    setForm(student);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/students/${id}`);
    fetchStudents();
  };

  return (
    <div className="bg-white/95 p-6 rounded-2xl shadow-lg ring-1 ring-[#f4acb7]/20">
      <h2 className="text-2xl font-semibold text-[#8c5bb0] mb-4">👩‍🏫 Manage Students</h2>
      <form onSubmit={handleSubmit} className="mb-5 grid grid-cols-1 md:grid-cols-3 gap-3">
        {["roll_number", "name", "contact", "email", "course", "year"].map((f) => (
          <input
            key={f}
            name={f}
            placeholder={f.toUpperCase()}
            value={form[f]}
            onChange={handleChange}
            className="p-2 border rounded-lg focus:ring-2 focus:ring-[#f4acb7]"
          />
        ))}
        <div className="md:col-span-3">
          <button type="submit" className="bg-gradient-to-r from-[#e66c88] to-[#8c5bb0] text-white px-4 py-2 rounded-lg">
            {editId ? "Update" : "Add"} Student
          </button>
        </div>
      </form>

      <div className="overflow-x-auto">
        <table className="min-w-full border text-sm text-center rounded-lg overflow-hidden">
          <thead className="bg-gradient-to-r from-[#fff6f8] to-[#fff1f4]">
            <tr>
              <th className="p-2 text-[#8c5bb0]">ID</th>
              <th className="p-2 text-[#8c5bb0]">Roll</th>
              <th className="p-2 text-[#8c5bb0]">Name</th>
              <th className="p-2 text-[#8c5bb0]">Contact</th>
              <th className="p-2 text-[#8c5bb0]">Email</th>
              <th className="p-2 text-[#8c5bb0]">Course</th>
              <th className="p-2 text-[#8c5bb0]">Year</th>
              <th className="p-2 text-[#8c5bb0]">Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.student_id} className="border-b hover:bg-[#fff6f8] transition">
                <td>{s.student_id}</td>
                <td>{s.roll_number}</td>
                <td>{s.name}</td>
                <td>{s.contact}</td>
                <td>{s.email}</td>
                <td>{s.course}</td>
                <td>{s.year}</td>
                <td>
                  <button onClick={() => handleEdit(s)} className="text-[#8c5bb0] mr-2">✏️</button>
                  <button onClick={() => handleDelete(s.student_id)} className="text-[#e66c88]">🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentsTable;
