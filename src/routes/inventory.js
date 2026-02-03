const express = require('express');
const router = express.Router();
const { getInventory, createItem } = require('../controllers/inventoryController');

router.get('/', getInventory);
router.post('/', createItem);    

module.exports = router;