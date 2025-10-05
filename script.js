// Inisialisasi akun default jika belum ada
if (!localStorage.getItem("accounts")) {
  const defaultAccounts = [
    { username: "admin", password: "admin123", role: "admin" },
    { username: "pengguna", password: "user123", role: "pengguna" }
  ];
  localStorage.setItem("accounts", JSON.stringify(defaultAccounts));
}

// Fungsi login
function login() {
  const username = document.getElementById("username").value.trim().toLowerCase();
  const password = document.getElementById("password").value.trim();

  let loginCount = parseInt(localStorage.getItem("loginCount") || "0");
  localStorage.setItem("loginCount", (++loginCount).toString());

  const accounts = JSON.parse(localStorage.getItem("accounts")) || [];
  const found = accounts.find(acc => acc.username === username && acc.password === password);

  if (found) {
    localStorage.setItem("activeUser", found.username); // Simpan akun aktif
    window.location.href = found.role === "admin" ? "admin.html" : "user.html";
  } else {
    document.getElementById("error-msg").textContent = "❌ Nama atau password salah!";
  }
}