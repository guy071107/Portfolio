
(function () {
  // Slide ở trang chủ
  var slides = [].slice.call(document.querySelectorAll(".slide"));
  var dots = [].slice.call(document.querySelectorAll(".dots button"));
  var current = 0, timer;
 
  function show(n) {
    current = (n + slides.length) % slides.length;
    slides.forEach(function (s, k) { s.classList.toggle("active", k === current); });
    dots.forEach(function (d, k) { d.classList.toggle("active", k === current); });
  }
  function start() {
    clearInterval(timer);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer = setInterval(function () { show(current + 1); }, 6000);
  }
  dots.forEach(function (d, k) {
    d.addEventListener("click", function () { show(k); start(); });
  });
  show(0);
  start();
 
  // Mở và đóng menu trên điện thoại
  var btn = document.getElementById("menuBtn");
  var sidebar = document.getElementById("sidebar");
  btn.addEventListener("click", function () {
    var open = sidebar.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
  var links = [].slice.call(sidebar.querySelectorAll("nav a"));
  links.forEach(function (a) {
    a.addEventListener("click", function () {
      sidebar.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    });
  });
 
  // Tô vàng mục menu của phần đang xem
  if ("IntersectionObserver" in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          links.forEach(function (a) {
            a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id);
          });
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    links.forEach(function (a) {
      var sec = document.querySelector(a.getAttribute("href"));
      if (sec) obs.observe(sec);
    });
  }
})();

