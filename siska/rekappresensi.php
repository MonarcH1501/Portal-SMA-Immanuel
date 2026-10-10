<!DOCTYPE html>
<html>
<?php include "conn.php";
require("tanggal.php");?>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">

    <title>Sistem Informasi Kesiswaan SMA Kristen Immanuel Pontianak</title>

    <!-- Bootstrap CSS CDN -->
    <link rel="stylesheet" href="https://stackpath.bootstrapcdn.com/bootstrap/4.1.0/css/bootstrap.min.css" integrity="sha384-9gVQ4dYFwwWSjIDZnLEWnxCjeSWFphJiwGPXr1jddIhOegiu1FwO5qRGvFXOdJZ4" crossorigin="anonymous">
    <link href="images/fav.ico" rel="shortcut icon">
    <!-- Our Custom CSS -->
    <link rel="stylesheet" href="style.css">
    <!-- Font Awesome JS -->
    <script defer src="https://use.fontawesome.com/releases/v5.0.13/js/solid.js" integrity="sha384-tzzSw1/Vo+0N5UhStP3bvwWPq+uvzCMfrN1fEFe+xBmv1C/AtVX5K0uZtmcHitFZ" crossorigin="anonymous"></script>
    <script defer src="https://use.fontawesome.com/releases/v5.0.13/js/fontawesome.js" integrity="sha384-6OIrr52G08NpOFSZdxxz1xdNSndlD4vdcf/q2myIUVO0VsqaGHJsB0RaBE01VTOY" crossorigin="anonymous"></script>

</head>

<body>

    <div class="wrapper">
        <!-- Sidebar  -->
        <nav id="sidebar">
            <div class="sidebar-header">
                <img src="images/fav.ico">
                <h4>SISKA SMAK Immanuel</h4>
                <strong>SISKA</strong>
            </div>

            <ul class="list-unstyled components">
                <li>
                    <a href="index.php">
                        <i class="fas fa-home"></i>
                        Beranda
                    </a>
                </li>
                <li class="active">
                    <a href="rekappresensi.php">
                        <i class="fas fa-chart-bar"></i>
                        Rekap Presensi
                    </a>
                </li>
                <li>
                    <a href="#">
                        <i class="fas fa-trophy"></i>
                        Prestasi
                    </a>
                </li>
                <li>
                    <a href = "javascript:void(0)" onclick="document.getElementById('id01').style.display='block'">
                        <i class="fas fa-lock"></i>
                        Login
                    </a>
                </li>
            </ul>

            <ul class="list-unstyled CTAs">
                                            <li>
                    <a href="http://cbtsma.ski.sch.id:5739" class="download" target="_new">			<i class="fas fa-book"></i>&nbsp;&nbsp;E-Rapor SMAKIMM</a>
                </li>
                <li>
                    <a href="https://ski.sch.id/new/sma-kristen-immanuel/" class="article" target="_new"><i class="fas fa-globe"></i>&nbsp;&nbsp;Website SKI</a>
                </li>
                <li>
                    
                    <a href="http://sekolah.data.kemdikbud.go.id/index.php/chome/profil/FB73AF69-B8FD-4FF6-9BBC-B5E8D56B040A" class="article" target="_new">			<i class="fas fa-school"></i>&nbsp;&nbsp;SEKOLAH KITA</a>
                </li>

            </ul>
        </nav>

        <!-- Page Content  -->
        <div id="content">

            <nav class="navbar navbar-expand-lg navbar-light bg-light">
                <div class="container-fluid">

                    <button type="button" id="sidebarCollapse" class="btn btn-info">
                        <i class="fas fa-align-justify"></i>
                        <span></span>
                    </button>
                    <font size="+2">STATUS PRESENSI PER JAM</font>
                    <!--<button class="btn btn-dark d-inline-block d-lg-none ml-auto" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <i class="fas fa-align-justify"></i>
                    </button>

                    <div class="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul class="nav navbar-nav ml-auto">
                            <li class="nav-item active">
                                <a class="nav-link" href="#">Page</a>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link" href="#">Page</a>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link" href="#">Page</a>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link" href="#">Page</a>
                            </li>
                        </ul>
                    </div>-->
                </div>
            </nav>
