const { getAllItems, addItem } = require('../models/inventory');

const getInventory = (req, res) => {
    const items = getAllItems();
    res.json(items);
};

const createItem = (req, res) => {
    const newItem = addItem(req.body);
    res.status(201).json(newItem);
};

module.exports = { getInventory, createItem };