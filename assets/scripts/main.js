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
        var themeColor = document.querySelector('meta[name="theme-color"]');
        if (themeColor) {
            themeColor.setAttribute('content', theme === 'dark' ? '#1f1f1f' : '#ffffff');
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

    /* Header state -------------------------------------------------------- */

    var header = document.querySelector('[data-header]');
    var toTop = document.querySelector('[data-to-top]');
    var ticking = false;

    function updateScrollUI() {
        if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
        if (toTop) toTop.classList.toggle('is-visible', window.scrollY > 240);
        ticking = false;
    }

    updateScrollUI();

    window.addEventListener(
        'scroll',
        function () {
            if (!ticking) {
                window.requestAnimationFrame(updateScrollUI);
                ticking = true;
            }
        },
        { passive: true }
    );

    if (toTop) {
        toTop.addEventListener('click', function () {
            var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
        });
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
