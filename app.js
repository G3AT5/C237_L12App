// Import required modules
const express = require('express');

// Create an Express application
const app = express();

// Set EJS as the view engine
app.set('view engine', 'ejs');

// Middleware to parse request bodies
app.use(express.urlencoded({ extended: true }));

// In-memory book data. No database is used for this lesson.
let books = [
    { id: 1, title: 'Solo Leveling', author: 'Chu Gong', genre: 'Fantasy', rating: 5 },
    { id: 2, title: 'Atomic Habits', author: 'James Clear', genre: 'Self-Help', rating: 4 }
];

let nextId = 3;

// Define routes below
// ---------------------------------------------------

// Home page
app.get('/', (req, res) => {
    res.render('index');
});

// Show add book form
app.get('/add', (req, res) => {
    res.render('addBook');
});

// Add new book
app.post('/add', (req, res) => {
    const { title, author, genre, rating } = req.body;

    books.push({
        id: nextId++,
        title: title,
        author: author,
        genre: genre,
        rating: Number(rating)
    });

    res.redirect('/books');
});

// View all books
app.get('/books', (req, res) => {
    res.render('viewBooks', { books: books });
});

// Show edit book form
app.get('/edit/:id', (req, res) => {
    const bookId = Number(req.params.id);
    const book = books.find(book => book.id === bookId);

    if (!book) {
        return res.redirect('/books');
    }

    res.render('editBook', { book: book });
});

// Update book
app.post('/edit/:id', (req, res) => {
    const bookId = Number(req.params.id);
    const { title, author, genre, rating } = req.body;

    const book = books.find(book => book.id === bookId);

    if (book) {
        book.title = title;
        book.author = author;
        book.genre = genre;
        book.rating = Number(rating);
    }

    res.redirect('/books');
});

// Delete book
app.post('/delete/:id', (req, res) => {
    const bookId = Number(req.params.id);
    books = books.filter(book => book.id !== bookId);

    res.redirect('/books');
});

// ---------------------------------------------------

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});
