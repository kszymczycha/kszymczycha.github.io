(function () {
    'use strict';

    var root = document.documentElement;
    var themeToggle = document.getElementById('theme-toggle');
    var languageButtons = Array.prototype.slice.call(document.querySelectorAll('[data-lang]'));
    var fontButtons = Array.prototype.slice.call(document.querySelectorAll('[data-font-step]'));
    var metaDescription = document.getElementById('meta-description');
    var currentLanguage = 'en';
    var fontLevel = 1;

    var translations = {
        en: {
            skip: 'Skip to content',
            role: 'IT Specialist',
            greeting: "Hi there, I'm Kamil",
            titleRole: 'IT Specialist',
            tagline: 'Systems · networks · support',
            copyright: '© 2026 Kamil Szymczycha. All rights reserved.',
            language: 'Language',
            textSize: 'Text size',
            fontDown: 'A− — Decrease text size',
            fontUp: 'A+ — Increase text size',
            themeToDark: 'Switch to dark theme',
            themeToLight: 'Switch to light theme',
            contactLinks: 'Contact links',
            title: 'Kamil Szymczycha — IT Specialist',
            metaDescription: 'Kamil Szymczycha — IT Specialist. Systems, networks and support.'
        },
        pl: {
            skip: 'Przejdź do treści',
            role: 'Specjalista IT',
            greeting: 'Cześć, jestem Kamil',
            titleRole: 'Specjalista IT',
            tagline: 'Systemy · sieci · wsparcie',
            copyright: '© 2026 Kamil Szymczycha. Wszystkie prawa zastrzeżone.',
            language: 'Język',
            textSize: 'Rozmiar tekstu',
            fontDown: 'A− — Zmniejsz rozmiar tekstu',
            fontUp: 'A+ — Zwiększ rozmiar tekstu',
            themeToDark: 'Przełącz na ciemny motyw',
            themeToLight: 'Przełącz na jasny motyw',
            contactLinks: 'Linki kontaktowe',
            title: 'Kamil Szymczycha — Specjalista IT',
            metaDescription: 'Kamil Szymczycha — Specjalista IT. Systemy, sieci i wsparcie.'
        }
    };

    function dictionary() {
        return translations[currentLanguage] || translations.en;
    }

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

    function getInitialLanguage() {
        var saved = storageGet('lang');
        if (saved === 'en' || saved === 'pl') return saved;

        var browserLanguage = (navigator.language || '').toLowerCase();
        return browserLanguage.indexOf('pl') === 0 ? 'pl' : 'en';
    }

    function updateThemeLabel() {
        if (!themeToggle) return;

        themeToggle.setAttribute(
            'aria-label',
            root.dataset.theme === 'dark' ? dictionary().themeToLight : dictionary().themeToDark
        );
    }

    function applyLanguage(language) {
        if (!translations[language]) language = 'en';

        currentLanguage = language;
        var dict = translations[language];

        root.setAttribute('lang', language);

        document.querySelectorAll('[data-i18n]').forEach(function (element) {
            var key = element.getAttribute('data-i18n');
            if (typeof dict[key] === 'string') {
                element.textContent = dict[key];
            }
        });

        document.querySelectorAll('[data-i18n-aria]').forEach(function (element) {
            var key = element.getAttribute('data-i18n-aria');
            if (typeof dict[key] === 'string') {
                element.setAttribute('aria-label', dict[key]);
            }
        });

        if (metaDescription) {
            metaDescription.setAttribute('content', dict.metaDescription);
        }

        document.title = dict.title;

        languageButtons.forEach(function (button) {
            button.setAttribute(
                'aria-pressed',
                String(button.getAttribute('data-lang') === language)
            );
        });

        updateThemeLabel();
    }

    function applyTheme(theme, persist) {
        var nextTheme = theme === 'dark' ? 'dark' : 'light';

        root.dataset.theme = nextTheme;
        updateThemeLabel();

        var themeColor = document.querySelector('meta[name="theme-color"]');
        if (themeColor) {
            themeColor.setAttribute('content', nextTheme === 'dark' ? '#0D1821' : '#FFF388');
        }

        if (persist) storageSet('theme', nextTheme);
    }

    function applyFontLevel(nextLevel, persist) {
        fontLevel = Math.max(0, Math.min(3, nextLevel));

        if (fontLevel === 1) {
            delete root.dataset.fontSize;
        } else {
            root.dataset.fontSize = String(fontLevel);
        }

        fontButtons.forEach(function (button) {
            var step = Number(button.getAttribute('data-font-step'));
            var blocked = (step < 0 && fontLevel === 0) || (step > 0 && fontLevel === 3);
            button.disabled = blocked;
            button.setAttribute('aria-disabled', String(blocked));
        });

        if (persist) storageSet('nb-font', String(fontLevel));
    }

    applyLanguage(getInitialLanguage());
    applyTheme(root.dataset.theme, false);

    if (root.dataset.fontSize !== undefined) {
        var savedLevel = parseInt(root.dataset.fontSize, 10);
        applyFontLevel(Number.isFinite(savedLevel) ? savedLevel : 1, false);
    } else {
        applyFontLevel(1, false);
    }

    languageButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            var language = button.getAttribute('data-lang') === 'pl' ? 'pl' : 'en';
            applyLanguage(language);
            storageSet('lang', language);
        });
    });

    if (themeToggle) {
        themeToggle.addEventListener('click', function () {
            var nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
            applyTheme(nextTheme, true);
        });
    }

    fontButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            var step = Number(button.getAttribute('data-font-step'));
            applyFontLevel(fontLevel + step, true);
        });
    });
})();
