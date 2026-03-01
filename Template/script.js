

var preloader = document.getElementsByClassName("preloader")[0];

window.onload = function () {
    setTimeout(function () {
        preloader.style.transition = "opacity 300ms"
        preloader.style.opacity = 0;
        setTimeout(function () {
            preloader.style.display = "none";
            var heading = document.querySelector(".hero__heading");
            var text = document.querySelector(".hero__text");
            var link = document.querySelector(".hero__link");

            function play(el, delay) {
                if (!el) return;
                setTimeout(function () {
                    el.style.animation = "none";
                    el.offsetHeight;
                    el.style.animation = "moveText 1s ease forwards";
                }, delay);
            }
            play(heading, 150);
            play(text, 300);
            play(link, 500);
        }, 300)
    }, 1000)
}







var header = document.getElementsByClassName("header")[0];

var offers = document.getElementsByClassName("offer");

console.log(offers);


window.onscroll = function () {
    if (scrollY > 400) {

        header.classList.add("fixed-bar");

    }
    else {

        header.classList.remove("fixed-bar")

    }
}





var observer = new IntersectionObserver(function (entries) {
    var entry = entries[0];
    if (entry.isIntersecting) {
        offers[0].style.animation = "fadeInUp 1.5s forwards"
        offers[1].style.animation = "fadeInUp 1.5s .4s forwards"
        offers[2].style.animation = "fadeInUp 1.5s .8s forwards"

    }

});
var offersContainer = document.getElementsByClassName("offers")[0]
observer.observe(offersContainer)



var servicesContainer = document.querySelector(".service");
var service = document.querySelectorAll(".service .cards");

var observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (!entry.isIntersecting) return;

    service.forEach(function(card, i){
      card.style.animation = "fadeInUp 1.5s ease " + (i * 0.4) + "s forwards";
    });

    observer.unobserve(servicesContainer);
  });
});

observer.observe(servicesContainer);







let currentSlide = 0;
    const slides = document.querySelectorAll('.slide');
    const nums = document.querySelectorAll('.num');

    function changeSlide(direction) {
        slides[currentSlide].classList.remove('active-slide');
        nums[currentSlide].classList.remove('active-num');

        currentSlide += direction;
        if (currentSlide >= slides.length) {
            currentSlide = 0;
        }
        if (currentSlide < 0) {
            currentSlide = slides.length - 1;
        }

        slides[currentSlide].classList.add('active-slide');
        nums[currentSlide].classList.add('active-num');
    }
