<?php
// Load file koneksi.php
include "../conn.php";

// Ambil data ID Provinsi yang dikirim via ajax post
$mapel = $_POST["mapel"];

// Buat query untuk menampilkan data kota dengan provinsi tertentu (sesuai yang dipilih user pada form)
$sql = mysqli_query(
    $connect,
    "SELECT * FROM tb_mapel WHERE kodemapel='" . $mapel . "'"
);

// Buat variabel untuk menampung tag-tag option nya
// Set defaultnya dengan tag option Pilih
$html = "<option value='0'>-- Pilih Kelas --</option>";

$data = mysqli_fetch_array($sql); // Ambil semua data dari hasil eksekusi $sql
$kelas_res = $data["kodekelas"];
$arr_kelas = explode(",", $kelas_res);
foreach ($arr_kelas as $kelas) {
    $html .= "<option value='" . $kelas . "'>" . $kelas . "</option>"; // Tambahkan tag option ke variabel $html
}
$callback = ["data_kelas" => $html]; // Masukan variabel html tadi ke dalam array $callback dengan index array : data_kota

echo json_encode($callback); // konversi varibael $callback menjadi JSON
?>
