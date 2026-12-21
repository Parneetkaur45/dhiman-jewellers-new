/*
 * Shared header (navbar) and footer for every page.
 * Each page has <div id="site-header"></div> and <div id="site-footer"></div>.
 * Edit the HTML below once and it changes on all pages.
 * The home page sets <body data-page="home"> so the menu scrolls instead of reloading.
 */
(function () {
    "use strict";

    var isHome = document.body.getAttribute('data-page') === 'home';
    var base = isHome ? '' : 'index.html';

    var headerHTML =
        '<nav class="navbar navbar-expand-lg bg-light fixed-top shadow-lg">' +
        '  <div class="container">' +
        '    <a class="navbar-brand" href="index.html">Dhiman <span class="tooplate-red">Jewe</span><span class="tooplate-green">llers</span></a>' +
        '    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">' +
        '      <span class="navbar-toggler-icon"></span>' +
        '    </button>' +
        '    <div class="collapse navbar-collapse" id="navbarNav">' +
        '      <ul class="navbar-nav ms-auto">' +
        '        <li class="nav-item"><a class="nav-link click-scroll" href="' + (isHome ? '#section_1' : 'index.html') + '">Home</a></li>' +
        '        <li class="nav-item"><a class="nav-link click-scroll" href="' + base + '#section_2">About</a></li>' +
        '        <li class="nav-item"><a class="nav-link click-scroll" href="' + base + '#section_3">Shop</a></li>' +
        '        <li class="nav-item"><a class="nav-link click-scroll" href="' + base + '#section_4">Contact</a></li>' +
        '      </ul>' +
        '    </div>' +
        '  </div>' +
        '</nav>';

    var footerHTML =
        '<footer class="site-footer shimmer-footer py-5">' +
        '  <div class="container">' +
        '    <div class="row gy-4">' +
        '      <div class="col-lg-3 col-md-6">' +
        '        <h3 class="fw-bold mb-3 gold-text"><a href="index.html" class="text-decoration-none gold-text">Dhiman Jewellers</a></h3>' +
        '        <p class="fst-italic text-white-50">\u2728 Crafted with Passion, Designed for You \u2728</p>' +
        '        <p class="small text-white-50">Since 1986, helping you shine brighter with timeless jewellery.</p>' +
        '      </div>' +
        '      <div class="col-lg-3 col-md-6">' +
        '        <h5 class="fw-bold mb-3 gold-text">Our Store</h5>' +
        '        <p class="mb-0 text-white-50"><i class="bi bi-geo-alt-fill me-2 text-warning"></i> Patiala, Punjab</p>' +
        '      </div>' +
        '      <div class="col-lg-3 col-md-6">' +
        '        <h5 class="fw-bold mb-3 gold-text">Contact Us</h5>' +
        '        <p class="mb-1 text-white-50"><i class="bi bi-telephone-fill me-2 text-success"></i>' +
        '          <a href="tel:+919877651367" class="text-white text-decoration-none">+91 98776-51367</a></p>' +
        '        <p class="mb-0 text-white-50"><i class="bi bi-envelope-fill me-2 text-danger"></i>' +
        '          <a href="mailto:dhimanjewellers@yahoo.com" class="text-white text-decoration-none">dhimanjewellers@yahoo.com</a></p>' +
        '      </div>' +
        '      <div class="col-lg-3 col-md-6 text-lg-end text-center">' +
        '        <h5 class="fw-bold mb-3 gold-text">Follow Us</h5>' +
        '        <div class="d-flex justify-content-lg-end justify-content-center gap-2">' +
        '          <a href="https://www.facebook.com/share/1DhQQTcyFk/" class="social-icon-link"><i class="bi bi-facebook"></i></a>' +
        '          <a href="https://www.instagram.com/Dhimanjewellers" class="social-icon-link"><i class="bi bi-instagram"></i></a>' +
        '          <a href="https://pin.it/1l9WjAgEO" class="social-icon-link"><i class="bi bi-pinterest"></i></a>' +
        '          <a href="https://wa.me/9877651367" class="social-icon-link"><i class="bi bi-whatsapp"></i></a>' +
        '        </div>' +
        '      </div>' +
        '    </div>' +
        '    <hr class="border-light my-4">' +
        '    <div class="row">' +
        '      <div class="col-12 text-center">' +
        '        <p class="mb-0 small text-white-50">\u00A9 ' + new Date().getFullYear() + ' <span class="gold-text">Dhiman Jewellers</span>. All Rights Reserved.</p>' +
        '      </div>' +
        '    </div>' +
        '  </div>' +
        '</footer>';

    var header = document.getElementById('site-header');
    var footer = document.getElementById('site-footer');
    if (header) { header.outerHTML = headerHTML; }
    if (footer) { footer.outerHTML = footerHTML; }
})();
