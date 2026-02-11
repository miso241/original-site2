$(function () {
  $('.hamburger').on('click', function () {
    $(this).toggleClass('open');
    $('.nav-list').toggleClass('open');
    $('.mask').toggleClass('open');
  });
});

$(function () {
  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 50) {
      $('header').addClass('is-scrolled');
    } else {
      $('header').removeClass('is-scrolled');
    }
  });
});

// navリンククリック時
$('.nav-list a').on('click', function () {
  $('.nav-list').removeClass('open');
  $('.mask').removeClass('open');
  $('.hamburger').removeClass('open');
});

// サービスカードの動き
$(function () {

  $(window).on('scroll', function () {

    $('.service-item').each(function (index) {

      var elementTop = $(this).offset().top;
      var scrollTop = $(window).scrollTop();
      var windowHeight = $(window).height();

      if (scrollTop + windowHeight > elementTop + 100) {

        var that = $(this);

        setTimeout(function () {
          that.addClass('is-show');
        }, index * 300); // ← ここが順番
      }

    });

  });

});