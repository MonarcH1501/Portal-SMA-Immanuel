<?php
include "../conn.php";
$semester = $_POST['semesterterlambat'];
$kelas = $_SESSION['kodekelas'];
$tapel = $tapel_global;
$tapel_awal = substr($tapel,0,4); //2018
$tapel_akhir = substr($tapel,-4); //2019
$html = "<b><center>*TP = Terlambat masuk 06.45 WIB&nbsp;&nbsp;&nbsp;||&nbsp;&nbsp;&nbsp;TM = Terlambat masuk pada jam pelajaran</b></center><table border='2' width='100%' class='tampil-data' style='margin-top:10px;'>
<tr align='center'>
<th rowspan='2' width='2%'>No</th>
<th rowspan='2' width='8%'>NIS</th>
<th rowspan='2' width='20%'>Nama</th>";
if ($semester<1){
$html .= "<th colspan='2' width='10%'>Januari<br>$tapel_akhir</th>
<th colspan='2' width='10%'>Februari<br>$tapel_akhir</th>
<th colspan='2' width='10%'>Maret<br>$tapel_akhir</th>
<th colspan='2' width='10%'>April<br>$tapel_akhir</th>
<th colspan='2' width='10%'>Mei<br>$tapel_akhir</th>
<th colspan='2' width='10%'>Juni<br>$tapel_akhir</th>
<th colspan='2' width='10%'>TOTAL</th>";	
} else if ($semester>5)
{
$html .= "<th colspan='2' width='10%'>Juli<br>$tapel_awal</th>
<th colspan='2' width='10%'>Agustus<br>$tapel_awal</th>
<th colspan='2' width='10%'>September<br>$tapel_awal</th>
<th colspan='2' width='10%'>Oktober<br>$tapel_awal</th>
<th colspan='2' width='10%'>November<br>$tapel_awal</th>
<th colspan='2' width='10%'>Desember<br>$tapel_awal</th>
<th colspan='2' width='10%'>TOTAL</th>";	
}
$html .= "</tr><tr align=center><th width='5%'>TP</th>
<th width='5%'>TM</th>
<th width='5%'>TP</th>
<th width='5%'>TM</th>
<th width='5%'>TP</th>
<th width='5%'>TM</th>
<th width='5%'>TP</th>
<th width='5%'>TM</th>
<th width='5%'>TP</th>
<th width='5%'>TM</th>
<th width='5%'>TP</th>
<th width='5%'>TM</th>
<th width='5%'>TP</th>
<th width='5%'>TM</th>
</tr><tr>";
$data = mysqli_query($conn,"SELECT tb_siswa_detail.kodekelas,tb_siswa.nama,tb_siswa.nis FROM tb_siswa JOIN tb_siswa_detail WHERE tb_siswa_detail.nis = tb_siswa.nis AND tb_siswa_detail.kodekelas = '$kelas' AND tb_siswa_detail.tahunpelajaran = '$tapel_global' ORDER BY tb_siswa.nama ASC");
if ($data == FALSE){
die(mysqli_errno());
}
$no=1;
while ($hasil = mysqli_fetch_array($data)){
$nama = explode(" ",$hasil['nama']);
				if (count($nama)== 1){
				$tampil = $hasil['nama'];
				} else if (count($nama)==2){
				$tampil = $nama[0]." ".$nama[1][0].".";	
				} else {
				$depan = $nama[0];
				$tengah = $nama[1][0].". ";
				$belakang = $nama[2][0].". ";
				if (isset($nama[3][0])){
				$belakang2 = $nama[3][0].". ";
				} else {
				$belakang2 = "";	
				}
				if (isset($nama[4][0])){
				$belakang3 = $nama[4][0].". ";
				} else {
				$belakang3 = "";	
				}
				if (isset($nama[5][0])){
				$belakang4 = $nama[5][0].". ";
				} else {
				$belakang4 = "";	
				}
				if (isset($nama[6][0])){
				$belakang5 = $nama[6][0].". ";
				} else {
				$belakang5 = "";	
				}
				if (isset($nama[7][0])){
				$belakang6 = $nama[7][0].". ";
				} else {
				$belakang6 = "";	
				}																
				$tampil = $depan." ".$tengah." ".$belakang.$belakang2.$belakang3.$belakang4.$belakang5.$belakang6;
				}
$html .="</tr><tr>
<td align=center style='  padding-top:5px;
  padding-bottom:5px;
  padding-right:10px; '>$no</td>
<td style='  padding-top:5px;
  padding-bottom:5px;
  padding-right:10px; '>&nbsp;$hasil[nis]</td>
<td style='  padding-top:5px;
  padding-bottom:5px;
  padding-right:10px; '>$tampil</td>";
////////////////////////////////////////////////////////////////  
$no++;
if ($semester==6){
for($n=$semester+1; $n < 13; $n++)
{
$data3=mysqli_query($conn,"SELECT COUNT(*) AS jumdata
FROM tb_siswa_detail,tb_siswa,tb_terlambat
WHERE tb_siswa.nis = tb_terlambat.nis
AND tb_siswa_detail.nis=tb_siswa.nis 
AND kodekelas='$kelas' AND MONTH(tb_terlambat.tanggal)='$n' 
AND tb_terlambat.status='TP' AND tb_siswa.nis='$hasil[nis]' 
AND YEAR(tb_terlambat.tanggal)='$tapel_awal'");
$hasil2=mysqli_fetch_array($data3);
if ($hasil2['jumdata']==0){
$tampil_hasil = "<td align='center'>"."."."</td>";
} else {
$tampil_hasil = "<td align='center' bgcolor='#199FD2'><b>".$hasil2['jumdata']."</b></td>";
}
$html .= "$tampil_hasil";
$data3=mysqli_query($conn,"SELECT COUNT(*) AS jumdata
FROM tb_siswa_detail,tb_siswa,tb_terlambat
WHERE tb_siswa.nis = tb_terlambat.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas='$kelas' AND MONTH(tb_terlambat.tanggal)='$n' AND tb_terlambat.status='TM' AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_terlambat.tanggal)='$tapel_awal'");
$hasil2=mysqli_fetch_array($data3);
if ($hasil2['jumdata']==0){
$tampil_hasil = "<td align='center'>"."."."</td>";
} else {
$tampil_hasil = "<td align='center' bgcolor='#EADC0A'><b>".$hasil2['jumdata']."</b></td>";
}
$html .= "$tampil_hasil";
}
$data3=mysqli_query($conn,"SELECT COUNT(*) AS jumdata FROM tb_siswa_detail,tb_siswa,tb_terlambat
WHERE tb_siswa.nis = tb_terlambat.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas='$kelas' AND Month(tb_terlambat.tanggal)>6 AND tb_terlambat.status='TP' AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_terlambat.tanggal)='$tapel_awal'");
$hasil2=mysqli_fetch_array($data3);
if ($hasil2['jumdata']==0){
$tampil_hasil = "<td align='center'><b>".$hasil2['jumdata']."</b></td>";
} else {
$tampil_hasil = "<td align='center' bgcolor='#199FD2'><b>".$hasil2['jumdata']."</b></td>";
}
$html .= "$tampil_hasil";
$data3=mysqli_query($conn,"SELECT COUNT(*) AS jumdata FROM tb_siswa_detail,tb_siswa,tb_terlambat
WHERE tb_siswa.nis = tb_terlambat.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas='$kelas' AND Month(tb_terlambat.tanggal)>6 AND tb_terlambat.status='TM' AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_terlambat.tanggal)='$tapel_awal'");
$hasil2=mysqli_fetch_array($data3);
if ($hasil2['jumdata']==0){
$tampil_hasil = "<td align='center'><b>".$hasil2['jumdata']."</b></td>";
} else {
$tampil_hasil = "<td align='center' bgcolor='#EADC0A'><b>".$hasil2['jumdata']."</b></td>";
}
$html .= "$tampil_hasil";
} else {
for($n=$semester+1; $n <= 6; $n++)
{
$data3=mysqli_query($conn,"SELECT COUNT(*) AS jumdata
FROM tb_siswa_detail,tb_siswa,tb_terlambat
WHERE tb_siswa.nis = tb_terlambat.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas='$kelas' AND MONTH(tb_terlambat.tanggal)='$n' AND tb_terlambat.status='TP' AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_terlambat.tanggal)='$tapel_akhir'");
$hasil2=mysqli_fetch_array($data3);
if ($hasil2['jumdata']==0){
$tampil_hasil = "<td align='center'>"."."."</td>";
} else {
$tampil_hasil = "<td align='center' bgcolor='#199FD2'><b>".$hasil2['jumdata']."</b></td>";
}
$html .= "$tampil_hasil";
$data3=mysqli_query($conn,"SELECT COUNT(*) AS jumdata
FROM tb_siswa_detail,tb_siswa,tb_terlambat
WHERE tb_siswa.nis = tb_terlambat.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas='$kelas' AND MONTH(tb_terlambat.tanggal)='$n' AND tb_terlambat.status='TM' AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_terlambat.tanggal)='$tapel_akhir'");
$hasil2=mysqli_fetch_array($data3);
if ($hasil2['jumdata']==0){
$tampil_hasil = "<td align='center'>"."."."</td>";
} else {
$tampil_hasil = "<td align='center' bgcolor='#EADC0A'><b>".$hasil2['jumdata']."</b></td>";
}
$html .= "$tampil_hasil";
}
$data3=mysqli_query($conn,"SELECT COUNT(*) AS jumdata FROM tb_siswa_detail,tb_siswa,tb_terlambat
WHERE tb_siswa.nis = tb_terlambat.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas='$kelas' AND Month(tb_terlambat.tanggal)<=6 AND tb_terlambat.status='TP' AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_terlambat.tanggal)='$tapel_akhir'");
$hasil2=mysqli_fetch_array($data3);
if ($hasil2['jumdata']==0){
$tampil_hasil = "<td align='center'><b>".$hasil2['jumdata']."</b></td>";
} else {
$tampil_hasil = "<td align='center' bgcolor='#199FD2'><b>".$hasil2['jumdata']."</b></td>";
}
$html .= "$tampil_hasil";
$data3=mysqli_query($conn,"SELECT COUNT(*) AS jumdata FROM tb_siswa_detail,tb_siswa,tb_terlambat
WHERE tb_siswa.nis = tb_terlambat.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas='$kelas' AND Month(tb_terlambat.tanggal)<=6 AND tb_terlambat.status='TM' AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_terlambat.tanggal)='$tapel_akhir'");
$hasil2=mysqli_fetch_array($data3);
if ($hasil2['jumdata']==0){
$tampil_hasil = "<td align='center'><b>".$hasil2['jumdata']."</b></td>";
} else {
$tampil_hasil = "<td align='center' bgcolor='#EADC0A'><b>".$hasil2['jumdata']."</b></td>";
}
$html .= "$tampil_hasil";
}
}

///////////////////////////////////////////////////////////////
$html .="</table><div class=line></div>";
$callback = array('data_terlambat'=>$html); 
echo json_encode($callback);
?>
