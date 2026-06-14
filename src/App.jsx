import { useState } from "react"
import "./App.css"

function App() {
  const [students, setStudents] = useState([
    "Inioluwa",
    "John",
    "Mary",
    "Gloria",
  ])

  const [newStudent, setNewStudent] = useState("")

  return (
    <div className="container">
      <h1>Student Manager</h1>
      <h2>Total Students: {students.length}</h2>

      <input
      type="text"
      placeholder="Enter Student Name"
      value={newStudent}
      onChange={(e) => setNewStudent(e.target.value)}
      />

      <button
      onClick={() => {
        const name = newStudent.trim()

        if (name === "") {
          return
        }

        if (students.includes(name)) {
          alert("This student already exists!")
          return
        }

        setStudents([...students, name])
        setNewStudent("")
      }}
      >
        Add Student
      </button>
      <ul>
        {students.map((student, index) => (
          <li key={index}>
            {student}
            <button
            onClick={() => {
              const updatedStudents = students.filter(
                (_, i) => i !== index
              )
              setStudents(updatedStudents)
            }}
            >
              Remove
            </button>
            </li>
        ))}
      </ul>
    </div>
  )
}

export default App