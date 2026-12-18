(function () {
    'use strict';

    var root = document.documentElement;
    var metaDescription = document.getElementById('meta-description');

    var translations = {
        en: {
            skip: 'Skip to content',
            role: 'IT Specialist',
            language: 'Language',
            theme: 'Theme',
            themeLight: 'Light',
            themeDark: 'Dark',
            headline: 'Keeping the systems people rely on <span class="accent-text">running.</span>',
            lede: "I'm Kamil Szymczycha. I care about software and systems that are fast, readable and quietly reliable.",
            aboutTitle: 'Calm is a feature.',
            aboutText: 'Good systems simply work — no drama, clear documentation, and the repetitive parts automated.',
            contactTitle: 'Say hello.',
            a11y: 'Accessibility settings',
            a11yTitle: 'Accessibility',
            close: 'Close',
            textSize: 'Text size',
            sizeNormal: 'Default',
            sizeLarge: 'Large',
            sizeLargest: 'Largest',
            highContrast: 'High contrast',
            reduceMotion: 'Reduce motion',
            title: 'Kamil Szymczycha — IT Specialist',
            metaDescription: 'Kamil Szymczycha — IT Specialist. A small, quiet personal site.'
        },
        pl: {
            skip: 'Przejdź do treści',
            role: 'Specjalista IT',
            language: 'Język',
            theme: 'Motyw',
            themeLight: 'Jasny',
            themeDark: 'Ciemny',
            headline: 'Systemy, na których można <span class="accent-text">polegać.</span>',
            lede: 'Jestem Kamil Szymczycha. Zależy mi na oprogramowaniu i systemach szybkich, czytelnych i dyskretnie niezawodnych.',
            aboutTitle: 'Spokój to funkcja.',
            aboutText: 'Dobre systemy po prostu działają — bez dramatu, z jasną dokumentacją i zautomatyzowanymi powtórzeniami.',
            contactTitle: 'Napisz do mnie.',
            a11y: 'Ustawienia dostępności',
            a11yTitle: 'Dostępność',
            close: 'Zamknij',
            textSize: 'Rozmiar tekstu',
            sizeNormal: 'Domyślny',
            sizeLarge: 'Większy',
            sizeLargest: 'Największy',
            highContrast: 'Wysoki kontrast',
            reduceMotion: 'Ogranicz ruch',
            title: 'Kamil Szymczycha — Specjalista IT',
            metaDescription: 'Kamil Szymczycha — Specjalista IT. Osobista, spokojna strona.'
        }
    };

    var currentLanguage = 'en';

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

    /* Language ------------------------------------------------------------ */

    function getInitialLanguage() {
        var saved = storageGet('lang');
        if (saved === 'en' || saved === 'pl') return saved;

        var browserLanguage = (navigator.language || '').toLowerCase();
        return browserLanguage.indexOf('pl') === 0 ? 'pl' : 'en';
    }

    function updateThemeTrigger() {
        var value = document.querySelector('[data-theme-current]');
        if (!value) return;

        var dict = dictionary();
        value.textContent = root.dataset.theme === 'dark' ? dict.themeDark : dict.themeLight;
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

        document.querySelectorAll('[data-i18n-html]').forEach(function (element) {
            var key = element.getAttribute('data-i18n-html');
            if (typeof dict[key] === 'string') {
                element.innerHTML = dict[key];
            }
        });

        if (metaDescription) {
            metaDescription.setAttribute('content', dict.metaDescription);
        }

        document.title = dict.title;

        var languageValue = document.querySelector('[data-lang-current]');
        if (languageValue) {
            languageValue.textContent = language === 'pl' ? 'PL' : 'EN';
        }

        document.querySelectorAll('[data-lang-option]').forEach(function (option) {
            option.setAttribute(
                'aria-checked',
                String(option.getAttribute('data-lang-option') === language)
            );
        });

        updateThemeTrigger();
    }

    function applyTheme(theme, persist) {
        var nextTheme = theme === 'dark' ? 'dark' : 'light';

        root.dataset.theme = nextTheme;

        document.querySelectorAll('[data-theme-option]').forEach(function (option) {
            option.setAttribute(
                'aria-checked',
                String(option.getAttribute('data-theme-option') === nextTheme)
            );
        });

        updateThemeTrigger();

        var themeColor = document.querySelector('meta[name="theme-color"]');
        if (themeColor) {
            themeColor.setAttribute('content', nextTheme === 'dark' ? '#1f1f1f' : '#ffffff');
        }

        if (persist) storageSet('theme', nextTheme);
    }

    applyLanguage(getInitialLanguage());
    applyTheme(root.dataset.theme, false);

    /* Accessibility settings ---------------------------------------------- */

    var sizeButtons = Array.prototype.slice.call(document.querySelectorAll('[data-size]'));
    var contrastToggle = document.getElementById('contrast-toggle');
    var motionToggle = document.getElementById('motion-toggle');

    function applyFontSize(size, persist) {
        var value = size === 'large' || size === 'xlarge' ? size : 'normal';

        if (value === 'normal') {
            delete root.dataset.fontSize;
        } else {
            root.dataset.fontSize = value;
        }

        sizeButtons.forEach(function (button) {
            button.setAttribute('aria-pressed', String(button.getAttribute('data-size') === value));
        });

        if (persist) storageSet('a11y-font', value);
    }

    function applyContrast(isHigh, persist) {
        if (isHigh) {
            root.dataset.contrast = 'high';
        } else {
            delete root.dataset.contrast;
        }

        if (contrastToggle) contrastToggle.checked = Boolean(isHigh);
        if (persist) storageSet('a11y-contrast', isHigh ? 'high' : 'normal');
    }

    function applyMotion(isReduced, persist) {
        if (isReduced) {
            root.dataset.motion = 'reduced';
        } else {
            delete root.dataset.motion;
        }

        if (motionToggle) motionToggle.checked = Boolean(isReduced);
        if (persist) storageSet('a11y-motion', isReduced ? 'reduced' : 'normal');
    }

    applyFontSize(root.dataset.fontSize || 'normal', false);
    applyContrast(root.dataset.contrast === 'high', false);
    applyMotion(root.dataset.motion === 'reduced', false);

    sizeButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            applyFontSize(button.getAttribute('data-size'), true);
        });
    });

    if (contrastToggle) {
        contrastToggle.addEventListener('change', function () {
            applyContrast(contrastToggle.checked, true);
        });
    }

    if (motionToggle) {
        motionToggle.addEventListener('change', function () {
            applyMotion(motionToggle.checked, true);
        });
    }

    /* Dropdowns ----------------------------------------------------------- */

    var dropdowns = Array.prototype.slice.call(document.querySelectorAll('[data-dropdown]'));
    var activeDropdown = null;

    var a11yToggle = document.getElementById('a11y-toggle');
    var a11yPanel = document.getElementById('a11y-panel');
    var a11yClose = document.getElementById('a11y-close');

    function closeA11yPanel(focusToggle) {
        if (!a11yPanel || a11yPanel.hidden) return;

        a11yPanel.hidden = true;
        a11yToggle.setAttribute('aria-expanded', 'false');

        if (focusToggle) a11yToggle.focus();
    }

    function openA11yPanel() {
        if (!a11yPanel) return;

        if (activeDropdown) closeDropdown(activeDropdown, false);

        a11yPanel.hidden = false;
        a11yToggle.setAttribute('aria-expanded', 'true');
    }

    function closeDropdown(dropdown, focusTrigger) {
        if (!dropdown) return;

        var trigger = dropdown.querySelector('.trigger');
        var menu = dropdown.querySelector('.menu');

        menu.hidden = true;
        trigger.setAttribute('aria-expanded', 'false');

        if (activeDropdown === dropdown) activeDropdown = null;
        if (focusTrigger) trigger.focus();
    }

    function openDropdown(dropdown) {
        var trigger = dropdown.querySelector('.trigger');
        var menu = dropdown.querySelector('.menu');

        if (activeDropdown && activeDropdown !== dropdown) {
            closeDropdown(activeDropdown, false);
        }

        closeA11yPanel(false);

        menu.hidden = false;
        trigger.setAttribute('aria-expanded', 'true');
        activeDropdown = dropdown;

        var selected = menu.querySelector('[role="menuitemradio"][aria-checked="true"]') ||
            menu.querySelector('[role="menuitemradio"]');

        if (selected) selected.focus();
    }

    dropdowns.forEach(function (dropdown) {
        var trigger = dropdown.querySelector('.trigger');
        var menu = dropdown.querySelector('.menu');
        var items = Array.prototype.slice.call(menu.querySelectorAll('[role="menuitemradio"]'));

        trigger.addEventListener('click', function () {
            if (activeDropdown === dropdown) {
                closeDropdown(dropdown, true);
            } else {
                openDropdown(dropdown);
            }
        });

        trigger.addEventListener('keydown', function (event) {
            if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                event.preventDefault();
                openDropdown(dropdown);
            }
        });

        menu.addEventListener('keydown', function (event) {
            if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;

            event.preventDefault();

            var currentIndex = items.indexOf(document.activeElement);
            var nextIndex = 0;

            if (event.key === 'End') {
                nextIndex = items.length - 1;
            } else if (event.key === 'ArrowDown') {
                nextIndex = (currentIndex + 1) % items.length;
            } else if (event.key === 'ArrowUp') {
                nextIndex = (currentIndex - 1 + items.length) % items.length;
            }

            if (items[nextIndex]) items[nextIndex].focus();
        });

        menu.querySelectorAll('[data-lang-option]').forEach(function (option) {
            option.addEventListener('click', function () {
                var language = option.getAttribute('data-lang-option');
                applyLanguage(language);
                storageSet('lang', language);
                closeDropdown(dropdown, true);
            });
        });

        menu.querySelectorAll('[data-theme-option]').forEach(function (option) {
            option.addEventListener('click', function () {
                var theme = option.getAttribute('data-theme-option');
                applyTheme(theme, true);
                closeDropdown(dropdown, true);
            });
        });
    });

    if (a11yToggle) {
        a11yToggle.addEventListener('click', function () {
            if (a11yPanel.hidden) {
                openA11yPanel();
            } else {
                closeA11yPanel(false);
            }
        });
    }

    if (a11yClose) {
        a11yClose.addEventListener('click', function () {
            closeA11yPanel(true);
        });
    }

    document.addEventListener('focusin', function (event) {
        if (activeDropdown && !activeDropdown.contains(event.target)) {
            closeDropdown(activeDropdown, false);
        }
    });

    document.addEventListener('click', function (event) {
        if (activeDropdown && !activeDropdown.contains(event.target)) {
            closeDropdown(activeDropdown, false);
        }

        if (a11yPanel && !a11yPanel.hidden &&
            !a11yPanel.contains(event.target) &&
            !a11yToggle.contains(event.target)) {
            closeA11yPanel(false);
        }
    });

    document.addEventListener('keydown', function (event) {
        if (event.key !== 'Escape') return;

        if (activeDropdown) {
            var dropdown = activeDropdown;
            closeDropdown(dropdown, true);
            event.preventDefault();
        } else if (a11yPanel && !a11yPanel.hidden) {
            closeA11yPanel(true);
            event.preventDefault();
        }
    });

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
