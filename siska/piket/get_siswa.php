<?php
include('../tanggal.php');
include ('../conn.php');

$namakelas = $_GET['nama_kelas'.'0'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
echo "<option>-- Pilih Siswa --</option>";
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'1'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'2'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'3'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'4'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'5'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'6'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'7'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'8'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'9'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'10'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'11'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'12'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'13'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
 
$namakelas = $_GET['nama_kelas'.'14'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'15'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'16'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'17'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'18'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'19'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'20'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'21'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'22'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'23'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'24'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'25'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'26'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'27'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
 
$namakelas = $_GET['nama_kelas'.'28'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'29'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'30'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'31'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'32'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'33'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'34'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'35'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'36'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'37'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'38'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'39'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'40'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'41'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
 
$namakelas = $_GET['nama_kelas'.'42'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'43'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'44'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'45'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'46'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'47'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'48'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'49'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'50'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'51'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'52'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'53'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'54'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'55'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
 
$namakelas = $_GET['nama_kelas'.'56'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'57'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'58'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'59'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'60'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'61'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'62'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'63'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'64'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'65'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'66'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'67'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'68'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'69'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
 
$namakelas = $_GET['nama_kelas'.'70'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'71'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'72'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'73'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'74'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'75'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'76'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'77'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'78'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'79'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'80'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'81'];

$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'82'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'83'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
 
$namakelas = $_GET['nama_kelas'.'84'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'85'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'86'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'87'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'88'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'89'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'90'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'91'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'92'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'93'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'94'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'95'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'96'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'97'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
 
$namakelas = $_GET['nama_kelas'.'98'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'99'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
$namakelas = $_GET['nama_kelas'.'100'];
$kota = mysqli_query($connect,"select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysqli_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}


$namakelas = $_GET['nama_kelas'.'a'];
$kota = mysql_query("select tb_siswa.nis, tb_siswa.nama from tb_siswa, tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas='$namakelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global' ORDER BY nama ASC");
while($k = mysql_fetch_array($kota)){
echo "<option value=\"".$k['nis']."\">".$k['nama']."</option>\n";
}
?>

