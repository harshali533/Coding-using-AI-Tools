import { useState } from "react";
import "./App.css";

import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";

function App() {

  const [editingStudent, setEditingStudent] = useState(null);

  return (

    <div className="container">

      <h1>🎓 Student Management System</h1>

      <StudentForm
        editingStudent={editingStudent}
        setEditingStudent={setEditingStudent}
      />

      <StudentTable
        setEditingStudent={setEditingStudent}
      />

    </div>

  );
}

export default App;