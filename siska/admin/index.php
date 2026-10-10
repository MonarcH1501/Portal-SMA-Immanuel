	<?php 
	require "../conn.php";
	require "../tanggal.php";
	if(isset($_SESSION['status'])!="login"){
	echo "<script type='text/javascript'>alert('Akses Dilarang');
	window.location.href='../index.php';
	</script>";
	} else if($_SESSION['hakakses']!='admin'){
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
    <title>Halaman Admin</title>
	<!-- Load librari/plugin jquery nya -->
<script src="../lib/jquery.min.js" type="text/javascript"></script>
<script type="text/javascript" src="getData.js"></script>	
    
	
    <!-- Bootstrap CSS CDN -->
    <link rel="stylesheet" href="https://stackpath.bootstrapcdn.com/bootstrap/4.1.0/css/bootstrap.min.css" integrity="sha384-9gVQ4dYFwwWSjIDZnLEWnxCjeSWFphJiwGPXr1jddIhOegiu1FwO5qRGvFXOdJZ4" crossorigin="anonymous">
    <link href="../images/fav.ico" rel="shortcut icon">
    <!-- Our Custom CSS -->
    <link rel="stylesheet" href="../guru/js/bootstrap_prestasi.css">
  <script src="https://ajax.googleapis.com/ajax/libs/jquery/3.4.1/jquery.min.js"></script>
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
            <li class="active">
                    <a href="#SubKehadiran" data-toggle="collapse" aria-expanded="false" class="dropdown-toggle">
                        <i class="fas fa-home"></i>
                        Kehadiran
                    </a>
                    <ul class="collapse list-unstyled" id="SubKehadiran">
                        <li>
                            <a href="#"><i class="fas fa-edit"></i> Rekap Per Bulan</a>
                        </li>                    	
                        <li>
                            <a href="#"><i class="fas fa-calendar-check"></i> Rekap Per Semester</a>
                        </li>

                    </ul>
                </li>
<li>
                    <a href="#SubKeterlambatan" data-toggle="collapse" aria-expanded="false" class="dropdown-toggle">
                        <i class="fas fa-clock"></i>
                        Terlambat
                    </a>
                    <ul class="collapse list-unstyled" id="SubKeterlambatan">
                        <li>
                            <a href="#"><i class="fas fa-edit"></i>Rincian</a>
                        </li>                    	
                        <li>
                            <a href="#"><i class="fas fa-calendar-check"></i> Rekap Per Semester</a>
                        </li>

                    </ul>
                </li>                <li>
                    <a href="#">
                        <i class="fas fa-clipboard"></i>
                        Perilaku Sosial
                    </a>
                </li>
                <li>
                    <a href="#">
                        <i class="fas fa-trophy"></i>
                        Prestasi
                    </a>
                    
                <li>
                    <a href="#">
                        <i class="fas fa-futbol"></i>
                        Ekstrakurikuler
                    </a>
                </li>
            <li>
                    <a href="#SubData" data-toggle="collapse" aria-expanded="false" class="dropdown-toggle">
                        <i class="fas fa-home"></i>
                        Data
                    </a>
                    <ul class="collapse list-unstyled" id="SubData">
                        <li>
                            <a href="#"><i class="fas fa-edit"></i> Data User</a>
                        </li>                    	
                        <li>
                            <a href="#"><i class="fas fa-calendar-check"></i> Data Guru</a>
                        </li>
                        <li>
                            <a href="#"><i class="fas fa-calendar-check"></i> Data Siswa</a>
                        </li>
                        <li>
                            <a href="#"><i class="fas fa-calendar-check"></i> Data Pelanggaran</a>
                        </li>                        
                    </ul>
                </li>
                                
                <li>
                    <a href="#SubProfil" data-toggle="collapse" aria-expanded="false" class="dropdown-toggle">
					<i class="fas fa-user-alt"></i><?php echo " ".$user;"<br>"?><br><?php echo "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(Admin)";?></a>
                    <ul class="collapse list-unstyled" id="SubProfil">
                        <li>
                       	<a href="#"><i class="fas fa-user-cog"></i></i> Detail</a>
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
                    </div>
            </nav>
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