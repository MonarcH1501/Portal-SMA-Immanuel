<?php 
// mengaktifkan session
session_start();
$_SESSION['status']='';
unset($_SESSION['status']);
session_unset(); 
// menghapus semua session
session_destroy();
?>
<link rel="stylesheet" type="text/css" href="loader.css">
<br><br><br><br><br><br><br><br><h1>Selamat tinggal...</h1>		
<div class="loader2">Loading...</div>
<span id="counter" hidden>4</span>
<script type="text/javascript">
 function countdown() {
    var i = document.getElementById('counter');
    i.innerHTML = parseInt(i.innerHTML)-1;
 if (parseInt(i.innerHTML)<=0) {
  window.location='index.php';
  window.close();
 	
 }
}
setInterval(function(){ countdown(); },1000);
</script>