const form = document.getElementById("book-form");
const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const yearInput = document.getElementById("year");
const booksList = document.getElementById("books-list");
const searchInput = document.getElementById("search");

let books = JSON.parse(localStorage.getItem("books")) || [];

function saveBooks() {
  localStorage.setItem("books", JSON.stringify(books));
}

function renderBooks(filter = "") {
  booksList.innerHTML = "";

  books
    .filter((book) => book.title.toLowerCase().includes(filter.toLowerCase()))
    .forEach((book, index) => {
      const bookDiv = document.createElement("div");
      bookDiv.classList.add("book");

      bookDiv.innerHTML = `
        <h3>${book.title}</h3>
        <p>👤 ${book.author}</p>
        <p>📅 ${book.year}</p>
        <div class="actions">
          <button class="edit" onclick="editBook(${index})">Edit</button>
          <button onclick="deleteBook(${index})">Delete</button>
        </div>
      `;

      booksList.appendChild(bookDiv);
    });
}

function addBook(e) {
  e.preventDefault();

  const title = titleInput.value.trim();
  const author = authorInput.value.trim();
  const year = yearInput.value.trim();

  if (!title || !author || !year) return;

  books.push({ title, author, year });
  saveBooks();
  renderBooks();
  form.reset();
}

function deleteBook(index) {
  if (confirm("Are you sure you want to delete this book?")) {
    books.splice(index, 1);
    saveBooks();
    renderBooks();
  }
}

function editBook(index) {
  const book = books[index];
  const newTitle = prompt("Edit title:", book.title);
  const newAuthor = prompt("Edit author:", book.author);
  const newYear = prompt("Edit year:", book.year);

  if (newTitle && newAuthor && newYear) {
    books[index] = { title: newTitle, author: newAuthor, year: newYear };
    saveBooks();
    renderBooks();
  }
}

form.addEventListener("submit", addBook);
searchInput.addEventListener("input", () => {
  renderBooks(searchInput.value);
});

renderBooks();
