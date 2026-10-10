	<?php
 require "../conn.php";
 require "../tanggal.php";
 if (isset($_SESSION["status"]) != "login") {
     echo "<script type='text/javascript'>alert('Akses Dilarang');
	window.location.href='../index.php';
	</script>";
 } elseif ($_SESSION["hakakses"] != "guru") { ?>
    <script>
	history.go(-1);
	</script>
    <?php }
 ?>
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
	<!-- Load librari/plugin jquery nya -->
<script src="js/jquery.min.js" type="text/javascript"></script>
	
<!-- Load File javascript config.js -->
<script src="js/config.js" type="text/javascript"></script>
    <title>Halaman Guru Mapel</title>
	
    <!-- Bootstrap CSS CDN -->
    <link rel="stylesheet" href="https://stackpath.bootstrapcdn.com/bootstrap/4.1.0/css/bootstrap.min.css" integrity="sha384-9gVQ4dYFwwWSjIDZnLEWnxCjeSWFphJiwGPXr1jddIhOegiu1FwO5qRGvFXOdJZ4" crossorigin="anonymous">
    <link href="../images/fav.ico" rel="shortcut icon">
    <!-- Our Custom CSS -->
    <link rel="stylesheet" href="../style.css">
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
                    <a href="index.php">
                    <i class="fas fa-table"></i>
					Presensi Mata Pelajaran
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
                    <a href="perilaku.php">
                        <i class="fas fa-clipboard"></i>
                        Perilaku Sosial<br>
                        Peserta Didik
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
                    <a href="prestasi.php">
                        <i class="fas fa-trophy"></i>
                        Isi Prestasi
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
                <li class="active">
                    <a href="ekskul.php">
                        <i class="fas fa-futbol"></i>
                        Isi Ekskul
                    </a>
                </li>                
                <?php
$guru = $_SESSION["username"];
$sql = mysqli_query($conn, "SELECT jeniskelamin,nama FROM tb_guru WHERE lower='$guru'");
$gelar = mysqli_fetch_array($sql);
if ($gelar["jeniskelamin"] == "L")
{
    $panggilan = "Bapak ";
}
else
{
    $panggilan = "Ibu ";
}
?>

                <li>
                    <a href="../logout.php">
                        <i class="fas fa-unlock"></i>
                        Logout<br>
                        &nbsp;&nbsp;&nbsp;&nbsp;<?php echo $gelar["nama"]; ?>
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
                    <font size="+2">EKSTRAKURIKULER</font>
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
		<p align="justify">Silahkan di isi nilai dan deskripsi ekstrakurikuler yang diikuti oleh peserta didik.</p>
<script type="text/javascript" src="js/getData.js"></script>
	<table width="70%">
		<tr>
			<td width="30%">
				<select name="ekskul" id="ekskul" class="dropdown-absen">
					<option value="">-- Pilih Nama Ekskul --</option>			
<?php
$sql = mysqli_query(
    $connect,
    "SELECT kodeekskul,namaekskul FROM tb_ekskul where kodeguru = '$_SESSION[username]'"
);
while ($data = mysqli_fetch_array($sql)) {
    echo "<option value='" .
        $data["kodeekskul"] .
        "'>" .
        $data["namaekskul"] .
        "</option>";
}
?>
				</select>
                </td>
                <td width="20%">
                <select name="kelas" id="kelas" class="dropdown-absen">
					<option value="">-- Pilih Kelas --</option>
				</select>
			</td>
		</tr>
	</table>
    		<div class="line"></div>

    <div id="peserta">
</div>
				<div id="loading" style="margin-top: 15px;">
					<img src="images/loading.gif" width="18"> <small>Loading...</small>
				</div>
</div>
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