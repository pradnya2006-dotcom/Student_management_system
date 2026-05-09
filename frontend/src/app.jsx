import React, { useState } from "react";
import TeacherDashboard from "./TeacherDashboard";
import StudentDashboard from "./StudentDashboard";
import Login from "./Login";


const App = () => {
  const [user, setUser] = useState(null); // store logged-in user data

  // if user not logged in, show login page
  if (!user) {
    return <Login onLogin={setUser} />;
  }

  // if teacher
  if (user.role === "teacher") {
    return <TeacherDashboard user={user} />;
  }

  // if student
  if (user.role === "student") {
    return <StudentDashboard user={user} />;
  }

  return <div>Invalid Role</div>;
};

export default App;