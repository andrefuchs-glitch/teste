(function () {
  var pill = document.querySelector('.nav-pill');
  var menuBtn = document.querySelector('.mobile-menu-btn');
  var menuClose = document.querySelector('.mobile-menu-close');
  var menuOverlay = document.querySelector('.mobile-menu-overlay');

  function onScroll() {
    if (!pill) return;
    if (window.scrollY > 60) pill.classList.add('scrolled');
    else pill.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function toggleMenu() {
    if (menuOverlay) menuOverlay.classList.toggle('open');
  }
  if (menuBtn) menuBtn.addEventListener('click', toggleMenu);
  if (menuClose) menuClose.addEventListener('click', toggleMenu);
  if (menuOverlay) {
    menuOverlay.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { menuOverlay.classList.remove('open'); });
    });
  }

  // Contact form (static hosting: no backend configured by default)
  var form = document.querySelector('.contact-form form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var endpoint = form.getAttribute('data-endpoint');
      var btn = form.querySelector('button[type="submit"]');
      var note = form.querySelector('.form-note');
      if (!endpoint || endpoint.indexOf('YOUR_FORM_ID') !== -1) {
        if (note) note.style.display = 'block';
        return;
      }
      btn.disabled = true;
      btn.textContent = 'Enviando…';
      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name.value,
          phone: form.phone.value,
          message: form.message.value,
        }),
      })
        .then(function (res) {
          if (!res.ok) throw new Error('request failed');
          form.style.display = 'none';
          document.querySelector('.form-success').style.display = 'block';
        })
        .catch(function () {
          if (note) note.style.display = 'block';
          btn.disabled = false;
          btn.textContent = 'Enviar mensagem';
        });
    });
  }
})();
