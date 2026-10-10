	<?php 
	include '../conn.php';
	require '../tanggal.php';
	if(isset($_SESSION['status'])!="login"){
	echo "<script type='text/javascript'>alert('Akses Dilarang');
	window.location.href='../index.php';
	</script>";
	} else if($_SESSION['hakakses']!='sekretaris'){
	?>
    <script>
	history.go(-1);
	</script>
    <?php	
	}
	?>
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">

    <title>Halaman Sekretaris</title>

    <!-- Bootstrap CSS CDN -->
    <link rel="stylesheet" href="../lib/bootstrap.css">
    <link href="../images/fav.ico" rel="shortcut icon">
    <!-- Our Custom CSS -->
    <link rel="stylesheet" href="../style.css">
    <!-- Font Awesome JS -->
    <script defer src="../lib/font-awesome-solid.js" crossorigin="anonymous"></script>
    <script defer src="../lib/font-awesome.js" crossorigin="anonymous"></script>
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
                <li class="active">
                    <a href="index.php">
                        <i class="fas fa-home"></i>
                        Beranda
                    </a>
     			   	<!--<ul class="collapse list-unstyled" id="homeSubmenu">
                        <li>
                            <a href="#">Home 1</a>
                        </li>
                        <li>
                            <a href="#">Home 2</a>
                        </li>
                        <li>
                            <a href="#">Home 3</a>
                        </li>
                    </ul>-->      
                </li>
                <li>
                    <a href="absen.php">
					<i class="fas fa-sticky-note"></i>
                        Isi Absensi
                    </a>
                    <!--<a href="#pageSubmenu" data-toggle="collapse" aria-expanded="false" class="dropdown-toggle">
                        <i class="fas fa-copy"></i>
                        Pages
                    </a>
                    <ul class="collapse list-unstyled" id="pageSubmenu">
                        <li>
                            <a href="#">Page 1</a>
                        </li>
                        <li>
                            <a href="#">Page 2</a>
                        </li>
                        <li>
                            <a href="#">Page 3</a>
                        </li>
                    </ul>
                </li>
                <li>
                    <a href="#">
                        <i class="fas fa-image"></i>
                        Portfolio
                    </a>
                </li>
                <li>
                    <a href="#">
                        <i class="fas fa-question"></i>
                        FAQ
                    </a>
                </li>-->
                <li>
                    <a href="../logout.php">
                        <i class="fas fa-unlock"></i>
                        Logout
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
                    <font size="+2">BERANDA</font>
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
            <br>
            <h4>Selamat datang, <?php echo $_SESSION['kodekelas']; ?> !<br>
            <?php 
			$tanggal = date('Y-m-d');
			$kelas = $_SESSION['kodekelas'];
			$cek_absen = "SELECT tb_status_presensi.status FROM tb_status_presensi WHERE tanggal LIKE '$tanggal%' AND kodekelas = '$kelas'";
			$exe_absen = mysqli_query($mysqli,$cek_absen);
			$validasi = mysqli_num_rows($exe_absen);
			if ($validasi > 0){
				echo "Anda sudah melakukan absensi hari ini, Terima Kasih.";
				}
				else {
				echo "Anda belum melakukan absensi hari ini, silahkan ke menu Isi Absensi.";
				}
			?>
            </h4>
	<script src="../datepicker/jquery.js"></script>
    <script src="../datepicker/js/gijgo.js" type="text/javascript"></script>
    <link href="../datepicker/css/gijgo.css" rel="stylesheet" type="text/css" />
    <form method="post">
	<table>
    <tr>
    <td>
    <input id="datepicker" name="datepicker" width="100%" readonly placeholder="Tanggal" required oninvalid="this.setCustomValidity('Isi Tanggal Terlebih Dahulu')" oninput="setCustomValidity('')" onChange="document.getElementById('mulai_cari').disabled = !this.value"/>
    </td>
    <td><input type="submit" class="btn kontrolbtn" id="mulai_cari" name="mulai_cari" value="Cari" disabled></td>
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
		if($tanggal_cari==0){
		$tanggal_cari2= date('Y-m-d');	
		}else{
		$tanggal_cari2 = $tanggal_cari;	
		}
        $data_siswa = mysqli_query($mysqli,"SELECT tb_absen.no , tb_absen.tanggal , tb_guru.nama as namaguru , tb_siswa.nama , tb_absen.absen , tb_absen.keterangan , tb_absen.nis , tb_siswa_detail.kodekelas
			FROM tb_absen
			INNER JOIN tb_siswa_detail
			ON tb_absen.nis=tb_siswa_detail.nis
            INNER JOIN tb_guru
            ON tb_absen.kodeguru=tb_guru.kodeguru
            INNER JOIN tb_siswa
            ON tb_absen.nis=tb_siswa.nis
			WHERE tb_siswa_detail.kodekelas='$kelas' AND tb_absen.tanggal LIKE '$tanggal_cari2%' AND tb_siswa_detail.tahunpelajaran = '$tapel_global';");
			$jumlah = mysqli_num_rows($data_siswa);
			$no=1;		
	
	?>
        <table border="2" width="100%" class="tampil-data">
        <tr align="center">
        <th width="2%">NO</th>
 		<th width="8%">Tanggal</th>
        <th width="8%"><center>NIS</center></th>
 		<th width="20%"><center>Nama</center></th>
 		<th width="2%"><center>Kelas</center></th>
 		<th width="10%"><center>Absensi</center></th>
        <th width="20%"><center>Guru Mapel</center></th>
        <th><center>Keterangan</center></th>
 		</tr>
        <?php
			if ($jumlah <= 0){
			echo "
			<tr>
			<td colspan=8 align=center><br>Absen Nihil<br>&nbsp;</td>
			</tr>
			";	
			} else {
			while ($baris = mysqli_fetch_array($data_siswa)){
		?>
            <tr>
            <td align="center"><?php echo $no.".";?>
            </td>
            <td align="center"><?php echo tgl_indo($baris['tanggal']);?></td>
            <td align="center"><?php echo $baris['nis'];?></td>
            <td><?php echo "&nbsp;".$baris['nama'];?></td>
            <td align="center"><?php echo $baris['kodekelas'];?></td>
            <td align="center"><?php
					$absen = $baris['absen']; 
					if ($absen == "S")
					{
					$jenis_absen = "Sakit";	
					} else if($absen == "I"){
					$jenis_absen = "Izin";	
					} else if($absen == "A"){
					$jenis_absen = "Alpa";
					} else {
					$jenis_absen = "Belum Ada Keterangan";
					}
			echo $jenis_absen;?></td>
            <td><?php echo "&nbsp;".$baris['namaguru'];?></td>
            <td><?php echo "&nbsp;".$baris['keterangan'];?></td>
            <?php
 			$no++;
			}
			}
			echo "</tr>";
        	echo "</table>";
			echo "</form>";
?>
        <div class="line"></div>
</div>
    </div>
    <!-- jQuery CDN - Slim version (=without AJAX) -->
    <script src="../lib/jquery-cdn.js"></script>
    <!-- Popper.JS -->
    <script src="../lib/popper.js"></script>
    <!-- Bootstrap JS -->
    <script src="../lib/bootstrap.js"></script>

    <script type="text/javascript">
        $(document).ready(function () {
            $('#sidebarCollapse').on('click', function () {
                $('#sidebar').toggleClass('active');
            });
        });
    </script>
</body>

</html>