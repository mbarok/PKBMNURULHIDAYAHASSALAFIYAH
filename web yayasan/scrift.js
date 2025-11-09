function toggleSound(id) {
  const video = document.getElementById(id);
  video.muted = !video.muted;
  if (!video.muted) video.volume = 1.0;
}
if(localStorage.getItem('role') !== "guru"){
  alert("Hanya guru yang dapat menambahkan materi!");
  window.location.href = "kelas7.html";
  window.location.href = "kelas8.html";
  window.location.href = "kelas9.html";
  window.location.href = "kelas10.html";
  window.location.href = "kelas11.html";
  window.location.href = "kelas12.html";
}
localStorage.setItem('username', 'NamaPengguna');
const accounts = JSON.parse(localStorage.getItem("accounts") || "[]");
const user = accounts.find(a => a.name === name && a.role === role);
if(!user) { alert("Akun tidak ditemukan!"); return; }
localStorage.setItem("role", user.role);
localStorage.setItem("nama", user.name);

JSON.parse(localStorage.getItem("materials") || "[]");
const role = localStorage.getItem("role") || "siswa";
if(role === "guru") form.classList.remove("hidden");
else notice.classList.remove("hidden");
// ===== CEK LOGIN =====
if(!currentUser){
    alert("Silakan login terlebih dahulu!");
    window.location.href = "index.html";
}

// ===== BATAS AKSES SISWA =====
if(currentUser && currentUser.role === "siswa"){
    formContainer.style.display = "none";
}

