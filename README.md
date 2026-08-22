# API Connect

## Sobre o projeto

A API Connect é uma API REST desenvolvida como um Produto Mínimo Viável (MVP) para realizar o cadastro e o gerenciamento de livros.

O projeto permite cadastrar, consultar, atualizar e excluir livros através de requisições HTTP. A aplicação foi desenvolvida pensando em uma estrutura simples e organizada, separando as rotas, os controllers e a parte responsável pelo armazenamento dos dados.

## Tecnologias utilizadas

* Node.js
* Express
* SQLite
* better-sqlite3
* Postman
* Git e GitHub

## Estrutura do projeto

```text
api-connect/
── controllers/
   └── livrosController.js
── database/
   ├── database.js
   ├── init.js
   ├── seed.js
   └── livros.db
── routes/
    └── livros.js
── .gitignore
── index.js
── package.json
── package-lock.json
── README.md
```

## Como executar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/JoseWSF/api-connect-jose-ferreira.git
```

### 2. Entrar na pasta do projeto

```bash
cd api-connect
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Iniciar o servidor

```bash
node index.js
```

O servidor será iniciado em:

```text
http://localhost:3000
```

## Endpoints

| Método | Endpoint      | Função                 |
| ------ | ------------- | ---------------------- |
| GET    | `/livros`     | Lista todos os livros  |
| GET    | `/livros/:id` | Busca um livro pelo ID |
| POST   | `/livros`     | Cadastra um novo livro |
| PUT    | `/livros/:id` | Atualiza um livro      |
| DELETE | `/livros/:id` | Exclui um livro        |

## Exemplos de utilização

### Listar livros

```http
GET /livros
```

Retorna todos os livros cadastrados.

### Buscar um livro

```http
GET /livros/1
```

Retorna o livro correspondente ao ID informado.

### Cadastrar um livro

```http
POST /livros
```

Corpo da requisição:

```json
{
    "titulo": "O Senhor dos Anéis",
    "autor": "J.R.R. Tolkien"
}
```

Em caso de sucesso, a API retorna o status `201 Created`.

### Atualizar um livro

```http
PUT /livros/1
```

Corpo da requisição:

```json
{
    "titulo": "O Hobbit - Edição Atualizada",
    "autor": "J.R.R. Tolkien"
}
```

Em caso de sucesso, a API retorna o status `200 OK`.

### Excluir um livro

```http
DELETE /livros/1
```

Em caso de sucesso, a API retorna o status `204 No Content`.

## Validações

A API verifica se os campos `titulo` e `autor` foram preenchidos nas operações de cadastro e atualização.

Caso algum campo obrigatório não seja informado, a API retorna:

```json
{
    "error": "Título e autor são obrigatórios"
}
```

com o status `400 Bad Request`.

Quando um livro não é encontrado, a API retorna:

```json
{
    "error": "Livro não encontrado"
}
```

com o status `404 Not Found`.

## Testes

Os endpoints foram testados utilizando o Postman, verificando os métodos GET, POST, PUT e DELETE, além dos principais códigos de resposta HTTP.

## Autor

José Ferreira
