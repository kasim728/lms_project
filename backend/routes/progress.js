const express = require("express");
const router = express.Router();

const Progress = require("../models/Progress");
const Course = require("../models/Course");
const authMiddleware = require("../middleware/auth");

router.use(authMiddleware);

router.post("/update", async (req, res) => {
  try {
    const { courseId, progress, score, timeSpent } = req.body;

    if (!courseId) {
      return res.status(400).json({ message: "Course ID is required" });
    }

    const courseExists = await Course.findById(courseId);
    if (!courseExists) {
      return res.status(404).json({ message: "Course not found" });
    }

    let status = "not_started";
    if (progress > 0 && progress < 100) status = "in_progress";
    if (progress >= 100) status = "completed";

    const updatedProgress = await Progress.findOneAndUpdate(
      {
        user: req.user.id,
        course: courseId,
      },
      {
        progress: progress ?? 0,
        score: score ?? 0,
        timeSpent: timeSpent ?? 0,
        status,
        lastAccessed: new Date(),
      },
      {
        new: true,
        upsert: true,
        setDefaultsOnInsert: true,
      }
    );

    res.status(200).json({
      message: "Progress updated successfully",
      progress: updatedProgress,
    });
  } catch (error) {
    console.error("Update progress error:", error);
    res.status(500).json({ message: "Server error while updating progress" });
  }
});

router.get("/my-progress", async (req, res) => {
  try {
    const progressData = await Progress.find({ user: req.user.id })
      .populate("course", "title description category")
      .sort({ updatedAt: -1 });

    res.status(200).json(progressData);
  } catch (error) {
    console.error("Fetch my progress error:", error);
    res.status(500).json({ message: "Server error while fetching progress" });
  }
});

router.get("/course/:courseId", async (req, res) => {
  try {
    const progress = await Progress.findOne({
      user: req.user.id,
      course: req.params.courseId,
    }).populate("course", "title description category");

    if (!progress) {
      return res.status(200).json({
        course: req.params.courseId,
        progress: 0,
        score: 0,
        status: "not_started",
        timeSpent: 0,
      });
    }

    res.status(200).json(progress);
  } catch (error) {
    console.error("Fetch course progress error:", error);
    res.status(500).json({ message: "Server error while fetching course progress" });
  }
});

router.get("/all", async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied. Admin only." });
    }

    const allProgress = await Progress.find()
      .populate("user", "name email role")
      .populate("course", "title category")
      .sort({ updatedAt: -1 });

    res.status(200).json(allProgress);
  } catch (error) {
    console.error("Fetch all progress error:", error);
    res.status(500).json({ message: "Server error while fetching all progress" });
  }
});

router.get("/student/:studentId", async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied. Admin only." });
    }

    const studentProgress = await Progress.find({
      user: req.params.studentId,
    })
      .populate("user", "name email role")
      .populate("course", "title category")
      .sort({ updatedAt: -1 });

    res.status(200).json(studentProgress);
  } catch (error) {
    console.error("Fetch student progress error:", error);
    res.status(500).json({ message: "Server error while fetching student progress" });
  }
});

module.exports = router;