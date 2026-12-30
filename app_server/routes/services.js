const express = require('express');
const router = express.Router();
const servicesController = require('../controllers/servicesController');

router.get('/student-services', servicesController.studentServices);
router.get('/register', servicesController.registration);
router.get('/register/:id', servicesController.registration);
router.post('/register', servicesController.submitRegistration);
router.get('/registrations', servicesController.listRegistrations);
router.get('/contact', servicesController.contact);

module.exports = router;