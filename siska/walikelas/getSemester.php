<?php
include "../conn.php";
$semester = $_POST['semester'];
$kelas = $_SESSION['kodekelas'];
$tapel = $tapel_global;
$tapel_awal = substr($tapel,0,4); //2018
$tapel_akhir = substr($tapel,-4); //2019
$html = "<table border='2' width='100%' class='tampil-data'>
<tr align='center'>
<th rowspan='2' width='2%'>No</th>
<th rowspan='2' width='7%'>NIS</th>
<th rowspan='2' width='20%'>Nama</th>";
if ($semester<1){
$html .= "<th colspan='4'>Januari<br>$tapel_akhir</th>
<th colspan='4'>Februari<br>$tapel_akhir</th>
<th colspan='4'>Maret<br>$tapel_akhir</th>
<th colspan='4'>April<br>$tapel_akhir</th>
<th colspan='4'>Mei<br>$tapel_akhir</th>
<th colspan='4'>Juni<br>$tapel_akhir</th>
<th colspan='4'>TOTAL</th>";	
} else if ($semester>5)
{
$html .= "<th colspan='4'>Juli<br>$tapel_awal</th>
<th colspan='4'>Agustus<br>$tapel_awal</th>
<th colspan='4'>September<br>$tapel_awal</th>
<th colspan='4'>Oktober<br>$tapel_awal</th>
<th colspan='4'>November<br>$tapel_awal</th>
<th colspan='4'>Desember<br>$tapel_awal</th>
<th colspan='4'>TOTAL</th>";	
}
$html .= "</tr><tr><th width='2%'>S</th>
<th width='2%'>I</th>
<th width='2%'>A</th>
<th width='2%'>B</th>
<th width='2%'>S</th>
<th width='2%'>I</th>
<th width='2%'>A</th>
<th width='2%'>B</th>
<th width='2%'>S</th>
<th width='2%'>I</th>
<th width='2%'>A</th>
<th width='2%'>B</th>
<th width='2%'>S</th>
<th width='2%'>I</th>
<th width='2%'>A</th>
<th width='2%'>B</th>
<th width='2%'>S</th>
<th width='2%'>I</th>
<th width='2%'>A</th>
<th width='2%'>B</th>
<th width='2%'>S</th>
<th width='2%'>I</th>
<th width='2%'>A</th>
<th width='2%'>B</th>
<th width='2%'>S</th>
<th width='2%'>I</th>
<th width='2%'>A</th>
<th width='2%'>B</th></tr><tr>";
$data = mysqli_query($connect,"SELECT tb_siswa_detail.kodekelas,tb_siswa.nama,tb_siswa.nis FROM tb_siswa JOIN tb_siswa_detail WHERE tb_siswa_detail.nis = tb_siswa.nis AND tb_siswa_detail.kodekelas = '$kelas' AND tb_siswa_detail.tahunpelajaran = '$tapel_global' ORDER BY tb_siswa.nama ASC");
if ($data == FALSE){
die(mysqli_errno());
}
$no=1;
while ($hasil = mysqli_fetch_array($data)){
$html .="</tr><tr>
<td align=center style='  padding-top:5px;
  padding-bottom:5px;
  padding-right:10px; '>$no</td>
<td style='  padding-top:5px;
  padding-bottom:5px;
  padding-right:10px; '>&nbsp;$hasil[nis]</td>
<td style='  padding-top:5px;
  padding-bottom:5px;
  padding-right:10px; '>$hasil[nama]</td>";
////////////////////////////////////////////////////////////////  
$no++;
if ($semester==6){
for($n=$semester+1; $n < 13; $n++)
{
$data3=mysqli_query($connect,"SELECT COUNT(*) AS jumdata FROM tb_siswa_detail,tb_siswa,tb_absen
WHERE tb_siswa.nis = tb_absen.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas='$kelas' AND MONTH(tb_absen.tanggal)='$n' AND tb_absen.absen='S' AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_absen.tanggal)='$tapel_awal'");
$hasil2=mysqli_fetch_array($data3);
if ($hasil2['jumdata']==0){
$tampil_hasil = "<td align='center'>"."."."</td>";
} else {
$tampil_hasil = "<td align='center' bgcolor='#199FD2'><b>".$hasil2['jumdata']."</b></td>";
}
$html .= "$tampil_hasil";
$data3=mysqli_query($connect,"SELECT COUNT(*) AS jumdata FROM tb_siswa_detail,tb_siswa,tb_absen
WHERE tb_siswa.nis = tb_absen.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas='$kelas' AND MONTH(tb_absen.tanggal)='$n' AND tb_absen.absen='I' AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_absen.tanggal)='$tapel_awal'");
$hasil2=mysqli_fetch_array($data3);
if ($hasil2['jumdata']==0){
$tampil_hasil = "<td align='center'>"."."."</td>";
} else {
$tampil_hasil = "<td align='center' bgcolor='#EADC0A'><b>".$hasil2['jumdata']."</b></td>";
}
$html .= "$tampil_hasil";
$data3=mysqli_query($connect,"SELECT COUNT(*) AS jumdata FROM tb_siswa_detail,tb_siswa,tb_absen
WHERE tb_siswa.nis = tb_absen.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas='$kelas' AND MONTH(tb_absen.tanggal)='$n' AND tb_absen.absen='A' AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_absen.tanggal)='$tapel_awal'");
$hasil2=mysqli_fetch_array($data3);
if ($hasil2['jumdata']==0){
$tampil_hasil = "<td align='center'>"."."."</td>";
} else {
$tampil_hasil = "<td align='center' bgcolor='#EB5860'><b>".$hasil2['jumdata']."</b></td>";
}
$html .= "$tampil_hasil";
$data3=mysqli_query($connect,"SELECT COUNT(*) AS jumdata FROM tb_siswa_detail,tb_siswa,tb_absen
WHERE tb_siswa.nis = tb_absen.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas='$kelas' AND MONTH(tb_absen.tanggal)='$n' AND tb_absen.absen='B' AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_absen.tanggal)='$tapel_awal'");
$hasil2=mysqli_fetch_array($data3);
if ($hasil2['jumdata']==0){
$tampil_hasil = "<td align='center'>"."."."</td>";
} else {
$tampil_hasil = "<td align='center' bgcolor='#3EAB35'><b>".$hasil2['jumdata']."</b></td>";
}
$html .= "$tampil_hasil";
}
$data3=mysqli_query($connect,"SELECT COUNT(*) AS jumdata FROM tb_siswa_detail,tb_siswa,tb_absen
WHERE tb_siswa.nis = tb_absen.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas='$kelas' AND Month(tb_absen.tanggal)>6 AND tb_absen.absen='S' AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_absen.tanggal)='$tapel_awal'");
$hasil2=mysqli_fetch_array($data3);
if ($hasil2['jumdata']==0){
$tampil_hasil = "<td align='center'><b>".$hasil2['jumdata']."</b></td>";
} else {
$tampil_hasil = "<td align='center' bgcolor='#199FD2'><b>".$hasil2['jumdata']."</b></td>";
}
$html .= "$tampil_hasil";
$data3=mysqli_query($connect,"SELECT COUNT(*) AS jumdata FROM tb_siswa_detail,tb_siswa,tb_absen
WHERE tb_siswa.nis = tb_absen.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas='$kelas' AND Month(tb_absen.tanggal)>6 AND tb_absen.absen='I' AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_absen.tanggal)='$tapel_awal'");
$hasil2=mysqli_fetch_array($data3);
if ($hasil2['jumdata']==0){
$tampil_hasil = "<td align='center'><b>".$hasil2['jumdata']."</b></td>";
} else {
$tampil_hasil = "<td align='center' bgcolor='#EADC0A'><b>".$hasil2['jumdata']."</b></td>";
}
$html .= "$tampil_hasil";
$data3=mysqli_query($connect,"SELECT COUNT(*) AS jumdata FROM tb_siswa_detail,tb_siswa,tb_absen
WHERE tb_siswa.nis = tb_absen.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas='$kelas' AND Month(tb_absen.tanggal)>6 AND tb_absen.absen='A' AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_absen.tanggal)='$tapel_awal'");
$hasil2=mysqli_fetch_array($data3);
if ($hasil2['jumdata']==0){
$tampil_hasil = "<td align='center'><b>".$hasil2['jumdata']."</b></td>";
} else {
$tampil_hasil = "<td align='center' bgcolor='#EB5860'><b>".$hasil2['jumdata']."</b></td>";
}
$html .= "$tampil_hasil";
$data3=mysqli_query($connect,"SELECT COUNT(*) AS jumdata FROM tb_siswa_detail,tb_siswa,tb_absen
WHERE tb_siswa.nis = tb_absen.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas='$kelas' AND Month(tb_absen.tanggal)>6 AND tb_absen.absen='B' AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_absen.tanggal)='$tapel_awal'");
$hasil2=mysqli_fetch_array($data3);
if ($hasil2['jumdata']==0){
$tampil_hasil = "<td align='center'><b>".$hasil2['jumdata']."</b></td>";
} else {
$tampil_hasil = "<td align='center' bgcolor='#3EAB35'><b>".$hasil2['jumdata']."</b></td>";
}
$html .= "$tampil_hasil";
} else {
for($n=$semester+1; $n <= 6; $n++)
{
$data3=mysqli_query($connect,"SELECT COUNT(*) AS jumdata FROM tb_siswa_detail,tb_siswa,tb_absen
WHERE tb_siswa.nis = tb_absen.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas='$kelas' AND MONTH(tb_absen.tanggal)='$n' AND tb_absen.absen='S' AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_absen.tanggal)='$tapel_akhir'");
$hasil2=mysqli_fetch_array($data3);
if ($hasil2['jumdata']==0){
$tampil_hasil = "<td align='center'>"."."."</td>";
} else {
$tampil_hasil = "<td align='center' bgcolor='#199FD2'><b>".$hasil2['jumdata']."</b></td>";
}
$html .= "$tampil_hasil";
$data3=mysqli_query($connect,"SELECT COUNT(*) AS jumdata FROM tb_siswa_detail,tb_siswa,tb_absen
WHERE tb_siswa.nis = tb_absen.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas='$kelas' AND MONTH(tb_absen.tanggal)='$n' AND tb_absen.absen='I' AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_absen.tanggal)='$tapel_akhir'");
$hasil2=mysqli_fetch_array($data3);
if ($hasil2['jumdata']==0){
$tampil_hasil = "<td align='center'>"."."."</td>";
} else {
$tampil_hasil = "<td align='center' bgcolor='#EADC0A'><b>".$hasil2['jumdata']."</b></td>";
}
$html .= "$tampil_hasil";
$data3=mysqli_query($connect,"SELECT COUNT(*) AS jumdata FROM tb_siswa_detail,tb_siswa,tb_absen
WHERE tb_siswa.nis = tb_absen.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas='$kelas' AND MONTH(tb_absen.tanggal)='$n' AND tb_absen.absen='A' AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_absen.tanggal)='$tapel_akhir'");
$hasil2=mysqli_fetch_array($data3);
if ($hasil2['jumdata']==0){
$tampil_hasil = "<td align='center'>"."."."</td>";
} else {
$tampil_hasil = "<td align='center' bgcolor='#EB5860'><b>".$hasil2['jumdata']."</b></td>";
}
$html .= "$tampil_hasil";
$data3=mysqli_query($connect,"SELECT COUNT(*) AS jumdata FROM tb_siswa_detail,tb_siswa,tb_absen
WHERE tb_siswa.nis = tb_absen.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas='$kelas' AND MONTH(tb_absen.tanggal)='$n' AND tb_absen.absen='B' AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_absen.tanggal)='$tapel_akhir'");
$hasil2=mysqli_fetch_array($data3);
if ($hasil2['jumdata']==0){
$tampil_hasil = "<td align='center'>"."."."</td>";
} else {
$tampil_hasil = "<td align='center' bgcolor='#3EAB35'><b>".$hasil2['jumdata']."</b></td>";
}
$html .= "$tampil_hasil";
}
$data3=mysqli_query($connect,"SELECT COUNT(*) AS jumdata FROM tb_siswa_detail,tb_siswa,tb_absen
WHERE tb_siswa.nis = tb_absen.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas='$kelas' AND Month(tb_absen.tanggal)<=6 AND tb_absen.absen='S' AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_absen.tanggal)='$tapel_akhir'");
$hasil2=mysqli_fetch_array($data3);
if ($hasil2['jumdata']==0){
$tampil_hasil = "<td align='center'><b>".$hasil2['jumdata']."</b></td>";
} else {
$tampil_hasil = "<td align='center' bgcolor='#199FD2'><b>".$hasil2['jumdata']."</b></td>";
}
$html .= "$tampil_hasil";
$data3=mysqli_query($connect,"SELECT COUNT(*) AS jumdata FROM tb_siswa_detail,tb_siswa,tb_absen
WHERE tb_siswa.nis = tb_absen.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas='$kelas' AND Month(tb_absen.tanggal)<=6 AND tb_absen.absen='I' AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_absen.tanggal)='$tapel_akhir'");
$hasil2=mysqli_fetch_array($data3);
if ($hasil2['jumdata']==0){
$tampil_hasil = "<td align='center'><b>".$hasil2['jumdata']."</b></td>";
} else {
$tampil_hasil = "<td align='center' bgcolor='#EADC0A'><b>".$hasil2['jumdata']."</b></td>";
}
$html .= "$tampil_hasil";
$data3=mysqli_query($connect,"SELECT COUNT(*) AS jumdata FROM tb_siswa_detail,tb_siswa,tb_absen
WHERE tb_siswa.nis = tb_absen.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas='$kelas' AND Month(tb_absen.tanggal)<=6 AND tb_absen.absen='A' AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_absen.tanggal)='$tapel_akhir'");
$hasil2=mysqli_fetch_array($data3);
if ($hasil2['jumdata']==0){
$tampil_hasil = "<td align='center'><b>".$hasil2['jumdata']."</b></td>";
} else {
$tampil_hasil = "<td align='center' bgcolor='#EB5860'><b>".$hasil2['jumdata']."</b></td>";
}
$html .= "$tampil_hasil";
$data3=mysqli_query($connect,"SELECT COUNT(*) AS jumdata FROM tb_siswa_detail,tb_siswa,tb_absen
WHERE tb_siswa.nis = tb_absen.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas='$kelas' AND Month(tb_absen.tanggal)<=6 AND tb_absen.absen='B' AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_absen.tanggal)='$tapel_akhir'");
$hasil2=mysqli_fetch_array($data3);
if ($hasil2['jumdata']==0){
$tampil_hasil = "<td align='center'><b>".$hasil2['jumdata']."</b></td>";
} else {
$tampil_hasil = "<td align='center' bgcolor='#3EAB35'><b>".$hasil2['jumdata']."</b></td>";
}
$html .= "$tampil_hasil";
}
}

///////////////////////////////////////////////////////////////
$html .="</table><div class=line></div>";
$callback = array('data_rekap'=>$html); 
echo json_encode($callback);
?>
