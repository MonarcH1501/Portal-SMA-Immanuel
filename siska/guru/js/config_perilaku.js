$(document).ready(function(){
	$("#loading1").hide();
	$("#sikap1").change(function(){ 
		$("#dropdown1").hide(); 
		$("#loading1").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap1 : $("#sikap1").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading1").hide();
				$("#dropdown1").html(response.data_dropdown1).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading2").hide();
	$("#sikap2").change(function(){ 
		$("#dropdown2").hide(); 
		$("#loading2").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap2 : $("#sikap2").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading2").hide();
				$("#dropdown2").html(response.data_dropdown2).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading3").hide();
	$("#sikap3").change(function(){ 
		$("#dropdown3").hide(); 
		$("#loading3").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap3 : $("#sikap3").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading3").hide();
				$("#dropdown3").html(response.data_dropdown3).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading4").hide();
	$("#sikap4").change(function(){ 
		$("#dropdown4").hide(); 
		$("#loading4").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap4 : $("#sikap4").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading4").hide();
				$("#dropdown4").html(response.data_dropdown4).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading5").hide();
	$("#sikap5").change(function(){ 
		$("#dropdown5").hide(); 
		$("#loading5").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap5 : $("#sikap5").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading5").hide();
				$("#dropdown5").html(response.data_dropdown5).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading6").hide();
	$("#sikap6").change(function(){ 
		$("#dropdown6").hide(); 
		$("#loading6").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap6 : $("#sikap6").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading6").hide();
				$("#dropdown6").html(response.data_dropdown6).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading7").hide();
	$("#sikap7").change(function(){ 
		$("#dropdown7").hide(); 
		$("#loading7").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap7 : $("#sikap7").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading7").hide();
				$("#dropdown7").html(response.data_dropdown7).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading8").hide();
	$("#sikap8").change(function(){ 
		$("#dropdown8").hide(); 
		$("#loading8").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap8 : $("#sikap8").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading8").hide();
				$("#dropdown8").html(response.data_dropdown8).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading9").hide();
	$("#sikap9").change(function(){ 
		$("#dropdown9").hide(); 
		$("#loading9").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap9 : $("#sikap9").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading9").hide();
				$("#dropdown9").html(response.data_dropdown9).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading10").hide();
	$("#sikap10").change(function(){ 
		$("#dropdown10").hide(); 
		$("#loading10").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap10 : $("#sikap10").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading10").hide();
				$("#dropdown10").html(response.data_dropdown10).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading11").hide();
	$("#sikap11").change(function(){ 
		$("#dropdown11").hide(); 
		$("#loading11").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap11 : $("#sikap11").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading11").hide();
				$("#dropdown11").html(response.data_dropdown11).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading12").hide();
	$("#sikap12").change(function(){ 
		$("#dropdown12").hide(); 
		$("#loading12").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap12 : $("#sikap12").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading12").hide();
				$("#dropdown12").html(response.data_dropdown12).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading13").hide();
	$("#sikap13").change(function(){ 
		$("#dropdown13").hide(); 
		$("#loading13").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap13 : $("#sikap13").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading13").hide();
				$("#dropdown13").html(response.data_dropdown13).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading14").hide();
	$("#sikap14").change(function(){ 
		$("#dropdown14").hide(); 
		$("#loading14").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap14 : $("#sikap14").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading14").hide();
				$("#dropdown14").html(response.data_dropdown14).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading15").hide();
	$("#sikap15").change(function(){ 
		$("#dropdown15").hide(); 
		$("#loading15").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap15 : $("#sikap15").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading15").hide();
				$("#dropdown15").html(response.data_dropdown15).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading16").hide();
	$("#sikap16").change(function(){ 
		$("#dropdown16").hide(); 
		$("#loading16").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap16 : $("#sikap16").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading16").hide();
				$("#dropdown16").html(response.data_dropdown16).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading17").hide();
	$("#sikap17").change(function(){ 
		$("#dropdown17").hide(); 
		$("#loading17").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap17 : $("#sikap17").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading17").hide();
				$("#dropdown17").html(response.data_dropdown17).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading18").hide();
	$("#sikap18").change(function(){ 
		$("#dropdown18").hide(); 
		$("#loading18").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap18 : $("#sikap18").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading18").hide();
				$("#dropdown18").html(response.data_dropdown18).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading19").hide();
	$("#sikap19").change(function(){ 
		$("#dropdown19").hide(); 
		$("#loading19").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap19 : $("#sikap19").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading19").hide();
				$("#dropdown19").html(response.data_dropdown19).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading20").hide();
	$("#sikap20").change(function(){ 
		$("#dropdown20").hide(); 
		$("#loading20").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap20 : $("#sikap20").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading20").hide();
				$("#dropdown20").html(response.data_dropdown20).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading21").hide();
	$("#sikap21").change(function(){ 
		$("#dropdown21").hide(); 
		$("#loading21").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap21 : $("#sikap21").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading21").hide();
				$("#dropdown21").html(response.data_dropdown21).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading22").hide();
	$("#sikap22").change(function(){ 
		$("#dropdown22").hide(); 
		$("#loading22").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap22 : $("#sikap22").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading22").hide();
				$("#dropdown22").html(response.data_dropdown22).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading23").hide();
	$("#sikap23").change(function(){ 
		$("#dropdown23").hide(); 
		$("#loading23").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap23 : $("#sikap23").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading23").hide();
				$("#dropdown23").html(response.data_dropdown23).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading24").hide();
	$("#sikap24").change(function(){ 
		$("#dropdown24").hide(); 
		$("#loading24").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap24 : $("#sikap24").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading24").hide();
				$("#dropdown24").html(response.data_dropdown24).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading25").hide();
	$("#sikap25").change(function(){ 
		$("#dropdown25").hide(); 
		$("#loading25").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap25 : $("#sikap25").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading25").hide();
				$("#dropdown25").html(response.data_dropdown25).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading26").hide();
	$("#sikap26").change(function(){ 
		$("#dropdown26").hide(); 
		$("#loading26").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap26 : $("#sikap26").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading26").hide();
				$("#dropdown26").html(response.data_dropdown26).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading27").hide();
	$("#sikap27").change(function(){ 
		$("#dropdown27").hide(); 
		$("#loading27").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap27 : $("#sikap27").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading27").hide();
				$("#dropdown27").html(response.data_dropdown27).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading28").hide();
	$("#sikap28").change(function(){ 
		$("#dropdown28").hide(); 
		$("#loading28").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap28 : $("#sikap28").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading28").hide();
				$("#dropdown28").html(response.data_dropdown28).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading29").hide();
	$("#sikap29").change(function(){ 
		$("#dropdown29").hide(); 
		$("#loading29").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap29 : $("#sikap29").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading29").hide();
				$("#dropdown29").html(response.data_dropdown29).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading30").hide();
	$("#sikap30").change(function(){ 
		$("#dropdown30").hide(); 
		$("#loading30").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap30 : $("#sikap30").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading30").hide();
				$("#dropdown30").html(response.data_dropdown30).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading31").hide();
	$("#sikap31").change(function(){ 
		$("#dropdown31").hide(); 
		$("#loading31").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap31 : $("#sikap31").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading31").hide();
				$("#dropdown31").html(response.data_dropdown31).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading32").hide();
	$("#sikap32").change(function(){ 
		$("#dropdown32").hide(); 
		$("#loading32").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap32 : $("#sikap32").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading32").hide();
				$("#dropdown32").html(response.data_dropdown32).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading33").hide();
	$("#sikap33").change(function(){ 
		$("#dropdown33").hide(); 
		$("#loading33").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap33 : $("#sikap33").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading33").hide();
				$("#dropdown33").html(response.data_dropdown33).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading34").hide();
	$("#sikap34").change(function(){ 
		$("#dropdown34").hide(); 
		$("#loading34").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap34 : $("#sikap34").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading34").hide();
				$("#dropdown34").html(response.data_dropdown34).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading35").hide();
	$("#sikap35").change(function(){ 
		$("#dropdown35").hide(); 
		$("#loading35").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap35 : $("#sikap35").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading35").hide();
				$("#dropdown35").html(response.data_dropdown35).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading36").hide();
	$("#sikap36").change(function(){ 
		$("#dropdown36").hide(); 
		$("#loading36").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap36 : $("#sikap36").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading36").hide();
				$("#dropdown36").html(response.data_dropdown36).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading37").hide();
	$("#sikap37").change(function(){ 
		$("#dropdown37").hide(); 
		$("#loading37").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap37 : $("#sikap37").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading37").hide();
				$("#dropdown37").html(response.data_dropdown37).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading38").hide();
	$("#sikap38").change(function(){ 
		$("#dropdown38").hide(); 
		$("#loading38").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap38 : $("#sikap38").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading38").hide();
				$("#dropdown38").html(response.data_dropdown38).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading39").hide();
	$("#sikap39").change(function(){ 
		$("#dropdown39").hide(); 
		$("#loading39").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap39 : $("#sikap39").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading39").hide();
				$("#dropdown39").html(response.data_dropdown39).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading40").hide();
	$("#sikap40").change(function(){ 
		$("#dropdown40").hide(); 
		$("#loading40").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap40 : $("#sikap40").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading40").hide();
				$("#dropdown40").html(response.data_dropdown40).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading41").hide();
	$("#sikap41").change(function(){ 
		$("#dropdown41").hide(); 
		$("#loading41").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap41 : $("#sikap41").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading41").hide();
				$("#dropdown41").html(response.data_dropdown41).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading42").hide();
	$("#sikap42").change(function(){ 
		$("#dropdown42").hide(); 
		$("#loading42").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap42 : $("#sikap42").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading42").hide();
				$("#dropdown42").html(response.data_dropdown42).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading43").hide();
	$("#sikap43").change(function(){ 
		$("#dropdown43").hide(); 
		$("#loading43").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap43 : $("#sikap43").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading43").hide();
				$("#dropdown43").html(response.data_dropdown43).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading44").hide();
	$("#sikap44").change(function(){ 
		$("#dropdown44").hide(); 
		$("#loading44").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap44 : $("#sikap44").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading44").hide();
				$("#dropdown44").html(response.data_dropdown44).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading45").hide();
	$("#sikap45").change(function(){ 
		$("#dropdown45").hide(); 
		$("#loading45").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap45 : $("#sikap45").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading45").hide();
				$("#dropdown45").html(response.data_dropdown45).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading46").hide();
	$("#sikap46").change(function(){ 
		$("#dropdown46").hide(); 
		$("#loading46").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap46 : $("#sikap46").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading46").hide();
				$("#dropdown46").html(response.data_dropdown46).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading47").hide();
	$("#sikap47").change(function(){ 
		$("#dropdown47").hide(); 
		$("#loading47").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap47 : $("#sikap47").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading47").hide();
				$("#dropdown47").html(response.data_dropdown47).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading48").hide();
	$("#sikap48").change(function(){ 
		$("#dropdown48").hide(); 
		$("#loading48").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap48 : $("#sikap48").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading48").hide();
				$("#dropdown48").html(response.data_dropdown48).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading49").hide();
	$("#sikap49").change(function(){ 
		$("#dropdown49").hide(); 
		$("#loading49").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap49 : $("#sikap49").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading49").hide();
				$("#dropdown49").html(response.data_dropdown49).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading50").hide();
	$("#sikap50").change(function(){ 
		$("#dropdown50").hide(); 
		$("#loading50").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap50 : $("#sikap50").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading50").hide();
				$("#dropdown50").html(response.data_dropdown50).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading51").hide();
	$("#sikap51").change(function(){ 
		$("#dropdown51").hide(); 
		$("#loading51").show(); 

		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap51 : $("#sikap51").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading51").hide();
				$("#dropdown51").html(response.data_dropdown51).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading52").hide();
	$("#sikap52").change(function(){ 
		$("#dropdown52").hide(); 
		$("#loading52").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap52 : $("#sikap52").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading52").hide();
				$("#dropdown52").html(response.data_dropdown52).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading53").hide();
	$("#sikap53").change(function(){ 
		$("#dropdown53").hide(); 
		$("#loading53").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap53 : $("#sikap53").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading53").hide();
				$("#dropdown53").html(response.data_dropdown53).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading54").hide();
	$("#sikap54").change(function(){ 
		$("#dropdown54").hide(); 
		$("#loading54").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap54 : $("#sikap54").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading54").hide();
				$("#dropdown54").html(response.data_dropdown54).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading55").hide();
	$("#sikap55").change(function(){ 
		$("#dropdown55").hide(); 
		$("#loading55").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap55 : $("#sikap55").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading55").hide();
				$("#dropdown55").html(response.data_dropdown55).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading56").hide();
	$("#sikap56").change(function(){ 
		$("#dropdown56").hide(); 
		$("#loading56").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap56 : $("#sikap56").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading56").hide();
				$("#dropdown56").html(response.data_dropdown56).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading57").hide();
	$("#sikap57").change(function(){ 
		$("#dropdown57").hide(); 
		$("#loading57").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap57 : $("#sikap57").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading57").hide();
				$("#dropdown57").html(response.data_dropdown57).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading58").hide();
	$("#sikap58").change(function(){ 
		$("#dropdown58").hide(); 
		$("#loading58").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap58 : $("#sikap58").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading58").hide();
				$("#dropdown58").html(response.data_dropdown58).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading59").hide();
	$("#sikap59").change(function(){ 
		$("#dropdown59").hide(); 
		$("#loading59").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap59 : $("#sikap59").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading59").hide();
				$("#dropdown59").html(response.data_dropdown59).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading60").hide();
	$("#sikap60").change(function(){ 
		$("#dropdown60").hide(); 
		$("#loading60").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap60 : $("#sikap60").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading60").hide();
				$("#dropdown60").html(response.data_dropdown60).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading61").hide();
	$("#sikap61").change(function(){ 
		$("#dropdown61").hide(); 
		$("#loading61").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap61 : $("#sikap61").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading61").hide();
				$("#dropdown61").html(response.data_dropdown61).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading62").hide();
	$("#sikap62").change(function(){ 
		$("#dropdown62").hide(); 
		$("#loading62").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap62 : $("#sikap62").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading62").hide();
				$("#dropdown62").html(response.data_dropdown62).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading63").hide();
	$("#sikap63").change(function(){ 
		$("#dropdown63").hide(); 
		$("#loading63").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap63 : $("#sikap63").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading63").hide();
				$("#dropdown63").html(response.data_dropdown63).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading64").hide();
	$("#sikap64").change(function(){ 
		$("#dropdown64").hide(); 
		$("#loading64").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap64 : $("#sikap64").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading64").hide();
				$("#dropdown64").html(response.data_dropdown64).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading65").hide();
	$("#sikap65").change(function(){ 
		$("#dropdown65").hide(); 
		$("#loading65").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap65 : $("#sikap65").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading65").hide();
				$("#dropdown65").html(response.data_dropdown65).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading66").hide();
	$("#sikap66").change(function(){ 
		$("#dropdown66").hide(); 
		$("#loading66").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap66 : $("#sikap66").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading66").hide();
				$("#dropdown66").html(response.data_dropdown66).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading67").hide();
	$("#sikap67").change(function(){ 
		$("#dropdown67").hide(); 
		$("#loading67").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap67 : $("#sikap67").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading67").hide();
				$("#dropdown67").html(response.data_dropdown67).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading68").hide();
	$("#sikap68").change(function(){ 
		$("#dropdown68").hide(); 
		$("#loading68").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap68 : $("#sikap68").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading68").hide();
				$("#dropdown68").html(response.data_dropdown68).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading69").hide();
	$("#sikap69").change(function(){ 
		$("#dropdown69").hide(); 
		$("#loading69").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap69 : $("#sikap69").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading69").hide();
				$("#dropdown69").html(response.data_dropdown69).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading70").hide();
	$("#sikap70").change(function(){ 
		$("#dropdown70").hide(); 
		$("#loading70").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap70 : $("#sikap70").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading70").hide();
				$("#dropdown70").html(response.data_dropdown70).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading71").hide();
	$("#sikap71").change(function(){ 
		$("#dropdown71").hide(); 
		$("#loading71").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap71 : $("#sikap71").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading71").hide();
				$("#dropdown71").html(response.data_dropdown71).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading72").hide();
	$("#sikap72").change(function(){ 
		$("#dropdown72").hide(); 
		$("#loading72").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap72 : $("#sikap72").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading72").hide();
				$("#dropdown72").html(response.data_dropdown72).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading73").hide();
	$("#sikap73").change(function(){ 
		$("#dropdown73").hide(); 
		$("#loading73").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap73 : $("#sikap73").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading73").hide();
				$("#dropdown73").html(response.data_dropdown73).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading74").hide();
	$("#sikap74").change(function(){ 
		$("#dropdown74").hide(); 
		$("#loading74").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap74 : $("#sikap74").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading74").hide();
				$("#dropdown74").html(response.data_dropdown74).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading75").hide();
	$("#sikap75").change(function(){ 
		$("#dropdown75").hide(); 
		$("#loading75").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap75 : $("#sikap75").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading75").hide();
				$("#dropdown75").html(response.data_dropdown75).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading76").hide();
	$("#sikap76").change(function(){ 
		$("#dropdown76").hide(); 
		$("#loading76").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap76 : $("#sikap76").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading76").hide();
				$("#dropdown76").html(response.data_dropdown76).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading77").hide();
	$("#sikap77").change(function(){ 
		$("#dropdown77").hide(); 
		$("#loading77").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap77 : $("#sikap77").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading77").hide();
				$("#dropdown77").html(response.data_dropdown77).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading78").hide();
	$("#sikap78").change(function(){ 
		$("#dropdown78").hide(); 
		$("#loading78").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap78 : $("#sikap78").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading78").hide();
				$("#dropdown78").html(response.data_dropdown78).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading79").hide();
	$("#sikap79").change(function(){ 
		$("#dropdown79").hide(); 
		$("#loading79").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap79 : $("#sikap79").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading79").hide();
				$("#dropdown79").html(response.data_dropdown79).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading80").hide();
	$("#sikap80").change(function(){ 
		$("#dropdown80").hide(); 
		$("#loading80").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap80 : $("#sikap80").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading80").hide();
				$("#dropdown80").html(response.data_dropdown80).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading81").hide();
	$("#sikap81").change(function(){ 
		$("#dropdown81").hide(); 
		$("#loading81").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap81 : $("#sikap81").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading81").hide();
				$("#dropdown81").html(response.data_dropdown81).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading82").hide();
	$("#sikap82").change(function(){ 
		$("#dropdown82").hide(); 
		$("#loading82").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap82 : $("#sikap82").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading82").hide();
				$("#dropdown82").html(response.data_dropdown82).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading83").hide();
	$("#sikap83").change(function(){ 
		$("#dropdown83").hide(); 
		$("#loading83").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap83 : $("#sikap83").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading83").hide();
				$("#dropdown83").html(response.data_dropdown83).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading84").hide();
	$("#sikap84").change(function(){ 
		$("#dropdown84").hide(); 
		$("#loading84").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap84 : $("#sikap84").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading84").hide();
				$("#dropdown84").html(response.data_dropdown84).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading85").hide();
	$("#sikap85").change(function(){ 
		$("#dropdown85").hide(); 
		$("#loading85").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap85 : $("#sikap85").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading85").hide();
				$("#dropdown85").html(response.data_dropdown85).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading86").hide();
	$("#sikap86").change(function(){ 
		$("#dropdown86").hide(); 
		$("#loading86").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap86 : $("#sikap86").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading86").hide();
				$("#dropdown86").html(response.data_dropdown86).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading87").hide();
	$("#sikap87").change(function(){ 
		$("#dropdown87").hide(); 
		$("#loading87").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap87 : $("#sikap87").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading87").hide();
				$("#dropdown87").html(response.data_dropdown87).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading88").hide();
	$("#sikap88").change(function(){ 
		$("#dropdown88").hide(); 
		$("#loading88").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap88 : $("#sikap88").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading88").hide();
				$("#dropdown88").html(response.data_dropdown88).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading89").hide();
	$("#sikap89").change(function(){ 
		$("#dropdown89").hide(); 
		$("#loading89").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap89 : $("#sikap89").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading89").hide();
				$("#dropdown89").html(response.data_dropdown89).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading90").hide();
	$("#sikap90").change(function(){ 
		$("#dropdown90").hide(); 
		$("#loading90").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap90 : $("#sikap90").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading90").hide();
				$("#dropdown90").html(response.data_dropdown90).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading91").hide();
	$("#sikap91").change(function(){ 
		$("#dropdown91").hide(); 
		$("#loading91").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap91 : $("#sikap91").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading91").hide();
				$("#dropdown91").html(response.data_dropdown91).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading92").hide();
	$("#sikap92").change(function(){ 
		$("#dropdown92").hide(); 
		$("#loading92").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap92 : $("#sikap92").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading92").hide();
				$("#dropdown92").html(response.data_dropdown92).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading93").hide();
	$("#sikap93").change(function(){ 
		$("#dropdown93").hide(); 
		$("#loading93").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap93 : $("#sikap93").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading93").hide();
				$("#dropdown93").html(response.data_dropdown93).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading94").hide();
	$("#sikap94").change(function(){ 
		$("#dropdown94").hide(); 
		$("#loading94").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap94 : $("#sikap94").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading94").hide();
				$("#dropdown94").html(response.data_dropdown94).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading95").hide();
	$("#sikap95").change(function(){ 
		$("#dropdown95").hide(); 
		$("#loading95").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap95 : $("#sikap95").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading95").hide();
				$("#dropdown95").html(response.data_dropdown95).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading96").hide();
	$("#sikap96").change(function(){ 
		$("#dropdown96").hide(); 
		$("#loading96").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap96 : $("#sikap96").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading96").hide();
				$("#dropdown96").html(response.data_dropdown96).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading97").hide();
	$("#sikap97").change(function(){ 
		$("#dropdown97").hide(); 
		$("#loading97").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap97 : $("#sikap97").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading97").hide();
				$("#dropdown97").html(response.data_dropdown97).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading98").hide();
	$("#sikap98").change(function(){ 
		$("#dropdown98").hide(); 
		$("#loading98").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap98 : $("#sikap98").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading98").hide();
				$("#dropdown98").html(response.data_dropdown98).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading99").hide();
	$("#sikap99").change(function(){ 
		$("#dropdown99").hide(); 
		$("#loading99").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap99 : $("#sikap99").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading99").hide();
				$("#dropdown99").html(response.data_dropdown99).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading100").hide();
	$("#sikap100").change(function(){ 
		$("#dropdown100").hide(); 
		$("#loading100").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap100 : $("#sikap100").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading100").hide();
				$("#dropdown100").html(response.data_dropdown100).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading101").hide();
	$("#sikap101").change(function(){ 
		$("#dropdown101").hide(); 
		$("#loading101").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap101 : $("#sikap101").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading101").hide();
				$("#dropdown101").html(response.data_dropdown101).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading102").hide();
	$("#sikap102").change(function(){ 
		$("#dropdown102").hide(); 
		$("#loading102").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap102 : $("#sikap102").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading102").hide();
				$("#dropdown102").html(response.data_dropdown102).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading103").hide();
	$("#sikap103").change(function(){ 
		$("#dropdown103").hide(); 
		$("#loading103").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap103 : $("#sikap103").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading103").hide();
				$("#dropdown103").html(response.data_dropdown103).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading104").hide();
	$("#sikap104").change(function(){ 
		$("#dropdown104").hide(); 
		$("#loading104").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap104 : $("#sikap104").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading104").hide();
				$("#dropdown104").html(response.data_dropdown104).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading105").hide();
	$("#sikap105").change(function(){ 
		$("#dropdown105").hide(); 
		$("#loading105").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap105 : $("#sikap105").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading105").hide();
				$("#dropdown105").html(response.data_dropdown105).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading106").hide();
	$("#sikap106").change(function(){ 
		$("#dropdown106").hide(); 
		$("#loading106").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap106 : $("#sikap106").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading106").hide();
				$("#dropdown106").html(response.data_dropdown106).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading107").hide();
	$("#sikap107").change(function(){ 
		$("#dropdown107").hide(); 
		$("#loading107").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap107 : $("#sikap107").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading107").hide();
				$("#dropdown107").html(response.data_dropdown107).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading108").hide();
	$("#sikap108").change(function(){ 
		$("#dropdown108").hide(); 
		$("#loading108").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap108 : $("#sikap108").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading108").hide();
				$("#dropdown108").html(response.data_dropdown108).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading109").hide();
	$("#sikap109").change(function(){ 
		$("#dropdown109").hide(); 
		$("#loading109").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap109 : $("#sikap109").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading109").hide();
				$("#dropdown109").html(response.data_dropdown109).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading110").hide();
	$("#sikap110").change(function(){ 
		$("#dropdown110").hide(); 
		$("#loading110").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap110 : $("#sikap110").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading110").hide();
				$("#dropdown110").html(response.data_dropdown110).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading111").hide();
	$("#sikap111").change(function(){ 
		$("#dropdown111").hide(); 
		$("#loading111").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap111 : $("#sikap111").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading111").hide();
				$("#dropdown111").html(response.data_dropdown111).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading112").hide();
	$("#sikap112").change(function(){ 
		$("#dropdown112").hide(); 
		$("#loading112").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap112 : $("#sikap112").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading112").hide();
				$("#dropdown112").html(response.data_dropdown112).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading113").hide();
	$("#sikap113").change(function(){ 
		$("#dropdown113").hide(); 
		$("#loading113").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap113 : $("#sikap113").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading113").hide();
				$("#dropdown113").html(response.data_dropdown113).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading114").hide();
	$("#sikap114").change(function(){ 
		$("#dropdown114").hide(); 
		$("#loading114").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap114 : $("#sikap114").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading114").hide();
				$("#dropdown114").html(response.data_dropdown114).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading115").hide();
	$("#sikap115").change(function(){ 
		$("#dropdown115").hide(); 
		$("#loading115").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap115 : $("#sikap115").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading115").hide();
				$("#dropdown115").html(response.data_dropdown115).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading116").hide();
	$("#sikap116").change(function(){ 
		$("#dropdown116").hide(); 
		$("#loading116").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap116 : $("#sikap116").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading116").hide();
				$("#dropdown116").html(response.data_dropdown116).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading117").hide();
	$("#sikap117").change(function(){ 
		$("#dropdown117").hide(); 
		$("#loading117").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap117 : $("#sikap117").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading117").hide();
				$("#dropdown117").html(response.data_dropdown117).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading118").hide();
	$("#sikap118").change(function(){ 
		$("#dropdown118").hide(); 
		$("#loading118").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap118 : $("#sikap118").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading118").hide();
				$("#dropdown118").html(response.data_dropdown118).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading119").hide();
	$("#sikap119").change(function(){ 
		$("#dropdown119").hide(); 
		$("#loading119").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap119 : $("#sikap119").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading119").hide();
				$("#dropdown119").html(response.data_dropdown119).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading120").hide();
	$("#sikap120").change(function(){ 
		$("#dropdown120").hide(); 
		$("#loading120").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap120 : $("#sikap120").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading120").hide();
				$("#dropdown120").html(response.data_dropdown120).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading121").hide();
	$("#sikap121").change(function(){ 
		$("#dropdown121").hide(); 
		$("#loading121").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap121 : $("#sikap121").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading121").hide();
				$("#dropdown121").html(response.data_dropdown121).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading122").hide();
	$("#sikap122").change(function(){ 
		$("#dropdown122").hide(); 
		$("#loading122").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap122 : $("#sikap122").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading122").hide();
				$("#dropdown122").html(response.data_dropdown122).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
$(document).ready(function(){
	$("#loading123").hide();
	$("#sikap123").change(function(){ 
		$("#dropdown123").hide(); 
		$("#loading123").show(); 
		$.ajax({
			type: "POST", 
			url: "option_perilaku.php",
			data: {sikap123 : $("#sikap123").val()}, 
			dataType: "json",
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType("application/json;charset=UTF-8");
				}
			},
			success: function(response){
				$("#loading123").hide();
				$("#dropdown123").html(response.data_dropdown123).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
    });
});
