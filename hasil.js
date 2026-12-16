
const hasil = document.getElementById("hasil");

const data = JSON.parse(localStorage.getItem("dataUsulan"));

function tampilkanData(label, nilai) {
    const p = document.createElement("p");
    p.textContent = label + ": " + nilai;
    hasil.appendChild(p);
}

if (data === null) {
    hasil.textContent = "Belum ada data usulan buku.";
} else {
    tampilkanData("Judul Buku", data.judul);
    tampilkanData("Nama Penulis", data.penulis);
    tampilkanData("Kategori Buku", data.kategori);
    tampilkanData("Alasan Mengusulkan", data.alasan);
    tampilkanData("Nama Pengusul", data.pengusul);
}

function hapusData() {
    localStorage.removeItem("dataUsulan");
    window.location.reload();
}
