import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [student, setStudent] = useState({
    firstName: "",
    lastName: "",
    rollNo: "",
    password: "",
    contact: ""
  });

  const [students, setStudents] = useState([]);

  const fetchStudents = async () => {
    const res = await axios.get("http://localhost:5000/api/students");
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  // CREATE
  const addStudent = async () => {
    await axios.post("http://localhost:5000/api/students", student);
    fetchStudents();
  };

  // DELETE
  const deleteStudent = async (rollNo) => {
    await axios.delete(`http://localhost:5000/api/students/${rollNo}`);
    fetchStudents();
  };

  // UPDATE
  const updateStudent = async () => {
    await axios.put(
      `http://localhost:5000/api/students/${student.rollNo}`,
      student
    );
    fetchStudents();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Student Management</h2>

      <input name="firstName" placeholder="First Name" onChange={handleChange} />
      <input name="lastName" placeholder="Last Name" onChange={handleChange} />
      <input name="rollNo" placeholder="Roll No" onChange={handleChange} />
      <input name="password" placeholder="Password" onChange={handleChange} />
      <input name="contact" placeholder="Contact" onChange={handleChange} />

      <br /><br />
      <button onClick={addStudent}>Add</button>
      <button onClick={updateStudent}>Update</button>

      <h3>Student List</h3>
      <table border="1">
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Contact</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.rollNo}>
              <td>{s.rollNo}</td>
              <td>{s.firstName} {s.lastName}</td>
              <td>{s.contact}</td>
              <td>
                <button onClick={() => deleteStudent(s.rollNo)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;