
import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import StudentList from "./components/StudentList";
import "./App.css";
function App() {
  const [students] = useState([
    {
      id: "UGR/37637/17",
      name: "Ramadan Hante",
      email: "ramhan12k1@gmail.com",
      course: "Full Stack Development"
    },
    {
      id: "UGR/12312/18",
      name: "Sara Mohammed",
      email: "sara@gmail.com",
      course: "UI/UX Design"
    },
    {
      id: "UGR/34254/18",
      name: "Dawit Tesfaye",
      email: "dawit@gmail.com",
      course: "Frontend Development"
    },
    {
      id: "UGR/13453/19",
      name: "Hana Alemu",
      email: "hana@gmail.com",
      course: "Backend Development"
    },
    {
      id: "UGR/23223/12",
      name: "Yohannes Bekele",
      email: "yohannes@gmail.com",
      course: "Full Stack Development"
    },
    {
      id: "UGR/23223/12",
      name: "Mekdes Tadesse",
      email: "mekdes@gmail.com",
      course: "UI/UX Design"
    },
    {
      id: "UGR/23223/12",
      name: "Samuel Girma",
      email: "samuel@gmail.com",
      course: "Frontend Development"
    },
    {
      id: "UGR/23223/12",
      name: "Rahel Worku",
      email: "rahel@gmail.com",
      course: "Backend Development"
    }
  ]);
  const [search, setSearch] = useState("");
  const filteredStudents = students.filter((student) => {
    return (
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.course.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="app">
      <Header />

      <main className="container">
        <section className="directory-heading">
          <div>
            <span className="section-label">STUDENT COMMUNITY</span>
            <h2>Meet Our Students</h2>
            <p>Discover the talented people in our bootcamp.</p>
          </div>

          <div className="student-count">
            <span>{filteredStudents.length}</span>
            <p>Students Found</p>
          </div>
        </section>

        <SearchBar search={search} setSearch={setSearch} />

        <StudentList students={filteredStudents} />
      </main>

      <footer className="footer">
        <p>Bootcamp Directory &copy; 2026. All rights reserved.</p>
      </footer>
    </div>
  );
}
export default App;
