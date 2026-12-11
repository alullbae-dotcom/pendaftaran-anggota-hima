document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("registrationForm");
  const message = document.getElementById("formMessage");
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");

  // Navigasi mobile.
  navToggle.addEventListener("click", function () {
    const isOpen = mainNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      mainNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Validasi dan simulasi pengiriman formulir.
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    clearErrors();

    const nama = document.getElementById("nama");
    const nim = document.getElementById("nim");
    const email = document.getElementById("email");
    const prodi = document.getElementById("prodi");
    const alasan = document.getElementById("alasan");
    let valid = true;

    if (nama.value.trim().length < 3) {
      showError("namaError", "Nama minimal 3 karakter.");
      valid = false;
    }
    if (!/^[0-9]{5,20}$/.test(nim.value.trim())) {
      showError("nimError", "NIM harus terdiri dari 5–20 angka.");
      valid = false;
    }
    if (!email.validity.valid || email.value.trim() === "") {
      showError("emailError", "Masukkan alamat email dengan format yang benar.");
      valid = false;
    }
    if (!prodi.value) {
      showError("prodiError", "Silakan pilih program studi.");
      valid = false;
    }
    if (alasan.value.trim().length < 10) {
      showError("alasanError", "Alasan bergabung minimal 10 karakter.");
      valid = false;
    }

    if (!valid) {
      message.className = "form-message error";
      message.textContent = "Pendaftaran belum dapat diproses. Periksa kembali data yang wajib diisi.";
      return;
    }

    const namaPendaftar = nama.value.trim();
    message.className = "form-message success";
    message.textContent = "Terima kasih, " + namaPendaftar + "! Data pendaftaran berhasil divalidasi. Ini simulasi; data belum disimpan ke server.";
    form.reset();
  });

  function showError(id, text) {
    document.getElementById(id).textContent = text;
  }
  function clearErrors() {
    document.querySelectorAll(".field-error").forEach(function (el) { el.textContent = ""; });
    message.className = "form-message";
    message.textContent = "";
  }
});
