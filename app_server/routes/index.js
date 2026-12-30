const express = require('express');
const router = express.Router();
const mainController = require('../controllers/mainController');

router.get('/', mainController.home);
router.get('/about', mainController.about);
router.get('/campus-life', mainController.campusLife);
router.get('/news', mainController.news);

module.exports = router;
