const db = require('../database/database');

const listarLivros = (req, res) => {
    const livros = db.prepare('SELECT * FROM livros').all();

    res.status(200).json({
        data: livros
    });
};

const buscarLivroPorId = (req, res) => {
    const id = Number(req.params.id);

    const livro = db
        .prepare('SELECT * FROM livros WHERE id = ?')
        .get(id);

    if (!livro) {
        return res.status(404).json({
            error: 'Livro não encontrado'
        });
    }

    res.status(200).json({
        data: livro
    });
};

const criarLivro = (req, res) => {
    const { titulo, autor } = req.body;

    if (!titulo || !autor) {
        return res.status(400).json({
            error: 'Título e autor são obrigatórios'
        });
    }

    const resultado = db.prepare(`
        INSERT INTO livros (titulo, autor)
        VALUES (?, ?)
    `).run(titulo, autor);

    const novoLivro = db
        .prepare('SELECT * FROM livros WHERE id = ?')
        .get(resultado.lastInsertRowid);

    res.status(201).json({
        data: novoLivro
    });
};

const atualizarLivro = (req, res) => {
    const id = Number(req.params.id);

    const { titulo, autor } = req.body;

    if (!titulo || !autor) {
        return res.status(400).json({
            error: 'Título e autor são obrigatórios'
        });
    }

    const resultado = db.prepare(`
        UPDATE livros
        SET titulo = ?, autor = ?
        WHERE id = ?
    `).run(titulo, autor, id);

    if (resultado.changes === 0) {
        return res.status(404).json({
            error: 'Livro não encontrado'
        });
    }

    const livroAtualizado = db
        .prepare('SELECT * FROM livros WHERE id = ?')
        .get(id);

    res.status(200).json({
        data: livroAtualizado
    });
};

const excluirLivro = (req, res) => {
    const id = Number(req.params.id);

    const resultado = db.prepare(`
        DELETE FROM livros
        WHERE id = ?
    `).run(id);

    if (resultado.changes === 0) {
        return res.status(404).json({
            error: 'Livro não encontrado'
        });
    }

    res.status(204).send();
};

module.exports = {
    listarLivros,
    buscarLivroPorId,
    criarLivro,
    atualizarLivro,
    excluirLivro
};