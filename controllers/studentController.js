const { pool } = require('../config/db');

// 1. Register a new student
const createStudent = async (req, res) => {
    try {
        const { name, email, department, year } = req.body;

        if (!name || !email || !department || year === undefined) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (!Number.isInteger(Number(year)) || Number(year) < 1) {
            return res.status(400).json({
                message: "Year must be a positive integer"
            });
        }

        const sql = `
            INSERT INTO students (name, email, department, year)
            VALUES (?, ?, ?, ?)
        `;

        const [result] = await pool.execute(sql, [
            name,
            email,
            department,
            Number(year)
        ]);

        res.status(201).json({
            message: "Student registered successfully",
            studentId: result.insertId
        });

    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                message: "Email already exists"
            });
        }

        res.status(500).json({
            message: "Error registering student",
            error: error.message
        });
    }
};


// 2. Get all students
const getAllStudents = async (req, res) => {
    try {
        const [students] = await pool.execute(
            "SELECT * FROM students ORDER BY id"
        );

        res.status(200).json({
            count: students.length,
            students
        });

    } catch (error) {
        res.status(500).json({
            message: "Error retrieving students",
            error: error.message
        });
    }
};


// 3. Get student by ID
const getStudentById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({
                message: "Invalid student ID"
            });
        }

        const [students] = await pool.execute(
            "SELECT * FROM students WHERE id = ?",
            [id]
        );

        if (students.length === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json(students[0]);

    } catch (error) {
        res.status(500).json({
            message: "Error retrieving student",
            error: error.message
        });
    }
};


// 4. Update student
const updateStudent = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, department, year } = req.body;

        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({
                message: "Invalid student ID"
            });
        }

        if (!name || !email || !department || year === undefined) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (!Number.isInteger(Number(year)) || Number(year) < 1) {
            return res.status(400).json({
                message: "Year must be a positive integer"
            });
        }

        const sql = `
            UPDATE students
            SET name = ?, email = ?, department = ?, year = ?
            WHERE id = ?
        `;

        const [result] = await pool.execute(sql, [
            name,
            email,
            department,
            Number(year),
            id
        ]);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student updated successfully"
        });

    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                message: "Email already exists"
            });
        }

        res.status(500).json({
            message: "Error updating student",
            error: error.message
        });
    }
};


// 5. Delete student
const deleteStudent = async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({
                message: "Invalid student ID"
            });
        }

        const [result] = await pool.execute(
            "DELETE FROM students WHERE id = ?",
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Error deleting student",
            error: error.message
        });
    }
};


module.exports = {
    createStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent
};