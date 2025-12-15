$(document).ready(function(){
    // 1. jQuery Effect: Fade In Body on Load
    $('body').css('display', 'none');
    $('body').fadeIn(1000);

    // 2. jQuery Effect: Smooth Scrolling for Navigation Links
    // This looks for any link starting with '#' and animates the scroll
    $("a[href^='#']").on('click', function(event) {
        if (this.hash !== "") {
            event.preventDefault();
            var hash = this.hash;
            
            $('html, body').animate({
                scrollTop: $(hash).offset().top - 70 // -70 offset for sticky header
            }, 800, function(){
                window.location.hash = hash;
            });
        }
    });
});

// --- Vanilla JavaScript: Image Carousel Logic ---
// (This logic remains exactly the same as before)

const carouselSlide = document.querySelector('.carousel-slide');
// Only run if carousel exists
if (carouselSlide) {
    const carouselImages = document.querySelectorAll('.carousel-slide img');
    const prevBtn = document.querySelector('#prevBtn');
    const nextBtn = document.querySelector('#nextBtn');

    let counter = 1;
    let size = carouselImages[0].clientWidth;

    carouselSlide.style.transform = 'translateX(' + (-size * counter) + 'px)';

    const moveNext = () => {
        if (counter >= carouselImages.length - 1) return;
        carouselSlide.style.transition = "transform 0.4s ease-in-out";
        counter++;
        carouselSlide.style.transform = 'translateX(' + (-size * counter) + 'px)';
    };

    const movePrev = () => {
        if (counter <= 0) return;
        carouselSlide.style.transition = "transform 0.4s ease-in-out";
        counter--;
        carouselSlide.style.transform = 'translateX(' + (-size * counter) + 'px)';
    };

    nextBtn.addEventListener('click', moveNext);
    prevBtn.addEventListener('click', movePrev);

    let autoSlide = setInterval(moveNext, 3000);

    const container = document.querySelector('.carousel-container');
    container.addEventListener('mouseenter', () => { clearInterval(autoSlide); });
    container.addEventListener('mouseleave', () => { autoSlide = setInterval(moveNext, 3000); });

    carouselSlide.addEventListener('transitionend', () => {
        if (carouselImages[counter].id === 'lastClone') {
            carouselSlide.style.transition = "none";
            counter = carouselImages.length - 2;
            carouselSlide.style.transform = 'translateX(' + (-size * counter) + 'px)';
        }
        if (carouselImages[counter].id === 'firstClone') {
            carouselSlide.style.transition = "none";
            counter = carouselImages.length - counter;
            carouselSlide.style.transform = 'translateX(' + (-size * counter) + 'px)';
        }
    });

    window.addEventListener('resize', () => {
        size = carouselImages[0].clientWidth;
        carouselSlide.style.transition = "none";
        carouselSlide.style.transform = 'translateX(' + (-size * counter) + 'px)';
    });
}