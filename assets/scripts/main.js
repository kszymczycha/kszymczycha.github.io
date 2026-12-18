(function () {
    'use strict';

    var root = document.documentElement;
    var langSelect = document.getElementById('lang-select');
    var themeSelect = document.getElementById('theme-select');
    var metaDescription = document.getElementById('meta-description');

    var translations = {
        en: {
            skip: 'Skip to content',
            home: 'Home',
            language: 'Language',
            theme: 'Theme',
            themeLight: 'Light',
            themeDark: 'Dark',
            headline: 'Keeping the systems people rely on <span class="accent-text">running.</span>',
            lede: "I'm Kamil Szymczycha. I care about software and systems that are fast, readable and quietly reliable.",
            aboutTitle: 'Calm is a feature.',
            aboutText: 'Good systems simply work — no drama, clear documentation, and the repetitive parts automated.',
            contactTitle: 'Say hello.',
            metaDescription: 'The personal website of Kamil Szymczycha.'
        },
        pl: {
            skip: 'Przejdź do treści',
            home: 'Strona główna',
            language: 'Język',
            theme: 'Motyw',
            themeLight: 'Jasny',
            themeDark: 'Ciemny',
            headline: 'Systemy, na których można <span class="accent-text">polegać.</span>',
            lede: 'Jestem Kamil Szymczycha. Zależy mi na oprogramowaniu i systemach szybkich, czytelnych i dyskretnie niezawodnych.',
            aboutTitle: 'Spokój to funkcja.',
            aboutText: 'Dobre systemy po prostu działają — bez dramatu, z jasną dokumentacją i zautomatyzowanymi powtórzeniami.',
            contactTitle: 'Napisz do mnie.',
            metaDescription: 'Osobista strona Kamila Szymczychy.'
        }
    };

    function storageGet(key) {
        try {
            return localStorage.getItem(key);
        } catch (error) {
            return null;
        }
    }

    function storageSet(key, value) {
        try {
            localStorage.setItem(key, value);
        } catch (error) {
            /* storage unavailable — settings still apply for this visit */
        }
    }

    /* Language ------------------------------------------------------------ */

    function getInitialLanguage() {
        var saved = storageGet('lang');
        if (saved === 'en' || saved === 'pl') return saved;

        var browserLanguage = (navigator.language || '').toLowerCase();
        return browserLanguage.indexOf('pl') === 0 ? 'pl' : 'en';
    }

    function applyLanguage(language) {
        var dictionary = translations[language] || translations.en;

        root.setAttribute('lang', language);

        document.querySelectorAll('[data-i18n]').forEach(function (element) {
            var key = element.getAttribute('data-i18n');
            if (typeof dictionary[key] === 'string') {
                element.textContent = dictionary[key];
            }
        });

        document.querySelectorAll('[data-i18n-html]').forEach(function (element) {
            var key = element.getAttribute('data-i18n-html');
            if (typeof dictionary[key] === 'string') {
                element.innerHTML = dictionary[key];
            }
        });

        if (metaDescription) {
            metaDescription.setAttribute('content', dictionary.metaDescription);
        }

        if (langSelect) langSelect.value = language;
    }

    applyLanguage(getInitialLanguage());

    if (langSelect) {
        langSelect.addEventListener('change', function () {
            var language = langSelect.value === 'pl' ? 'pl' : 'en';
            applyLanguage(language);
            storageSet('lang', language);
        });
    }

    /* Theme --------------------------------------------------------------- */

    function applyTheme(theme, persist) {
        var nextTheme = theme === 'dark' ? 'dark' : 'light';

        root.dataset.theme = nextTheme;

        if (themeSelect) themeSelect.value = nextTheme;

        var themeColor = document.querySelector('meta[name="theme-color"]');
        if (themeColor) {
            themeColor.setAttribute('content', nextTheme === 'dark' ? '#1f1f1f' : '#ffffff');
        }

        if (persist) storageSet('theme', nextTheme);
    }

    applyTheme(root.dataset.theme, false);

    if (themeSelect) {
        themeSelect.addEventListener('change', function () {
            applyTheme(themeSelect.value, true);
        });
    }

    /* Reveal on load ------------------------------------------------------ */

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
            { rootMargin: '0px 0px -5% 0px', threshold: 0.05 }
        );

        revealItems.forEach(function (item) {
            observer.observe(item);
        });
    }

    /* Footer year --------------------------------------------------------- */

    var year = document.querySelector('[data-year]');
    if (year) year.textContent = String(new Date().getFullYear());
})();
