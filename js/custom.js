$(function () {

    $('.tab_menu>li').on('click', function () {
        let idx = $(this).index();

        $('.tab_menu>li').removeClass('on');
        $(this).addClass('on');

        $('.tab_content>li').removeClass('on');
        $('.tab_content>li').eq(idx).addClass('on')



    })


})