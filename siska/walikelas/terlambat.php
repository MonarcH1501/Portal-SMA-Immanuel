	<?php //SELECT tb_sikap_kelas.tanggal,tb_sikap_kelas.kodeguru,tb_sikap_kelas.kodemapel,tb_sikap_kelas.nis,tb_sikap_kelas.keterangan, tb_pelanggaran_buku_merah.namapelanggaran FROM `tb_sikap_kelas` JOIN tb_pelanggaran_buku_merah ON tb_sikap_kelas.keterangan = tb_pelanggaran_buku_merah.kodepelanggaran ORDER BY nis ASC,keterangan ASC,tanggal ASC 
	require "../conn.php";
	require "../tanggal.php";
	if(isset($_SESSION['status'])!="login"){
	echo "<script type='text/javascript'>alert('Akses Dilarang');
	window.location.href='../index.php';
	</script>";
	} else if($_SESSION['hakakses']!='walikelas'){
	?>
    <script>
	history.go(-1);
	</script>
    <?php	
	}
$user = $_SESSION['username'];
$username = mysqli_query($connect,"SELECT tb_user.kodekelas,tb_user.tahunpelajaran,tb_user.hakakses,tb_guru.nama,tb_walikelas.kodeguru
FROM tb_user
JOIN tb_walikelas 
ON tb_user.username = tb_walikelas.kodewalikelas
JOIN tb_guru
ON tb_guru.kodeguru = tb_walikelas.kodeguru
WHERE tb_user.username= '$user'");
$data = mysqli_fetch_array($username);
if ($data['hakakses']=='admin'){
$akses = "Admin";
} else if ($data['hakakses']=='guru'){
$akses = "Guru";
} else if ($data['hakakses']=='sekretaris'){
$akses = "Sekretaris";
} else {
$akses = "Wali Kelas";	
}
	?>
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
	<!-- Load librari/plugin jquery nya -->
<script src="../lib/jquery.min.js" type="text/javascript"></script>
<script type="text/javascript" src="getData.js"></script>	
    <title>Halaman Wali Kelas</title>
	
    <!-- Bootstrap CSS CDN -->
    <link rel="stylesheet" href="https://stackpath.bootstrapcdn.com/bootstrap/4.1.0/css/bootstrap.min.css" integrity="sha384-9gVQ4dYFwwWSjIDZnLEWnxCjeSWFphJiwGPXr1jddIhOegiu1FwO5qRGvFXOdJZ4" crossorigin="anonymous">
    <link href="../images/fav.ico" rel="shortcut icon">
    <!-- Our Custom CSS -->
    <link rel="stylesheet" href="../guru/js/bootstrap_prestasi.css">
  <script src="https://ajax.googleapis.com/ajax/libs/jquery/3.4.1/jquery.min.js"></script>
    <script src="https://maxcdn.bootstrapcdn.com/bootstrap/3.4.0/js/bootstrap.min.js"></script>

    <!-- Font Awesome JS -->
    <script defer src="https://use.fontawesome.com/releases/v5.0.13/js/solid.js" integrity="sha384-tzzSw1/Vo+0N5UhStP3bvwWPq+uvzCMfrN1fEFe+xBmv1C/AtVX5K0uZtmcHitFZ" crossorigin="anonymous"></script>
    <script defer src="https://use.fontawesome.com/releases/v5.0.13/js/fontawesome.js" integrity="sha384-6OIrr52G08NpOFSZdxxz1xdNSndlD4vdcf/q2myIUVO0VsqaGHJsB0RaBE01VTOY" crossorigin="anonymous"></script>
</head>
<body>
    <div class="wrapper">
        <!-- Sidebar  -->
        <nav id="sidebar">
            <div class="sidebar-header">
                <img src="../images/fav.ico">
                <h4>SISKA SMAK Immanuel</h4>
                <strong>SISKA</strong>
            </div>

            <ul class="list-unstyled components">
            <li>
                    <a href="#SubKehadiran" data-toggle="collapse" aria-expanded="false" class="dropdown-toggle">
                        <i class="fas fa-home"></i>
                        Kehadiran
                    </a>
                    <ul class="collapse list-unstyled" id="SubKehadiran">
                        <li>
                            <a href="index.php"><i class="fas fa-edit"></i> Rekap Per Bulan</a>
                        </li>                    	
                        <li>
                            <a href="absen_semester.php"><i class="fas fa-calendar-check"></i> Rekap Per Semester</a>
                        </li>

                    </ul>
                </li>
<li class="active">
                    <a href="#SubKeterlambatan" data-toggle="collapse" aria-expanded="false" class="dropdown-toggle">
                        <i class="fas fa-clock"></i>
                        Terlambat
                    </a>
                    <ul class="collapse list-unstyled" id="SubKeterlambatan">
                        <li>
                            <a href="terlambat.php"><i class="fas fa-edit"></i>Rincian</a>
                        </li>                    	
                        <li>
                            <a href="terlambat_semester.php"><i class="fas fa-calendar-check"></i> Rekap Per Semester</a>
                        </li>

                    </ul>
                </li>
                <li>
                    <a href="perilaku.php">
                        <i class="fas fa-clipboard"></i>
                        Perilaku Sosial
                    </a>
                </li>
                <li>
                    <a href="prestasi.php">
                        <i class="fas fa-trophy"></i>
                        Prestasi
                    </a>
                    
                <li>
                    <a href="ekskul.php">
                        <i class="fas fa-futbol"></i>
                        Ekstrakurikuler
                    </a>
                </li>                
                <li>
                    <a href="#SubProfil" data-toggle="collapse" aria-expanded="false" class="dropdown-toggle">
					<i class="fas fa-user-alt"></i><?php echo " ".$data['nama'];"<br>"?><br><?php echo "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(".$akses.")";?></a>
                    <ul class="collapse list-unstyled" id="SubProfil">
                        <li>
                       	<a href="https://www.google.com"><i class="fas fa-user-cog"></i></i> Detail</a>
                        </li>
                        <li>
                    	<a href="../logout.php">
                        <i class="fas fa-unlock"></i>
                        Logout
                    	</a>
                        </li>
                    </ul>      
                </li>               
            </ul>

            <ul class="list-unstyled CTAs">
                <li>
                    <a href="https://ski.sch.id/new/sma-kristen-immanuel/" class="download" target="_new"><i class="fas fa-globe"></i>&nbsp;&nbsp;Website SKI</a>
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
                    <font size="+2">KETERLAMBATAN</font>
                    </div>
            </nav>
	<table width="100%">
		<tr>
        <?php
		$tapel = $tapel_global;
		$tapel_awal = substr($tapel,0,4); //2018
		$tapel_akhir = substr($tapel,-4); //2019
		?>
                <td><button type="button" class="btn kontrolpresensi" data-toggle="modal" data-target="#myModal">Ubah Keterlambatan</button>						  <!-- <button type="button" class="btn kontrolpresensi" data-toggle="modal" data-target="#myModal2">Tambah</button>
	--></td>
		</tr>
	</table>
    <br>
<!-- --------------------------------------------------------------------------------- -->
<table border='2' width='100%' class='tampil-data'>
        <tr align='center'>
        <th width='2%'>NO</th>
        <th width="8%"><center>NIS</center></th>
 		<th width="15%"><center>Nama</center></th>
 		<th width="25%"><center>Terlambat Pagi</center></th>
        <th width="25%"><center>Terlambat Masuk</center></th>
        <th width="10%"><center>Guru Piket</center></th>
        <th width="15%"><center>Keterangan</center></th></tr>
<?php
$no = 1;
				$data = mysqli_query ($connect, "SELECT DISTINCT tb_terlambat.nis,tb_siswa.nama FROM tb_terlambat JOIN tb_siswa_detail ON tb_siswa_detail.nis = tb_terlambat.nis JOIN tb_siswa ON tb_siswa.nis = tb_terlambat.nis JOIN tb_guru ON tb_guru.kodeguru = tb_terlambat.kodeguru WHERE tb_siswa_detail.kodekelas = '$_SESSION[kodekelas]' AND tb_siswa_detail.tahunpelajaran='$tapel' AND tb_terlambat.tahunpelajaran = '$tapel' ORDER BY tb_siswa.nama ASC");
				while ($row = mysqli_fetch_array ($data))
				{
			?>
		<tr>
			<td align="center">
				<?php echo $no++; ?>
			</td>
			<td align="center">
				<?php echo $row['nis']; ?>
			</td>
			<td style="padding:5px">
				<?php 
				$tampil = $row['nama'];
				echo $tampil;
				?>
			</td>            			
            <td style="padding-left:5px;">
			<?php	
			$data2 = mysqli_query ($connect, "SELECT tb_terlambat.tanggal,tb_terlambat.status,tb_terlambat.keterangan,tb_guru.nama as namaguru,tb_siswa.nama,tb_siswa_detail.kodekelas FROM `tb_terlambat` JOIN tb_siswa ON tb_siswa.nis = tb_terlambat.nis JOIN tb_siswa_detail ON tb_terlambat.nis = tb_siswa_detail.nis JOIN tb_guru ON tb_guru.kodeguru = tb_terlambat.kodeguru WHERE tb_terlambat.tahunpelajaran = '$tapel_global' AND tb_siswa_detail.tahunpelajaran = '$tapel_global' AND tb_siswa_detail.kodekelas = '$_SESSION[kodekelas]' AND tb_terlambat.nis='$row[nis]' AND tb_terlambat.status='TP' ORDER BY tb_terlambat.tanggal ASC;");
				$jumlah = mysqli_num_rows($data2);
				if ($jumlah > 0){
				echo "<b><u>Terlambat sebanyak ".$jumlah." kali.</b></u>"."<br>";
				while ($row2 = mysqli_fetch_array ($data2))
				{
				$tanggal=$row2['tanggal'];
				$subtanggal = substr($tanggal,0,10);
				$pecah_tgl=explode("-",$subtanggal);
				$thn=$pecah_tgl[0];
				$bln=$pecah_tgl[1];
				$tgl=$pecah_tgl[2];
				echo "- ".$tgl.' '.$bulan_indo[$bln].' '.$thn.'	<br>';
				echo "<i><p style='font-size:1em;color:#000;font-weight:bold;margin:0px'>&nbsp;&nbsp;&nbsp;&nbsp;Alasan :".'&nbsp;'.$row2['keterangan'].'</p></i><br>';
				}}else{
				echo "<b><p style='font-size:1em;color:#000;font-weight:bold;margin:0px' align='center'>-</p></b>";
					}
			?>
			</td>
            <td style="padding-left:5px;">
			<?php
			$data2 = mysqli_query ($connect, "SELECT tb_terlambat.tanggal,tb_terlambat.status,tb_terlambat.keterangan,tb_guru.nama as namaguru,tb_siswa.nama,tb_siswa_detail.kodekelas FROM `tb_terlambat` JOIN tb_siswa ON tb_siswa.nis = tb_terlambat.nis JOIN tb_siswa_detail ON tb_terlambat.nis = tb_siswa_detail.nis JOIN tb_guru ON tb_guru.kodeguru = tb_terlambat.kodeguru WHERE tb_terlambat.tahunpelajaran = '$tapel_global' AND tb_siswa_detail.tahunpelajaran = '$tapel_global' AND tb_siswa_detail.kodekelas = '$_SESSION[kodekelas]' AND tb_terlambat.nis='$row[nis]' AND tb_terlambat.status='TM' ORDER BY tb_terlambat.tanggal ASC;");

				$jumlah = mysqli_num_rows($data2);
				if ($jumlah > 0){				
				echo "<b><u>Terlambat sebanyak ".$jumlah." kali.</b></u>"."<br>";
				while ($row2 = mysqli_fetch_array ($data2))
				{
				$tanggal=$row2['tanggal'];
				$subtanggal = substr($tanggal,0,10);
				$pecah_tgl=explode("-",$subtanggal);
				$thn=$pecah_tgl[0];
				$bln=$pecah_tgl[1];
				$tgl=$pecah_tgl[2];
				echo "- ".$tgl.' '.$bulan_indo[$bln].' '.$thn.'	<br>';
				echo "<i><p style='font-size:1em;color:#000;font-weight:bold;margin:0px'>&nbsp;&nbsp;&nbsp;&nbsp;Alasan :".'&nbsp;'.$row2['keterangan'].'</p></i><br>';
				}}else{
				echo "<b><p style='font-size:1em;color:#000;font-weight:bold;margin:0px' align='center'>-</p></b>";					
				}
			?>
			</td>            <td align="center">
				<?php //echo $row['namaguru']; ?>			
            </td>
            <td align="center">
				<?php
			$data3 = mysqli_query ($connect, "SELECT tb_terlambat.tanggal,tb_terlambat.status,tb_terlambat.keterangan,tb_guru.nama as namaguru,tb_siswa.nama,tb_siswa_detail.kodekelas
FROM tb_terlambat
JOIN tb_siswa 
ON tb_terlambat.nis = tb_siswa.nis
JOIN tb_guru
ON tb_guru.kodeguru = tb_terlambat.kodeguru
JOIN tb_siswa_detail
ON tb_siswa_detail.nis = tb_terlambat.nis
WHERE tb_siswa_detail.kodekelas = '$_SESSION[kodekelas]' AND tb_terlambat.tahunpelajaran='$tapel' AND tb_terlambat.nis='$row[nis]'
ORDER by tb_terlambat.tanggal ASC");
				$jumlah_sum = mysqli_num_rows($data3);
				if ($jumlah_sum>=3){
				echo "Kerja sosial ".(floor($jumlah_sum/3))." kali.";
				} else {
				echo "Tidak kerja sosial.";	
				}
				}
				?>			
            </td>                        
</table>
  <!-- Modal -->
  <div class="modal fade" id="myModal2" role="dialog">
		<div class="modal-dialog modal-lg">
    
      <!-- Modal content-->
      <div class="modal-content">
        <div class="modal-header">
          <h4 class="modal-title">Tambah Absensi</h4>
          <button type="button" class="close" data-dismiss="modal">&times;</button>
        </div>
        <div class="modal-body">
   <input type="number" name="tambah" id="tambah" min="1" max="10" required style="border-radius:4px;width:15%;text-align:center" oninput="javascript: if (this.value.length > this.maxLength) this.value = this.value.slice(0, this.maxLength);"
    type = "number"
    maxlength = "2" onkeypress="return event.charCode >= 48" min="1" max="10">&nbsp;&nbsp;<i>* Maks. 10 Data</i>
        </div>
                <div id="tambah_absen">
</div>
				<div id="loading3" style="margin-top: 15px;">
					<img src="../images/loading.gif" width="18"><small>Loading...</small>
				</div>
        <div class="modal-footer">
          <button type="button" class="btn btn-default" data-dismiss="modal">Tutup</button>
        </div>
      </div>
      
    </div>
  </div>
  


</div>

<!-- Modal -->
  <div class="modal fade" id="myModal" role="dialog">
		<div class="modal-dialog modal-lg">
    
      <!-- Modal content-->
      <div class="modal-content">
        <div class="modal-header">
        <h4 class="modal-title">Ubah Keterlambatan</h4>
          <button type="button" class="close" data-dismiss="modal">&times;</button>
        </div>
        <div class="modal-body">
	<script src="../datepicker/jquery.js"></script>
    <script src="../datepicker/js/gijgo.js" type="text/javascript"></script>
    <link href="../datepicker/css/gijgo.css" rel="stylesheet" type="text/css" />

	<table>
    <tr>
    <td>
    <input id="datepickerterlambat" name="datepickerterlambat" width="100%" readonly placeholder="Tanggal"/>
    </td>
    </tr>
    </table>
	<script>
        $('#datepickerterlambat').datepicker({
            uiLibrary: 'bootstrap4',modal: true
        });
   	</script>
        <div id="edit_terlambat">
</div>
				<div id="loading2" style="margin-top: 15px;">
					<img src="../images/loading.gif" width="18"> <small>Loading...</small>
				</div>

        </div>
        
<!-- |||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||| -->  
    
        <div class="modal-footer">
          <button type="button" class="btn btn-default" data-dismiss="modal">Tutup</button>
        </div>
      </div>
      
    </div>



</div>

   <!-- Popper.JS -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/popper.js/1.14.0/umd/popper.min.js" integrity="sha384-cs/chFZiN24E4KMATLdqdvsezGxaGsi4hLGOzlXwp5UZB1LY//20VyM2taTB4QvJ" crossorigin="anonymous"></script>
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