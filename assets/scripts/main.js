(function () {
    'use strict';

    var root = document.documentElement;
    var themeToggle = document.querySelector('[data-theme-toggle]');
    var systemQuery = window.matchMedia('(prefers-color-scheme: dark)');

    function storedTheme() {
        try {
            return localStorage.getItem('theme');
        } catch (error) {
            return null;
        }
    }

    function applyTheme(theme) {
        root.dataset.theme = theme;
        if (themeToggle) {
            themeToggle.setAttribute(
                'aria-label',
                theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
            );
        }
        var themeColor = document.querySelector('meta[name="theme-color"]:not([media])');
        if (themeColor) {
            themeColor.setAttribute('content', theme === 'dark' ? '#0c0d10' : '#ffffff');
        }
    }

    applyTheme(storedTheme() || (systemQuery.matches ? 'dark' : 'light'));

    if (themeToggle) {
        themeToggle.addEventListener('click', function () {
            var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
            applyTheme(next);
            try {
                localStorage.setItem('theme', next);
            } catch (error) {
                /* storage unavailable — the theme still applies for this visit */
            }
        });
    }

    if (systemQuery.addEventListener) {
        systemQuery.addEventListener('change', function (event) {
            if (!storedTheme()) {
                applyTheme(event.matches ? 'dark' : 'light');
            }
        });
    }

    /* Mobile menu --------------------------------------------------------- */

    var menuToggle = document.querySelector('[data-menu-toggle]');
    var menu = document.querySelector('[data-menu]');

    function setMenu(open) {
        if (!menuToggle || !menu) return;
        menuToggle.setAttribute('aria-expanded', String(open));
        menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        menu.hidden = !open;
        document.body.classList.toggle('menu-open', open);
    }

    if (menuToggle && menu) {
        menuToggle.addEventListener('click', function () {
            setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
        });

        menu.addEventListener('click', function (event) {
            if (event.target.closest('a')) setMenu(false);
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
                setMenu(false);
                menuToggle.focus();
            }
        });

        window.addEventListener('resize', function () {
            if (window.innerWidth > 760) setMenu(false);
        });
    }

    /* Header state -------------------------------------------------------- */

    var header = document.querySelector('[data-header]');
    var ticking = false;

    function updateHeader() {
        if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
        ticking = false;
    }

    if (header) {
        updateHeader();
        window.addEventListener(
            'scroll',
            function () {
                if (!ticking) {
                    window.requestAnimationFrame(updateHeader);
                    ticking = true;
                }
            },
            { passive: true }
        );
    }

    /* Reveal on scroll ---------------------------------------------------- */

    var revealItems = document.querySelectorAll('.reveal');
    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!('IntersectionObserver' in window) || prefersReducedMotion) {
        revealItems.forEach(function (item) {
            item.classList.add('is-visible');
        });
    } else {
        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
        );

        revealItems.forEach(function (item) {
            observer.observe(item);
        });
    }

    /* Footer year --------------------------------------------------------- */

    var year = document.querySelector('[data-year]');
    if (year) year.textContent = String(new Date().getFullYear());
})();
