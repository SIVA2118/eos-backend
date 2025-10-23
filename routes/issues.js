const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const controller = require('../controllers/issueController');


router.post('/issue', auth, controller.issueBook);
router.post('/return', auth, controller.returnBook);
router.get('/', auth, controller.getIssues);


module.exports = router;