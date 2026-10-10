<link rel="stylesheet" type="text/css" href="../loader.css">
<?php
include "../conn.php";
$tanggal_mentah = $_POST['tanggalpick'];
function ubahTanggal($tanggal_mentah){
 $pisah = explode('/',$tanggal_mentah);
 $array = array($pisah[2],$pisah[0],$pisah[1]);
 $satukan = implode('-',$array);
 return $satukan;
}	
$tanggal = ubahTanggal($tanggal_mentah);
$guru = $_POST['guru_mapel'];
for($i=0;$i<$_POST['jumlah'];$i++){
 $nama = $_POST['nama_siswa'.$i];
 $absen= $_POST['keterangan_absen'.$i];
 $keterangan = $_POST['keterangan'.$i];
// Terlambat Pagi //
	$cekTerlambatPagi = mysqli_query(
            $mysqli,
            "SELECT * FROM `tb_terlambat` WHERE tanggal='$tanggal' AND nis='$nama' AND status='TP' AND tahunpelajaran='$tapel_global'"
        );
        $validasiTerlambatPagi = mysqli_num_rows($cekTerlambatPagi);
if ($validasiTerlambatPagi == 0 AND $absen=="TP") {
$query = "INSERT INTO tb_terlambat (no,tanggal,kodeguru,nis,status,keterangan,tahunpelajaran) values (NULL, '$tanggal', '$guru', '$nama', '$absen', '$keterangan','$tapel_global');";
$mysqli->query($query);
		}else if ($absen=="TP"){
$query = "UPDATE `tb_terlambat` SET `status` = '$absen', `keterangan` = '$keterangan' WHERE tanggal='$tanggal' AND nis='$nama' AND tahunpelajaran='$tapel_global';";			
$mysqli->query($query);	
}
// Terlambat Pagi Selesai //
// Terlambat Masuk //
$cekTerlambatMasuk = mysqli_query(
            $mysqli,
            "SELECT * FROM `tb_terlambat` WHERE tanggal='$tanggal' AND nis='$nama' AND status='TM' AND tahunpelajaran='$tapel_global'"
        );
        $validasiTerlambatMasuk = mysqli_num_rows($cekTerlambatMasuk);

if ($validasiTerlambatMasuk == 0 AND $absen=="TM") {
 $query2 = "INSERT INTO tb_terlambat (no,tanggal,kodeguru,nis,status,keterangan,tahunpelajaran) values (NULL, '$tanggal', '$guru', '$nama', '$absen', '$keterangan','$tapel_global');";
$mysqli->query($query2);
		}else if ($absen=="TM"){
$query2 = "UPDATE `tb_terlambat` SET `status` = '$absen', `keterangan` = '$keterangan' WHERE tanggal='$tanggal' AND nis='$nama' AND tahunpelajaran='$tapel_global';";			
$mysqli->query($query2);	
}
//  Terlambat Masuk Selesai	
}
$mysqli->close();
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