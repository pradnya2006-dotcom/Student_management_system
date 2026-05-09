import React, { useEffect, useState } from "react";
import axios from "axios";

const GradeManager = () => {
  const [grades, setGrades] = useState([]);
  const [students, setStudents] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [form, setForm] = useState({
    student_id: "",
    assignment_id: "",
    score: "",
  });

  const fetchAll = async () => {
    try {
      const [g, s, a] = await Promise.all([
        axios.get("http://localhost:5000/grades"),
        axios.get("http://localhost:5000/students"),
        axios.get("http://localhost:5000/assignments"),
      ]);
      setGrades(g.data);
      setStudents(s.data);
      setAssignments(a.data);
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.student_id || !form.assignment_id || !form.score) return;
    await axios.post("http://localhost:5000/grades", form);
    setForm({ student_id: "", assignment_id: "", score: "" });
    fetchAll();
  };

  return (
    <div className="bg-white/95 p-6 rounded-2xl shadow-lg ring-1 ring-[#f4acb7]/20">
      <h2 className="text-2xl font-semibold text-[#8c5bb0] mb-5">
        🧮 Manage Grades
      </h2>

      {/* Form Section */}
      <form
        onSubmit={handleSubmit}
        className="flex flex-wrap gap-3 items-center mb-6"
      >
        <select
          name="student_id"
          value={form.student_id}
          onChange={handleChange}
          required
          className="border p-2 rounded-lg flex-1 focus:ring-2 focus:ring-[#f4acb7]"
        >
          <option value="">Select Student</option>
          {students.map((s) => (
            <option key={s.student_id} value={s.student_id}>
              {s.name}
            </option>
          ))}
        </select>

        <select
          name="assignment_id"
          value={form.assignment_id}
          onChange={handleChange}
          required
          className="border p-2 rounded-lg flex-1 focus:ring-2 focus:ring-[#f4acb7]"
        >
          <option value="">Select Assignment</option>
          {assignments.map((a) => (
            <option key={a.assignment_id} value={a.assignment_id}>
              {a.title}
            </option>
          ))}
        </select>

        <input
          type="number"
          name="score"
          placeholder="Score"
          value={form.score}
          onChange={handleChange}
          className="border p-2 rounded-lg w-32 focus:ring-2 focus:ring-[#f4acb7]"
        />

        <button
          type="submit"
          className="bg-gradient-to-r from-[#e66c88] to-[#8c5bb0] text-white px-5 py-2 rounded-lg hover:opacity-95 transition"
        >
          Add Grade
        </button>
      </form>

      {/* Table Section */}
      <div className="overflow-x-auto">
        <table className="min-w-full border text-sm text-center rounded-lg overflow-hidden">
          <thead className="bg-gradient-to-r from-[#fff6f8] to-[#fff1f4] text-gray-700 uppercase">
            <tr>
              <th className="p-3 border">ID</th>
              <th className="p-3 border">Student</th>
              <th className="p-3 border">Assignment</th>
              <th className="p-3 border">Score</th>
            </tr>
          </thead>
          <tbody>
            {grades.map((g, index) => (
              <tr
                key={g.grade_id}
                className={`border-b ${
                  index % 2 === 0 ? "bg-gray-50" : "bg-white"
                } hover:bg-[#fff6f8] transition`}
              >
                <td className="p-3 border">{g.grade_id}</td>
                <td className="p-3 border">{g.student}</td>
                <td className="p-3 border">{g.assignment}</td>
                <td className="p-3 border font-medium text-[#8c5bb0]">
                  {g.score}
                </td>
              </tr>
            ))}
            {grades.length === 0 && (
              <tr>
                <td colSpan="4" className="p-4 text-gray-500">
                  No grades available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default GradeManager;