<!-- This is the start of Content -->
	<script src="datepicker/jquery.js"></script>
    <script src="datepicker/js/gijgo.js" type="text/javascript"></script>
    <link href="datepicker/css/gijgo.css" rel="stylesheet" type="text/css" />
    <form method="post">
	<table width="20%" align="center">
    <tr>
    <td width="100%">
    <input id="datepicker" name="datepicker" readonly placeholder="Tanggal" required onchange="this.form.submit()"/>
    </td>
    </tr>
    </table>
    <br>
    <table width="30%" align="center">
    <tr>
    <td align="center"><button type="button" onclick="document.getElementById('id02').style.display='block'" class="btn kontrolbtn2">Jadwal Guru</button></td>
    <td align="center"><button type="button" onclick="document.getElementById('id03').style.display='block'" class="btn kontrolbtn2">Jadwal Kelas</button></td>
    <td align="center"><button type="button" onclick="location.reload();" class="btn kontrolbtn2"><i class="fas fa-sync"></i></button></td>
    </tr>
    </table>
	<script>
        $('#datepicker').datepicker({
            uiLibrary: 'bootstrap4',modal: true
        });
    </script>
    <br>
    <?php
	$tanggal_cari = 0;
	if (isset($_POST['datepicker'])){
	$datepicker = $_POST['datepicker'];
	function ubahTanggal($datepicker){
 	$pisah = explode('/',$datepicker);
 	$array = array($pisah[2],$pisah[0],$pisah[1]);
 	$satukan = implode('-',$array);
 	return $satukan;
	}
	$tanggal_cari = ubahTanggal($datepicker);
	}
        $data_siswa = mysqli_query($mysqli,"SELECT DISTINCT kodekelas FROM `tb_status_presensi` WHERE tanggal='$tanggal_cari' ORDER By kodekelas ASC");
			$jumlah = mysqli_num_rows($data_siswa);
			$no=1;		
	
	?>
        <table border="2" width="85%" align="center" class="tampil-data" id="tampilkiri">
        <tr align="center">
        <th width="2%" rowspan="2">NO</th>
 		<th width="9%" rowspan="2">Tanggal</th>
        <th width="5%" rowspan="2"><center>Kelas</center></th>
        <th width="2%" rowspan="2">Detail</th>
 		<th colspan="10" width="10%"><center>Status Presensi</center></th>
 		</tr>
