
$(document).ready(function(){
	var data = "data_prestasi.php";
	$('#data-prestasi').load(data);
<!-- ||||||||||||||||||||||||||||||||||||||||||||||| -->		
	$(document).on('click','#edit',function(e){
		e.preventDefault();
		$("#modal-edit").modal('show');
		$.post('edit_prestasi.php',
			{kodeprestasi:$(this).attr('data-id')},
			function(html){
				$("#data-edit").html(html);
			}   
		);
	});
<!-- ||||||||||||||||||||||||||||||||||||||||||||||| -->	
		$(document).on('click','#view',function(e){
		e.preventDefault();
		$("#modal-view").modal('show');
		$.post('view_prestasi.php',
			{kodeprestasi:$(this).attr('data-id')},
			function(html){
				$("#data-view").html(html);
			}   
		);
	});
<!-- ||||||||||||||||||||||||||||||||||||||||||||||| -->	
function confirm() {
var msg;
msg= "Yakin Akan Menghapus Data ?" ;
var agree=confirm(msg);
if (agree)
return true ;
else
return false ;
}
<!-- ||||||||||||||||||||||||||||||||||||||||||||||| -->	
});