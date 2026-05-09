import React, { useEffect, useState } from "react";
import axios from "axios";
import { HiAcademicCap, HiStatusOnline } from "react-icons/hi";
import { TbReportAnalytics } from "react-icons/tb";

const StatCard = ({ icon, label, value }) => (
  <div className="flex-shrink-0 w-56 p-4 rounded-2xl bg-white/90 shadow ring-1 ring-[#f4acb7]/20">
    <div className="flex items-center gap-3">
      <div className="text-2xl">{icon}</div>
      <div>
        <div className="text-xl font-bold text-[#8c5bb0]">{value}</div>
        <div className="text-sm text-slate-600">{label}</div>
      </div>
    </div>
  </div>
);

const StudentDashboard = ({ user }) => {
  const [grades, setGrades] = useState([]);
  const [progress, setProgress] = useState([]);

  useEffect(() => {
    if (!user || !user.name) return;
    const fetchData = async () => {
      try {
        const [gRes, pRes] = await Promise.all([
          axios.get("http://localhost:5000/grades"),
          axios.get("http://localhost:5000/progress_reports"),
        ]);
        setGrades(Array.isArray(gRes.data) ? gRes.data.filter((item) => item.student === user.name) : []);
        setProgress(Array.isArray(pRes.data) ? pRes.data.filter((item) => item.name === user.name) : []);
      } catch (err) {
        console.error("Failed loading student data:", err);
      }
    };
    fetchData();
  }, [user]);

  const avgScore = grades.length
    ? (grades.reduce((a, b) => a + Number(b.score || 0), 0) / grades.length).toFixed(1)
    : "-";
  const lastProgress = progress.length ? progress[progress.length - 1].overall_percentage : "-";

  return (
    <div className="min-h-screen bg-gradient-to-tr from-[#fff6f5] via-[#fff1f4] to-[#fff1f6] p-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6">
        <aside className="hidden lg:block bg-white/90 ring-1 ring-[#f4acb7]/20 rounded-2xl p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#e66c88] to-[#8c5bb0] flex items-center justify-center text-white font-bold">{user?.name?.[0] || 'U'}</div>
            <div>
              <div className="font-semibold">{user?.name}</div>
              <div className="text-sm text-slate-500">Student</div>
            </div>
          </div>
          <div className="space-y-3">
            <div className="text-sm text-slate-600">Quick Links</div>
            <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#fff6f8]">My Grades</button>
            <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#fff6f8]">Progress</button>
            <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#fff6f8]">Assignments</button>
          </div>
        </aside>

        <main>
          <header className="mb-6">
            <h1 className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-[#8c5bb0] to-[#e66c88]">Welcome, {user?.name}</h1>
            <p className="text-sm text-slate-600 mt-1">Here's an overview of your recent activity and performance.</p>
          </header>

          <div className="flex gap-4 overflow-auto mb-8">
            <StatCard icon={<HiAcademicCap size={28} className="text-[#e66c88]" />} label="Assignments" value={grades.length} />
            <StatCard icon={<TbReportAnalytics size={28} className="text-[#8c5bb0]" />} label="Avg Grade" value={avgScore} />
            <StatCard icon={<HiStatusOnline size={28} className="text-[#5b2a86]" />} label="Latest" value={lastProgress !== "-" ? `${lastProgress}%` : "-"} />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/90 p-6 rounded-2xl shadow ring-1 ring-[#f4acb7]/20"> 
              <h2 className="text-lg font-semibold text-[#8c5bb0] mb-4">Your Grades</h2>
              <div className="overflow-auto">
                <table className="min-w-full text-sm text-center">
                  <thead className="bg-gradient-to-r from-[#fff6f8] to-[#fff1f4]">
                    <tr>
                      <th className="p-3 text-[#8c5bb0]">Assignment</th>
                      <th className="p-3 text-[#8c5bb0]">Score</th>
                    </tr>
                  </thead>
                  <tbody>
                    {grades.length > 0 ? (
                      grades.map((g) => (
                        <tr key={g.grade_id || g.id} className="border-b hover:bg-[#fff6f8]">
                          <td className="p-3">{g.assignment}</td>
                          <td className="p-3 font-bold text-[#8c5bb0]">{g.score}</td>
                        </tr>
                      ))
                    ) : (
                      <tr><td colSpan={2} className="p-4 text-gray-400">No grades yet</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-white/90 p-6 rounded-2xl shadow ring-1 ring-[#f4acb7]/20">
              <h2 className="text-lg font-semibold text-[#8c5bb0] mb-4">Progress Reports</h2>
              <div className="space-y-3">
                {progress.length > 0 ? (
                  progress.map((p) => (
                    <div key={p.report_id || p.id} className="p-3 rounded-lg bg-white border">
                      <div className="flex justify-between text-sm"><span>{p.report_date}</span><span className="font-semibold text-[#8c5bb0]">{p.overall_percentage}%</span></div>
                      <div className="text-xs text-slate-500 mt-1">{p.remarks}</div>
                    </div>
                  ))
                ) : (
                  <div className="text-gray-400">No reports available</div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default StudentDashboard;
