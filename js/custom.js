if (document.querySelector(".arrival-swiper")) {
  var swiper = new Swiper(".arrival-swiper", {
    slidesPerView: 1.2,
    spaceBetween: 16,
    loop: true,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints: {
      400: {
        slidesPerView: 1.4,
        spaceBetween: 14,
      },
      580: {
        slidesPerView: 2.2,
        spaceBetween: 20,
      },
      768: {
        slidesPerView: 3,
        spaceBetween: 24,
      },
      1024: {
        slidesPerView: 3.2,
        spaceBetween: 28,
      },
      1440: {
        slidesPerView: 4,
        spaceBetween: 36,
      },
    },
  });
}

if (document.querySelector(".insta-swiper")) {
  const insta = new Swiper(".insta-swiper", {
    slidesPerView: 1.5,
    spaceBetween: 10,
    speed: 6000,
    loop: true,
    allowTouchMove: false,
    autoplay: {
      delay: 0,
      disableOnInteraction: false,
    },
    breakpoints: {
      350: {
        slidesPerView: 2.2,
        spaceBetween: 10,
      },
      580: {
        slidesPerView: 3.2,
        spaceBetween: 12,
      },
      768: {
        slidesPerView: 4,
        spaceBetween: 20,
      },
      1024: {
        slidesPerView: 4.2,
        spaceBetween: 20,
      },
      1440: {
        slidesPerView: 5,
        spaceBetween: 20,
      },
    },
  });
}
