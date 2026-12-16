
const form = document.getElementById("formUsulan");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const judul = document.getElementById("judul").value.trim();
    const penulis = document.getElementById("penulis").value.trim();
    const kategori = document.getElementById("kategori").value;
    const alasan = document.getElementById("alasan").value.trim();
    const pengusul = document.getElementById("pengusul").value.trim();

    if (!judul || !penulis || !kategori || !alasan || !pengusul) {
        alert("Semua kolom wajib diisi!");
        return;
    }

    const dataUsulan = {
        judul: judul,
        penulis: penulis,
        kategori: kategori,
        alasan: alasan,
        pengusul: pengusul
    };

    localStorage.setItem("dataUsulan", JSON.stringify(dataUsulan));

    window.location.href = "hasil.html";
});
