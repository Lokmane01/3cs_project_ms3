var express = require('express');
var router = express.Router();
const EventController = require('../controllers/eventController');


router.post('/', EventController.create);
router.get('/', EventController.getAll);
router.get('/byYear/:id', EventController.getEventsByYear);
router.put('/:id', EventController.update);
router.delete('/:id', EventController.delete);

module.exports = router;
