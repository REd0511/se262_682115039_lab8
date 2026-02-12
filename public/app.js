const bookList = document.getElementById("book-list");
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");

// Load all books
function loadBooks() {
  fetch("/books")
    .then(res => res.json())
    .then(data => renderBooks(data));
}

function renderBooks(books) {
  bookList.innerHTML = "";

  if (books.length === 0) {
    bookList.innerHTML = "<p>No books found</p>";
    return;
  }

  books.forEach(book => {
    const div = document.createElement("div");

    div.innerHTML = `
      ${book.bookNo} - ${book.bookName}
      <button onclick="deleteBook(${book.bookNo})">
        Delete
      </button>
    `;

    bookList.appendChild(div);
  });
}

// ✅ DELETE FUNCTION
function deleteBook(bookNo) {
  fetch(`/books/delete/${bookNo}`, {
    method: "POST"
  })
    .then(() => loadBooks()); // reload list after delete
}

// Search
searchForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const keyword = searchInput.value.trim();

  fetch(`/books/search?keyword=${keyword}`)
    .then(res => res.json())
    .then(data => renderBooks(data));
});

// Load on start
loadBooks();
