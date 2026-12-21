/*
 * Collection gallery for shop-detail.html?name=rings
 * To add or change photos, edit the "products" list below.
 */
(function () {
    "use strict";

    var products = {
        'rings': {
            title: 'Rings',
            images: ['images/ring1.jpg', 'images/ring2.jpg', 'images/ring3.jpeg']
        },
        'earings': {
            title: 'Earings',
            images: ['images/jewellery3.jpg', 'images/jewellery3.jpg', 'images/jewellery3.jpg']
        },
        'pandents': {
            title: 'Pandents',
            images: ['images/pandent.jpeg', 'images/img8.jpeg']
        },
        'pandent-set': {
            title: 'Pandent Sets',
            images: ['images/img5.jpg', 'images/img8.jpeg']
        },
        'bracelet': {
            title: 'Bracellets',
            images: []
        }
    };

    var name = new URLSearchParams(window.location.search).get('name');
    var product = products[name];

    // Unknown collection -> back to the shop section of the home page
    if (!product) {
        window.location.replace('index.html#section_3');
        return;
    }

    document.title = product.title + ' - Dhiman Jewellers';
    document.getElementById('product-title').textContent = 'Collection of ' + product.title;

    var gallery = document.getElementById('product-gallery');
    product.images.forEach(function (src, i) {
        var col = document.createElement('div');
        col.className = 'col-lg-4 col-md-6 col-12 mb-4';
        col.innerHTML =
            '<div class="shop-thumb"><div class="shop-image-wrap">' +
            '<img class="shop-image img-fluid">' +
            '</div></div>';
        var img = col.querySelector('img');
        img.src = src;
        img.alt = product.title + ' ' + (i + 1);
        gallery.appendChild(col);
    });
})();
