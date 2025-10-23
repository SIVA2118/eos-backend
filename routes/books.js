const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const controller = require('../controllers/bookController');


router.post('/', auth, controller.createBook); // Admin only - enforce role check if needed
router.get('/', auth, controller.getBooks);
router.get('/:id', auth, controller.getBook);
router.put('/:id', auth, controller.updateBook);
router.delete('/:id', auth, controller.deleteBook);


module.exports = router;