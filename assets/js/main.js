(function () {
  var header = document.querySelector('.site-header');
  var menuBtn = document.querySelector('.menu-btn');

  // header background after scrolling past the top
  function onScroll() {
    header.classList.toggle('is-solid', window.scrollY > 40);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // mobile menu
  function setMenu(open) {
    header.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', open);
  }
  menuBtn.addEventListener('click', function () {
    setMenu(!header.classList.contains('is-open'));
  });
  document.querySelectorAll('.gnb a').forEach(function (a) {
    a.addEventListener('click', function () { setMenu(false); });
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 860) setMenu(false);
  });

  // sub navigation: highlight the section in view
  var subLinks = document.querySelectorAll('.subnav a');
  if (subLinks.length && 'IntersectionObserver' in window) {
    var map = {};
    subLinks.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        subLinks.forEach(function (a) { a.classList.remove('is-active'); });
        map[e.target.id].classList.add('is-active');
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) io.observe(el);
    });
  }

  // lightbox for certificates and molds
  var triggers = document.querySelectorAll('[data-zoom]');
  if (triggers.length) {
    var box = document.createElement('div');
    box.className = 'lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.innerHTML = '<button class="lightbox__close" type="button" aria-label="닫기">&times;</button><img alt="">';
    document.body.appendChild(box);
    var boxImg = box.querySelector('img');
    var closeBtn = box.querySelector('.lightbox__close');
    var lastFocus = null;

    function close() {
      box.classList.remove('is-open');
      document.body.classList.remove('menu-open');
      if (lastFocus) lastFocus.focus();
    }
    triggers.forEach(function (t) {
      t.addEventListener('click', function () {
        var img = t.querySelector('img');
        boxImg.src = t.getAttribute('data-zoom');
        boxImg.alt = img ? img.alt : '';
        lastFocus = t;
        box.classList.add('is-open');
        document.body.classList.add('menu-open');
        closeBtn.focus();
      });
    });
    box.addEventListener('click', function (e) { if (e.target !== boxImg) close(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && box.classList.contains('is-open')) close();
    });
  }
})();
