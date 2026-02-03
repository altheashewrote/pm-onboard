const express = require('express');
const cors = require('cors');
const inventoryRoute = require('./routes/inventory');

const app = express(); 

app.use(cors()); 
app.use(express.json());

app.use('/api/inventory', inventoryRoute);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));