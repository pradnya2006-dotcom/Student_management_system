import React, { useEffect, useState } from "react";
import axios from "axios";

const ProgressManager = () => {
  const [reports, setReports] = useState([]);
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    student_id: "",
    report_date: "",
    overall_percentage: "",
    remarks: "",
  });

  const fetchAll = async () => {
    try {
      const [r, s] = await Promise.all([
        axios.get("http://localhost:5000/progress_reports"),
        axios.get("http://localhost:5000/students"),
      ]);
      setReports(r.data);
      setStudents(s.data);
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
    if (!form.student_id || !form.report_date || !form.overall_percentage) return;
    await axios.post("http://localhost:5000/progress_reports", form);
    setForm({
      student_id: "",
      report_date: "",
      overall_percentage: "",
      remarks: "",
    });
    fetchAll();
  };

  return (
    <div className="bg-white/95 p-6 rounded-2xl shadow-lg ring-1 ring-[#f4acb7]/20">
      <h2 className="text-2xl font-semibold text-[#8c5bb0] mb-5">
        📊 Progress Reports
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

        <input
          type="date"
          name="report_date"
          value={form.report_date}
          onChange={handleChange}
          className="border p-2 rounded-lg focus:ring-2 focus:ring-[#f4acb7]"
          required
        />

        <input
          type="number"
          name="overall_percentage"
          placeholder="Percentage"
          value={form.overall_percentage}
          onChange={handleChange}
          className="border p-2 rounded-lg w-40 focus:ring-2 focus:ring-[#f4acb7]"
          required
        />

        <input
          name="remarks"
          placeholder="Remarks"
          value={form.remarks}
          onChange={handleChange}
          className="border p-2 rounded-lg flex-1 focus:ring-2 focus:ring-[#f4acb7]"
        />

        <button
          type="submit"
          className="bg-gradient-to-r from-[#e66c88] to-[#8c5bb0] text-white px-5 py-2 rounded-lg hover:opacity-95 transition"
        >
          Add Report
        </button>
      </form>

      {/* Table Section */}
      <div className="overflow-x-auto">
        <table className="min-w-full border text-sm text-center rounded-lg overflow-hidden">
          <thead className="bg-gradient-to-r from-[#fff6f8] to-[#fff1f4] text-gray-700 uppercase">
            <tr>
              <th className="p-3 border">ID</th>
              <th className="p-3 border">Student</th>
              <th className="p-3 border">Date</th>
              <th className="p-3 border">Percentage</th>
              <th className="p-3 border">Remarks</th>
            </tr>
          </thead>
          <tbody>
            {reports.length > 0 ? (
              reports.map((r, index) => (
                <tr
                  key={r.report_id}
                  className={`border-b ${
                    index % 2 === 0 ? "bg-gray-50" : "bg-white"
                  } hover:bg-[#fff6f8] transition`}
                >
                  <td className="p-3 border">{r.report_id}</td>
                  <td className="p-3 border">{r.name}</td>
                  <td className="p-3 border">{r.report_date}</td>
                  <td className="p-3 border font-semibold text-[#8c5bb0]">
                    {r.overall_percentage}%
                  </td>
                  <td className="p-3 border">{r.remarks || "—"}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="p-4 text-gray-500">
                  No progress reports found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProgressManager;
