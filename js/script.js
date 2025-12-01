(function($) {

    "use strict";

    $(document).ready(function() {
      
      // masonoary //

      initIsotope();

      // lightbox

      lightbox.option({
        'resizeDuration': 200,
        'wrapAround': true,
        'fitImagesInViewport': true
      })
      
      /* swiper */
      

      var testimonialSwiper = new Swiper(".testimonial-swiper", {
        spaceBetween: 20,
        pagination: {
            el: ".testimonial-swiper-pagination",
            clickable: true,
          },
        breakpoints: {
          0: {
            slidesPerView: 1,
          },
          800: {
            slidesPerView: 3,
          },
          1400: {
            slidesPerView: 3,
          }
        },
      });

    }); // End of a document ready

  // init Isotope
  var initIsotope = function() {
    
    $('.grid').each(function(){

      // $('.grid').imagesLoaded( function() {
        // images have loaded
        var $buttonGroup = $( '.button-group' );
        var $checked = $buttonGroup.find('.is-checked');
        var filterValue = $checked.attr('data-filter');
  
        var $grid = $('.grid').isotope({
          itemSelector: '.portfolio-item',
          // layoutMode: 'fitRows',
          filter: filterValue
        });
    
        // bind filter button click
        $('.button-group').on( 'click', 'a', function(e) {
          e.preventDefault();
          filterValue = $( this ).attr('data-filter');
          $grid.isotope({ filter: filterValue });
        });
    
        // change is-checked class on buttons
        $('.button-group').each( function( i, buttonGroup ) {
          $buttonGroup.on( 'click', 'a', function() {
            $buttonGroup.find('.is-checked').removeClass('is-checked');
            $( this ).addClass('is-checked');
          });
        });
      // });

    });
  }




})(jQuery);

document.addEventListener('DOMContentLoaded', () => {
    // 1. Get the main Offcanvas element using its ID
    const offcanvasElement = document.getElementById('offcanvasNavbar');
    
    // 2. Ensure the element exists before trying to initialize it
    if (offcanvasElement) {
        // Initialize the Bootstrap Offcanvas component
        const offcanvas = new bootstrap.Offcanvas(offcanvasElement);

        // 3. Select all the links inside the offcanvas body. 
        // We're targeting 'a.nav-link' within the '#offcanvasNavbar'
        const navLinks = offcanvasElement.querySelectorAll('.nav-link');

        // 4. Attach a click event listener to each navigation link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                // When any link is clicked, call Bootstrap's hide method
                offcanvas.hide();
            });
        });
    }
});