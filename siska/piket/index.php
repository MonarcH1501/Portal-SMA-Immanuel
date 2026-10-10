<?php
require "../conn.php";
require "../tanggal.php";

if (isset($_SESSION['status']) != "login")
{
    echo "<script type='text/javascript'>alert('Akses Dilarang');
	window.location.href='../index.php';
	</script>";
}
$user = $_SESSION['username'];
$username = mysqli_query($connect, "SELECT tb_user.kodekelas,tb_user.tahunpelajaran,tb_user.hakakses,tb_guru.nama,tb_walikelas.kodeguru
FROM tb_user
JOIN tb_walikelas 
ON tb_user.username = tb_walikelas.kodewalikelas
JOIN tb_guru
ON tb_guru.kodeguru = tb_walikelas.kodeguru
WHERE tb_user.username= '$user'");
$data = mysqli_fetch_array($username);
if ($data['hakakses'] == 'admin')
{
    $akses = "Admin";
}
else if ($data['hakakses'] == 'guru')
{
    $akses = "Guru";
}
else if ($data['hakakses'] == 'sekretaris')
{
    $akses = "Sekretaris";
}
else
{
    $akses = "Wali Kelas";
}
?>
<!DOCTYPE html>
<html>
<head>
<script type="text/javascript">
function konfirmasi() {
var msg;
msg= "Apakah Anda Yakin Akan Menghapus Data ? " ;
var agree=confirm(msg);
if (agree)
return true ;
else
return false ;
}</script>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <title>Halaman Wali Kelas</title>
	<!-- Load librari/plugin jquery nya -->
<script src="../lib/jquery.min.js" type="text/javascript"></script>   
	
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
            <li class="active">
                    <a href="index.php">
                        <i class="fas fa-home"></i>
                        Keterlambatan
                    </a>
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
                    <font size="+2">PRESENSI</font>
                    </div>
            </nav>
			<?php include ("ajax_user.php"); ?>
      <div align="center">
	<script src="../datepicker/jquery.js"></script>
    <script src="../datepicker/js/gijgo.js" type="text/javascript"></script>
    <link href="../datepicker/css/gijgo.css" rel="stylesheet" type="text/css" />
 <form method="post">
  <input type="number" id="angka" name="angka" required oninvalid="this.setCustomValidity('Jumlah yang diperbolehkan 1 - 100')" oninput="setCustomValidity('')" onChange="document.getElementById('mulai_absen').disabled = !this.value" placeholder="Masukkan Jumlah Siswa" min= "1" max="100" class="form-control" style="width: 300px;">
   <input type="submit" value="Mulai" id="mulai_absen" name="mulai_absen" class="simpanbtn"/>
 </form>
<?php
if (isset($_POST['angka']) and is_numeric($_POST['angka']))
{
?>
<br>
<hr>
<form method="post" action="simpan_spesial.php">
	<script>
function ValidateDropDwon(dd){
  var input = document.getElementById('btn-simpan-absen')
  if(dd.value == '') input.disabled = true; else input.disabled = false;
}	
</script>
<table width="100%">
<tr>
<td><label for="tanggal">Tanggal<br>Absensi</label></td>
<td colspan="2"><input id="tanggalpick" name="tanggalpick" width="100%" placeholder="Tanggal" required/>
    </td>
	<script>
        $('#tanggalpick').datepicker({
            uiLibrary: 'bootstrap4',modal: true
        });
   	</script></td>
<td colspan="4"><label for="guru_mapel">Guru Piket / Memberi Izin</label>
<?php
    $sql = "SELECT tb_guru.kodeguru, tb_guru.nama FROM tb_guru order by nama ASC";
    $query = mysqli_query($conn, $sql) or die(mysqli_error());
?>

	<select name="guru_mapel" id="guru_mapel" class="dropdown-absen" required onchange="ValidateDropDwon(this)">
    <option value="0">-- Nama Guru --</option>

		<?php
    while (list($id, $nama) = mysqli_fetch_array($query))
    {
?>
           	<option value="<?php echo $id; ?>"><?php echo $nama; ?></option>
       	<?php
    }
?>
</select>
</td>
</tr>
<tr><td>&nbsp;</td></tr>
  <?php
    for ($i = 0;$i < $_POST['angka'];$i++)
    {
?>
<tr style="outline: thin solid">
<td width="7%">Nama<br>Siswa</td>
<td>
<select name="nama_kelas<?php echo $i ?>" id="nama_kelas<?php echo $i ?>" class="dropdown-absen">
<option>Kelas</option>
<?php
        //mengambil nama-nama propinsi yang ada di database
        $kelas = mysqli_query($mysqli, "SELECT DISTINCT kodekelas FROM `tb_siswa_detail` WHERE tahunpelajaran='$tapel_global';");
        while ($p = mysqli_fetch_array($kelas))
        {
            echo "<option value=\"$p[kodekelas]\">$p[kodekelas]</option>\n";
        }
?>
</select>
	</td><td>
<select name="nama_siswa<?php echo $i ?>" id="nama_siswa<?php echo $i ?>" class="dropdown-absen">
  <option>-- Nama Siswa --</option>
</select></td>
<td width="10%">Keterangan<br>Absensi</td>
<td width="18%"><select name="keterangan_absen<?php echo $i ?>" id="keterangan_absen" class="dropdown-absen">
<option value='' style='display:none'>-- Pilih Absensi --</option>
<option value='TP' selected>Telat Pagi</option>
<option value='TM'>Telat Diluar Pagi</option>
</select>
</td>
<td width="9%">Keterangan</td>
<td width="20%">
<input type="text" id="keterangan" name="keterangan<?php echo $i ?>" placeholder="Keterangan Max. 100 Karakter" maxlength="100" required oninvalid="this.setCustomValidity('Masukkan Keterangan')" oninput="setCustomValidity('')" class="form-control" style="width: 100%;">
</td>
</tr>
  <?php
    }
?>
    <input type="hidden" name="jumlah" value="<?php echo $_POST['angka'] ?>"/>
<td align="center" colspan="7">
  <p>&nbsp;</p>
  <p>
    <input type="submit" id="btn-simpan-absen" value="Simpan" disabled class="simpanbtn" >
  </p></td>
</table>
 </form>
<?php
}
else
{
}
?> 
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
    <script>
$(document).ready(function () {
    //iterate through each row in the table
    $('tr').each(function () {
        //the value of sum needs to be reset for each row, so it has to be set inside the row loop
        var sum = 0
		var sum2 = 0
		var sum3 = 0
        //find the combat elements in the current row and sum it 
        $(this).find('.combat').each(function () {
            var combat = $(this).text();
            if (!isNaN(combat) && combat.length !== 0) {
                sum += parseFloat(combat);
            }
        });
        $(this).find('.combat2').each(function () {
            var combat2 = $(this).text();
            if (!isNaN(combat2) && combat2.length !== 0) {
                sum2 += parseFloat(combat2);
            }
        });
        $(this).find('.combat3').each(function () {
            var combat3 = $(this).text();
            if (!isNaN(combat3) && combat3.length !== 0) {
                sum3 += parseFloat(combat3);
            }
        });				
        //set the value of currents rows sum to the total-combat element in the current row
        $('.total-combat', this).html(sum);
        $('.total-combat2', this).html(sum2);
        $('.total-combat3', this).html(sum3);
		
    });
});
</script>

</body>
</html>
