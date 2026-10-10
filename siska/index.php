<!DOCTYPE html>
<html>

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
                <li class="active">
                    <a href="index.php">
                        <i class="fas fa-home"></i>
                        Beranda
                    </a>
                </li>               
                <li>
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

            <h2 align="justify">Tentang Sistem Informasi Kesiswaan (SISKA) SMA Kristen Immanuel Pontianak</h2>
            <br>
        <p align="justify">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Di era teknologi saat ini, semua kegiatan manusia dimudahkan dengan perkembangan Teknologi. Dan, hal ini juga ternyata mempengaruhi proses mendapatkan Informasi yang nantinya digunakan sebagai penunjang dalam pengambilan keputusan. Tentunya, Dunia Pendidikan tidak luput dari perkembangan teknologi. </p>
<p align="justify">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Proses administrasi yang berjalan masih menggunakan sistem konvensional, melihat perkembangan Teknologi yang banyak membantu pekerjaan manusia. Maka, terbentuklah Sistem Informasi ini. Sejatinya, sistem ini tidak akan menghilangkan Sistem Pencatatan Konvensional dalam prosesnya, tetapi sistem ini akan membantu Pihak Sekolah dalam mencatat dan mengolah data yang ada untuk mendapatkan informasi yang diinginkan dengan mudah, cepat dan <i>real-time</i>. Semoga dengan adanya Sistem Informasi ini dapat mengatasi kelemahan pada Sistem Konvensional. </p>

            <div class="line"></div>
            <div id="id01" class="modal" style="z-index:9999;">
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
		<?php
		include ("conn.php");		
		$cekTapel = mysqli_query($mysqli,"SELECT * FROM `tb_tapel` WHERE status='1'");
		$dataTapel = mysqli_fetch_array($cekTapel);
		$tahunTapel = $dataTapel["tapel"];
		?>
      	<option value="<?php echo $tahunTapel;?>"><?php echo $tahunTapel;?></option>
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
<script>
// Get the modal
var modal = document.getElementById('id01');

// When the user clicks anywhere outside of the modal, close it
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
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