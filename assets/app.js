/* Central configuration for Neptune kpt. Update the URLs here when they change. */
(() => {
  'use strict';

  const config = window.NEPTUNE_CONFIG = {
    brandName: 'Neptune kpt',
    siteUrl: 'https://www.neptune-kpt.web.appa'
    bookingUrl: 'https://calendar.app.google/uH9vt1DWDU8eUeE26',
    email: 'Jeremyodimba322@gmail.com',
    phone: '+243803986915',
    phoneDisplay: '+243 803 986 915',
    whatsappNumber: '243803986915',
    apiBaseUrl: '', // Leave empty when the API is hosted on the same domain.
    social: {
      instagram: '',
      tiktok: '',
      facebook: '',
      linkedin: '',
      youtube: ''
    }
  };

  const currentOrigin = window.location.origin === 'null' ? '' : window.location.origin;
  const cleanBase = (config.siteUrl || currentOrigin).replace(/\/$/, '');
  const urls = {
    booking: config.bookingUrl,
    email: config.email ? `mailto:${config.email}` : '',
    phone: config.phone ? `tel:${config.phone}` : '',
    whatsapp: config.whatsappNumber ? `https://wa.me/${config.whatsappNumber.replace(/\D/g, '')}` : '',
    ...config.social
  };
  const replaceBrand = (value) => value.replace(/neptune kpt/gi, (match) => {
    if (match === match.toUpperCase()) return config.brandName.toUpperCase();
    if (match === match.toLowerCase()) return config.brandName.toLowerCase();
    return config.brandName;
  });

  document.querySelectorAll('[data-config-link]').forEach((link) => {
    const url = urls[link.dataset.configLink];
    if (url) {
      link.href = url;
      link.hidden = false;
      link.style.removeProperty('display');
    } else {
      link.hidden = true;
      link.style.display = 'none';
    }
  });

  const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (textWalker.nextNode()) textNodes.push(textWalker.currentNode);
  textNodes.forEach((node) => {
    node.nodeValue = replaceBrand(node.nodeValue)
      .replaceAll('+243 803 986 915', config.phoneDisplay)
      .replaceAll('+243803986915', config.phoneDisplay)
      .replaceAll('Jeremyodimba322@gmail.com', config.email);
  });
  document.querySelectorAll('[alt], [aria-label], [title], meta[content]').forEach((element) => {
    for (const attribute of ['alt', 'aria-label', 'title', 'content']) {
      if (element.hasAttribute(attribute)) element.setAttribute(attribute, replaceBrand(element.getAttribute(attribute)));
    }
  });

  if (cleanBase) {
    const pagePath = window.location.pathname.replace(/index\.html$/i, '');
    const absolute = (path) => `${cleanBase}${path.startsWith('/') ? path : `/${path}`}`;
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = absolute(pagePath || '/');
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.content = absolute(pagePath || '/');
    document.querySelectorAll('meta[property="og:image"]').forEach((meta) => {
      if (meta.content.startsWith('/')) meta.content = absolute(meta.content);
    });

    document.querySelectorAll('script[type="application/ld+json"]').forEach((script) => {
      try {
        const schema = JSON.parse(script.textContent);
        const makeAbsolute = (value, key = '') => {
          if (Array.isArray(value)) return value.map((item) => makeAbsolute(item, key));
          if (value && typeof value === 'object') {
            Object.keys(value).forEach((childKey) => { value[childKey] = makeAbsolute(value[childKey], childKey); });
            return value;
          }
          if (key === 'telephone') return config.phone;
          if (key === 'email') return config.email;
          if (typeof value !== 'string') return value;
          if (key === 'url' && value === '') return absolute('/');
          const branded = replaceBrand(value);
          return branded.startsWith('/') ? absolute(branded) : branded;
        };
        script.textContent = JSON.stringify(makeAbsolute(schema));
      } catch (_) {
        // Keep malformed schema untouched so it can be corrected in its source page.
      }
    });
  }

  document.addEventListener('click', (event) => {
    const trigger = event.target instanceof Element ? event.target.closest('[data-open-booking]') : null;
    if (!trigger) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (config.bookingUrl) window.open(config.bookingUrl, '_blank', 'noopener,noreferrer');
  }, true);
})();
