import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "@/pages/Dashboard";
import Home from "@/pages/Home";
import TeacherDetail from "@/pages/TeacherDetail";
import StudentList from "@/pages/StudentList";
import StudentDetail from "@/pages/StudentDetail";
import ClassDetail from "@/pages/ClassDetail";
import CourseCalendar from "@/pages/CourseCalendar";
import CourseDetail from "@/pages/CourseDetail";
import AddSchedule from "@/pages/AddSchedule";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/teachers" element={<Home />} />
        <Route path="/teacher/:id" element={<TeacherDetail />} />
        <Route path="/students" element={<StudentList />} />
        <Route path="/students/:studentId" element={<StudentDetail />} />
        <Route path="/students/:studentId/class/:classId" element={<ClassDetail />} />
        <Route path="/calendar" element={<CourseCalendar />} />
        <Route path="/schedule/add" element={<AddSchedule />} />
        <Route path="/course/:id" element={<CourseDetail />} />
      </Routes>
    </Router>
  );
}