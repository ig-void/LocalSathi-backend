// backend/controllers/jobController.js
const Job = require("../models/jobModel");

// Create Job
const createJob = async (req, res) => {
  try {
    const { employerId, title, description, salary, skillsRequired, location } = req.body;

    if (!employerId || !title || !salary || !location) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    const job = await Job.create({
      employerId,
      title,
      description,
      salary,
      skillsRequired,
      location,
    });

    res.status(201).json({ message: "Job created successfully", job });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Get nearby jobs by location
const getNearbyJobs = async (req, res) => {
  try {
    const { lat, lng, maxDistance } = req.query;

    if (!lat || !lng) {
      return res.status(400).json({ message: "Latitude and Longitude required" });
    }

    const jobs = await Job.find({
      location: {
        $near: {
          $geometry: { type: "Point", coordinates: [parseFloat(lng), parseFloat(lat)] },
          $maxDistance: maxDistance ? parseInt(maxDistance) : 5000, // default 5km
        },
      },
    });

    res.status(200).json(jobs);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Get single job
const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate("employerId", "name phone role");
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.status(200).json(job);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Get all jobs
const getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find().populate("employerId", "name phone role");
    res.status(200).json(jobs);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

module.exports = { createJob, getNearbyJobs, getJobById, getAllJobs };
