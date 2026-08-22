const db = require('./database');

const inserirLivro = db.prepare(`
    INSERT INTO livros (titulo, autor)
    VALUES (?, ?)
`);

inserirLivro.run('O Hobbit', 'J.R.R. Tolkien');
inserirLivro.run('1984', 'George Orwell');
inserirLivro.run('Dom Casmurro', 'Machado de Assis');

console.log('Livros inseridos com sucesso!');