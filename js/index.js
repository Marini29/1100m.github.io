const navToggle = document.querySelector('.site-nav__toggle, .nav__toggle');
const navLink = document.querySelectorAll('.site-nav__link, .nav__link');

//----------------------------------------------------------------------------
navToggle.addEventListener('click', () => {

    const open = document.body.classList.toggle('nav__open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');

});

navLink.forEach(link =>{
    link.addEventListener('click', () =>{
        document.body.classList.remove('nav__open');
        navToggle.setAttribute('aria-expanded', 'false');
    })
})

// Videos del inicio: en pantallas chicas no se muestran, así que no se descargan.
var promoVideo = document.querySelector('.video__container1');
var bgVideo = document.querySelector('.video__wrapper[data-src]');
if (window.matchMedia('(max-width: 700px)').matches) {
    if (promoVideo) { promoVideo.remove(); }
} else {
    if (promoVideo) {
        var promo = promoVideo.querySelector('video');
        promo.addEventListener('mouseover', function () { promo.play().catch(function () {}); });
    }
    if (bgVideo) {
        bgVideo.src = bgVideo.dataset.src;
        bgVideo.play().catch(function () {});
    }
}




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

//------------click
/*var message="Right-click has been disabled";
function clickIE() {
    if (document.all) {
        (message);
        return false;
    }
}
function clickNS(e) {
    if (document.layers || (document.getElementById && !document.all)) {
        if (e.which == 2||e.which == 3) {
            (message);
            return false;
        }
    }
}
if (document.layers) {
    document.captureEvents(Event.MOUSEDOWN);
    document.onmousedown = clickNS;
} else {
    document.onmouseup = clickNS;
    document.oncontextmenu = clickIE;
}
document.oncontextmenu = new Function("return false");
document.getElementsByClassName('my-img').ondragstart = function() { return false; };*/