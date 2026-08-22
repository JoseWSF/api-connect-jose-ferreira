const express = require('express');

const livrosRoutes = require('./routes/livros');

const app = express();

const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        mensagem: 'Minha primeira API está funcionando!'
    });
});

app.use('/livros', livrosRoutes);

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});