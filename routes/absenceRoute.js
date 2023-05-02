var express = require('express');
var router = express.Router();
const AbsenceController = require('../controllers/absenceController');


router.post('/', AbsenceController.create);
router.get('/byStudent/:id', AbsenceController.getAbsencesByStudent);
router.get('/bygroup/:id', AbsenceController.getAbsencesByGroup);
router.put('/:id', AbsenceController.update);
router.delete('/:id', AbsenceController.delete);

module.exports = router;
