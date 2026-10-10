<?php
include "../conn.php";
$ekskul = $_POST["ekskul"];
$sql = mysqli_query(
    $connect,
    "SELECT DISTINCT tb_siswa_detail.kodekelas
FROM tb_siswa_detail
JOIN tb_nilai_ekskul
WHERE tb_nilai_ekskul.kodeekskul='$ekskul' AND tb_siswa_detail.nis=tb_nilai_ekskul.nis"
);
$html = "<option value='0'>-- Pilih Kelas --</option>";
while ($data = mysqli_fetch_array($sql)) {
    // Ambil semua data dari hasil eksekusi $sql
    $html .=
        "<option value='" .
        $data["kodekelas"] .
        "'>" .
        $data["kodekelas"] .
        "</option>"; // Tambahkan tag option ke variabel $html
}
$callback = ["data_kelas" => $html]; // Masukan variabel html tadi ke dalam array $callback dengan index array : data_kota

echo json_encode($callback); // konversi varibael $callback menjadi JSON
?>
