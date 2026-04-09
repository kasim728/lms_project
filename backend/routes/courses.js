const express = require("express");
const router = express.Router();

const Course = require("../models/Course");
const auth = require("../middleware/auth"); // 🔐 import auth


// ✅ CREATE COURSE (Protected)
router.post("/", auth, async (req, res) => {
  try {
    const course = new Course({
      ...req.body,
      instructor: req.user.id // 🔥 auto set instructor
    });

    const savedCourse = await course.save();
    res.status(201).json(savedCourse);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// ✅ GET ALL COURSES
router.get("/", async (req, res) => {
  try {
    const courses = await Course.find()
      .populate("instructor", "name email");

    res.json(courses);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// ✅ GET SINGLE COURSE
router.get("/:id", async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate("instructor", "name email");

    res.json(course);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;