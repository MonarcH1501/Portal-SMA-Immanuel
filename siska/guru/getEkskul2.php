<?php
include "../conn.php";
$ekskul = $_POST["ekskul"];
$kelas = $_POST["kelas"];
$sql = mysqli_query(
    $connect,
    "SELECT tb_nilai_ekskul.nis,tb_siswa.nama,tb_siswa_detail.kodekelas,tb_ekskul.namaekskul,tb_nilai_ekskul.nilai,tb_nilai_ekskul.deskripsi
FROM tb_nilai_ekskul
JOIN tb_siswa 
ON tb_nilai_ekskul.nis = tb_siswa.nis
JOIN tb_siswa_detail
ON tb_siswa.nis = tb_siswa_detail.nis
JOIN tb_ekskul
ON tb_nilai_ekskul.kodeekskul = tb_ekskul.kodeekskul
WHERE tb_nilai_ekskul.kodeekskul='$ekskul' AND tb_siswa_detail.kodekelas='$kelas'"
);
$html = "
<form action=edit_ekskul.php method=post>
<input type=hidden id=editekskul name=editekskul value=$ekskul>
<input type=hidden id=editkelas name=editkelas value='$kelas'>
<div align=right><br><button title='Isi atau Ubah Nilai Ekskul' value=edit name=submit_mult type=submit class='isibtn'><img width='20' height='20' src='../images/pencil.png'>Isi Nilai</div>
<table border=1 width=100% cellpadding=5px>
<tr>
</tr>
<tr align=center>
<th width=2%>NO</th>
<th width=25%>Nama</th>
<th width=3%>Kelas</th>
<th width=15%>Nilai</th>
<th>Deskripsi</th>
</tr>";
$no = 1;
while ($data = mysqli_fetch_array($sql)) {
    if ($data["nilai"] == "SB") {
        $nilai = "Sangat Baik";
    } elseif ($data["nilai"] == "B") {
        $nilai = "Baik";
    } elseif ($data["nilai"] == "C") {
        $nilai = "Cukup";
    } elseif ($data["nilai"] == "K") {
        $nilai = "Kurang";
    } else {
        $nilai = "-";
    }
    if ($data["deskripsi"] == "") {
        $deskripsi = "-";
    } else {
        $deskripsi = $data["deskripsi"];
    }
    $input = $deskripsi;

    $pecah = explode("\r\n\r\n", $input);

    $text = "";

    for ($i = 0; $i <= count($pecah) - 1; $i++) {
        $part = str_replace(
            $pecah[$i],
            "<p class=lorem>" . $pecah[$i] . "</p>",
            $pecah[$i]
        );
        $text .= $part;
    }
    $html .= "
<tr>
<td align=center>$no</td>
<td><input type=hidden id=nis name=nis value=$data[nis]>$data[nama]</td>
<td align=center>$data[kodekelas]</td>
<td align=center>$nilai</td>
<td align=justify>$text</td>
</tr>
";
    $no++;
}
$callback = ["data_peserta" => $html];
echo json_encode($callback);
?>

 ?>