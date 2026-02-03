const inventory = [
  {
    id: 1,
    name: "arduino kit",
    category: "hardware",
    quantity: 5,
    status: "available"
  },
  {
    id: 2,
    name: "figma licence",
    category: "software",
    quantity: 20,
    status: "available"
  }
];

const getAllItems = () => inventory;

const addItem = (item) => {
  const newItem = { id: Date.now(), ...item };
  inventory.push(newItem);
  return newItem;
};

module.exports = { getAllItems, addItem };