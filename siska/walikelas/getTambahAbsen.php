<?php
include "../conn.php";
$tapel = $tapel_global;
$tambah = $_POST['tambah'];
$validasi = $_POST['validasi'];
$tanggalpick = $_POST['tanggalpick'];
$guru = $_POST['guru'];
$kelas = htmlspecialchars($_POST['kelas']);
$kegiatan = $_POST['kegiatan'];
$detilkegiatan = $_POST['detilkegiatan'];
$akumulasi = $validasi."-".$tanggalpick."-".$guru."-".$kelas."-".$kegiatan."-".$detilkegiatan;
$user = $_SESSION['username'];
$username = mysqli_query($connect,"SELECT tb_user.kodekelas,tb_user.tahunpelajaran,tb_user.hakakses,tb_guru.nama,tb_walikelas.kodeguru
FROM tb_user
JOIN tb_walikelas 
ON tb_user.username = tb_walikelas.kodewalikelas
JOIN tb_guru
ON tb_guru.kodeguru = tb_walikelas.kodeguru
WHERE tb_user.username= '$user'");
$data = mysqli_fetch_array($username);
if ($tambah > 10){
$total = 10;	
} else {
$total = $tambah;	
}
$kelas = $_SESSION['kodekelas'];
if ($total>0){
$html = "<form action='simpanAbsen.php' method='post'>";
$html .= "<table width=96% align=center rules='none'>";
$baris = $total+1;
$html .= "<tr><td rowspan=$baris>Absensi<br>Peserta Didik</td></tr>";
$html .= "<input type=text hidden id=validasi name=validasi[] value=$validasi>
<input type=text hidden id=tanggalpick name=tanggalpick value=$tanggalpick>
<input type=text hidden id=guru name=guru[] value=$guru>
<input type=text hidden id=kelas name=kelas[] value='$kelas'>
<input type=text hidden id=kegiatan name=kegiatan[] value=$kegiatan>
<input type=text hidden id=detilkegiatan name=detilkegiatan[] value=$detilkegiatan>";	
for($i=1;$i<=$total;$i++){
$data_siswa = mysqli_query($mysqli,"SELECT tb_siswa.nis, tb_siswa.nama, tb_siswa_detail.kodekelas
			FROM tb_siswa
			INNER JOIN tb_siswa_detail
			ON tb_siswa.nis=tb_siswa_detail.nis
			WHERE tb_siswa_detail.kodekelas='$_SESSION[kodekelas]' AND tb_siswa_detail.tahunpelajaran='$tapel_global'");
$html .= "<tr><td><select name=siswa[] class='dropdown-absen' style=margin-bottom:5px;><option value='' style='display:none'>-- Pilih Peserta Didik --</option>";			
			while ($baris = mysqli_fetch_array($data_siswa)){
			$html .= "<option value=$baris[nis]>$baris[nama]</option>";
			}
			$html .= "</select></td>";
$html .= "<td><select name=absen[] class='dropdown-absen' style=margin-bottom:5px;>
<option value='' style='display:none'>-- Pilih Absensi --</option>
<option value='S'>Sakit</option>
<option value='I'>Izin</option>
<option value='A'>Alpa</option>
</select></td>";
}
$html .= "<tr><td colspan=4 align=right style=padding-bottom:15px;><input type='submit' name='simpan' value='Simpan' class='loginbtn'></td></tr>";
$html .= "</table>";	
}
else {
$html = "";
}
///////////////////////////////////////////////////////////////

$callback = array('data_tambah_absen'=>$html); 
echo json_encode($callback);
?>