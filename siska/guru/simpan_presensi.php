<link rel="stylesheet" type="text/css" href="../loader.css">
<?php
include "../conn.php";
$tanggal = $_POST['tanggal']; //tanggal
$jammapel = implode(",", $_POST["jammapel"]);
$guru = implode($_POST["guru"]);
$mapel = implode($_POST["mapelfinal"]);
$kelas = implode($_POST["kelasfinal"]);
$hadir = isset($_POST["hadir"]) ? $_POST["hadir"] : "";
$nihil = isset($_POST["hadir"][0]) ? 1 : 0;
//Perlakuan Spesial
@$nis = $_POST["nis"];
@$absen = $_POST["dropdown"];
@$keterangan = $_POST["keterangan"];
//
$tapel = $tapel_global;
if ($nihil == "1") {
    $cekStatus = mysqli_query(
        $mysqli,
        "SELECT * FROM `tb_status_presensi` WHERE kodemapel = '$mapel' AND tanggal='$tanggal'"
    );
    $numBaris = mysqli_num_rows($cekStatus);
    if ($numBaris == 0) {
        $nihilTambah = "INSERT INTO `tb_status_presensi` VALUES ('','$tanggal','$jammapel','$kelas','$guru','$mapel', 'sudah', '0', '$tapel')";
        $mysqli->query($nihilTambah);
    } else {
        $nihilUpdate = "UPDATE `tb_status_presensi` SET `jampelajaran` = '$jammapel', `status` = 'sudah', `kodekelas` = '$kelas', `kodemapel` = '$mapel' WHERE kodeguru = '$guru' AND tanggal = '$tanggal'";
        $mysqli->query($nihilUpdate);
    }
} else {
    $index = 0;
    while ($index < count($nis)) {
        //Yang pakai index : NIS,Absen,Keterangan
        $dataNis = $nis[$index];
        $dataAbsen = $absen[$index];
        $dataKet = $keterangan[$index];
        $cekPresensi = mysqli_query(
            $mysqli,
            "SELECT * FROM `tb_presensi` WHERE kodeguru='$guru' AND nis='$dataNis' AND tanggal='$tanggal'"
        );
        $validasiPresensi = mysqli_num_rows($cekPresensi);
        if ($validasiPresensi == 0) {
            $presensiTambah = "INSERT INTO `tb_presensi` (`no`, `tanggal`, `jampelajaran`, `kodeguru`, `kodemapel`, `nis`, `absen`, `keterangan`, `tahunpelajaran`) VALUES ('', '$tanggal', '$jammapel', '$guru', '$mapel', '$dataNis', '$dataAbsen', '$dataKet', '$tapel_global')";
            mysqli_query($mysqli, $presensiTambah);
        } else {
            $presensiUpdate = "UPDATE `tb_presensi` SET `jampelajaran` = '$jammapel', `absen` = '$dataAbsen', `keterangan` = '$dataKet' WHERE kodemapel='$mapel' AND nis='$dataNis' AND tanggal ='$tanggal'";
            mysqli_query($mysqli, $presensiUpdate);
        }
        $index++;
    }
    //Masuk ke Status Presensi
    $cekBaris = mysqli_query(
        $mysqli,
        "SELECT COUNT(absen) as absen
FROM tb_presensi
WHERE kodemapel='$mapel' AND tanggal='$tanggal'"
    );
    $arrayBaris = mysqli_fetch_array($cekBaris);
    $jumlahBaris = $arrayBaris["absen"];
    $cekStatus1 = mysqli_query(
        $mysqli,
        "SELECT * FROM `tb_status_presensi` WHERE kodemapel = '$mapel' AND tanggal='$tanggal'"
    );
    $numBaris1 = mysqli_num_rows($cekStatus1);
    if ($numBaris1 == 0) {
        $statusTambah = "INSERT INTO `tb_status_presensi` VALUES ('','$tanggal','$jammapel','$kelas','$guru','$mapel', 'sudah', '$index', '$tapel')";
        $mysqli->query($statusTambah);
    } else {
        $statusUpdate = "UPDATE `tb_status_presensi` SET `jampelajaran` = '$jammapel', `status` = 'sudah', keterangan = '$jumlahBaris' WHERE kodemapel = '$mapel' AND tanggal = '$tanggal'";
        $mysqli->query($statusUpdate);
    }
    //
}

?>
<br><br><br><br><br><br><br><br><h1>Data Berhasil Disimpan</h1>		
<div class="loader2">Loading...</div>
<span id="counter" hidden>4</span>
<script type="text/javascript">
 function countdown() {
    var i = document.getElementById('counter');
    i.innerHTML = parseInt(i.innerHTML)-1;
 if (parseInt(i.innerHTML)<=0) {
  window.location='index.php';
  window.close();
 }
}
setInterval(function(){ countdown(); },1000);
</script>