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
                <li>
                    <a href="../logout.php">
                        <i class="fas fa-unlock"></i>
                        Logout
                    </a>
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

<form action="simpan_ekskul.php" method="post">
<?php
include "../conn.php";
$ekskul = $_POST["editekskul"];
$kelas = $_POST["editkelas"];
$result = mysqli_query(
    $connect,
    "SELECT tb_nilai_ekskul.nis,tb_siswa.nama,tb_siswa_detail.kodekelas,tb_ekskul.namaekskul,tb_nilai_ekskul.nilai,tb_nilai_ekskul.deskripsi
FROM tb_nilai_ekskul
JOIN tb_siswa 
ON tb_nilai_ekskul.nis = tb_siswa.nis
JOIN tb_siswa_detail
ON tb_siswa.nis = tb_siswa_detail.nis
JOIN tb_ekskul
ON tb_nilai_ekskul.kodeekskul = tb_ekskul.kodeekskul
WHERE tb_nilai_ekskul.kodeekskul='$ekskul' AND tb_siswa_detail.kodekelas='$kelas'"
);
echo '<table border="1"><tr align=center>
<th width=2%>NO</th>
<th width=25%>Nama</th>
<th width=3%>Kelas</th>
<th width=15%>Nilai</th>
<th>Deskripsi</th>
</tr><tr>';
$no = 1;
while ($row = mysqli_fetch_array($result)) {
    if (isset($row["nilai"])) {
        if ($row["nilai"] == "SB") {
            $nilai = "Sangat Baik";
        } elseif ($row["nilai"] == "B") {
            $nilai = "Baik";
        } elseif ($row["nilai"] == "C") {
            $nilai = "Cukup";
        } else {
            $nilai = "Kurang";
        }
    }
    echo '<input name="kodeekskul[]" type="hidden" value="' . $ekskul . '" />';
    echo "<td align=center>$no.</td>";
    echo '<td><input name="nis[]" type="hidden" value="' .
        $row["nis"] .
        '" />&nbsp;' .
        $row["nama"] .
        "</td>";
    echo '<td align="center"><input name="kodekelas[]" type="hidden" value="' .
        $row["kodekelas"] .
        '" />&nbsp;' .
        $row["kodekelas"] .
        "</td>";
    echo '<td><select name="nilai[]" class="dropdown-absen" required> 
		<option value= "' .
        $row["nilai"] .
        '" selected hidden>' .
        $nilai .
        '</option>
		<option value="SB">Sangat Baik</option>
		<option value="B">Baik</option>
		<option value="C">Cukup</option>
		<option value="K">Kurang</option>
		</td>';
    echo '<td><textarea name="deskripsi[]" maxlength="300" required placeholder="Isikan Nilai Deskripsi" id="deskripsi">' .
        $row["deskripsi"] .
        "</textarea></td>";
    echo "</div></tr>";
    $no++;
}
echo "</table>";
mysqli_close($connect);
?>
<div align="right">
<input type="button" value="Batal" onclick="location.href='ekskul.php'" class="batalbtn"/>
<input name="" type="submit" value="Input Nilai" class="simpanbtn">
</div>
</div>
<script>
var observe;
if (window.attachEvent) {
    observe = function (element, event, handler) {
        element.attachEvent('on'+event, handler);
    };
}
else {
    observe = function (element, event, handler) {
        element.addEventListener(event, handler, false);
    };
}
function init () {
    var text = document.getElementById('deskripsi');
    function resize () {
        text.style.height = 'auto';
        text.style.height = text.scrollHeight+'px';
    }
    /* 0-timeout to get the already changed text */
    function delayedResize () {
        window.setTimeout(resize, 0);
    }
    observe(text, 'change',  resize);
    observe(text, 'cut',     delayedResize);
    observe(text, 'paste',   delayedResize);
    observe(text, 'drop',    delayedResize);
    observe(text, 'keydown', delayedResize);

    text.focus();
    text.select();
    resize();
}

init();
</script>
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