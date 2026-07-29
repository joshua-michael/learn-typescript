/**
 * 
 * The school library is building a digital catalog to help students search for books. 
 * Every book must store its ISBN number, title, author's name, total number of pages, 
 * book category, and whether the book is currently available for borrowing.
 * 
 * Task:
 * 1. Define a proper type for the book information.
 * 2. Implement a type that you defined on 3 books data.
 * 
 * display the book data using console.log.
 */

type Book = {
  isbn: string;
  title: string;
  author: string;
  pages: number;
  category: string;
  available: boolean;
};

const book1: Book = {
  isbn: "1",
  title: "Laskar Pelangi",
  author: "Andrea",
  pages: 529,
  category: "Novel",
  available: true,
};

const book2: Book = {
  isbn: "2",
  title: "Negeri 5 Menara",
  author: "Ahmad",
  pages: 423,
  category: "Novel",
  available: false,
};

const book3: Book = {
  isbn: "3",
  title: "Filosofi Kopi",
  author: "Dewi",
  pages: 134,
  category: "Kumpulan Cerpen",
  available: true,
};

console.log(book1);
console.log(book2);
console.log(book3);