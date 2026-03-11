const Application = require('../models/Application');
const Job = require('../models/Job');
const path = require('path');
const fs = require('fs');

// @desc    Apply for a job
// @route   POST /api/applications/:jobId
// @access  Private/Seeker
exports.applyForJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check if user already applied
    const existingApplication = await Application.findOne({
      job: req.params.jobId,
      seeker: req.user.id
    });

    if (existingApplication) {
      return res.status(400).json({ message: 'You have already applied for this job' });
    }

    if (!req.file) {
      return res.status(400).json({ message: 'Please upload a resume' });
    }

    const application = await Application.create({
      job: req.params.jobId,
      seeker: req.user.id,
      resume: req.file.filename,
      coverLetter: req.body.coverLetter || ''
    });

    res.status(201).json(application);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get seeker's applications
// @route   GET /api/applications/my
// @access  Private/Seeker
exports.getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ seeker: req.user.id })
      .populate('job', 'title company location type')
      .sort('-appliedAt');
    
    res.status(200).json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get applicants for a job
// @route   GET /api/applications/job/:jobId
// @access  Private/Employer
exports.getJobApplicants = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check ownership
    if (job.employer.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(401).json({ message: 'Not authorized' });
    }

    const applications = await Application.find({ job: req.params.jobId })
      .populate('seeker', 'name email avatar')
      .sort('-appliedAt');

    res.status(200).json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update application status
// @route   PATCH /api/applications/:id
// @access  Private/Employer
exports.updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    let application = await Application.findById(req.params.id).populate('job');

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Check ownership of the job
    const job = await Job.findById(application.job._id);
    if (job.employer.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(401).json({ message: 'Not authorized' });
    }

    application.status = status;
    await application.save();

    res.status(200).json(application);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Download resume
// @route   GET /api/applications/resume/:filename
// @access  Private/Employer
exports.downloadResume = async (req, res) => {
  try {
    const file = path.join(__dirname, '../uploads', req.params.filename);
    
    // Check if file exists
    if (fs.existsSync(file)) {
      res.download(file);
    } else {
      res.status(404).json({ message: 'File not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
