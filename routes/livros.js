const express = require('express');

const router = express.Router();

const {
    listarLivros,
    buscarLivroPorId,
    criarLivro,
    atualizarLivro,
    excluirLivro
} = require('../controllers/livrosController');

router.get('/', listarLivros);

router.get('/:id', buscarLivroPorId);

router.post('/', criarLivro);

router.put('/:id', atualizarLivro);

router.delete('/:id', excluirLivro);

module.exports = router;