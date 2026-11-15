/* Caffè 1100m — comportamiento general del sitio (menú, video del hero, año del pie de página). */
(function () {
    'use strict';

    // Menú en pantallas chicas
    var navToggle = document.querySelector('.site-nav__toggle');
    var navLinks = document.querySelectorAll('.site-nav__link');

    function setMenu(open) {
        document.body.classList.toggle('nav__open', open);
        if (navToggle) { navToggle.setAttribute('aria-expanded', open ? 'true' : 'false'); }
    }
    if (navToggle) {
        navToggle.addEventListener('click', function () {
            setMenu(!document.body.classList.contains('nav__open'));
        });
        document.addEventListener('keydown', function (ev) {
            if (ev.key === 'Escape' && document.body.classList.contains('nav__open')) {
                setMenu(false);
                navToggle.focus();
            }
        });
    }
    navLinks.forEach(function (link) {
        link.addEventListener('click', function () { setMenu(false); });
    });

    // Video de la cosecha en el hero: solo se descarga si el visitante no pidió menos movimiento ni ahorro de datos
    var heroVideo = document.querySelector('.hero__video[data-src]');
    if (heroVideo) {
        var lessMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        var saveData = navigator.connection && navigator.connection.saveData;
        if (!lessMotion && !saveData) {
            heroVideo.src = heroVideo.dataset.src;
            heroVideo.play().catch(function () {});
        }
    }

    // Año del copyright siempre al día
    document.querySelectorAll('.js-year').forEach(function (el) {
        el.textContent = new Date().getFullYear();
    });
})();
