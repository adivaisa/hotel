const swiper = new Swiper(".mySwiper", {
  slidesPerView: 1,    
  loop: true,          
  pagination: {
    el: ".swiper-pagination",
    clickable: true
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev"
  },

  autoplay: {
    delay: 3000,       // slide otomatis 3 detik
    disableOnInteraction: false
  },

  effect: "slide" 
});

