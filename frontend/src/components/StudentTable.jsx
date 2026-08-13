import { useEffect, useState } from "react";
import axios from "axios";
import "./Student.css";

function StudentTable({ setEditingStudent }) {

  const [students, setStudents] = useState([]);


  // Get all students
  useEffect(() => {
    getStudents();
  }, []);


  const getStudents = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5001/api/students"
      );

      setStudents(res.data);

    } catch (err) {

      console.log(err);

    }

  };


  // Edit Student
  const editStudent = (student) => {

    setEditingStudent(student);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  };


  // Delete Student
  const deleteStudent = async (id) => {

    if (!window.confirm("Delete Student?")) {
      return;
    }


    try {

      await axios.delete(
        `http://localhost:5001/api/students/${id}`
      );

      getStudents();

    } catch (err) {

      console.log(err);

    }

  };


  return (

    <div className="card">

      <h2 className="table-title">
        Student List
      </h2>


      <table>

        <thead>

          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Roll No</th>
            <th>Department</th>
            <th>Marks</th>
            <th>Action</th>
          </tr>

        </thead>


        <tbody>

          {students.map((student) => (

            <tr key={student.id}>

              <td>{student.id}</td>

              <td>{student.name}</td>

              <td>{student.roll_no}</td>

              <td>{student.department}</td>

              <td>{student.marks}</td>


              <td>

                <button
                  className="editBtn"
                  onClick={() => editStudent(student)}
                >
                  Edit
                </button>


                <button
                  className="deleteBtn"
                  onClick={() => deleteStudent(student.id)}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );
}

export default StudentTable;