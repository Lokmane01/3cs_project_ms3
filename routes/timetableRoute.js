var express = require('express');
var router = express.Router();
const TimetableController = require('../controllers/timetableController');

/* GET home page. */
router.get('/', TimetableController.getAll);
router.post('/', TimetableController.add);

module.exports = router;
