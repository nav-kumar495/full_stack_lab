const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());

// Dummy database
let books = [
    { id: 1, name: "Harry Potter", author: "J.K Rowling" },
    { id: 2, name: "The Alchemist", author: "Paulo Coelho" }
];

// GET API (Fetch all books)
app.get('/books', (req, res) => {
    res.json(books);
});

// GET by ID
app.get('/books/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const book = books.find(b => b.id === id);

    if (book) {
        res.json(book);
    } else {
        res.status(404).send("Book not found");
    }
});

// POST API (Add new book)
app.post('/books', (req, res) => {
    const newBook = {
        id: books.length + 1,
        name: req.body.name,
        author: req.body.author
    };

    books.push(newBook);
    res.status(201).json(newBook);
});

// PUT API (Update book)
app.put('/books/:id', (req, res) => {
    const id = parseInt(req.params.id);
    let book = books.find(b => b.id === id);

    if (book) {
        book.name = req.body.name;
        book.author = req.body.author;
        res.json(book);
    } else {
        res.status(404).send("Book not found");
    }
});

// DELETE API
app.delete('/books/:id', (req, res) => {
    const id = parseInt(req.params.id);
    books = books.filter(b => b.id !== id);
    res.send("Book deleted successfully");
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});