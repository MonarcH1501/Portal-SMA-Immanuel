<link rel="stylesheet" type="text/css" href="../loader.css">
<?php
include "../conn.php";
$tanggal = implode($_POST["tanggal"]); //tanggal
$guru = implode($_POST["guru"]); //kodeguru
$mapel = implode($_POST["mapelfinal"]); //kodemapel
$kelas = implode($_POST["kelasfinal"]); //kelas
@$nis = $_POST["nis"]; //nis
@$sikap = $_POST["sikap"]; //aspek
@$pelanggaran = $_POST["dropdown"]; //kodepelanggaran
@$keterangan = $_POST["keterangan"]; //tindaklanjut
$tapel = $tapel_global;
$query = "INSERT INTO tb_sikap_kelas VALUES";
$status = count($nis);
if ($status != 0) {
    $data_perilaku = 0;//mysqli_query(
        //$mysqli,
       // "SELECT tb_sikap_kelas.kodeguru, tb_sikap_kelas.kodemapel, tb_sikap_kelas.nis, tb_sikap_kelas.jenispelanggaran, tb_sikap_kelas.keterangan, tb_sikap_kelas.tindaklanjut, tb_sikap_kelas.skor FROM `tb_sikap_kelas` WHERE tb_sikap_kelas.kodeguru = '$guru' AND tb_sikap_kelas.tanggal = '$tanggal';"
    //);
    $jumlah = 0;//mysqli_num_rows($data_perilaku);
    if ($jumlah == 0) {
        $index = 0;
        foreach ($nis as $datanis) {
            $cekskor = mysqli_query(
                $connect,
                "SELECT kodepelanggaran,skor,durasi FROM tb_pelanggaran_buku_merah WHERE kodepelanggaran = '$pelanggaran[$index]'"
            );
            $skor = mysqli_fetch_array($cekskor);
            $query .=
                "('','" .
                $tanggal .
                "','" .
                $guru .
                "','" .
                $mapel .
                "','" .
                $nis[$index] .
                "','" .
                $sikap[$index] .
                "','" .
                $pelanggaran[$index] .
                "','" .
                $keterangan[$index] .
                "','" .
                $tapel .
                "','" .
				$skor["skor"] .
                "','" .
                $skor["durasi"] .
                "'),";
            $index++;
        }
        $query = substr($query, 0, strlen($query) - 1) . ";";
        	mysqli_query($mysqli, $query);
    } elseif ($jumlah != 0) {
        $index2 = 0;
        foreach ($nis as $nisberubah) {
            $cekskor2 = mysqli_query(
                $connect,
                "SELECT kodepelanggaran,skor FROM tb_pelanggaran_buku_merah WHERE kodepelanggaran = '$pelanggaran[$index2]'"
            );
            $skor2 = mysqli_fetch_array($cekskor2);
            $ubah[$index2] =
                "UPDATE `tb_sikap_kelas` SET `jenispelanggaran` = '" .
                $sikap[$index2] .
                "',`keterangan` = '" .
                $pelanggaran[$index2] .
                "',`tindaklanjut` = '" .
                $keterangan[$index2] .
                "',`skor` = '" .
                $skor2["skor"] .
                "' WHERE `tb_sikap_kelas`.`kodeguru` = '$guru' AND `tb_sikap_kelas`.`tanggal` = '$tanggal' AND `tb_sikap_kelas`.`nis` = '" .
                $nis[$index2] .
                "'";
            mysqli_query($mysqli, $ubah[$index2]);
            $index2++;
        }
        $mysqli->close();
    }
} else {
    echo "<script type='text/javascript'>
	alert('Data Belum Diisi');
	document.location='perilaku.php';
	</script>";
}
?>
<br><br><br><br><br><br><br><br><h1>Data Berhasil Disimpan</h1>		
<div class="loader2">Loading...</div>
<span id="counter" hidden>3</span>
<script type="text/javascript">
 function countdown() {
    var i = document.getElementById('counter');
    i.innerHTML = parseInt(i.innerHTML)-1;
 if (parseInt(i.innerHTML)<=0) {
  window.location='perilaku.php';
  window.close();
 }
}
setInterval(function(){ countdown(); },1000);
</script>