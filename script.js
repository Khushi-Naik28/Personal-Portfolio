$(document).ready(function() {
    $('.page-content').addClass('fade-in');
    
    $('.nav-link').click(function(e) {
        e.preventDefault();
        const targetPage = $(this).data('page');
        $('.nav-link').removeClass('active');
        $(this).addClass('active');
        $('.page').removeClass('active').hide();
        $('#' + targetPage).addClass('active').show();
        $('#' + targetPage + ' .page-content').removeClass('fade-in');
        setTimeout(function() {
            $('#' + targetPage + ' .page-content').addClass('fade-in');
        }, 50);
        $('html, body').animate({scrollTop: 0}, 300);
    });
    
    $('.cta-button').click(function(e) {
        e.preventDefault();
        const targetPage = $(this).data('page');
        $('.nav-link[data-page="' + targetPage + '"]').click();
    });
    
    $('.nav-link').hover(
        function() { $(this).css('transform', 'translateY(-2px)'); },
        function() { if (!$(this).hasClass('active')) $(this).css('transform', 'translateY(0)'); }
    );
    
    $('.skill-item').hover(
        function() {
            $(this).css({
                'transform': 'scale(1.05) rotate(2deg)',
                'box-shadow': '0 10px 25px rgba(102, 126, 234, 0.3)'
            });
        },
        function() {
            $(this).css({
                'transform': 'scale(1) rotate(0deg)',
                'box-shadow': 'none'
            });
        }
    );
    
    $(window).scroll(function() {
        $('.resume-item').each(function() {
            const elementTop = $(this).offset().top;
            const elementBottom = elementTop + $(this).outerHeight();
            const viewportTop = $(window).scrollTop();
            const viewportBottom = viewportTop + $(window).height();
            if (elementBottom > viewportTop && elementTop < viewportBottom) {
                $(this).css({
                    'opacity': '1',
                    'transform': 'translateY(0)'
                });
            }
        });
    });
    
    $('a, button, .skill-item, .resume-item').css('transition', 'all 0.3s ease');
    
    $(window).scroll(function() {
        if ($(window).scrollTop() > 50) {
            $('header').css('background', 'rgba(255, 255, 255, 0.98)');
        } else {
            $('header').css('background', 'rgba(255, 255, 255, 0.95)');
        }
    });
});
