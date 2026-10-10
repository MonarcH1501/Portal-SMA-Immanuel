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
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <title>Halaman Wali Kelas</title>
	<!-- Load librari/plugin jquery nya -->
<script src="../lib/jquery.min.js" type="text/javascript"></script>
<script type="text/javascript" src="getData.js"></script>	
   
	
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
	<table width="100%">
		<tr>
        <?php
$tapel = $tapel_global;
$tapel_awal = substr($tapel, 0, 4); //2018
$tapel_akhir = substr($tapel, -4); //2019

?>
				<button type="button" class="btn kontrolpresensi" data-toggle="modal" data-target="#myModal2">Tambah Keterlambatan</button>
	</td>
		</tr>
	</table>
    		<div class="line"></div>
    <div id="absen">
</div>
				<div id="loading" style="margin-top: 15px;">
					<img src="../images/loading.gif" width="18"> <small>Loading...</small>
				</div>
  <!-- Trigger the modal with a button -->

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
	<script src="../datepicker/jquery.js"></script>
    <script src="../datepicker/js/gijgo.js" type="text/javascript"></script>
    <link href="../datepicker/css/gijgo.css" rel="stylesheet" type="text/css" />
<form action='simpanAbsen.php' method='post' onsubmit="return validateForm()">
	<table width="100%">
    <tr>
<td>Tanggal</td>
    <td>
    <input id="tanggalpick" name="tanggalpick" width="100%" placeholder="Tanggal" readonly/>
    </td>
	<script>
        $('#tanggalpick').datepicker({
            uiLibrary: 'bootstrap4',modal: true
        });
   	</script>
<td>
<?php
$data_guru = mysqli_query($mysqli, "SELECT tb_guru.kodeguru, tb_guru.nama FROM tb_guru order by nama ASC");
$kelas = $_SESSION['kodekelas'];
?>
</td></tr>
<tr>
<td >Nama Guru Piket</td>
<td>
		                                <select name="namaguru[]" id="namaguru" class='dropdown-absen' required>
                                    <option value='' style='display:none'>-- Pilih Nama Guru --</option>
                                    <?php while (
                                        $daftarguru = mysqli_fetch_array(
                                            $data_guru
                                        )
                                    ) { ?>
                                    <option value="<?php echo $daftarguru[
                                        "kodeguru"
                                    ]; ?>">
                                        <?php echo $daftarguru["nama"]; ?>
                                    </option>
                                    <?php } ?>
                                </select>

</td>
<td>
<!-- -->
		</tr><tr>
	<td>Jenis Keterlambatan</td>
	<td><select name="jenisterlambat[]" id="jenisterlambat" class='dropdown-absen' class='dropdown-absen' required>
<option value='' style='display:none'>-- Pilih Absensi --</option>
<option value='TP'>Telat Pagi</option>
<option value='TM'>Telat Diluar Pagi</option>
</select></td>
   <tr><td>Jumlah Yang Terlambat</td>
   <td>
   <input type="number" name="tambah" id="tambah" min="0" max="10" required style="border-radius:4px;width:15%;text-align:center" oninput="javascript: if (this.value.length > this.maxLength) this.value = this.value.slice(0, this.maxLength);"
    type = "number"
    maxlength = "2" onkeypress="return event.charCode >= 48" min="0" max="10">&nbsp;&nbsp;<i>* Maks. 10 Data</i>
        </td></tr></table>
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
        <h4 class="modal-title">Ubah Absensi</h4>
          <button type="button" class="close" data-dismiss="modal">&times;</button>
        </div>
        <div class="modal-body">
	<script src="../datepicker/jquery.js"></script>
    <script src="../datepicker/js/gijgo.js" type="text/javascript"></script>
    <link href="../datepicker/css/gijgo.css" rel="stylesheet" type="text/css" />

	<table>
    <tr>
    <td>
    <input id="datepicker" name="datepicker" width="100%" readonly placeholder="Tanggal"/>
    </td>
    </tr>
    </table>
	<script>
        $('#datepicker').datepicker({
            uiLibrary: 'bootstrap4',modal: true
        });
   	</script>
        <div id="edit_absen">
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
