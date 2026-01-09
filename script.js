$(document).ready(function() {
    
    AOS.init({
        duration: 1000, 
        once: true,     
        offset: 100     
    });

    var $grid = $('.gallery-item').imagesLoaded(function() {
        $grid.isotope({
            itemSelector: '.item',
            layoutMode: 'fitRows'
        });
    });

    $('.gallery-menu ul li').click(function() {
        $('.gallery-menu ul li').removeClass('active');
        $(this).addClass('active');

        var filterValue = $(this).attr('data-filter');
        var selector = (filterValue === '*') ? '*' : '.' + filterValue;

        $grid.isotope({ 
            filter: selector,
            transitionDuration: '0.6s'
        });

        return false;
    });
});