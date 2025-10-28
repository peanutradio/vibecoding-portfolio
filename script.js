// Mobile nav toggle
const navToggleButton = document.querySelector('.nav-toggle');
const siteNav = document.getElementById('site-nav');

if (navToggleButton && siteNav) {
    navToggleButton.addEventListener('click', () => {
        const isOpen = siteNav.classList.toggle('open');
        navToggleButton.setAttribute('aria-expanded', String(isOpen));
    });
}

// Close nav on link click (mobile)
siteNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
        if (window.innerWidth < 720) {
            siteNav.classList.remove('open');
            navToggleButton?.setAttribute('aria-expanded', 'false');
        }
    });
});

// Smooth scroll offset for sticky header (focus target after scroll)
const header = document.querySelector('.site-header');
const headerHeight = () => header ? header.getBoundingClientRect().height : 0;

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (!href || href === '#' || href.length < 2) return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        const y = target.getBoundingClientRect().top + window.pageYOffset - headerHeight() - 8;
        window.scrollTo({ top: y, behavior: 'smooth' });
        // Move focus for accessibility
        setTimeout(() => target.setAttribute('tabindex', '-1'), 0);
        setTimeout(() => target.focus({ preventScroll: true }), 300);
    });
});



