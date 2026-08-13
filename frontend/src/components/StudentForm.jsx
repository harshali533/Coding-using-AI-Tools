import { useEffect, useState } from "react";
import axios from "axios";
import "./Student.css";

function StudentForm({ editingStudent, setEditingStudent }) {

  const [student, setStudent] = useState({
    name: "",
    roll_no: "",
    department: "",
    marks: ""
  });


  // Load selected student data into form
  useEffect(() => {

    if (editingStudent) {

      setStudent({
        name: editingStudent.name,
        roll_no: editingStudent.roll_no,
        department: editingStudent.department,
        marks: editingStudent.marks
      });

    }

  }, [editingStudent]);


  // Handle input changes
  const handleChange = (e) => {

    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });

  };


  // Add / Update Student
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      // UPDATE
      if (editingStudent) {

        await axios.put(
          `http://localhost:5001/api/students/${editingStudent.id}`,
          student
        );

        alert("Student Updated Successfully");

        setEditingStudent(null);

      }

      // CREATE
      else {

        await axios.post(
          "http://localhost:5001/api/students",
          student
        );

        alert("Student Added Successfully");

      }


      // Clear form
      setStudent({
        name: "",
        roll_no: "",
        department: "",
        marks: ""
      });


      // Refresh page
      window.location.reload();

    } catch (err) {

      console.log(err);
      alert("Error Saving Student");

    }

  };


  // Cancel Edit
  const cancelEdit = () => {

    setEditingStudent(null);

    setStudent({
      name: "",
      roll_no: "",
      department: "",
      marks: ""
    });

  };


  return (

    <div className="card">

      <h2 className="form-title">
        {editingStudent ? "Edit Student" : "Add Student"}
      </h2>


      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={student.name}
          onChange={handleChange}
          required
        />


        <input
          type="text"
          name="roll_no"
          placeholder="Roll Number"
          value={student.roll_no}
          onChange={handleChange}
          required
        />


        <input
          type="text"
          name="department"
          placeholder="Department"
          value={student.department}
          onChange={handleChange}
          required
        />


        <input
          type="number"
          name="marks"
          placeholder="Marks"
          value={student.marks}
          onChange={handleChange}
          required
        />


        <button
          type="submit"
          className="addBtn"
        >
          {editingStudent ? "Update Student" : "Add Student"}
        </button>


        {editingStudent && (

          <button
            type="button"
            className="cancelBtn"
            onClick={cancelEdit}
          >
            Cancel
          </button>

        )}

      </form>

    </div>

  );
}

export default StudentForm;