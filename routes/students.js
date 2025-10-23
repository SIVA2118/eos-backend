const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const controller = require('../controllers/studentController');


router.post('/', auth, controller.createStudent);
router.get('/', auth, controller.getStudents);
router.put('/:id', auth, controller.updateStudent);
router.delete('/:id', auth, controller.deleteStudent);


module.exports = router;