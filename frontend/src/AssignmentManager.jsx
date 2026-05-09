import React, { useEffect, useState } from "react";
import axios from "axios";

const AssignmentManager = () => {
  const [assignments, setAssignments] = useState([]);
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({
    course_id: "",
    title: "",
    type: "",
    due_date: "",
    max_marks: "",
  });

  const fetchAssignments = async () => {
    const res = await axios.get("http://localhost:5000/assignments");
    setAssignments(res.data);
  };

  const fetchCourses = async () => {
    const res = await axios.get("http://localhost:5000/courses");
    setCourses(res.data);
  };

  useEffect(() => {
    fetchAssignments();
    fetchCourses();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/assignments", form);
    setForm({
      course_id: "",
      title: "",
      type: "",
      due_date: "",
      max_marks: "",
    });
    fetchAssignments();
  };

  return (
    <div className="bg-white/95 p-6 rounded-2xl shadow-lg ring-1 ring-[#f4acb7]/20">
      <h2 className="text-2xl font-semibold text-[#8c5bb0] mb-5">📄 Manage Assignments</h2>

      {/* Assignment Form */}
      <form
        onSubmit={handleSubmit}
        className="flex flex-wrap gap-3 items-center mb-6 bg-white/60 p-4 rounded-lg"
      >
        <select
          name="course_id"
          value={form.course_id}
          onChange={handleChange}
          required
          className="border p-2 rounded-lg flex-1 focus:ring-2 focus:ring-[#f4acb7]"
        >
          <option value="">Select Course</option>
          {courses.map((c) => (
            <option key={c.course_id} value={c.course_id}>
              {c.course_name}
            </option>
          ))}
        </select>

        <input
          name="title"
          placeholder="Assignment Title"
          value={form.title}
          onChange={handleChange}
          className="border p-2 rounded-lg flex-1 focus:ring-2 focus:ring-[#f4acb7]"
          required
        />

        <input
          name="type"
          placeholder="Type (e.g. Quiz, Exam)"
          value={form.type}
          onChange={handleChange}
          className="border p-2 rounded-lg flex-1 focus:ring-2 focus:ring-[#f4acb7]"
          required
        />

        <input
          type="date"
          name="due_date"
          value={form.due_date}
          onChange={handleChange}
          className="border p-2 rounded-lg focus:ring-2 focus:ring-[#f4acb7]"
          required
        />

        <input
          type="number"
          name="max_marks"
          placeholder="Max Marks"
          value={form.max_marks}
          onChange={handleChange}
          className="border p-2 rounded-lg w-32 focus:ring-2 focus:ring-[#f4acb7]"
          required
        />

        <button
          type="submit"
          className="bg-gradient-to-r from-[#e66c88] to-[#8c5bb0] text-white px-5 py-2 rounded-lg hover:opacity-95 transition"
        >
          Add Assignment
        </button>
      </form>

      {/* Assignments Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border text-sm text-center rounded-lg overflow-hidden">
          <thead className="bg-gradient-to-r from-[#fff6f8] to-[#fff1f4] text-gray-700 uppercase">
            <tr>
              <th className="p-3 border">ID</th>
              <th className="p-3 border">Course</th>
              <th className="p-3 border">Title</th>
              <th className="p-3 border">Type</th>
              <th className="p-3 border">Due Date</th>
              <th className="p-3 border">Max Marks</th>
            </tr>
          </thead>
          <tbody>
            {assignments.length > 0 ? (
              assignments.map((a, index) => (
                <tr
                  key={a.assignment_id}
                  className={`border-b ${
                    index % 2 === 0 ? "bg-gray-50" : "bg-white"
                  } hover:bg-[#fff6f8] transition`}
                >
                  <td className="p-3 border">{a.assignment_id}</td>
                  <td className="p-3 border">{a.course_name}</td>
                  <td className="p-3 border">{a.title}</td>
                  <td className="p-3 border">{a.type}</td>
                  <td className="p-3 border">{a.due_date}</td>
                  <td className="p-3 border font-semibold text-[#8c5bb0]">
                    {a.max_marks}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="p-4 text-gray-500">
                  No assignments found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AssignmentManager;
