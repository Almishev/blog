//
//    Toggle Mobile Navigation
//
const navbarMenu = document.querySelector("#navigation #navbar-menu");
const hamburgerMenu = document.querySelector("#navigation .hamburger-menu");

document.querySelectorAll("#navigation .language-switcher a[lang]").forEach(function(languageLink) {
    languageLink.addEventListener('click', function() {
        const language = languageLink.getAttribute('lang');
        const secureAttribute = window.location.protocol === 'https:' ? '; Secure' : '';
        document.cookie = 'pirinpixel_language=' + encodeURIComponent(language) +
            '; Max-Age=31536000; Path=/; SameSite=Lax' + secureAttribute;
    });
});

hamburgerMenu.addEventListener('click', function() {
    const isNavOpen = navbarMenu.classList.contains("open");
    if (!isNavOpen) {
        hamburgerMenu.setAttribute("aria-expanded", true);
        hamburgerMenu.classList.add("clicked");
        navbarMenu.classList.add("open");
    } else {
        hamburgerMenu.setAttribute("aria-expanded", false);
        hamburgerMenu.classList.remove("clicked");
        navbarMenu.classList.remove("open");
    }
});

document.querySelectorAll("#navigation #navbar-menu .mega-menu").forEach(function(megaMenu) {
    megaMenu.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && megaMenu.open) {
            megaMenu.removeAttribute('open');
            megaMenu.querySelector('summary').focus();
        }
    });
});

document.addEventListener('click', function(event) {
    document.querySelectorAll("#navigation #navbar-menu .mega-menu[open]").forEach(function(megaMenu) {
        if (!megaMenu.contains(event.target)) {
            megaMenu.removeAttribute('open');
        }
    });
});
