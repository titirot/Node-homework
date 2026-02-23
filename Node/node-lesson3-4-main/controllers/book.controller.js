import { books, users } from '../db.js';

export const getAllBooks = (req, res) => {
    let { page = 1, limit = 10, search } = req.query;
    page = parseInt(page);
    limit = parseInt(limit);
    let filteredBooks = books;
    if (search) {
        filteredBooks = books.filter(b => b.title.toLowerCase().includes(search.toLowerCase()));
    }
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const paginatedBooks = filteredBooks.slice(startIndex, endIndex);
    res.json({
        page,
        limit,
        totalBooks: filteredBooks.length,
        books: paginatedBooks
    });
};
export const getBookById = (req, res) => {
    const bookId = parseInt(req.params.id);
    const book = books.find(b => b.id === bookId);  
    if (book) {
        res.json(book);
    }
    else {
        res.status(404).json({ message: 'Book not found' });
    }
};
export const addNewBook = (req, res) => {
    const newBook = req.body;
    books.push(newBook);
    res.status(201).json(newBook);
}
export const updateBookStatus = (req, res) => {
    const bookId = parseInt(req.params.id);
    const book = books.find(b => b.id === bookId);
    if (book) {
        book.title = req.body.title || book.title;
        book.category = req.body.category || book.category;
        book.price = req.body.price || book.price;
        res.json(book);
    } else {
        res.status(404).json({ message: 'Book not found' });
    }
};
export const borrowBook = (req, res) => {
    const bookId = parseInt(req.params.id);
    const { userId } = req.body;
    
    const book = books.find(b => b.id === bookId);
    const user = users.find(u => u.id === userId);

    if (!book) return res.status(404).json({ message: 'Book not found' });
    if (!user) return res.status(404).json({ message: 'User not found' });
    
    if (book.isBorrowed) {
        return res.status(400).json({ message: 'Book is already borrowed' });
    }

  
    book.isBorrowed = true;
    book.borrowingHistory.push({ userId, date: new Date() });

   
    user.borrowedBooks.push(bookId);

    res.json({ message: 'Book borrowed successfully', book, userBorrowedBooks: user.borrowedBooks });
};


export const returnBook = (req, res) => {
    const bookId = parseInt(req.params.id);
    const book = books.find(b => b.id === bookId);

    if (!book) return res.status(404).json({ message: 'Book not found' });
    if (!book.isBorrowed) return res.status(400).json({ message: 'Book is not borrowed' });

    const lastBorrow = book.borrowingHistory[book.borrowingHistory.length - 1];
    const user = users.find(u => u.id === lastBorrow.userId);


    book.isBorrowed = false;

 
    if (user) {
        user.borrowedBooks = user.borrowedBooks.filter(id => id !== bookId);
    }

    res.json({ message: 'Book returned successfully', book });
};