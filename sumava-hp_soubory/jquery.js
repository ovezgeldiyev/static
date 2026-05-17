function resolution() {

	var ws=$(window).scrollTop(),
	promo = $('.promo').outerHeight(),
	about = $('.about').outerHeight(),
	services = $('.services').outerHeight(),
	park = $('.park').outerHeight();

		if(ws > 0) {

		setTimeout(function() {$('html').addClass('scroll');},0);}
		else {setTimeout(function() {$('html').removeClass('scroll');}, 0);
		}


}


function checkhash() {
	if(window.location.hash != ''){
		var h = window.location.hash.substr(1);
	$('.layer').removeClass('opened');
	$('body,html').removeClass('noscroll');

		setTimeout(function() {
		if($('#'+h).hasClass('layer')) {
			$('#'+h).addClass('opened');
			$('body,html').addClass('noscroll');
		}
		}, 100);


	}

}



$(document).ready(function(){

	const searchForm = document.getElementById('searchForm');
	if (searchForm) {

		searchForm.addEventListener('submit', (e) => {
			e.preventDefault();
			url = _server_addr+'ubytovani/';

			if (document.getElementById('js--hidden-typ_ubytovani').value != '') {
				url += document.getElementById('js--hidden-typ_ubytovani').value+'/';
			}

			if (document.getElementById('js--hidden-lokalita').value != '') {
				url += document.getElementById('js--hidden-lokalita').value+'/';
			}

			url += '?';
			if (document.getElementById('js--price-from').value != '' && parseInt(document.getElementById('js--price-from').value) > 0) {
				url += '&cena_od='+document.getElementById('js--price-from').value;
			}
			if (document.getElementById('js--price-to').value != '' && parseInt(document.getElementById('js--price-to').value) < 10000) {
				url += '&cena='+document.getElementById('js--price-to').value;
			}

			const vybaveniEl = document.querySelectorAll('.js--check-vybaveni:checked');
			if (vybaveniEl) {
				for (const el of vybaveniEl) {
					url += '&vybaveni[]='+el.value;
				}
			}

			const sluzbyEl = document.querySelectorAll('.js--check-sluzby:checked');
			if (sluzbyEl) {
				for (const el of sluzbyEl) {
					url += '&sluzby[]='+el.value;
				}
			}

			window.location.href = url;
		});

		const inputlocation = document.getElementById('js--inputlocation');
		if (inputlocation) {
			const lis = inputlocation.querySelectorAll('li');
			if (lis) {
				for (const el of lis) {
					el.addEventListener('click', (e) => {
						document.getElementById('js--hidden-lokalita').value = e.target.dataset.value;
						e.target.closest('.active').querySelector('.input').click();
						document.getElementById('inputlocation').innerHTML = e.target.innerHTML;
					});
				}
			}
		}
		const inputTyp = document.getElementById('js--inputTyp');
		if (inputTyp) {
			const lis = inputTyp.querySelectorAll('li');
			if (lis) {
				for (const el of lis) {
					el.addEventListener('click', (e) => {
						document.getElementById('js--hidden-typ_ubytovani').value = e.target.dataset.value;
						e.target.closest('.active').querySelector('.input').click();
						document.getElementById('inputtyp').innerHTML = e.target.innerHTML;
					});
				}
			}
		}

		const resetBtn = document.getElementById('js--cancelFilter');
		if (resetBtn) {
			resetBtn.addEventListener('click', (e) => {
				e.preventDefault();
				document.getElementById('js--price-from').value = 0;
				document.getElementById('js--price-to').value = 10000;
				const vybaveniEl = document.querySelectorAll('.js--check-vybaveni:checked');
				if (vybaveniEl) {
					for (const el of vybaveniEl) {
						el.checked = false;
					}
				}

				const sluzbyEl = document.querySelectorAll('.js--check-sluzby:checked');
				if (sluzbyEl) {
					for (const el of sluzbyEl) {
						el.checked = false;
					}
				}
				document.getElementById('js--filterOptions').click();
			});
		}
	}
	if(navigator.userAgent.match(/IEMobile\/10\.0/)){var msViewportStyle=document.createElement("style");msViewportStyle.appendChild(document.createTextNode("@-ms-viewport{width:auto!important}")),document.getElementsByTagName("head")[0].appendChild(msViewportStyle)};

checkhash();
resolution();


$(window).bind('resize scroll load ready',function(){resolution();
});


$('.ic_menu, .closemenu').click(function(){
	$('body,html').toggleClass('noscroll').toggleClass('opened');
});

$('.fix .menu ul li').click(function(){
	if($(this).closest('.submenu').length) {}
	else {
		if($(this).hasClass('active')) {
			$('.fix .menu ul li').removeClass('active');
		}
		else {
			$('.fix .menu ul li').removeClass('active');
			$(this).addClass('active');
		}
	}
});

$('.menumobile ul li a').click(function(){
	$('body,html').removeClass('noscroll').removeClass('opened');
});

$('.openlightgallery').click(function(){
		$('.lightgallery .trigger').click();
});


$('.content .ani, .menu > ul > li > a').click(function(e){
	e.preventDefault();
	var hash = $(this).attr('href');

	if (hash.length>2) {
		$('html, body').animate({
		  scrollTop: $(hash).offset().top
		}, 1000)

	}
});


$('.openlayer').click(function(){
	$('.layer').removeClass('opened');
	$('body,html').removeClass('noscroll');
	setTimeout(function() {

	var i = window.location.hash;
	$(i).addClass('opened').hide().fadeIn();
	$('body,html').addClass('noscroll');
}, 100);
});

$('.close_layer').click(function(){
	$('.layer').removeClass('opened');
	$('body,html').removeClass('noscroll');
});

$('.filter').click(function(){
	$('.filterbox').toggleClass('active');
});

$('.input').click(function(){
	if($(this).closest('.flex').hasClass('active')) {
		$(this).closest('.flex').removeClass('active');
	}
	else {
		$('.input').closest('.flex').removeClass('active');
		$(this).closest('.flex').addClass('active');
	}
});


$('.mainmenu .toggle').click(function(){
	$(this).closest('li').toggleClass('active');
});

$('.tab .toggletab').click(function(){
	$(this).closest('.tab').toggleClass('active');
});



var swiper_slider = new Swiper("#swiper-slider",{slidesPerView:'auto',spaceBetween:10,speed:1600,loop:false,autoplay:false,
observer: true,
observeParents: true,
pagination: {el: '.pag_slider',clickable: true,},

breakpoints: {
    1141: {
      slidesPerView: 3,
	  spaceBetween:24,
	  loop: true,
    },
  }

});

var swiper_gallery = new Swiper("#swiper-gallery",{slidesPerView:1,spaceBetween:0,speed:1600,loop:true,autoplay:false,
observer: true,
observeParents: true,
freeMode: false,


});


});
