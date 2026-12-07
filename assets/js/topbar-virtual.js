/*
 * Page behaviour shared by the portfolio pages (requires jQuery).
 * - Portfolio filters (Isotope, only on the home page)
 * - Back to top button
 * - Sticky navbar and active section in the menu (home page)
 * - Smooth scrolling for the menu links (home page)
 */
$(function () {

  /* Portfolio filters */
  var $grid = $('.gridder');
  if ($grid.length && $.fn.isotope) {
    $grid.isotope({
      itemSelector: '.grid-item',
      percentPosition: true,
      filter: '.featured'
    });

    $('.filterable-button').on('click', 'button', function () {
      $grid.isotope({ filter: $(this).attr('data-filter') });
    });
  }

  /* Mark the selected filter button */
  $('[data-toggle="selected"]').each(function () {
    var $buttons = $(this).children();
    $buttons.on('click', function () {
      $(this).addClass('selected').siblings().removeClass('selected');
    });
  });

  /* Back to top */
  var $backTop = $('.btn-back_to_top');

  $(window).on('scroll', function () {
    $backTop.css('visibility', $(document).scrollTop() > 400 ? 'visible' : 'hidden');
  });

  $backTop.on('click', function () {
    $('html').animate({ scrollTop: 0 }, 1000);
    return false;
  });

  /* Smooth scrolling for the menu links */
  $('[data-animate="scrolling"]').on('click', function () {
    var target = $(this).data('target') || $(this).attr('href');
    $('body, html').animate({ scrollTop: $(target).offset().top }, 1000);
    return false;
  });

  /* Sticky navbar */
  var sticky = {
    $sticky: $('.sticky'),
    offsets: [],
    targets: [],
    stickyTop: null,

    set: function () {
      var self = this;
      var windowTop = Math.floor($(window).scrollTop());

      self.offsets = [];
      self.targets = [];

      // Current top position of the sticky element
      self.stickyTop = self.$sticky.data('offset')
        ? self.$sticky.css('position', 'absolute').data('offset')
        : self.$sticky.css('position', 'absolute').offset().top;

      // Cache all the sections linked from the menu and their positions
      self.$sticky.find('a').map(function () {
        var $el = $(this),
          href = $el.data('target') || $el.attr('href'),
          $href = /^#./.test(href) && $(href);

        return $href && $href.length && $href.is(':visible')
          ? [[$href[0].getBoundingClientRect().top + windowTop, href]]
          : null;
      })
        .sort(function (a, b) { return a[0] - b[0]; })
        .each(function () {
          self.offsets.push(this[0]);
          self.targets.push(this[1]);
        });
    },

    update: function () {
      var self = this;
      var windowTop = Math.floor($(window).scrollTop());
      var $stickyLinks = self.$sticky.find('.navbar-nav .nav-item').removeClass('active');
      var stickyPosition = 'fixed';
      var currentIndex = 0;

      // Fixed only on large screens and once the navbar has been scrolled past
      if ($(window).width() < 800 || $(window).height() < 500 || self.stickyTop > windowTop) {
        stickyPosition = 'absolute';
      } else {
        for (var i = self.offsets.length; i--;) {
          if (windowTop >= self.offsets[i] - 2 && (self.offsets[i + 1] === undefined || windowTop <= self.offsets[i + 1] + 2)) {
            currentIndex = i;
            break;
          }
        }
      }

      self.$sticky.css({ position: stickyPosition });
      self.$sticky.toggleClass('floating', stickyPosition !== 'absolute');
      $stickyLinks.eq(currentIndex).addClass('active');
    },

    init: function () {
      var self = this;
      $(window).on('resize', function () {
        self.set();
        self.update();
      });
      $(window).on('scroll', function () {
        self.update();
      });
      $(window).trigger('resize');
    }
  };

  if ($('.navbar').hasClass('sticky')) {
    sticky.init();
  }
});
