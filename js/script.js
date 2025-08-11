$(document).ready(function () {
    $('.ham').click(function() {
        $('#mo_menu').fadeIn(500);
        $('body').css('overflow', 'hidden');
    });

    $('#close').click(function () {
        $('#mo_menu').fadeOut(500);
        $('body').css('overflow', 'auto');
    });

    $('#menu > li').mouseenter(function() {
        $(this).children('.sub_menu').stop().slideDown();
    });

    $('#menu > li').mouseleave(function() {
        $('.sub_menu').stop().slideUp();
    });

    $('#mo_menu > li > a').click(function(e) {
        e.preventDefault();

        let $submenu = $(this).next('.mo_sub_menu');

        $('.mo_sub_menu').not($submenu).slideUp();

        $submenu.stop(true, true).slideToggle();
    });

    //이미지 슬라이드

    let i = 0;
    let interval;

    function startSlide() {
        interval = setInterval(slide, 5000);
    }

    function stopSlide() {
        clearInterval(interval);
    }

    const slideWidth = $('#mask').width();

    function slide() {

        $('#text_wrap').stop(true, true).fadeOut(200);

        if (i < 2) {
            i++;
        } else {
            i = 0;
        }

        $('#img_wrap').animate({
            left: -slideWidth * i,
        }, function() {
            $('#text_wrap').fadeIn(800);
        });

        $('#bar li').removeClass('active');
        $('#bar li').eq(i).addClass('active');

    }

    $('#text_wrap').hide();
    $('#text_wrap').fadeIn(1000);

    startSlide();

    $('#bar li').each(function(index) {
        $(this).attr('data-index', index);
    });

    $('#bar li').click(function() {
        i = $(this).attr('data-index');
        $('#img_wrap').animate({
            left: -slideWidth * i,
        }, function() {
            $('#text_wrap').fadeIn(800);
        });

        $('#bar li').removeClass('active');
        $('#bar li').eq(i).addClass('active');

        $('#text_wrap').hide();

    });

    $('#right_arrow').click(function() {
        i++;

        if(i > 2) {
            i = 0;
        }

        $('#img_wrap').animate({
            left: -slideWidth * i,
        }, function() {
            $('#text_wrap').fadeIn(800);
        });

        $('#bar li').removeClass('active');
        $('#bar li').eq(i).addClass('active');

        $('#text_wrap').hide();
    });

    $('#left_arrow').click(function() {
        i--;

        if(i < 0) {
            i = 2;
        }

        $('#img_wrap').animate({
            left: -slideWidth * i,
        }, function() {
            $('#text_wrap').fadeIn(800);
        });

        $('#bar li').removeClass('active');
        $('#bar li').eq(i).addClass('active');

        $('#text_wrap').hide();
    });

    $('#img_wrap').hover(
        function() {
            stopSlide();
        },
        function() {
            startSlide();
        }
    );

    let wh = $(window).height();

    $(window).scroll(function() {
        sct = $(window).scrollTop();

        if(sct > wh) {
            $('header').css({
                backgroundColor : 'black',
                transition: '0.5s'
            });
        }else if(sct < wh) {
            $('header').css({
                backgroundColor : 'transparent'
            });
        }
    });

    const swiper = new Swiper("#poster_mask", {
        slidesPerView: 'auto',
        spaceBetween: 12,
        freeMode: true,
        grabCursor: true,
    });

    let j = 0;
    let maxJ = 0;
    let slideWidth3 = 0;

    // 최대 페이지 수 & 폭 계산
    function updateSlideInfo() {
        slideWidth3 = $('.concert_info').outerWidth(true); // 슬라이드 1개의 폭(마진 포함)
        let totalSlides = $('.concert_info').length;      
        let containerWidth = $('#poster_mask').width();   
        let visibleSlides = Math.floor(containerWidth / slideWidth3);

        maxJ = totalSlides - visibleSlides;
        if (maxJ < 0) maxJ = 0;
    }

    // 초기 실행 + 창 크기 변경 시 재계산
    updateSlideInfo();
    $(window).resize(updateSlideInfo);

    $('#left_1').click(function() {
        if (j <= 0) return;
        j--;
        $('.concert_info').stop().animate({
            left: -slideWidth3 * j
        });
    });

    $('#right_1').click(function() {
        if (j >= maxJ) return;
        j++;
        $('.concert_info').stop().animate({
            left: -slideWidth3 * j
        });
    });

    const swiper2 = new Swiper("#notice_wrap", {
        slidesPerView: 'auto',
        spaceBetween: 12,
        freeMode: true,
        grabCursor: true,
    });

    $('#re').hover(
        function() {
            $('#sym1 .pc_icon').attr('src', 'images/account_balance_white.png');
        },
        function() {
            $('#sym1 .pc_icon').attr('src', 'images/account_balance.png');
        }
    );

    $('#re2').hover(
        function() {
            $('#sym2 img').attr('src', 'images/apartment_white.png');
        },
        function() {
            $('#sym2 img').attr('src', 'images/apartment.png');
        }
    );

    $('#re3').hover(
        function() {
            $('#sym3 img').attr('src', 'images/distance_white.png');
        },
        function() {
            $('#sym3 img').attr('src', 'images/distance.png');
        }
    );

    $('#re4').hover(
        function() {
            $('#sym4 img').attr('src', 'images/local_parking_white.png');
        },
        function() {
            $('#sym4 img').attr('src', 'images/local_parking.png');
        }
    );
});