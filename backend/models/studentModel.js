const db = require("../config/db");

// CREATE
const createStudent = (student, callback) => {

    const sql = `
        INSERT INTO students
        (name, roll_no, department, marks)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            student.name,
            student.roll_no,
            student.department,
            student.marks
        ],
        callback
    );
};


// READ ALL
const getStudents = (callback) => {

    db.query(
        "SELECT * FROM students",
        callback
    );
};


// UPDATE
const updateStudent = (id, student, callback) => {

    const sql = `
        UPDATE students
        SET name = ?, roll_no = ?, department = ?, marks = ?
        WHERE id = ?
    `;

    db.query(
        sql,
        [
            student.name,
            student.roll_no,
            student.department,
            student.marks,
            id
        ],
        callback
    );
};


// DELETE
const deleteStudent = (id, callback) => {

    db.query(
        "DELETE FROM students WHERE id = ?",
        [id],
        callback
    );
};


module.exports = {
    createStudent,
    getStudents,
    updateStudent,
    deleteStudent
};