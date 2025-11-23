const express = require('express');
const catController = require('../controllers/cat-controller');
const router = express.Router();

router.get('/', catController.getAllCats);
router.get('/:id', catController.getCatById);
router.post('/', catController.createCat);
router.put('/:id', catController.updateCat);
router.delete('/:id', catController.deleteCat);

module.exports = router;
