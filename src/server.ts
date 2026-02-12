import express, { Request, Response } from "express";
import path from "path";
import { addBook, readBooks } from "./services/bookFileDb";
import { deleteBook } from "./services/bookFileDb";
import { searchBooks } from "./services/bookFileDb";

const app = express();
const PORT = process.env.PORT || 3000;

// TODO 5: Add middleware for HTML form + JSON + static files
app.use(express.urlencoded({ extended: true })); // for HTML form
app.use(express.json()); // API tester
app.use(express.static(path.join(process.cwd(), "public")));

app.get("/", (req: Request, res: Response) => {
  // TODO 6: Send public/index.html
  res.sendFile(path.join(process.cwd(), "public", "index.html"));

});

app.get("/books", (req: Request, res: Response) => {
  // TODO 7: Return all books as JSON
  const books = readBooks(); 
  return res.json(books);

});

app.post("/books/add", (req: Request, res: Response) => {
  try {
    // TODO 8: Read bookName from req.body.bookName and validate (trim it)
    const bookName = (req.body.bookName)?.trim();
    // If empty -> return res.status(400).send("bookName is required");
    if (!bookName){
      return res.status(400).send("bookName is required");
    }

    // TODO 9: Call addBook(bookName)
    addBook(bookName);
    
    // TODO 10: Redirect to "/" after success
    return res.redirect("/");
 
  } catch (err) {
    console.error(err);
    return res.status(500).send("Server error");
  }
});

// delete functionality
app.post("/books/delete/:bookNo", (req: Request, res: Response) => {
  const bookNo = Number(req.params.bookNo);

  if (isNaN(bookNo)) {
    return res.status(400).send("Invalid book number");
  }

  const deleted = deleteBook(bookNo);

  if (!deleted) {
    return res.status(404).send("Book not found");
  }

  return res.json({ message: "Deleted successfully" });
});

// search books functionality
app.get("/books/search", (req: Request, res: Response) => {
  const keyword = (req.query.keyword as string)?.trim();

  if (!keyword) {
    return res.status(400).send("Keyword is required");
  }

  const results = searchBooks(keyword);

  return res.json(results);
});

app.listen(PORT, () => {
  console.log(`Server running: http://localhost:${PORT}`);
});
