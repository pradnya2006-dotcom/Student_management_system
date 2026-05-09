import React, { useEffect, useState } from "react";
import axios from "axios";

const CourseManager = () => {
  const [courses, setCourses] = useState([]);
  const [course_name, setCourseName] = useState("");

  const fetchCourses = async () => {
    const res = await axios.get("http://localhost:5000/courses");
    setCourses(res.data);
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/courses", { course_name });
    setCourseName("");
    fetchCourses();
  };

  return (
    <div className="bg-white/95 p-6 rounded-2xl shadow-lg ring-1 ring-[#f4acb7]/20">
      <h2 className="text-2xl font-semibold text-[#8c5bb0] mb-4">📘 Manage Courses</h2>
      <form onSubmit={handleSubmit} className="flex gap-3 mb-4 bg-white/60 p-3 rounded-lg">
        <input
          placeholder="Course Name"
          value={course_name}
          onChange={(e) => setCourseName(e.target.value)}
          className="border p-2 rounded-lg flex-1 focus:ring-2 focus:ring-[#f4acb7]"
        />
        <button
          type="submit"
          className="bg-gradient-to-r from-[#e66c88] to-[#8c5bb0] text-white px-4 py-2 rounded-lg hover:opacity-95 transition"
        >
          Add
        </button>
      </form>

      <ul className="list-disc pl-5 space-y-1">
        {courses.map((c) => (
          <li key={c.course_id} className="text-slate-700">{c.course_name}</li>
        ))}
      </ul>
    </div>
  );
};

export default CourseManager;