<tr align="center">
        <th><center>1</center></th>
 		<th><center>2</center></th>
 		<th><center>3</center></th>
        <th><center>4</center></th>
        <th><center>5</center></th>
		<th><center>6</center></th>
 		<th><center>7</center></th>
 		<th><center>8</center></th>
        <th><center>9</center></th>
        <th><center>10</center></th>
 		</tr>
        
		<?php
			if ($jumlah <= 0 || $tanggal_cari == 0){
			echo "
			<tr>
			<td colspan=14 align=center><br>Tanggal Belum Dipilih atau Belum Ada Isian Presensi<br>&nbsp;</td>
			</tr>
			";	
			} else {
			while ($baris = mysqli_fetch_array($data_siswa)){
			$data_presensi = mysqli_query($mysqli,"SELECT * FROM `tb_status_presensi` WHERE tanggal='$tanggal_cari' and kodekelas='$baris[kodekelas]'");
			$barispresensi = mysqli_fetch_array($data_presensi)
		?>
            <tr>
            <td align="center"><?php echo $no.".";?>
            </td>
            <td align="center"><?php echo tgl_indo($barispresensi['tanggal']);?></td>
            <td align="center"><?php echo $baris['kodekelas'];?></td>
            <td align="center"><button type="button" class="btn kontrolbtn" data-toggle="collapse" data-target="<?php echo "#collapseme".$no;?>">
                Cek Presensi
              </button></td>
            <?php $cekstatus1 = mysqli_query($mysqli,"SELECT * FROM `tb_status_presensi` WHERE tanggal='$tanggal_cari' and 		kodekelas='$baris[kodekelas]' and jampelajaran LIKE '%1%'");
			$kolom1 = mysqli_num_rows($cekstatus1);
			if ($kolom1==0){
			echo "<td align=center bgcolor='#EB5860'><i class='fas fa-times'></i></td>"	;
			}else{
			echo "<td align=center bgcolor='#3EAB35'><i class='fas fa-check'></i></td>"	;
			}?>
            <?php $cekstatus1 = mysqli_query($mysqli,"SELECT * FROM `tb_status_presensi` WHERE tanggal='$tanggal_cari' and 		kodekelas='$baris[kodekelas]' and jampelajaran LIKE '%2%'");
			$kolom1 = mysqli_num_rows($cekstatus1);
			if ($kolom1==0){
			echo "<td align=center bgcolor='#EB5860'><i class='fas fa-times'></i></td>"	;
			}else{
			echo "<td align=center bgcolor='#3EAB35'><i class='fas fa-check'></i></td>"	;
			}?>
            <?php $cekstatus1 = mysqli_query($mysqli,"SELECT * FROM `tb_status_presensi` WHERE tanggal='$tanggal_cari' and 		kodekelas='$baris[kodekelas]' and jampelajaran LIKE '%3%'");
			$kolom1 = mysqli_num_rows($cekstatus1);
			if ($kolom1==0){
			echo "<td align=center bgcolor='#EB5860'><i class='fas fa-times'></i></td>"	;
			}else{
			echo "<td align=center bgcolor='#3EAB35'><i class='fas fa-check'></i></td>"	;
			}?>            
            <?php $cekstatus1 = mysqli_query($mysqli,"SELECT * FROM `tb_status_presensi` WHERE tanggal='$tanggal_cari' and 		kodekelas='$baris[kodekelas]' and jampelajaran LIKE '%4%'");
			$kolom1 = mysqli_num_rows($cekstatus1);
			if ($kolom1==0){
			echo "<td align=center bgcolor='#EB5860'><i class='fas fa-times'></i></td>"	;
			}else{
			echo "<td align=center bgcolor='#3EAB35'><i class='fas fa-check'></i></td>"	;
			}?>
            <?php $cekstatus1 = mysqli_query($mysqli,"SELECT * FROM `tb_status_presensi` WHERE tanggal='$tanggal_cari' and 		kodekelas='$baris[kodekelas]' and jampelajaran LIKE '%5%'");
			$kolom1 = mysqli_num_rows($cekstatus1);
			if ($kolom1==0){
			echo "<td align=center bgcolor='#EB5860'><i class='fas fa-times'></i></td>"	;
			}else{
			echo "<td align=center bgcolor='#3EAB35'><i class='fas fa-check'></i></td>"	;
			}?>
            <?php $cekstatus1 = mysqli_query($mysqli,"SELECT * FROM `tb_status_presensi` WHERE tanggal='$tanggal_cari' and 		kodekelas='$baris[kodekelas]' and jampelajaran LIKE '%6%'");
			$kolom1 = mysqli_num_rows($cekstatus1);
			if ($kolom1==0){
			echo "<td align=center bgcolor='#EB5860'><i class='fas fa-times'></i></td>"	;
			}else{
			echo "<td align=center bgcolor='#3EAB35'><i class='fas fa-check'></i></td>"	;
			}?>
            <?php $cekstatus1 = mysqli_query($mysqli,"SELECT * FROM `tb_status_presensi` WHERE tanggal='$tanggal_cari' and 		kodekelas='$baris[kodekelas]' and jampelajaran LIKE '%7%'");
			$kolom1 = mysqli_num_rows($cekstatus1);
			if ($kolom1==0){
			echo "<td align=center bgcolor='#EB5860'><i class='fas fa-times'></i></td>"	;
			}else{
			echo "<td align=center bgcolor='#3EAB35'><i class='fas fa-check'></i></td>"	;
			}?>
            <?php $cekstatus1 = mysqli_query($mysqli,"SELECT * FROM `tb_status_presensi` WHERE tanggal='$tanggal_cari' and 		kodekelas='$baris[kodekelas]' and jampelajaran LIKE '%8%'");
			$kolom1 = mysqli_num_rows($cekstatus1);
			if ($kolom1==0){
			echo "<td align=center bgcolor='#EB5860'><i class='fas fa-times'></i></td>"	;
			}else{
			echo "<td align=center bgcolor='#3EAB35'><i class='fas fa-check'></i></td>"	;
			}?>
            <?php $cekstatus1 = mysqli_query($mysqli,"SELECT * FROM `tb_status_presensi` WHERE tanggal='$tanggal_cari' and 		kodekelas='$baris[kodekelas]' and jampelajaran LIKE '%9%'");
			$kolom1 = mysqli_num_rows($cekstatus1);
			if ($kolom1==0){
			echo "<td align=center bgcolor='#EB5860'><i class='fas fa-times'></i></td>"	;
			}else{
			echo "<td align=center bgcolor='#3EAB35'><i class='fas fa-check'></i></td>"	;
			}?>
            <?php $cekstatus1 = mysqli_query($mysqli,"SELECT * FROM `tb_status_presensi` WHERE tanggal='$tanggal_cari' and 		kodekelas='$baris[kodekelas]' and jampelajaran LIKE '%10%'");
			$kolom1 = mysqli_num_rows($cekstatus1);
			if ($kolom1==0){
			echo "<td align=center bgcolor='#EB5860'><i class='fas fa-times'></i></td>"	;
			}else{
			echo "<td align=center bgcolor='#3EAB35'><i class='fas fa-check'></i></td>"	;
			}
			echo "</tr>";
			$collapse = "collapseme".$no;
			?>
            <tr id=<?php echo $collapse;?> name=<?php echo $collapse;?> class="collapse out">
            <td>&nbsp;</td>
            <td colspan="13">
			<?php 
			$cekPresensi = mysqli_query($mysqli,"SELECT DISTINCT tb_guru.nama,tb_status_presensi.jampelajaran,tb_status_presensi.kodeguru FROM tb_status_presensi 
			JOIN tb_guru
			ON tb_guru.kodeguru = tb_status_presensi.kodeguru
			WHERE tanggal='$tanggal_cari' AND kodekelas='$baris[kodekelas]' order by jampelajaran ASC");
			
			while ($barisDetail = mysqli_fetch_array($cekPresensi)){
			echo "<div align=center style=font-size:115%><em>$barisDetail[nama]"." (Jam ke- ".str_replace("A","10",$barisDetail['jampelajaran']).")</em></div>";
			echo "<br>";
			$cekPresensi2 = mysqli_query($mysqli,"SElECT DISTINCT * FROM tb_status_presensi WHERE kodeguru='$barisDetail[kodeguru]' AND tanggal='$tanggal_cari' AND kodekelas='$baris[kodekelas]'");
			$jumlahDetail = mysqli_num_rows($cekPresensi2);
			// Melakukan perulangan untuk setiap baris data yang ditemukan
			while ($data = mysqli_fetch_assoc($cekPresensi2)) {
			// Sekarang Anda bisa mengakses data per kolom dari variabel $data
			// Contoh:
			echo "<strong style='font-size: 1.2em;'>Keterangan Absensi : " . $data['keterangan'] . "</strong><br>";
			// Lakukan apa pun yang Anda perlukan dengan data ini
}			
echo "--List Siswa Masih Maintenance--";
			}
			?>
            </td>
            </tr>
            
			<?php
			$no++;
			}
			}
			echo "</tr>";
        	echo "</table>";
			echo "</form>";
// 
?>

<!-- This is the end of Content-->


            <div class="line"></div>
            <div id="id01" class="modal">
  <span onclick="document.getElementById('id01').style.display='none'" class="close" title="Tutup Halaman">&times;</span>
  <form class="modal-content animate" method="post" action="cek_login.php">
    <div class="login_form" id="container_modal">
      <label><b>Username</b></label>
      <input type="text" placeholder="Masukkan Username" name="username" id="username" required>
<br>
      <label><b>Password</b></label>
      <input type="password" placeholder="Masukkan Password" name="password" id="password" required>
<br>
      <label><b>Tahun Pelajaran</b></label>
      <select name="tahunpelajaran" id="tahunpelajaran">
      	<option value="<?php echo $tapel_global;?>"><?php echo $tapel_global;?></option>
      </select>
      <br>
      <label><b>Peran</b></label>
      <select name="peran" id="peran">
      	<option value="sekretaris">Sekretaris</option>
      	<option value="guru">Guru Mapel</option>
        <option value="walikelas">Wali Kelas</option>
        <option value="piket">Guru Piket</option>		  		  
      	<option value="admin">Administrator</option>
      </select>
		<br>
        <div class="clearfix" align="center">
        <button type="button" onclick="document.getElementById('id01').style.display='none'" class="cancelbtn">Batal</button>
        <button type="submit" class="loginbtn">Masuk</button>
        <span class="login_loading"></span>
	<span class="errormess"></span>
      </div>
    </div>
  </form>
</div>
<div id="id01" class="modal">
  <span onclick="document.getElementById('id01').style.display='none'" class="close" title="Tutup Halaman">&times;</span>
  <form class="modal-content animate" method="post" action="cek_login.php">
    <div class="login_form" id="container_modal">
      <label><b>Username</b></label>
      <input type="text" placeholder="Masukkan Username" name="username" id="username" required>
<br>
      <label><b>Password</b></label>
      <input type="password" placeholder="Masukkan Password" name="password" id="password" required>
<br>
      <label><b>Tahun Pelajaran</b></label>
      <select name="tahunpelajaran" id="tahunpelajaran">
      	<option value="<?php echo $tapel_global;?>"><?php echo $tapel_global;?></option>
      </select>
      <br>
      <label><b>Peran</b></label>
      <select name="peran" id="peran">
      	<option value="sekretaris">Sekretaris</option>
      	<option value="guru">Guru Mapel</option>
        <option value="walikelas">Wali Kelas</option>
        <option value="piket">Guru Piket</option>		  		  
      	<option value="admin">Administrator</option>
      </select>
		<br>
        <div class="clearfix" align="center">
        <button type="button" onclick="document.getElementById('id01').style.display='none'" class="cancelbtn">Batal</button>
        <button type="submit" class="loginbtn">Masuk</button>
        <span class="login_loading"></span>
	<span class="errormess"></span>
      </div>
    </div>
  </form>
</div>

            <div id="id01" class="modal">
  <span onclick="document.getElementById('id01').style.display='none'" class="close" title="Tutup Halaman">&times;</span>
  <form class="modal-content animate" method="post" action="cek_login.php" `<br>
>
    <div class="login_form" id="container_modal">
      <label><b>Username</b></label>
      <input type="text" placeholder="Masukkan Username" name="username" id="username" required>
<br>
      <label><b>Password</b></label>
      <input type="password" placeholder="Masukkan Password" name="password" id="password" required>
<br>
      <label><b>Tahun Pelajaran</b></label>
      <select name="tahunpelajaran" id="tahunpelajaran">
      	<option value="<?php echo $tapel_global;?>"><?php echo $tapel_global;?></option></select>
      <br>
      <label><b>Peran</b></label>
      <select name="peran" id="peran">
      	<option value="sekretaris">Sekretaris</option>
      	<option value="guru">Guru Mapel</option>
        <option value="walikelas">Wali Kelas</option>
      	<option value="admin">Administrator</option>
      </select>
		<br>
        <div class="clearfix" align="center">
        <button type="button" onclick="document.getElementById('id01').style.display='none'" class="cancelbtn">Batal</button>
        <button type="submit" class="loginbtn">Masuk</button>
        <span class="login_loading"></span>
	<span class="errormess"></span>
      </div>
    </div>
  </form>
</div>

<!-- Modal 2-->
<div id="id02" class="modal" style="z-index:9999;">
  <span onclick="document.getElementById('id02').style.display='none';location.reload();" class="close" title="Tutup Halaman">&times;</span>
  <form class="modal-content2 animate">
    <div class="login_form" id="container_modal">
<embed src="Template Source Data/Jadwal per Guru 21 22 (setelah UB Ganjil) revisi 1.pdf#toolbar=0" width="100%" style="height:84vh;"> 
</embed>
</div></form>
</div>
<!-- Modal 3-->
<div id="id03" class="modal" style="z-index:9999;">
  <span onclick="document.getElementById('id03').style.display='none';location.reload();" class="close" title="Tutup Halaman">&times;</span>
  <form class="modal-content2 animate">
    <div class="login_form" id="container_modal">
<embed src="Template Source Data/Jadwal per Kelas 21 22 (setelah UB Ganjil) revisi 1.pdf#toolbar=0" width="100%" style="height:84vh;"></embed>
    </div>
  </form>
</div>

<script>
// Get the modal
var modal = document.getElementById('id01');
var modal2 = document.getElementById('id02');
var modal3 = document.getElementById('id03');

// When the user clicks anywhere outside of the modal, close it
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
	if (event.target == modal2) {
        modal2.style.display = "none";
		location.reload();
    }
    if (event.target == modal3) {
        modal3.style.display = "none";
		location.reload();

    }
	
	
}
</script>
    </div>
    <!-- jQuery CDN - Slim version (=without AJAX) -->
    <script src="https://code.jquery.com/jquery-3.3.1.slim.min.js" integrity="sha384-q8i/X+965DzO0rT7abK41JStQIAqVgRVzpbzo5smXKp4YfRvH+8abtTE1Pi6jizo" crossorigin="anonymous"></script>
    <!-- Popper.JS -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/popper.js/1.14.0/umd/popper.min.js" integrity="sha384-cs/chFZiN24E4KMATLdqdvsezGxaGsi4hLGOzlXwp5UZB1LY//20VyM2taTB4QvJ" crossorigin="anonymous"></script>
    <!-- Bootstrap JS -->
    <script src="https://stackpath.bootstrapcdn.com/bootstrap/4.1.0/js/bootstrap.min.js" integrity="sha384-uefMccjFJAIv6A+rW+L4AHf99KvxDjWSu1z9VI8SKNVmz4sk7buKt/6v9KI65qnm" crossorigin="anonymous"></script>

    <script type="text/javascript">
        $(document).ready(function () {
            $('#sidebarCollapse').on('click', function () {
                $('#sidebar').toggleClass('active');
            });
        });
    </script>
</body>
</html>