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
        responsive: [
            { breakpoint: 1201, settings: { slidesToShow: 3, draggable: true } },
            { breakpoint: 768, settings: { slidesToShow: 1, draggable: true } }
        ],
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

        if ($(this).hasClass('program__acc-link--activ')) {
            $(this).removeClass('program__acc-link--activ')
            $(this).children('.program__acc-text').slideUp()
        } else {
            $('.program__acc-link').removeClass('program__acc-link--activ')
            $('.program__acc-text').slideUp()

            $(this).addClass('program__acc-link--activ')
            $(this).children('.program__acc-text').slideDown()
        }
    })

    $('.burger').on('click', function () {
        $('.header__top').toggleClass('header__top--open')
        const isOpen = $('.header__top').hasClass('header__top--open')
        $(this).attr('aria-expanded', String(isOpen))
        $(this).attr('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню')
    })

    function closeMobileMenu() {
        $('.header__top').removeClass('header__top--open')
        $('.burger').attr('aria-expanded', 'false').attr('aria-label', 'Открыть меню')
    }

    $('.header__top a').on('click', closeMobileMenu)

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') closeMobileMenu()
    })

    document.addEventListener('click', function (event) {
        if (!event.target.closest('.header__top, .burger')) closeMobileMenu()
    })
});
