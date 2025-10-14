const mongoose = require('mongoose');
const Book = require('./models/Book');

mongoose.connect('mongodb://localhost:27017/library', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const sampleBooks = [
  {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    isbn: "9780743273565",
    genre: "Fiction",
    year: 1925,
    copies: 5,
    totalCopies: 5,
    description: "A classic novel about the American Dream.",
    cover: "https://images-na.ssl-images-amazon.com/images/I/81bG+wR%2B4ML.jpg"
  },
  {
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    isbn: "9780446310789",
    genre: "Fiction",
    year: 1960,
    copies: 3,
    totalCopies: 3,
    description: "A story about racial injustice in the South.",
    cover: "https://images-na.ssl-images-amazon.com/images/I/91%2B6g0mY4XL.jpg"
  },
  {
    title: "1984",
    author: "George Orwell",
    isbn: "9780451524935",
    genre: "Dystopian",
    year: 1949,
    copies: 4,
    totalCopies: 4,
    description: "A dystopian novel about totalitarianism.",
    cover: "https://images-na.ssl-images-amazon.com/images/I/81s8Zq0w%2BCL.jpg"
  },
  {
    title: "Pride and Prejudice",
    author: "Jane Austen",
    isbn: "9780141439518",
    genre: "Romance",
    year: 1813,
    copies: 2,
    totalCopies: 2,
    description: "A romantic novel about love and class.",
    cover: "https://images-na.ssl-images-amazon.com/images/I/81X%2B1%2B0n%2BFL.jpg"
  },
  {
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    isbn: "9780316769488",
    genre: "Fiction",
    year: 1951,
    copies: 6,
    totalCopies: 6,
    description: "A coming-of-age story.",
    cover: "https://images-na.ssl-images-amazon.com/images/I/81j%2B%2B0n%2BFL.jpg"
  }
];

const seedDB = async () => {
  try {
    await Book.deleteMany({});
    console.log('Cleared existing books.');
    await Book.insertMany(sampleBooks);
    console.log('Sample books inserted successfully.');
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    mongoose.connection.close();
  }
};

seedDB();
