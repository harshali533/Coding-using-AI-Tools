const Student = require("../models/studentModel");


// CREATE STUDENT
const addStudent = (req, res) => {

    Student.createStudent(req.body, (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).json(err);
        }

        res.json({
            message: "Student Added",
            id: result.insertId
        });

    });
};


// GET ALL STUDENTS
const getStudents = (req, res) => {

    Student.getStudents((err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).json(err);
        }

        res.json(result);

    });
};


// UPDATE STUDENT
const updateStudent = (req, res) => {

    Student.updateStudent(
        req.params.id,
        req.body,
        (err, result) => {

            if (err) {
                console.log(err);
                return res.status(500).json(err);
            }

            res.json({
                message: "Student Updated Successfully"
            });

        }
    );
};


// DELETE STUDENT
const deleteStudent = (req, res) => {

    Student.deleteStudent(
        req.params.id,
        (err, result) => {

            if (err) {
                console.log(err);
                return res.status(500).json(err);
            }

            res.json({
                message: "Deleted Successfully"
            });

        }
    );
};


module.exports = {
    addStudent,
    getStudents,
    updateStudent,
    deleteStudent
};