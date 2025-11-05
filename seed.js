import mongoose from "mongoose";
import dotenv from "dotenv";
import Book from "./models/bookModel.js";

dotenv.config();
const userId = "6909aefde9d7c885fa6b85a3"; 
const books = [
   { title: "The Pragmatic Programmer", author: "Andrew Hunt", genre: "Programming", publishedYear: 1999, createdBy: userId },
  { title: "Clean Code", author: "Robert C. Martin", genre: "Programming", publishedYear: 2008, createdBy: userId },
  { title: "You Don't Know JS", author: "Kyle Simpson", genre: "Programming", publishedYear: 2015, createdBy: userId },
  { title: "Design Patterns", author: "Erich Gamma", genre: "Software Engineering", publishedYear: 1994, createdBy: userId },
  { title: "Cracking the Coding Interview", author: "Gayle Laakmann McDowell", genre: "Programming", publishedYear: 2015, createdBy: userId },

  // --- Fiction ---
  { title: "To Kill a Mockingbird", author: "Harper Lee", genre: "Classic Fiction", publishedYear: 1960, createdBy: userId },
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", genre: "Classic Fiction", publishedYear: 1925, createdBy: userId },
  { title: "1984", author: "George Orwell", genre: "Dystopian", publishedYear: 1949, createdBy: userId },
  { title: "Pride and Prejudice", author: "Jane Austen", genre: "Romance", publishedYear: 1813, createdBy: userId },
  { title: "The Catcher in the Rye", author: "J.D. Salinger", genre: "Classic Fiction", publishedYear: 1951, createdBy: userId },

  // --- Sci-Fi & Fantasy ---
  { title: "Dune", author: "Frank Herbert", genre: "Science Fiction", publishedYear: 1965, createdBy: userId },
  { title: "The Hobbit", author: "J.R.R. Tolkien", genre: "Fantasy", publishedYear: 1937, createdBy: userId },
  { title: "The Lord of the Rings", author: "J.R.R. Tolkien", genre: "Fantasy", publishedYear: 1954, createdBy: userId },
  { title: "The Martian", author: "Andy Weir", genre: "Science Fiction", publishedYear: 2011, createdBy: userId },
  { title: "Ender's Game", author: "Orson Scott Card", genre: "Science Fiction", publishedYear: 1985, createdBy: userId },

  // --- Thrillers ---
  { title: "The Da Vinci Code", author: "Dan Brown", genre: "Thriller", publishedYear: 2003, createdBy: userId },
  { title: "Angels & Demons", author: "Dan Brown", genre: "Thriller", publishedYear: 2000, createdBy: userId },
  { title: "Gone Girl", author: "Gillian Flynn", genre: "Thriller", publishedYear: 2012, createdBy: userId },
  { title: "The Girl with the Dragon Tattoo", author: "Stieg Larsson", genre: "Crime Thriller", publishedYear: 2005, createdBy: userId },
  { title: "Shutter Island", author: "Dennis Lehane", genre: "Psychological Thriller", publishedYear: 2003, createdBy: userId },

  // --- Biography & Self-Help ---
  { title: "Becoming", author: "Michelle Obama", genre: "Biography", publishedYear: 2018, createdBy: userId },
  { title: "Educated", author: "Tara Westover", genre: "Biography", publishedYear: 2018, createdBy: userId },
  { title: "Steve Jobs", author: "Walter Isaacson", genre: "Biography", publishedYear: 2011, createdBy: userId },
  { title: "Atomic Habits", author: "James Clear", genre: "Self-Help", publishedYear: 2018, createdBy: userId },
  { title: "The Power of Habit", author: "Charles Duhigg", genre: "Self-Help", publishedYear: 2012, createdBy: userId },

  // --- Business & Finance ---
  { title: "Rich Dad Poor Dad", author: "Robert T. Kiyosaki", genre: "Finance", publishedYear: 1997, createdBy: userId },
  { title: "The Intelligent Investor", author: "Benjamin Graham", genre: "Finance", publishedYear: 1949, createdBy: userId },
  { title: "Zero to One", author: "Peter Thiel", genre: "Business", publishedYear: 2014, createdBy: userId },
  { title: "The Lean Startup", author: "Eric Ries", genre: "Entrepreneurship", publishedYear: 2011, createdBy: userId },
  { title: "Thinking, Fast and Slow", author: "Daniel Kahneman", genre: "Psychology", publishedYear: 2011, createdBy: userId },

];

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    await Book.deleteMany();
    await Book.insertMany(books);
    console.log("✅ Books data seeded successfully!");
    process.exit();
  })
  .catch((err) => {
    console.error("❌ Error seeding books:", err);
    process.exit(1);
  });
