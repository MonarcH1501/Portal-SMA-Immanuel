<script type="text/javascript" src="jquery.js"></script>
<script type="text/javascript">
var htmlobjek;
$(document).ready(function(){
//apabila terjadi event onchange terhadap object <select id=propinsi>
$("#nama_kelas0").change(function(){
var nama_kelas0 = $("#nama_kelas0").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas0="+nama_kelas0,
cache: false,
success: function(msg){
$("#nama_siswa0").html(msg);
}
});
});
$("#nama_kelas1").change(function(){
var nama_kelas1 = $("#nama_kelas1").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas1="+nama_kelas1,
cache: false,
success: function(msg){
$("#nama_siswa1").html(msg);
}
});
});
$("#nama_kelas2").change(function(){
var nama_kelas2 = $("#nama_kelas2").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas2="+nama_kelas2,
cache: false,
success: function(msg){
$("#nama_siswa2").html(msg);
}
});
});
$("#nama_kelas3").change(function(){
var nama_kelas3 = $("#nama_kelas3").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas3="+nama_kelas3,
cache: false,
success: function(msg){
$("#nama_siswa3").html(msg);
}
});
});
$("#nama_kelas4").change(function(){
var nama_kelas4 = $("#nama_kelas4").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas4="+nama_kelas4,
cache: false,
success: function(msg){
$("#nama_siswa4").html(msg);
}
});
});
$("#nama_kelas5").change(function(){
var nama_kelas5 = $("#nama_kelas5").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas5="+nama_kelas5,
cache: false,
success: function(msg){
$("#nama_siswa5").html(msg);
}
});
});
$("#nama_kelas6").change(function(){
var nama_kelas6 = $("#nama_kelas6").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas6="+nama_kelas6,
cache: false,
success: function(msg){
$("#nama_siswa6").html(msg);
}
});
});
$("#nama_kelas7").change(function(){
var nama_kelas7 = $("#nama_kelas7").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas7="+nama_kelas7,
cache: false,
success: function(msg){
$("#nama_siswa7").html(msg);
}
});
});
$("#nama_kelas8").change(function(){
var nama_kelas8 = $("#nama_kelas8").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas8="+nama_kelas8,
cache: false,
success: function(msg){
$("#nama_siswa8").html(msg);
}
});
});
$("#nama_kelas9").change(function(){
var nama_kelas9 = $("#nama_kelas9").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas9="+nama_kelas9,
cache: false,
success: function(msg){
$("#nama_siswa9").html(msg);
}
});
});
$("#nama_kelas10").change(function(){
var nama_kelas10 = $("#nama_kelas10").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas10="+nama_kelas10,
cache: false,
success: function(msg){
$("#nama_siswa10").html(msg);
}
});
});
$("#nama_kelas11").change(function(){
var nama_kelas11 = $("#nama_kelas11").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas11="+nama_kelas11,
cache: false,
success: function(msg){
$("#nama_siswa11").html(msg);
}
});
});
$("#nama_kelas12").change(function(){
var nama_kelas12 = $("#nama_kelas12").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas12="+nama_kelas12,
cache: false,
success: function(msg){
$("#nama_siswa12").html(msg);
}
});
});
$("#nama_kelas13").change(function(){
var nama_kelas13 = $("#nama_kelas13").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas13="+nama_kelas13,
cache: false,
success: function(msg){
$("#nama_siswa13").html(msg);
}
});
});
$("#nama_kelas14").change(function(){
var nama_kelas14 = $("#nama_kelas14").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas14="+nama_kelas14,
cache: false,
success: function(msg){
$("#nama_siswa14").html(msg);
}
});
});
$("#nama_kelas15").change(function(){
var nama_kelas15 = $("#nama_kelas15").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas15="+nama_kelas15,
cache: false,
success: function(msg){
$("#nama_siswa15").html(msg);
}
});
});
$("#nama_kelas16").change(function(){
var nama_kelas16 = $("#nama_kelas16").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas16="+nama_kelas16,
cache: false,
success: function(msg){
$("#nama_siswa16").html(msg);
}
});
});
$("#nama_kelas17").change(function(){
var nama_kelas17 = $("#nama_kelas17").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas17="+nama_kelas17,
cache: false,
success: function(msg){
$("#nama_siswa17").html(msg);
}
});
});
$("#nama_kelas18").change(function(){
var nama_kelas18 = $("#nama_kelas18").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas18="+nama_kelas18,
cache: false,
success: function(msg){
$("#nama_siswa18").html(msg);
}
});
});
$("#nama_kelas19").change(function(){
var nama_kelas19 = $("#nama_kelas19").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas19="+nama_kelas19,
cache: false,
success: function(msg){
$("#nama_siswa19").html(msg);
}
});
});
$("#nama_kelas20").change(function(){
var nama_kelas20 = $("#nama_kelas20").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas20="+nama_kelas20,
cache: false,
success: function(msg){
$("#nama_siswa20").html(msg);
}
});
});
$("#nama_kelas21").change(function(){
var nama_kelas21 = $("#nama_kelas21").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas21="+nama_kelas21,
cache: false,
success: function(msg){
$("#nama_siswa21").html(msg);
}
});
});
$("#nama_kelas22").change(function(){
var nama_kelas22 = $("#nama_kelas22").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas22="+nama_kelas22,
cache: false,
success: function(msg){
$("#nama_siswa22").html(msg);
}
});
});
$("#nama_kelas23").change(function(){
var nama_kelas23 = $("#nama_kelas23").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas23="+nama_kelas23,
cache: false,
success: function(msg){
$("#nama_siswa23").html(msg);
}
});
});
$("#nama_kelas24").change(function(){
var nama_kelas24 = $("#nama_kelas24").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas24="+nama_kelas24,
cache: false,
success: function(msg){
$("#nama_siswa24").html(msg);
}
});
});
$("#nama_kelas25").change(function(){
var nama_kelas25 = $("#nama_kelas25").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas25="+nama_kelas25,
cache: false,
success: function(msg){
$("#nama_siswa25").html(msg);
}
});
});
$("#nama_kelas26").change(function(){
var nama_kelas26 = $("#nama_kelas26").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas26="+nama_kelas26,
cache: false,
success: function(msg){
$("#nama_siswa26").html(msg);
}
});
});
$("#nama_kelas27").change(function(){
var nama_kelas27 = $("#nama_kelas27").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas27="+nama_kelas27,
cache: false,
success: function(msg){
$("#nama_siswa27").html(msg);
}
});
});
$("#nama_kelas28").change(function(){
var nama_kelas28 = $("#nama_kelas28").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas28="+nama_kelas28,
cache: false,
success: function(msg){
$("#nama_siswa28").html(msg);
}
});
});
$("#nama_kelas29").change(function(){
var nama_kelas29 = $("#nama_kelas29").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas29="+nama_kelas29,
cache: false,
success: function(msg){
$("#nama_siswa29").html(msg);
}
});
});
$("#nama_kelas30").change(function(){
var nama_kelas30 = $("#nama_kelas30").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas30="+nama_kelas30,
cache: false,
success: function(msg){
$("#nama_siswa30").html(msg);
}
});
});
$("#nama_kelas31").change(function(){
var nama_kelas31 = $("#nama_kelas31").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas31="+nama_kelas31,
cache: false,
success: function(msg){
$("#nama_siswa31").html(msg);
}
});
});
$("#nama_kelas32").change(function(){
var nama_kelas32 = $("#nama_kelas32").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas32="+nama_kelas32,
cache: false,
success: function(msg){
$("#nama_siswa32").html(msg);
}
});
});
$("#nama_kelas33").change(function(){
var nama_kelas33 = $("#nama_kelas33").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas33="+nama_kelas33,
cache: false,
success: function(msg){
$("#nama_siswa33").html(msg);
}
});
});
$("#nama_kelas34").change(function(){
var nama_kelas34 = $("#nama_kelas34").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas34="+nama_kelas34,
cache: false,
success: function(msg){
$("#nama_siswa34").html(msg);
}
});
});
$("#nama_kelas35").change(function(){
var nama_kelas35 = $("#nama_kelas35").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas35="+nama_kelas35,
cache: false,
success: function(msg){
$("#nama_siswa35").html(msg);
}
});
});
$("#nama_kelas36").change(function(){
var nama_kelas36 = $("#nama_kelas36").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas36="+nama_kelas36,
cache: false,
success: function(msg){
$("#nama_siswa36").html(msg);
}
});
});
$("#nama_kelas37").change(function(){
var nama_kelas37 = $("#nama_kelas37").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas37="+nama_kelas37,
cache: false,
success: function(msg){
$("#nama_siswa37").html(msg);
}
});
});
$("#nama_kelas38").change(function(){
var nama_kelas38 = $("#nama_kelas38").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas38="+nama_kelas38,
cache: false,
success: function(msg){
$("#nama_siswa38").html(msg);
}
});
});
$("#nama_kelas39").change(function(){
var nama_kelas39 = $("#nama_kelas39").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas39="+nama_kelas39,
cache: false,
success: function(msg){
$("#nama_siswa39").html(msg);
}
});
});
$("#nama_kelas40").change(function(){
var nama_kelas40 = $("#nama_kelas40").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas40="+nama_kelas40,
cache: false,
success: function(msg){
$("#nama_siswa40").html(msg);
}
});
});
$("#nama_kelas41").change(function(){
var nama_kelas41 = $("#nama_kelas41").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas41="+nama_kelas41,
cache: false,
success: function(msg){
$("#nama_siswa41").html(msg);
}
});
});
$("#nama_kelas42").change(function(){
var nama_kelas42 = $("#nama_kelas42").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas42="+nama_kelas42,
cache: false,
success: function(msg){
$("#nama_siswa42").html(msg);
}
});
});
$("#nama_kelas43").change(function(){
var nama_kelas43 = $("#nama_kelas43").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas43="+nama_kelas43,
cache: false,
success: function(msg){
$("#nama_siswa43").html(msg);
}
});
});
$("#nama_kelas44").change(function(){
var nama_kelas44 = $("#nama_kelas44").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas44="+nama_kelas44,
cache: false,
success: function(msg){
$("#nama_siswa44").html(msg);
}
});
});
$("#nama_kelas45").change(function(){
var nama_kelas45 = $("#nama_kelas45").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas45="+nama_kelas45,
cache: false,
success: function(msg){
$("#nama_siswa45").html(msg);
}
});
});
$("#nama_kelas46").change(function(){
var nama_kelas46 = $("#nama_kelas46").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas46="+nama_kelas46,
cache: false,
success: function(msg){
$("#nama_siswa46").html(msg);
}
});
});
$("#nama_kelas47").change(function(){
var nama_kelas47 = $("#nama_kelas47").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas47="+nama_kelas47,
cache: false,
success: function(msg){
$("#nama_siswa47").html(msg);
}
});
});
$("#nama_kelas48").change(function(){
var nama_kelas48 = $("#nama_kelas48").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas48="+nama_kelas48,
cache: false,
success: function(msg){
$("#nama_siswa48").html(msg);
}
});
});
$("#nama_kelas49").change(function(){
var nama_kelas49 = $("#nama_kelas49").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas49="+nama_kelas49,
cache: false,
success: function(msg){
$("#nama_siswa49").html(msg);
}
});
});
$("#nama_kelas50").change(function(){
var nama_kelas50 = $("#nama_kelas50").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas50="+nama_kelas50,
cache: false,
success: function(msg){
$("#nama_siswa50").html(msg);
}
});
});
$("#nama_kelas51").change(function(){
var nama_kelas51 = $("#nama_kelas51").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas51="+nama_kelas51,
cache: false,
success: function(msg){
$("#nama_siswa51").html(msg);
}
});
});
$("#nama_kelas52").change(function(){
var nama_kelas52 = $("#nama_kelas52").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas52="+nama_kelas52,
cache: false,
success: function(msg){
$("#nama_siswa52").html(msg);
}
});
});
$("#nama_kelas53").change(function(){
var nama_kelas53 = $("#nama_kelas53").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas53="+nama_kelas53,
cache: false,
success: function(msg){
$("#nama_siswa53").html(msg);
}
});
});
$("#nama_kelas54").change(function(){
var nama_kelas54 = $("#nama_kelas54").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas54="+nama_kelas54,
cache: false,
success: function(msg){
$("#nama_siswa54").html(msg);
}
});
});
$("#nama_kelas55").change(function(){
var nama_kelas55 = $("#nama_kelas55").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas55="+nama_kelas55,
cache: false,
success: function(msg){
$("#nama_siswa55").html(msg);
}
});
});
$("#nama_kelas56").change(function(){
var nama_kelas56 = $("#nama_kelas56").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas56="+nama_kelas56,
cache: false,
success: function(msg){
$("#nama_siswa56").html(msg);
}
});
});
$("#nama_kelas57").change(function(){
var nama_kelas57 = $("#nama_kelas57").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas57="+nama_kelas57,
cache: false,
success: function(msg){
$("#nama_siswa57").html(msg);
}
});
});
$("#nama_kelas58").change(function(){
var nama_kelas58 = $("#nama_kelas58").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas58="+nama_kelas58,
cache: false,
success: function(msg){
$("#nama_siswa58").html(msg);
}
});
});
$("#nama_kelas59").change(function(){
var nama_kelas59 = $("#nama_kelas59").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas59="+nama_kelas59,
cache: false,
success: function(msg){
$("#nama_siswa59").html(msg);
}
});
});
$("#nama_kelas60").change(function(){
var nama_kelas60 = $("#nama_kelas60").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas60="+nama_kelas60,
cache: false,
success: function(msg){
$("#nama_siswa60").html(msg);
}
});
});
$("#nama_kelas61").change(function(){
var nama_kelas61 = $("#nama_kelas61").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas61="+nama_kelas61,
cache: false,
success: function(msg){
$("#nama_siswa61").html(msg);
}
});
});
$("#nama_kelas62").change(function(){
var nama_kelas62 = $("#nama_kelas62").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas62="+nama_kelas62,
cache: false,
success: function(msg){
$("#nama_siswa62").html(msg);
}
});
});
$("#nama_kelas63").change(function(){
var nama_kelas63 = $("#nama_kelas63").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas63="+nama_kelas63,
cache: false,
success: function(msg){
$("#nama_siswa63").html(msg);
}
});
});
$("#nama_kelas64").change(function(){
var nama_kelas64 = $("#nama_kelas64").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas64="+nama_kelas64,
cache: false,
success: function(msg){
$("#nama_siswa64").html(msg);
}
});
});
$("#nama_kelas65").change(function(){
var nama_kelas65 = $("#nama_kelas65").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas65="+nama_kelas65,
cache: false,
success: function(msg){
$("#nama_siswa65").html(msg);
}
});
});
$("#nama_kelas66").change(function(){
var nama_kelas66 = $("#nama_kelas66").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas66="+nama_kelas66,
cache: false,
success: function(msg){
$("#nama_siswa66").html(msg);
}
});
});
$("#nama_kelas67").change(function(){
var nama_kelas67 = $("#nama_kelas67").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas67="+nama_kelas67,
cache: false,
success: function(msg){
$("#nama_siswa67").html(msg);
}
});
});
$("#nama_kelas68").change(function(){
var nama_kelas68 = $("#nama_kelas68").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas68="+nama_kelas68,
cache: false,
success: function(msg){
$("#nama_siswa68").html(msg);
}
});
});
$("#nama_kelas69").change(function(){
var nama_kelas69 = $("#nama_kelas69").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas69="+nama_kelas69,
cache: false,
success: function(msg){
$("#nama_siswa69").html(msg);
}
});
});
$("#nama_kelas70").change(function(){
var nama_kelas70 = $("#nama_kelas70").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas70="+nama_kelas70,
cache: false,
success: function(msg){
$("#nama_siswa70").html(msg);
}
});
});
$("#nama_kelas71").change(function(){
var nama_kelas71 = $("#nama_kelas71").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas71="+nama_kelas71,
cache: false,
success: function(msg){
$("#nama_siswa71").html(msg);
}
});
});
$("#nama_kelas72").change(function(){
var nama_kelas72 = $("#nama_kelas72").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas72="+nama_kelas72,
cache: false,
success: function(msg){
$("#nama_siswa72").html(msg);
}
});
});
$("#nama_kelas73").change(function(){
var nama_kelas73 = $("#nama_kelas73").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas73="+nama_kelas73,
cache: false,
success: function(msg){
$("#nama_siswa73").html(msg);
}
});
});
$("#nama_kelas74").change(function(){
var nama_kelas74 = $("#nama_kelas74").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas74="+nama_kelas74,
cache: false,
success: function(msg){
$("#nama_siswa74").html(msg);
}
});
});
$("#nama_kelas75").change(function(){
var nama_kelas75 = $("#nama_kelas75").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas75="+nama_kelas75,
cache: false,
success: function(msg){
$("#nama_siswa75").html(msg);
}
});
});
$("#nama_kelas76").change(function(){
var nama_kelas76 = $("#nama_kelas76").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas76="+nama_kelas76,
cache: false,
success: function(msg){
$("#nama_siswa76").html(msg);
}
});
});
$("#nama_kelas77").change(function(){
var nama_kelas77 = $("#nama_kelas77").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas77="+nama_kelas77,
cache: false,
success: function(msg){
$("#nama_siswa77").html(msg);
}
});
});
$("#nama_kelas78").change(function(){
var nama_kelas78 = $("#nama_kelas78").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas78="+nama_kelas78,
cache: false,
success: function(msg){
$("#nama_siswa78").html(msg);
}
});
});
$("#nama_kelas79").change(function(){
var nama_kelas79 = $("#nama_kelas79").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas79="+nama_kelas79,
cache: false,
success: function(msg){
$("#nama_siswa79").html(msg);
}
});
});
$("#nama_kelas80").change(function(){
var nama_kelas80 = $("#nama_kelas80").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas80="+nama_kelas80,
cache: false,
success: function(msg){
$("#nama_siswa80").html(msg);
}
});
});
$("#nama_kelas81").change(function(){
var nama_kelas81 = $("#nama_kelas81").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas81="+nama_kelas81,
cache: false,
success: function(msg){
$("#nama_siswa81").html(msg);
}
});
});
$("#nama_kelas82").change(function(){
var nama_kelas82 = $("#nama_kelas82").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas82="+nama_kelas82,
cache: false,
success: function(msg){
$("#nama_siswa82").html(msg);
}
});
});
$("#nama_kelas83").change(function(){
var nama_kelas83 = $("#nama_kelas83").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas83="+nama_kelas83,
cache: false,
success: function(msg){
$("#nama_siswa83").html(msg);
}
});
});
$("#nama_kelas84").change(function(){
var nama_kelas84 = $("#nama_kelas84").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas84="+nama_kelas84,
cache: false,
success: function(msg){
$("#nama_siswa84").html(msg);
}
});
});
$("#nama_kelas85").change(function(){
var nama_kelas85 = $("#nama_kelas85").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas85="+nama_kelas85,
cache: false,
success: function(msg){
$("#nama_siswa85").html(msg);
}
});
});
$("#nama_kelas86").change(function(){
var nama_kelas86 = $("#nama_kelas86").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas86="+nama_kelas86,
cache: false,
success: function(msg){
$("#nama_siswa86").html(msg);
}
});
});
$("#nama_kelas87").change(function(){
var nama_kelas87 = $("#nama_kelas87").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas87="+nama_kelas87,
cache: false,
success: function(msg){
$("#nama_siswa87").html(msg);
}
});
});
$("#nama_kelas88").change(function(){
var nama_kelas88 = $("#nama_kelas88").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas88="+nama_kelas88,
cache: false,
success: function(msg){
$("#nama_siswa88").html(msg);
}
});
});
$("#nama_kelas89").change(function(){
var nama_kelas89 = $("#nama_kelas89").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas89="+nama_kelas89,
cache: false,
success: function(msg){
$("#nama_siswa89").html(msg);
}
});
});
$("#nama_kelas90").change(function(){
var nama_kelas90 = $("#nama_kelas90").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas90="+nama_kelas90,
cache: false,
success: function(msg){
$("#nama_siswa90").html(msg);
}
});
});
$("#nama_kelas91").change(function(){
var nama_kelas91 = $("#nama_kelas91").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas91="+nama_kelas91,
cache: false,
success: function(msg){
$("#nama_siswa91").html(msg);
}
});
});
$("#nama_kelas92").change(function(){
var nama_kelas92 = $("#nama_kelas92").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas92="+nama_kelas92,
cache: false,
success: function(msg){
$("#nama_siswa92").html(msg);
}
});
});
$("#nama_kelas93").change(function(){
var nama_kelas93 = $("#nama_kelas93").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas93="+nama_kelas93,
cache: false,
success: function(msg){
$("#nama_siswa93").html(msg);
}
});
});
$("#nama_kelas94").change(function(){
var nama_kelas94 = $("#nama_kelas94").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas94="+nama_kelas94,
cache: false,
success: function(msg){
$("#nama_siswa94").html(msg);
}
});
});
$("#nama_kelas95").change(function(){
var nama_kelas95 = $("#nama_kelas95").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas95="+nama_kelas95,
cache: false,
success: function(msg){
$("#nama_siswa95").html(msg);
}
});
});
$("#nama_kelas96").change(function(){
var nama_kelas96 = $("#nama_kelas96").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas96="+nama_kelas96,
cache: false,
success: function(msg){
$("#nama_siswa96").html(msg);
}
});
});
$("#nama_kelas97").change(function(){
var nama_kelas97 = $("#nama_kelas97").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas97="+nama_kelas97,
cache: false,
success: function(msg){
$("#nama_siswa97").html(msg);
}
});
});
$("#nama_kelas98").change(function(){
var nama_kelas98 = $("#nama_kelas98").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas98="+nama_kelas98,
cache: false,
success: function(msg){
$("#nama_siswa98").html(msg);
}
});
});
$("#nama_kelas99").change(function(){
var nama_kelas99 = $("#nama_kelas99").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas99="+nama_kelas99,
cache: false,
success: function(msg){
$("#nama_siswa99").html(msg);
}
});
});
$("#nama_kelas100").change(function(){
var nama_kelas100 = $("#nama_kelas100").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelas100="+nama_kelas100,
cache: false,
success: function(msg){
$("#nama_siswa100").html(msg);
}
});
});
$("#nama_kelasa").change(function(){
var nama_kelasa = $("#nama_kelasa").val();
$.ajax({
url: "get_siswa.php",
data: "nama_kelasa="+nama_kelasa,
cache: false,
success: function(msg){
$("#nama_siswaa").html(msg);
}
});
});

});	
</script>  
