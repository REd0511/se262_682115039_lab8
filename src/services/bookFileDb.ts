import fs from "fs";
import path from "path";

export type Book = {
  bookNo: number;
  bookName: string;
};

type DbShape = { books: Book[] };

const dbPath = path.join(process.cwd(), "data", "books.json");

// TODO 1: Implement readDb(): DbShape
// - If file not found: create data folder + books.json with { books: [] }
// - Read file text (utf-8) and JSON.parse
function readDb(): DbShape {
  try {
    if (!fs.existsSync(dbPath)) {
      fs.mkdirSync(path.dirname(dbPath), { recursive: true });
      fs.writeFileSync(
        dbPath,
        JSON.stringify({ books: [] }, null, 2),
        "utf-8"
      );
    }

    const data = fs.readFileSync(dbPath, "utf-8");

    // if file is empty
    if (!data) {
      return { books: [] };
    }

    return JSON.parse(data);
  } catch (err) {
    console.error("Error reading database:", err);
    return { books: [] };
  }
}

// TODO 2: Implement writeDb(db: DbShape)
// - JSON.stringify(db, null, 2) and writeFileSync utf-8
function writeDb(db: DbShape) {
  // TODO 2
  try {
    const data = JSON.stringify(db, null, 2);
    fs.writeFileSync(dbPath, data, "utf-8");
  } catch (err) {
    console.error("Error writing database:", err);
  }
}

export function readBooks(): Book[] {
  // TODO 3: return readDb().books
  return readDb().books; // TODO 3
}

export function addBook(bookName: string): Book {
  // TODO 4:
  // - read db
  const db = readDb();
  // - find max bookNo
  const maxBookNo = db.books.reduce((max, book) => Math.max(max, book.bookNo), 0);
  // - create newBook { bookNo: max+1, bookName }
  const newBook: Book = { bookNo: maxBookNo + 1, bookName };
  // - push, write db
  db.books.push(newBook);
  writeDb(db);
  // - return newBook
  return newBook;// TODO 4
}

// deleteBooks function
export function deleteBook(bookNo: number): boolean {
  const db = readDb();

  const initialLength = db.books.length;

  db.books = db.books.filter(book => book.bookNo !== bookNo);

  if (db.books.length === initialLength) {
    return false; // not found
  }

  writeDb(db);
  return true;
}

// searchBooks function
export function searchBooks(keyword: string): Book[] {
  const db = readDb();

  return db.books.filter(book =>
    book.bookName.toLowerCase().includes(keyword.toLowerCase())
  );
}
