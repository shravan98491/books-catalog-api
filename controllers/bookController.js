import Book from "../models/bookModel.js";

// GET /api/books?author=xyz&title=abc
export const getBooks = async (req, res) => {
  try {
    const { author, title } = req.query;
    const filter = {};
    if (author) filter.author = new RegExp(author, "i");
    if (title) filter.title = new RegExp(title, "i");
    const books = await Book.find(filter);
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/books
export const addBook = async (req, res) => {
  try {
    const { title, author, genre, publishedYear } = req.body;
    const book = new Book({
      title,
      author,
      genre,
      publishedYear,
      createdBy: req.user._id,
    });
    const createdBook = await book.save();
    res.status(201).json(createdBook);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// PUT /api/books/:id
export const updateBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    Object.assign(book, req.body);
    const updated = await book.save();
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/books/:id
export const deleteBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    await book.deleteOne();
    res.json({ message: "Book deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
