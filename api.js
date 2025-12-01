const express = require('express');
const { transfer } = require('./services/bankService');

const app = express();
const PORT = 3000;

app.use(express.json());


app.post('/transfer', (req, res) => {
    const { fromId, toId, amount } = req.body;

    
    if (fromId === undefined || toId === undefined || amount === undefined) {
        return res.status(400).json({ error: 'Campos fromId, toId e amount são obrigatórios.' });
    }

   
    const result = transfer(fromId, toId, amount);

    if (result.success) {
      
        return res.status(200).json({ message: result.message });
    } else {
        
        return res.status(400).json({ error: result.message });
    }
});


module.exports = app; 

if (process.env.NODE_ENV !== 'test') {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}