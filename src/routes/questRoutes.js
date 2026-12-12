const express = require('express');
const controller = require('../controllers/questController');
const { validateCreate, validateUpdate } = require('../middleware/validateQuest');

const router = express.Router();

router.get('/', controller.listQuests);
router.get('/:id', controller.getQuest);
router.post('/', validateCreate, controller.createQuest);
router.put('/:id', validateUpdate, controller.updateQuest);
router.delete('/:id', controller.deleteQuest);

module.exports = router;
