const books = [];

// Muat buku dari localStorage atau default
function loadBooks() {
  const stored = JSON.parse(localStorage.getItem("books"));
  if (stored) {
    books.length = 0;
    books.push(...stored);
  } else {
    const defaultBooks = [
      { id: 1, title: "Pemrograman Dasar", author: "Budi Santoso", available: true },
      { id: 2, title: "Cyberpunk Visual", author: "Akbar Vision", available: true },
      { id: 3, title: "JavaScript Interaktif", author: "Jane Smith", available: true }
    ];
    books.push(...defaultBooks);
    localStorage.setItem("books", JSON.stringify(defaultBooks));
  }

  if (document.getElementById("book-list")) {
    displayBooks(books);
  }
}

// Tampilkan buku dalam grid
function displayBooks(bookArray) {
  const container = document.getElementById("book-list");
  container.innerHTML = "";
  bookArray.forEach(book => {
    const div = document.createElement("div");
    div.className = "book";
    div.innerHTML = `
      <h3>${book.title}</h3>
      <p>Penulis: ${book.author}</p>
      <p>Status: ${book.available ? "Tersedia" : "Dipinjam"}</p>
      ${book.available ? `<button onclick="borrowBook(${book.id})">Pinjam</button>` : ""}
    `;
    container.appendChild(div);
  });
}

// Pencarian buku
function searchBooks() {
  const query = document.getElementById("search").value.toLowerCase();
  const filtered = books.filter(book =>
    book.title.toLowerCase().includes(query) ||
    book.author.toLowerCase().includes(query)
  );
  displayBooks(filtered);
}

// Peminjaman buku
function borrowBook(id) {
  const book = books.find(b => b.id === id);
  const activeUser = localStorage.getItem("activeUser");

  if (book && book.available && activeUser) {
    const today = new Date();
    const deadline = new Date(today);
    deadline.setDate(today.getDate() + 7);

    const borrowRecord = {
      title: book.title,
      borrower: activeUser,
      borrowedAt: today.toISOString().split("T")[0],
      deadline: deadline.toISOString().split("T")[0]
    };

    book.available = false;

    let borrowed = JSON.parse(localStorage.getItem("borrowedBooks")) || [];
    borrowed.push(borrowRecord);
    localStorage.setItem("borrowedBooks", JSON.stringify(borrowed));

    let totalBorrowers = parseInt(localStorage.getItem("totalBorrowers") || "0");
    localStorage.setItem("totalBorrowers", (++totalBorrowers).toString());

    localStorage.setItem("books", JSON.stringify(books));
    loadBooks();
    showBorrowedBooks();
    alert(`✅ ${activeUser} meminjam: ${book.title}\nTenggat: ${borrowRecord.deadline}`);
  }
}

// Tampilkan buku yang dipinjam oleh user aktif
function showBorrowedBooks() {
  const container = document.getElementById("borrowed-user-list");
  if (!container) return;

  const activeUser = localStorage.getItem("activeUser");
  const borrowed = JSON.parse(localStorage.getItem("borrowedBooks")) || [];

  const userBorrowed = borrowed.filter(record => record.borrower === activeUser);
  container.innerHTML = "";

  userBorrowed.forEach((record, index) => {
    const div = document.createElement("div");
    div.className = "book";
    div.innerHTML = `
      <h3>${record.title}</h3>
      <p>Tanggal Pinjam: ${record.borrowedAt}</p>
      <p>Tenggat: ${record.deadline}</p>
      <button onclick="returnBook('${record.title}')">Kembalikan</button>
    `;
    container.appendChild(div);
  });
}

// Pengembalian buku
function returnBook(title) {
  let borrowed = JSON.parse(localStorage.getItem("borrowedBooks")) || [];
  const activeUser = localStorage.getItem("activeUser");

  borrowed = borrowed.filter(record => !(record.title === title && record.borrower === activeUser));
  localStorage.setItem("borrowedBooks", JSON.stringify(borrowed));

  let books = JSON.parse(localStorage.getItem("books")) || [];
  const book = books.find(b => b.title === title);
  if (book) book.available = true;
  localStorage.setItem("books", JSON.stringify(books));

  alert(`✅ Buku "${title}" telah dikembalikan!`);
  showBorrowedBooks();
  loadBooks();
}
function glowEffect(message) {
  const glow = document.createElement("div");
  glow.textContent = message;
  glow.style.position = "fixed";
  glow.style.top = "50%";
  glow.style.left = "50%";
  glow.style.transform = "translate(-50%, -50%)";
  glow.style.padding = "20px 40px";
  glow.style.background = "#00ffff";
  glow.style.color = "#000";
  glow.style.fontSize = "20px";
  glow.style.fontWeight = "bold";
  glow.style.borderRadius = "10px";
  glow.style.boxShadow = "0 0 30px #00ffff";
  glow.style.zIndex = "9999";
  glow.style.opacity = "1";
  glow.style.transition = "opacity 1s ease";

  document.body.appendChild(glow);
  setTimeout(() => {
    glow.style.opacity = "0";
    setTimeout(() => document.body.removeChild(glow), 1000);
  }, 1500);
}
glowEffect(`✅ ${activeUser} meminjam: ${book.title}`);
glowEffect(`✅ Buku "${title}" telah dikembalikan!`);

function borrowBook(id) {
  const book = books.find(b => b.id === id);
  const activeUser = localStorage.getItem("activeUser");

  if (!activeUser) {
    alert("❌ Tidak ada pengguna aktif.");
    return;
  }

  // Ambil data peminjaman
  const borrowed = JSON.parse(localStorage.getItem("borrowedBooks")) || [];
  const userBorrowed = borrowed.filter(record => record.borrower === activeUser);

  // Cek batas maksimal
  if (userBorrowed.length >= 3) {
    glowEffect(`⚠️ ${activeUser} sudah meminjam 3 buku!`);
    return;
  }

  if (book && book.available) {
    const today = new Date();
    const deadline = new Date(today);
    deadline.setDate(today.getDate() + 7);

    const borrowRecord = {
      title: book.title,
      borrower: activeUser,
      borrowedAt: today.toISOString().split("T")[0],
      deadline: deadline.toISOString().split("T")[0]
    };

    book.available = false;
    borrowed.push(borrowRecord);
    localStorage.setItem("borrowedBooks", JSON.stringify(borrowed));

    let totalBorrowers = parseInt(localStorage.getItem("totalBorrowers") || "0");
    localStorage.setItem("totalBorrowers", (++totalBorrowers).toString());

    localStorage.setItem("books", JSON.stringify(books));
    loadBooks();
    showBorrowedBooks();
    glowEffect(`✅ ${activeUser} meminjam: ${book.title}\nTenggat: ${borrowRecord.deadline}`);
  }
}