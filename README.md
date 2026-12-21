# Dhiman Jewellers website

A plain HTML, CSS and JavaScript website. It needs no PHP, Laravel, Node or database.

## Structure

```
index.html          Home page (hero, about, opening hours, collections, contact)
shop-detail.html    Collection gallery: shop-detail.html?name=rings | earings | pandents | pandent-set | bracelet
shop-listing.html   Shop listing page (template content)
css/
  style.css         Site-wide styles (footer, gold theme, social icons)
  home.css          Home page styles
  ...               Bootstrap, icons, Owl Carousel, template theme
js/
  layout.js         Navbar and footer, shared by all pages
  shop-detail.js    Product list and photos for the collection pages
  custom.js         Hero slideshow and smooth scrolling
  click-scroll.js   Highlights the menu item for the section you are on (home page)
images/, fonts/     Assets
```

## Run locally

- In VS Code: right-click `index.html` and choose **Open with Live Server**.
- Without VS Code: double-click `index.html`.

## Deploy

Upload everything except `laravel-backup/` and `php-version-backup/` to any web host. This includes free static hosts such as Netlify, GitHub Pages or Vercel.

## Editing

- **Navbar and footer:** edit `js/layout.js`. The changes show on every page.
- **Collection photos:** edit the `products` list in `js/shop-detail.js`.
- **Home page collection cards:** edit the "Shop" section (`id="section_3"`) in `index.html`.
