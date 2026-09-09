(function (site) {
  site.ready(function () {
    var carousel = document.getElementById('home-carousel');
    if (!carousel) return;

    var slides = carousel.querySelectorAll('.simple-carousel__slide');
    var dotsWrap = document.getElementById('home-carousel-dots');
    if (!slides.length || !dotsWrap) return;

    var current = 0;
    var dots = [];
    function show(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach(function (slide, i) { slide.classList.toggle('active', i === current); });
      dots.forEach(function (dot, i) { dot.classList.toggle('active', i === current); });
    }

    slides.forEach(function (_, i) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', 'Slide ' + (i + 1));
      dot.addEventListener('click', function () { show(i); });
      dotsWrap.appendChild(dot);
      dots.push(dot);
    });
    carousel.querySelector('.simple-carousel__btn.prev').addEventListener('click', function () { show(current - 1); });
    carousel.querySelector('.simple-carousel__btn.next').addEventListener('click', function () { show(current + 1); });
    show(0);
    window.setInterval(function () { show(current + 1); }, 4000);
  });
})(window.CityMind);
