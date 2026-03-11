const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { protect, authorize } = require('../middleware/auth');
const {
  applyForJob,
  getMyApplications,
  getJobApplicants,
  updateApplicationStatus,
  downloadResume
} = require('../controllers/applicationController');

// Apply for a job
router.post('/job/:jobId', protect, authorize('seeker'), upload.single('resume'), applyForJob);

// Get Seeker's applications
router.get('/my', protect, authorize('seeker'), getMyApplications);

// Get Employer's job applicants
router.get('/job/:jobId/applicants', protect, authorize('employer', 'admin'), getJobApplicants);

// Update application status
router.patch('/:id', protect, authorize('employer', 'admin'), updateApplicationStatus);

// Download resume
router.get('/resume/:filename', protect, authorize('employer', 'admin'), downloadResume);

module.exports = router;
