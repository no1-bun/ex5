// JavaScript Document

$(document).ready(function(){
//menu
	$(".menu").click(function(){ 
		$("nav").slideToggle();
	});

//load
	$("nav").load("nav.html");
	$("footer").load("footer.html");
  // 讓nav跟footer變成獨立頁籤。這樣一來只要修改頁籤中的nav/footer、網站中所有頁面的nav/footer2都會一起改動。

//menu rwd
	$(window).on('load resize',function(){
		var a_w = document.body.clientWidth;
		if(a_w >= 768) $("nav").show(); else $("nav").hide();
	});

//click event
	$(".list").click(function(){
    $(this).addClass("ch_bg").siblings().removeClass("ch_bg");
    getcon('js/list.json', $(this).data("file"));
		var _index = $(this).index();
		$(".content").stop(true, true).hide().eq(_index).fadeIn(600); 
	});


//JSON
function getcon(filename, type) {
	
	$.getJSON(filename, function(data){

		$(".content").empty();

    $.each(data, function(index, en){
    
      var html = '<!--card-->';
          html += '<div class="card">';
          html += '<a href="#">';
          html += '<div class="imgbox">';
          html += '<img src="'+en.image+'">';// 變數前後加+號
          html += '</div>';
          html += '<h3>'+en.title+'</h3>';
          html += '<span>'+en.material+'</span><br>';
          html += '<span>'+en.size+'</span><br>';
          html += '<span>'+en.year+'</span><br>';
          html += '</a>';
          html += '</div>' // 最後不用分號

      if(en.type == type){
		    $(".content").append(html);
		  };// 把串接好的html變數卡片放回content裡面  
      
    });

	});
	return false;
  // json函式，他會自己從json檔案裡面抓資料，然後用迴圈生出一張張html卡片。這樣一來就不用手動寫超多張html卡片了。
}


//first but
$(".list").eq(0).addClass("ch_bg");
$(".list").eq(0).click();

//swiper
	var swiper = new Swiper('.mySwiper', {
        speed:3000,
		spaceBetween: 0,
        centeredSlides: true,
        autoplay: {
          delay: 5000,
          disableOnInteraction: false,
        },
        pagination: {
          el: '.swiper-pagination',
          clickable: true,
        },
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        },
      });

});

