const express = require('express');
const router = express.Router();
const academicController = require('../controllers/academicController');

router.get('/academics', academicController.academics);
router.get('/research', academicController.research);
router.get(['/events', '/activities'], academicController.listEvents);
router.get(['/events/:id', '/activities/:id'], academicController.eventDetails);
router.get('/calendar', academicController.calendar);

module.exports = router;
