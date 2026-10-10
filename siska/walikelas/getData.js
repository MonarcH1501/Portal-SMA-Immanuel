$(document).ready(function(){ // Ketika halaman sudah siap (sudah selesai di load)
	// Kita sembunyikan dulu untuk loadingnya
	$("#loading").hide();
	
	$("#bulan").change(function(){ // Ketika user mengganti atau memilih data provinsi
		$("#absen").hide(); // Sembunyikan dulu combobox kota nya
		$("#loading").show(); // Tampilkan loadingnya
	
		$.ajax({
			type: "POST", // Method pengiriman data bisa dengan GET atau POST
			url: "getAbsen.php", // Isi dengan url/path file php yang dituju
			data: {bulan : $("#bulan").val()}, // data yang akan dikirim ke file yang dituju
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){ // Ketika proses pengiriman berhasil
				$("#loading").hide(); // Sembunyikan loadingnya

				// set isi dari combobox kota
				// lalu munculkan kembali combobox kotanya
				$("#absen").html(response.data_absen).show();
			},
			error: function (xhr, ajaxOptions, thrownError) { // Ketika ada error
				alert(thrownError); // Munculkan alert error
			}
		});
    });
});

$(document).ready(function(){ // Ketika halaman sudah siap (sudah selesai di load)
	// Kita sembunyikan dulu untuk loadingnya
	$("#loading2").hide();
	
	$("#datepicker").change(function(){ // Ketika user mengganti atau memilih data provinsi
		$("#edit_absen").hide(); // Sembunyikan dulu combobox kota nya
		$("#loading2").show(); // Tampilkan loadingnya
	
		$.ajax({
			type: "POST", // Method pengiriman data bisa dengan GET atau POST
			url: "getEditAbsen.php", // Isi dengan url/path file php yang dituju
			data: {datepicker : $("#datepicker").val()}, // data yang akan dikirim ke file yang dituju
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){ // Ketika proses pengiriman berhasil
			$(function(){
            $("a.confirm").each(function (index, element){
                var href = $(this).attr("href");
                $(this).attr("hiddenhref", href);
                $(this).removeAttr("href");
            });
            $("a.confirm").click(function(){
                url = $(this).attr("hiddenhref");
                if (!window.confirm('Yakin Menghapus Absensi?')) {
            e.preventDefault();
			}
				window.open(url, '_self');	
            })
        });
				$("#loading2").hide(); // Sembunyikan loadingnya

				// set isi dari combobox kota
				// lalu munculkan kembali combobox kotanya
				$("#edit_absen").html(response.data_edit_absen).show();
			},
			error: function (xhr, ajaxOptions, thrownError) { // Ketika ada error
				alert(thrownError); // Munculkan alert error
			}
		});
    });
});

$(document).ready(function(){ // Ketika halaman sudah siap (sudah selesai di load)
	// Kita sembunyikan dulu untuk loadingnya
	$("#loading3").hide();
	
	$("#tambah").keyup(function(){ // Ketika user mengganti atau memilih data provinsi
		$("#tambah_absen").hide(); // Sembunyikan dulu combobox kota nya
		$("#loading3").show(); // Tampilkan loadingnya
	
		$.ajax({
			type: "POST", // Method pengiriman data bisa dengan GET atau POST
			url: "getTambahAbsen.php", // Isi dengan url/path file php yang dituju
			data: {tambah : $("#tambah").val(), validasi : $("#validasi").val(), tanggalpick : $("#tanggalpick").val(), guru : $("#guru").val(), kelas : $("#kelas").val(), kegiatan : $("#kegiatan").val(), detilkegiatan : $("#detilkegiatan").val()}, // data yang akan dikirim ke file yang dituju
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){ // Ketika proses pengiriman berhasil
				$("#loading3").hide(); // Sembunyikan loadingnya

				// set isi dari combobox kota
				// lalu munculkan kembali combobox kotanya
				$("#tambah_absen").html(response.data_tambah_absen).show();
			},
			error: function (xhr, ajaxOptions, thrownError) { // Ketika ada error
				alert(thrownError); // Munculkan alert error
			}
		});
    });
});

