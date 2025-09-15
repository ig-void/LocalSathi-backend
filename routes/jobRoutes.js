
const express = require("express");
const { createJob, getNearbyJobs, getJobById, getAllJobs } = require("../controllers/jobController");

const router = express.Router();

router.post("/", createJob);
router.get("/nearby", getNearbyJobs);
router.get("/:id", getJobById);
router.get("/", getAllJobs);

module.exports = router;
