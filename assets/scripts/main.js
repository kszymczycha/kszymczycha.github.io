(function () {
    'use strict';

    var root = document.documentElement;
    var metaDescription = document.getElementById('meta-description');
    var cvLink = document.querySelector('[data-cv-link]');
    var themeToggle = document.getElementById('theme-toggle');
    var contrastToggle = document.getElementById('contrast-toggle');
    var fontToggle = document.getElementById('font-toggle');
    var fontPanel = document.getElementById('font-panel');
    var languageButtons = Array.prototype.slice.call(document.querySelectorAll('[data-lang]'));
    var sizeButtons = Array.prototype.slice.call(document.querySelectorAll('[data-size]'));
    var currentLanguage = 'en';

    var translations = {
        en: {
            skip: 'Skip to content',
            role: 'IT Specialist',
            subtitle: 'IT Specialist // Portfolio',
            primaryNav: 'Primary',
            navAbout: 'About',
            navSkills: 'Skills',
            navServices: 'Services',
            navContact: 'Contact',
            status: 'Available for projects',
            headline: '<span class="accent">IT</span> Specialist',
            bio: 'I keep IT infrastructure secure, fast and ready for business — from servers and networks to cloud, cybersecurity and everyday user support.',
            contactCta: 'Get in touch',
            cvCta: 'Download CV',
            visualLabel: 'IT architecture',
            visualTag: 'Topology',
            nodeCloud: 'Cloud',
            nodeNetwork: 'Network',
            nodeSecurity: 'Security',
            nodeSupport: 'Support',
            coreLabel: 'Infrastructure',
            skillsTitle: 'Key competences',
            skillsLead: 'The areas I work in every day — infrastructure, networks, security and support.',
            skill1Title: 'Server administration',
            skill1Tag1: 'Windows Server',
            skill1Tag2: 'Linux',
            skill1Tag3: 'Virtualization',
            skill1Tag4: 'Cloud',
            skill2Title: 'Networks & infrastructure',
            skill2Tag1: 'LAN/WAN',
            skill2Tag2: 'VPN',
            skill2Tag3: 'Cisco',
            skill2Tag4: 'Routing & Switching',
            skill3Title: 'Cybersecurity',
            skill3Tag1: 'Audits',
            skill3Tag2: 'Firewalls',
            skill3Tag3: 'Backups',
            skill3Tag4: 'Monitoring',
            skill4Title: 'IT support & helpdesk',
            skill4Tag1: 'Troubleshooting',
            skill4Tag2: 'Hardware',
            skill4Tag3: 'User support',
            servicesTitle: 'Services',
            servicesLead: 'Practical help with the systems your business depends on.',
            service1Title: 'Technical support',
            service1Desc: 'Diagnostics, incident resolution and day-to-day user support.',
            service2Title: 'Infrastructure & cloud',
            service2Desc: 'Servers, networks and cloud services — from design to maintenance.',
            service3Title: 'IT security',
            service3Desc: 'Audits, backups, monitoring and system hardening.',
            contactKicker: 'Contact',
            contactTitle: "Let's talk IT.",
            contactLead: 'Have a project, a rollout or a problem to solve? Write to me.',
            copyright: '© 2026 Kamil Szymczycha. IT Specialist. All rights reserved.',
            language: 'Language',
            textSize: 'Text size',
            sizeNormal: 'Default',
            sizeLarge: 'Large',
            sizeLargest: 'Largest',
            highContrast: 'High contrast',
            themeToDark: 'Switch to dark theme',
            themeToLight: 'Switch to light theme',
            title: 'Kamil Szymczycha — IT Specialist',
            metaDescription: 'Kamil Szymczycha — IT Specialist. Infrastructure, networks, cybersecurity and IT support.'
        },
        pl: {
            skip: 'Przejdź do treści',
            role: 'Specjalista IT',
            subtitle: 'Specjalista IT // Portfolio',
            primaryNav: 'Nawigacja główna',
            navAbout: 'O mnie',
            navSkills: 'Umiejętności',
            navServices: 'Usługi',
            navContact: 'Kontakt',
            status: 'Dostępny do projektów',
            headline: '<span>Specjalista</span> <span class="accent">IT</span>',
            bio: 'Dbam o to, żeby infrastruktura IT była bezpieczna, szybka i gotowa na biznes — od serwerów i sieci po chmurę, cyberbezpieczeństwo i codzienne wsparcie użytkowników.',
            contactCta: 'Skontaktuj się',
            cvCta: 'Pobierz CV',
            visualLabel: 'Architektura IT',
            visualTag: 'Topologia',
            nodeCloud: 'Chmura',
            nodeNetwork: 'Sieć',
            nodeSecurity: 'Bezpieczeństwo',
            nodeSupport: 'Wsparcie',
            coreLabel: 'Infrastruktura',
            skillsTitle: 'Kluczowe kompetencje',
            skillsLead: 'Obszary, w których pracuję na co dzień — infrastruktura, sieci, bezpieczeństwo i wsparcie.',
            skill1Title: 'Administracja serwerami',
            skill1Tag1: 'Windows Server',
            skill1Tag2: 'Linux',
            skill1Tag3: 'Wirtualizacja',
            skill1Tag4: 'Chmura',
            skill2Title: 'Sieci i infrastruktura',
            skill2Tag1: 'LAN/WAN',
            skill2Tag2: 'VPN',
            skill2Tag3: 'Cisco',
            skill2Tag4: 'Routing & Switching',
            skill3Title: 'Cyberbezpieczeństwo',
            skill3Tag1: 'Audyty',
            skill3Tag2: 'Zapory sieciowe',
            skill3Tag3: 'Backupy',
            skill3Tag4: 'Monitoring',
            skill4Title: 'Wsparcie IT & Helpdesk',
            skill4Tag1: 'Rozwiązywanie problemów',
            skill4Tag2: 'Hardware',
            skill4Tag3: 'Wsparcie użytkowników',
            servicesTitle: 'Usługi',
            servicesLead: 'Konkretne wsparcie dla systemów, na których opiera się Twój biznes.',
            service1Title: 'Wsparcie techniczne',
            service1Desc: 'Diagnostyka, usuwanie awarii i codzienne wsparcie użytkowników.',
            service2Title: 'Infrastruktura i chmura',
            service2Desc: 'Serwery, sieci i usługi chmurowe — od projektu po utrzymanie.',
            service3Title: 'Bezpieczeństwo IT',
            service3Desc: 'Audyty, kopie zapasowe, monitoring i utwardzanie systemów.',
            contactKicker: 'Kontakt',
            contactTitle: 'Porozmawiajmy o IT.',
            contactLead: 'Masz projekt, wdrożenie albo problem do rozwiązania? Napisz do mnie.',
            copyright: '© 2026 Kamil Szymczycha. Specjalista IT. Wszystkie prawa zastrzeżone.',
            language: 'Język',
            textSize: 'Rozmiar tekstu',
            sizeNormal: 'Domyślny',
            sizeLarge: 'Większy',
            sizeLargest: 'Największy',
            highContrast: 'Wysoki kontrast',
            themeToDark: 'Przełącz na ciemny motyw',
            themeToLight: 'Przełącz na jasny motyw',
            title: 'Kamil Szymczycha — Specjalista IT',
            metaDescription: 'Kamil Szymczycha — Specjalista IT. Infrastruktura, sieci, cyberbezpieczeństwo i wsparcie IT.'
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

        document.querySelectorAll('[data-i18n-html]').forEach(function (element) {
            var key = element.getAttribute('data-i18n-html');
            if (typeof dict[key] === 'string') {
                element.innerHTML = dict[key];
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

        if (cvLink) {
            cvLink.setAttribute(
                'href',
                language === 'pl'
                    ? 'assets/cv/Kamil-Szymczycha-CV-PL.pdf'
                    : 'assets/cv/Kamil-Szymczycha-CV-EN.pdf'
            );
        }

        updateThemeLabel();
    }

    function applyTheme(theme, persist) {
        var nextTheme = theme === 'dark' ? 'dark' : 'light';

        root.dataset.theme = nextTheme;
        updateThemeLabel();

        var themeColor = document.querySelector('meta[name="theme-color"]');
        if (themeColor) {
            themeColor.setAttribute('content', nextTheme === 'dark' ? '#0d1117' : '#eef4fb');
        }

        if (persist) storageSet('theme', nextTheme);
    }

    function applyContrast(isHigh, persist) {
        if (isHigh) {
            root.dataset.contrast = 'high';
        } else {
            delete root.dataset.contrast;
        }

        if (contrastToggle) {
            contrastToggle.setAttribute('aria-pressed', String(Boolean(isHigh)));
        }

        if (persist) storageSet('a11y-contrast', isHigh ? 'high' : 'normal');
    }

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

    applyLanguage(getInitialLanguage());
    applyTheme(root.dataset.theme, false);
    applyContrast(root.dataset.contrast === 'high', false);
    applyFontSize(root.dataset.fontSize || 'normal', false);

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

    if (contrastToggle) {
        contrastToggle.addEventListener('click', function () {
            var isHigh = contrastToggle.getAttribute('aria-pressed') !== 'true';
            applyContrast(isHigh, true);
        });
    }

    function closeFontPanel(focusToggle) {
        if (!fontPanel || fontPanel.hidden) return;

        fontPanel.hidden = true;
        fontToggle.setAttribute('aria-expanded', 'false');

        if (focusToggle) fontToggle.focus();
    }

    function openFontPanel() {
        if (!fontPanel) return;

        fontPanel.hidden = false;
        fontToggle.setAttribute('aria-expanded', 'true');

        var selected = fontPanel.querySelector('[data-size][aria-pressed="true"]') ||
            fontPanel.querySelector('[data-size]');

        if (selected) selected.focus();
    }

    if (fontToggle) {
        fontToggle.addEventListener('click', function () {
            if (fontPanel.hidden) {
                openFontPanel();
            } else {
                closeFontPanel(false);
            }
        });
    }

    sizeButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            applyFontSize(button.getAttribute('data-size'), true);
        });
    });

    document.addEventListener('click', function (event) {
        if (fontPanel && !fontPanel.hidden &&
            !fontPanel.contains(event.target) &&
            !fontToggle.contains(event.target)) {
            closeFontPanel(false);
        }
    });

    document.addEventListener('keydown', function (event) {
        if (event.key !== 'Escape') return;

        if (fontPanel && !fontPanel.hidden) {
            closeFontPanel(true);
            event.preventDefault();
        }
    });
})();
