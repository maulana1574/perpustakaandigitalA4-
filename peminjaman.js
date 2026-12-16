
function cekForm() {

  const nama = document.getElementById("nama").value;
  const buku = document.getElementById("buku").value;
  const tglPinjam = document.getElementById("tgl_pinjam").value;
  const tglKembali = document.getElementById("tgl_kembali").value;
  const kartu = document.getElementById("kartu").value;
  const lama = document.querySelector('input[name="lama"]:checked');

  if (nama == "") {
    alert("Nama tidak boleh kosong!");
    return false;
  }
  if (buku == "") {
    alert("Judul Buku harus dipilih!");
    return false;
  }
  if (tglPinjam == "") {
    alert("Tanggal Pinjam tidak boleh kosong!");
    return false;
  }
  if (tglKembali == "") {
    alert("Tanggal Kembali tidak boleh kosong!");
    return false;
  }
  if (tglKembali < tglPinjam) {
    alert("Tanggal Kembali tidak boleh sebelum Tanggal Pinjam!");
    return false;
  }
  if (lama == null) {
    alert("Lama Peminjaman harus dipilih!");
    return false;
  }
  if (kartu == "") {
    alert("Foto Kartu Member harus diunggah!");
    return false;
  }

  return true;
}

function pinjam() {

  if (cekForm() == false) {
    return;
  }

  const data = new URLSearchParams();
  data.append("nama", document.getElementById("nama").value);
  data.append("buku", document.getElementById("buku").value);
  data.append("tgl_pinjam", document.getElementById("tgl_pinjam").value);
  data.append("tgl_kembali", document.getElementById("tgl_kembali").value);
  data.append("lama", document.querySelector('input[name="lama"]:checked').value);
  data.append("kartu", document.getElementById("kartu").files[0].name);

  window.open("pinjam.html?" + data.toString(), "_blank");
}

function resetForm() {
  document.getElementById("nama").value = "";
  document.getElementById("buku").value = "";
  document.getElementById("tgl_pinjam").value = "";
  document.getElementById("tgl_kembali").value = "";
  document.getElementById("kartu").value = "";

  var radio = document.querySelectorAll('input[name="lama"]');
  radio[0].checked = false;
  radio[1].checked = false;
}