document.addEventListener('DOMContentLoaded', function () {
    const mixer = mixitup('.direction__list');


    $('.directions__filter-btn').on('click', function () {
        $('.directions__filter-btn').removeClass('directions__filter-btn--activ')
        $(this).addClass('directions__filter-btn--activ')
    })



    // $('.team__slider').slick({
    //     arrows: true,
    //     slidesToShow: 3,
    //     prevArrow: $('.team__slider-prev'),
    //     nextArrow: $('.team__slider-next'),
    // });

    $('.team__slider').slick({
        arrows: false,
        slidesToShow: 4,
        infinite: true,
        draggable: false,
        waitForAnimate: false,
        // responsive:
        //     [
        //         {
        //             breakpoint: 1100,
        //             settings: {
        //                 slidesToShow: 3,
        //             },
        //         },
        //         {
        //             breakpoint: 750,
        //             settings: {
        //                 slidesToShow: 2,
        //             },
        //         },
        //         {
        //             breakpoint: 550,
        //             settings: {
        //                 slidesToShow: 1,
        //                 draggable: true,
        //             },
        //         },
        //     ]
    })

    $('.team__slider-prev').on('click', function () {
        $('.team__slider').slick('slickPrev')
    })
    $('.team__slider-next').on('click', function () {
        $('.team__slider').slick('slickNext')
    })

    $('.testimonials__slider').slick({
        arrows: false,
        dots: true,
        appendDots: $('.testimonials__dots')
    })

    $('.testimonials__prev').on('click', function (e) {
        e.preventDefault()
        $('.testimonials__slider').slick('slickPrev')
    })
    $('.testimonials__next').on('click', function (e) {
        e.preventDefault()
        $('.testimonials__slider').slick('slickNext')
    })

    $('.program__acc-link').on('click', function (e) {
        e.preventDefault()
        $(this).toggleClass('program__acc-link--activ')
        $(this).children('.program__acc-text').slideToggle()
    })
});