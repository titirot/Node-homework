const { Book } = require('./book');

let arr = [];

const ById = (id) => {
    return arr.find(book => book.id === id) || null;
};

const print = () => {
    console.log(arr);
};

const add = (name, kategory) => {
    const newBook = new Book(name, kategory);
    arr.push(newBook);
};

const deleteBook = (id) => {
    arr = arr.filter(book => book.id !== id);
};

const update = (id, name, kategory, mushal) => {
    const updateBook = ById(id);
    if (updateBook) {
        updateBook.name = name;
        updateBook.kategory = kategory;
        updateBook.mushal = mushal;
    }
};

module.exports = { ById, update, deleteBook, add, print };
