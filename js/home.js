(function () {
  'use strict';

  const utils = window.HimaUtils;

  function renderAccounts() {
    const host = document.getElementById('home-accounts');
    if (!host) return;
    const accounts = utils.getAccounts();
    host.innerHTML = accounts.map(utils.createAccountCard).join('');
    if (window.HimaLayout) window.HimaLayout.icons(host);
    observeRevealElements(host);
  }

  function observeRevealElements(scope) {
    const elements = (scope || document).querySelectorAll('.reveal:not(.is-visible)');
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      elements.forEach(function (element) { element.classList.add('is-visible'); });
      return;
    }
    const observer = new IntersectionObserver(function (entries, currentObserver) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    elements.forEach(function (element) { observer.observe(element); });
  }

  function refresh() {
    renderAccounts();
    observeRevealElements(document);
  }

  function init() {
    if (!document.getElementById('home-accounts')) return;
    renderAccounts();
    observeRevealElements(document);
  }

  window.HimaHome = Object.freeze({ init: init, refresh: refresh });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
