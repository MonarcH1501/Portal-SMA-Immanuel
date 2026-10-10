<?php
include "../conn.php";
$no = 1;
$kodeprestasi = $_POST["kodeprestasi"];
$data = mysqli_query(   $connect," select 
											*
									  from 
									  tb_prestasi 
									  where kodeprestasi = '$kodeprestasi'"
);
$row = mysqli_fetch_array($data);
?>
<img src="../uploads/<?php echo $row["namafoto"]; ?>" alt="<?php echo $row[
    "kodeprestasi"
]; ?>"
style="box-shadow:0 0 0 5px #999,
0 0 0 15px #333; 
max-height: 600px;
height: 100%;
width:100%;
  display: block;
  margin-left: auto;
  margin-right: auto;
" align="middle"
/>
<hr />
<div align="center"><b><?php echo "<i>Keterangan :  " .
    $row["namaprestasi"]; ?></b></div>
