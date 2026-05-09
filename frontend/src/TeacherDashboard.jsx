import React from "react";
import StudentManager from "./StudentManager";
import CourseManager from "./CourseManager";
import AssignmentManager from "./AssignmentManager";
import GradeManager from "./GradeManager";
import ProgressManager from "./ProgressManager";


function TeacherDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f4acb7] via-[#fff1f3] to-[#f4acb7] text-slate-900">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-[200px_1fr] gap-6 p-6">
        {/* Sidebar */}
        <aside className="hidden md:block bg-white/90 ring-1 ring-[#f4acb7]/30 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#e66c88] to-[#8c5bb0] flex items-center justify-center text-white font-bold">S</div>
            <div>
              <div className="text-lg font-semibold">Staff</div>
              <div className="text-sm text-slate-500">Teacher Panel</div>
            </div>
          </div>

          <nav className="space-y-2">
            <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#fff6f8]">Overview</button>
            <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#fff6f8]">Students</button>
            <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#fff6f8]">Courses</button>
            <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#fff6f8]">Assignments</button>
            <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#fff6f8]">Progress</button>
          </nav>
        </aside>

        {/* Main content */}
        <main className="p-4">
          <header className="mb-6 flex items-center justify-between">
            <h1 className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-[#5b2a86] to-[#e66c88]">🎓 Student Management</h1>
            <div className="text-sm text-slate-600">Quick actions</div>
          </header>

          <section className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
            <div className="bg-white/90 p-4 rounded-2xl shadow ring-1 ring-[#f4acb7]/20">Summary & Alerts</div>
            <div className="bg-white/90 p-4 rounded-2xl shadow ring-1 ring-[#f4acb7]/20">Recent Activity</div>
            <div className="bg-white/90 p-4 rounded-2xl shadow ring-1 ring-[#f4acb7]/20">Notifications</div>
          </section>


          <div className=" flex flex-col gap-8">
            <div>
              <StudentManager />
            </div>
            <div className=" flex gap-8">
              <CourseManager />
              <AssignmentManager />
            </div>
            <div className=" flex gap-8">
              <GradeManager />
              <ProgressManager />
            </div>
            </div> 
          {/* <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <StudentManager />
            </div>
            <div className="space-y-6">
              <CourseManager />
            </div>
            <div className="space-y-6">
              <AssignmentManager />
              <GradeManager />
              <ProgressManager />
            </div>
          </section> */}
        </main>
      </div>
    </div>
  );
}

export default TeacherDashboard;
