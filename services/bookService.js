const fs = require('fs').promises;
const path = require('path');
const EventEmitter = require('events');

class BookEmitter extends EventEmitter {}
const bookEmitter = new BookEmitter();

const filePath = path.join(__dirname, '../data/books.json');

const readBooks = async () => {
  try {
    const data = await fs.readFile(filePath, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    console.error("Error reading books:", err);
    return [];
  }
};

const writeBooks = async (books) => {
  try {
    await fs.writeFile(filePath, JSON.stringify(books, null, 2));
  } catch (err) {
    console.error("Error writing books:", err);
  }
};

const getAllBooks = async () => {
  return await readBooks();
};

const getBookById = async (id) => {
  const books = await readBooks();
  return books.find(book => book.id === id);
};

const addBook = async (book) => {
  const books = await readBooks();
  books.push(book);
  await writeBooks(books);
  bookEmitter.emit('bookAdded', book);
};

const updateBook = async (id, updatedData) => {
  const books = await readBooks();
  const index = books.findIndex(book => book.id === id);
  if (index !== -1) {
    books[index] = { ...books[index], ...updatedData };
    await writeBooks(books);
    bookEmitter.emit('bookUpdated', books[index]);
    return books[index];
  }
  return null;
};

const deleteBook = async (id) => {
  const books = await readBooks();
  const index = books.findIndex(book => book.id === id);
  if (index !== -1) {
    const deletedBook = books.splice(index, 1)[0];
    await writeBooks(books);
    bookEmitter.emit('bookDeleted', deletedBook);
    return deletedBook;
  }
  return null;
};

bookEmitter.on('bookAdded', (book) => console.log(`Book Added: ${book.title}`));
bookEmitter.on('bookUpdated', (book) => console.log(`Book Updated: ${book.title}`));
bookEmitter.on('bookDeleted', (book) => console.log(`Book Deleted: ${book.title}`));

module.exports = { getAllBooks, getBookById, addBook, updateBook, deleteBook };