$(document).ready(function(){ // Ketika halaman sudah siap (sudah selesai di load)
	// Kita sembunyikan dulu untuk loadingnya
	$("#loading3").hide();
	
	$("#tambah").change(function(){ // Ketika user mengganti atau memilih data provinsi
		$("#tambah_absen").hide(); // Sembunyikan dulu combobox kota nya
		$("#loading3").show(); // Tampilkan loadingnya
	
		$.ajax({
			type: "POST", // Method pengiriman data bisa dengan GET atau POST
			url: "getTambahAbsen.php", // Isi dengan url/path file php yang dituju
			data: {tambah : $("#tambah").val(), validasi : $("#validasi").val(), tanggalpick : $("#tanggalpick").val(), guru : $("#guru").val(), kelas : $("#kelas").val(), kegiatan : $("#kegiatan").val(), detilkegiatan : $("#detilkegiatan").val()}, // data yang akan dikirim ke file yang dituju
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){ // Ketika proses pengiriman berhasil
				$("#loading3").hide(); // Sembunyikan loadingnya

				// set isi dari combobox kota
				// lalu munculkan kembali combobox kotanya
				$("#tambah_absen").html(response.data_tambah_absen).show();
			},
			error: function (xhr, ajaxOptions, thrownError) { // Ketika ada error
				alert(thrownError); // Munculkan alert error
			}
		});
    });
});

$(document).ready(function(){ // Ketika halaman sudah siap (sudah selesai di load)
	// Kita sembunyikan dulu untuk loadingnya
	$("#loading").hide();
	
	$("#bulanterlambat").change(function(){ // Ketika user mengganti atau memilih data provinsi
		$("#terlambat").hide(); // Sembunyikan dulu combobox kota nya
		$("#loading").show(); // Tampilkan loadingnya
	
		$.ajax({
			type: "POST", // Method pengiriman data bisa dengan GET atau POST
			url: "getTerlambat.php", // Isi dengan url/path file php yang dituju
			data: {bulanterlambat : $("#bulanterlambat").val()}, // data yang akan dikirim ke file yang dituju
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){ // Ketika proses pengiriman berhasil
				$("#loading").hide(); // Sembunyikan loadingnya

				// set isi dari combobox kota
				// lalu munculkan kembali combobox kotanya
				$("#terlambat").html(response.data_terlambat).show();
			},
			error: function (xhr, ajaxOptions, thrownError) { // Ketika ada error
				alert(thrownError); // Munculkan alert error
			}
		});
    });
});
$(document).ready(function(){ // Ketika halaman sudah siap (sudah selesai di load)
	// Kita sembunyikan dulu untuk loadingnya
	$("#loading2").hide();
	
	$("#datepickerterlambat").change(function(){ // Ketika user mengganti atau memilih data provinsi
		$("#edit_terlambat").hide(); // Sembunyikan dulu combobox kota nya
		$("#loading2").show(); // Tampilkan loadingnya
	
		$.ajax({
			type: "POST", // Method pengiriman data bisa dengan GET atau POST
			url: "getEditTerlambat.php", // Isi dengan url/path file php yang dituju
			data: {datepickerterlambat : $("#datepickerterlambat").val()}, // data yang akan dikirim ke file yang dituju
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){ // Ketika proses pengiriman berhasil
			$(function(){
            $("a.confirm").each(function (index, element){
                var href = $(this).attr("href");
                $(this).attr("hiddenhref", href);
                $(this).removeAttr("href");
            });
            $("a.confirm").click(function(){
                url = $(this).attr("hiddenhref");
                if (!window.confirm('Yakin Menghapus Keterlambatan?')) {
            e.preventDefault();
			}
				window.open(url, '_self');	
            })
        });
				$("#loading2").hide(); // Sembunyikan loadingnya

				// set isi dari combobox kota
				// lalu munculkan kembali combobox kotanya
				$("#edit_terlambat").html(response.data_edit_terlambat).show();
			},
			error: function (xhr, ajaxOptions, thrownError) { // Ketika ada error
				alert(thrownError); // Munculkan alert error
			}
		});
    });
});