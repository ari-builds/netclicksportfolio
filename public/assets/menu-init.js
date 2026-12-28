/**
 * NetClicks by Ari v2 — Mobile Menu Configuration
 * Uses the NetClicks Mobile Menu component (mobile-menu.js)
 */

document.addEventListener('DOMContentLoaded', function () {
  var path = window.location.pathname.split('/').pop() || 'index.html';
  var pageMap = {
    'index.html': 'home',
    'apply.html': 'apply',
    'how-it-works.html': 'how-it-works',
    'who-we-help.html': 'who-we-help',
    'platforms.html': 'platforms',
    'services.html': 'services',
    'builders.html': 'builders',
    'credit-and-finance.html': 'credit-and-finance',
    'home-services.html': 'home-services',
    'work.html': 'work',
    'partners.html': 'partners',
    'giving-back.html': 'giving-back',
    'faq.html': 'faq',
    'about.html': 'about',
    'dashboard-builder.html': 'dashboard'
  };
  var currentHref = /^case-study-/.test(path) ? 'work.html' : (pageMap[path] ? path : 'index.html');
  var currentPage = currentHref;

  window.NCMobileMenu.init({
    brand: {
      initials: 'NC',
      name: 'NetClicks',
      tagline: 'by Ari',
      href: 'index.html',
      ariaLabel: 'NetClicks by Ari - home'
    },
    currentPage: currentPage,
    groups: [
      {
        label: 'GET STARTED',
        links: [
          { href: 'index.html', text: 'Home' },
          { href: 'apply.html', text: 'Apply' },
          { href: 'how-it-works.html', text: 'How it works' },
          { href: 'who-we-help.html', text: 'Who we help' }
        ]
      },
      {
        label: 'WHAT WE DO',
        links: [
          { href: 'platforms.html', text: 'Platforms' },
          { href: 'services.html', text: 'Services' },
          { href: 'builders.html', text: 'For builders' },
          { href: 'home-services.html', text: 'For home services' },
          { href: 'credit-and-finance.html', text: 'Credit & finance' }
        ]
      },
      {
        label: 'OUR WORK',
        links: [
          { href: 'work.html', text: 'Work' },
          { href: 'partners.html', text: 'Partners' },
          { href: 'giving-back.html', text: 'Giving back' }
        ]
      },
      {
        label: 'LEARN',
        links: [
          { href: 'faq.html', text: 'FAQ' },
          { href: 'about.html', text: 'About' },
          { href: 'dashboard-builder.html', text: 'Dashboard builder' }
        ]
      }
    ],
    cta: {
      text: 'Apply now',
      href: 'apply.html'
    },
    note: 'Simple. Honest. Effective.',
    headerSelector: 'header nav'
  });
});