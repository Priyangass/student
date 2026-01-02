const express = require('express');
const router = express.Router();

let students = [
   {id: 1, name: "Asin", dept: "CSE", age:23},
   {id: 2, name: "Basil", dept: "CSE", age:23},
   
];

router.get('/', (req, res) => {
    res.json(students);
});

// update multiple
router.put('/', (req, res) => {
    const updates = req.body;

    updates.forEach(update => {
        students = students.map(student =>
            student.id === update.id
            ? { ...student, name: update.name }
            : student

        );
    });

    res.json({
        message: "Student updated successfully",
        students
    });
});

module.exports = router;

