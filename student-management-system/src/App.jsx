import { useState } from "react";
import "./App.css";
import StudentCard from "./components/StudentCard";

function App() {

  const [students, setStudents] = useState([]);

  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [course, setCourse] = useState("");

  const [search, setSearch] = useState("");

  const addStudent = (e) => {

    e.preventDefault();

    const newStudent = {

      id: Date.now(),
      name,
      roll,
      course

    };

    setStudents([...students, newStudent]);

    setName("");
    setRoll("");
    setCourse("");
  };

  const deleteStudent = (id) => {

    const updatedStudents =
      students.filter(
        student => student.id !== id
      );

    setStudents(updatedStudents);
  };

  const filteredStudents =
    students.filter(student =>
      student.name
      .toLowerCase()
      .includes(search.toLowerCase())
    );

  return (
    <div className="container">

      <h1 className="title">
        🎓 Student Management System
      </h1>

      <div className="dashboard">

        <div className="form-section">

          <h2>Add Student</h2>

          <form onSubmit={addStudent}>

            <input
              type="text"
              placeholder="Student Name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              required
            />

            <input
              type="text"
              placeholder="Roll Number"
              value={roll}
              onChange={(e) =>
                setRoll(e.target.value)
              }
              required
            />

            <input
              type="text"
              placeholder="Course"
              value={course}
              onChange={(e) =>
                setCourse(e.target.value)
              }
              required
            />

            <button type="submit">
              Add Student
            </button>

          </form>

        </div>

        <div className="students-section">

          <input
            className="search-box"
            type="text"
            placeholder="Search Student..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

          <div className="student-grid">

            {filteredStudents.map(student => (

              <StudentCard
                key={student.id}
                student={student}
                onDelete={deleteStudent}
              />

            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

export default App;