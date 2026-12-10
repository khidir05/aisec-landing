document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Year
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  // 2. Theme Toggle
  const root = document.documentElement;
  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('theme', next);
      } catch (_) {}
    });
  });

  // 3. Mobile Menu Toggle
  const mobileBtn = document.querySelector('[data-mobile-toggle]');
  const mobileMenu = document.querySelector('[data-mobile-menu]');
  const iconOpen = document.querySelector('[data-mobile-icon-open]');
  const iconClose = document.querySelector('[data-mobile-icon-close]');

  if (mobileBtn && mobileMenu) {
    const setMenuOpen = (open) => {
      mobileMenu.classList.toggle('hidden', !open);
      if (iconOpen && iconClose) {
        iconOpen.classList.toggle('hidden', open);
        iconClose.classList.toggle('hidden', !open);
      }
      mobileBtn.setAttribute('aria-expanded', String(open));
    };

    mobileBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isHidden = mobileMenu.classList.contains('hidden');
      setMenuOpen(isHidden);
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });
  }

  // 4. Hero Workbench Preview Tabs
  const wbButtons = document.querySelectorAll('[data-wb-tab]');
  const wbPanels = document.querySelectorAll('[data-wb-panel]');
  if (wbButtons.length && wbPanels.length) {
    wbButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-wb-tab');
        wbButtons.forEach((b) => {
          const isActive = b.getAttribute('data-wb-tab') === target;
          b.classList.toggle('border-primary-500', isActive);
          b.classList.toggle('text-primary-600', isActive);
          b.classList.toggle('dark:text-primary-400', isActive);
          b.classList.toggle('border-transparent', !isActive);
          b.classList.toggle('text-gray-500', !isActive);
          b.classList.toggle('dark:text-gray-400', !isActive);
        });
        wbPanels.forEach((p) => {
          p.classList.toggle('hidden', p.getAttribute('data-wb-panel') !== target);
        });
      });
    });
  }

  // 5. Security Tools Tabs
  const toolMeta = {
    discovery: {
      title: 'Capture live traffic and build a complete site map',
      description:
        'Combine Browser Explorer automation, a fast Rust crawler, live HTTP/CONNECT proxy interception on port 17488, and HAR/XML Traffic Import captures.',
    },
    probing: {
      title: 'Route dynamic parameters straight to SQL & web probes',
      description:
        'LogicRouter classifies query strings, JSON bodies, and ID path segments for SQL Probe, the Rust fast injector, and Web Scanner while skipping static assets.',
    },
    vault: {
      title: 'Handle authenticated targets without leaking secrets',
      description:
        'Pause automatically at HTTP 401/403 boundaries to supply Ephemeral Redis TTL tokens or AES-256-GCM encrypted project credentials with log redaction.',
    },
    load: {
      title: 'Benchmark concurrency and latency under strict guardrails',
      description:
        'Execute step-ramped load profiles directly against discovered endpoints with server-enforced VU and duration limits, then inspect p50/p95/p99 percentiles.',
    },
    export: {
      title: 'Turn verified findings into polished audit reports',
      description:
        'Connect your preferred AI endpoint (including local Ollama) to draft structured security & performance reports and download as .md, .pdf, or .docx.',
    },
  };

  const toolButtons = document.querySelectorAll('[data-tool-tab]');
  const toolPanels = document.querySelectorAll('[data-tool-panel]');
  const toolTitle = document.querySelector('[data-tool-title]');
  const toolDesc = document.querySelector('[data-tool-desc]');

  if (toolButtons.length && toolPanels.length) {
    toolButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-tool-tab');
        toolButtons.forEach((b) => {
          const isActive = b.getAttribute('data-tool-tab') === target;
          b.classList.toggle('bg-white', isActive);
          b.classList.toggle('dark:bg-white/10', isActive);
          b.classList.toggle('text-gray-800', isActive);
          b.classList.toggle('dark:text-white/90', isActive);
          b.classList.toggle('shadow-xs', isActive);
          b.classList.toggle('text-gray-500', !isActive);
          b.classList.toggle('dark:text-gray-400', !isActive);
          b.classList.toggle('bg-transparent', !isActive);

          const icon = b.querySelector('[data-tool-icon]');
          if (icon) {
            icon.classList.toggle('text-primary-500', isActive);
            icon.classList.toggle('text-gray-400', !isActive);
          }
        });

        toolPanels.forEach((p) => {
          p.classList.toggle('hidden', p.getAttribute('data-tool-panel') !== target);
        });

        if (target && toolMeta[target]) {
          if (toolTitle) toolTitle.textContent = toolMeta[target].title;
          if (toolDesc) toolDesc.textContent = toolMeta[target].description;
        }
      });
    });
  }

  // 5b. How aisec Works Diagram Tabs
  const flowButtons = document.querySelectorAll('[data-flow-tab]');
  const flowPanels = document.querySelectorAll('[data-flow-panel]');
  if (flowButtons.length && flowPanels.length) {
    flowButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-flow-tab');
        flowButtons.forEach((b) => {
          const isActive = b.getAttribute('data-flow-tab') === target;
          b.classList.toggle('bg-white', isActive);
          b.classList.toggle('dark:bg-white/10', isActive);
          b.classList.toggle('text-gray-800', isActive);
          b.classList.toggle('dark:text-white', isActive);
          b.classList.toggle('shadow-xs', isActive);
          b.classList.toggle('text-gray-500', !isActive);
          b.classList.toggle('dark:text-gray-400', !isActive);
        });
        flowPanels.forEach((p) => {
          p.classList.toggle('hidden', p.getAttribute('data-flow-panel') !== target);
        });
      });
    });
  }

  // 6. FAQ Accordion
  const faqTriggers = document.querySelectorAll('[data-faq-trigger]');
  faqTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('[data-faq-item]');
      if (!item) return;
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';

      document.querySelectorAll('[data-faq-item]').forEach((other) => {
        const otherBtn = other.querySelector('[data-faq-trigger]');
        const otherBody = other.querySelector('[data-faq-body]');
        const otherPlus = other.querySelector('[data-faq-plus]');
        const otherMinus = other.querySelector('[data-faq-minus]');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        if (otherBody) otherBody.classList.add('hidden');
        if (otherPlus) otherPlus.classList.remove('hidden');
        if (otherMinus) otherMinus.classList.add('hidden');
      });

      if (!isOpen) {
        const body = item.querySelector('[data-faq-body]');
        const plus = item.querySelector('[data-faq-plus]');
        const minus = item.querySelector('[data-faq-minus]');
        trigger.setAttribute('aria-expanded', 'true');
        if (body) body.classList.remove('hidden');
        if (plus) plus.classList.add('hidden');
        if (minus) minus.classList.remove('hidden');
      }
    });
  });

  // 7. Copy to Clipboard
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.getAttribute('data-copy') || '';
      const label = btn.querySelector('[data-copy-label]');
      const iconCopy = btn.querySelector('[data-copy-icon]');
      const iconDone = btn.querySelector('[data-copied-icon]');

      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        }

        if (label) label.textContent = 'Copied';
        if (iconCopy) iconCopy.classList.add('hidden');
        if (iconDone) iconDone.classList.remove('hidden');

        setTimeout(() => {
          if (label) label.textContent = 'Copy';
          if (iconCopy) iconCopy.classList.remove('hidden');
          if (iconDone) iconDone.classList.add('hidden');
        }, 2500);
      } catch (_) {}
    });
  });

  // 8. Contact Form Feedback (Static Hosting -> mailto + direct channels)
  const contactForm = document.querySelector('[data-contact-form]');
  const contactNotice = document.querySelector('[data-contact-notice]');
  if (contactForm && contactNotice) {
    const contactMailto = contactNotice.querySelector('[data-contact-mailto]');
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const first = (document.getElementById('firstName')?.value || '').trim();
      const last = (document.getElementById('lastName')?.value || '').trim();
      const email = (document.getElementById('email')?.value || '').trim();
      const msg = (document.getElementById('message')?.value || '').trim();
      if (contactMailto) {
        const subject = encodeURIComponent(`[aisec] Inquiry from ${[first, last].filter(Boolean).join(' ') || 'Visitor'}`);
        const body = encodeURIComponent(`From: ${[first, last].filter(Boolean).join(' ')} (${email})\n\n${msg}`);
        contactMailto.setAttribute('href', `mailto:growthto354@gmail.com?subject=${subject}&body=${body}`);
      }
      contactNotice.classList.remove('hidden');
      contactForm.reset();
    });
  }

  // 9. Active Navbar Highlight for Index Hash Sections (Desktop + Mobile)
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const isHomePage = path === '/' || path === '/index.html';
  const desktopNavLinks = Array.from(document.querySelectorAll('[data-main-nav] a'));
  const mobileNavLinks = Array.from(document.querySelectorAll('[data-mobile-nav] a'));

  if (isHomePage && (desktopNavLinks.length || mobileNavLinks.length)) {
    const desktopActiveCls = ['bg-white', 'dark:bg-white/5', 'text-gray-800', 'dark:text-white/90', 'shadow-xs'];
    const desktopInactiveCls = ['text-gray-500', 'dark:text-gray-400'];
    const mobileActiveCls = ['bg-gray-100', 'dark:bg-white/5', 'text-gray-800', 'dark:text-white'];
    const mobileInactiveCls = ['text-gray-500', 'dark:text-gray-300'];

    const setActiveHref = (targetHref) => {
      desktopNavLinks.forEach((link) => {
        const active = link.getAttribute('href') === targetHref;
        desktopActiveCls.forEach((c) => link.classList.toggle(c, active));
        desktopInactiveCls.forEach((c) => link.classList.toggle(c, !active));
      });
      mobileNavLinks.forEach((link) => {
        const active = link.getAttribute('href') === targetHref;
        mobileActiveCls.forEach((c) => link.classList.toggle(c, active));
        mobileInactiveCls.forEach((c) => link.classList.toggle(c, !active));
      });
    };

    const sectionPairs = desktopNavLinks
      .map((link) => link.getAttribute('href'))
      .filter((href) => href && href.startsWith('/#'))
      .map((href) => {
        const id = href.slice(2);
        return { href, el: document.getElementById(id) };
      })
      .filter((item) => item.el);

    let clickLockUntil = 0;

    const syncFromScroll = () => {
      if (Date.now() < clickLockUntil) return;
      let activeHref = '/';
      for (const item of sectionPairs) {
        if (item.el.getBoundingClientRect().top <= 160) {
          activeHref = item.href;
        }
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (atBottom && sectionPairs.length) {
        const last = sectionPairs[sectionPairs.length - 1];
        if (last.el.getBoundingClientRect().top < window.innerHeight * 0.65) {
          activeHref = last.href;
        }
      }
      if (window.location.hash === '#install') {
        activeHref = '/#benefits';
      }
      setActiveHref(activeHref);
    };

    [...desktopNavLinks, ...mobileNavLinks].forEach((link) => {
      link.addEventListener('click', () => {
        const href = link.getAttribute('href');
        if (href === '/' || (href && href.startsWith('/#'))) {
          clickLockUntil = Date.now() + 750;
          setActiveHref(href);
        }
      });
    });

    window.addEventListener('hashchange', () => {
      const h = window.location.hash;
      if (!h) {
        setActiveHref('/');
      } else if (h === '#install') {
        setActiveHref('/#benefits');
      } else {
        const match = sectionPairs.find((s) => s.href === `/${h}`);
        if (match) {
          clickLockUntil = Date.now() + 750;
          setActiveHref(match.href);
        }
      }
    });

    window.addEventListener('scroll', syncFromScroll, { passive: true });
    if (window.location.hash && window.location.hash !== '#top') {
      const h = window.location.hash === '#install' ? '#benefits' : window.location.hash;
      const match = sectionPairs.find((s) => s.href === `/${h}`);
      if (match) setActiveHref(match.href);
    } else {
      syncFromScroll();
    }
  }

  // 9. Documentation Install Method Tabs
  const installButtons = document.querySelectorAll('[data-install-tab]');
  const installPanels = document.querySelectorAll('[data-install-panel]');
  if (installButtons.length && installPanels.length) {
    installButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-install-tab');
        installButtons.forEach((b) => {
          const isActive = b.getAttribute('data-install-tab') === target;
          b.classList.toggle('bg-white', isActive);
          b.classList.toggle('dark:bg-white/10', isActive);
          b.classList.toggle('text-primary-600', isActive);
          b.classList.toggle('dark:text-primary-400', isActive);
          b.classList.toggle('shadow-xs', isActive);
          b.classList.toggle('text-gray-500', !isActive);
          b.classList.toggle('dark:text-gray-400', !isActive);
        });
        installPanels.forEach((p) => {
          p.classList.toggle('hidden', p.getAttribute('data-install-panel') !== target);
        });
      });
    });
  }

  // 10. Documentation Sidebar Active Scroll-Spy
  const docLinks = Array.from(document.querySelectorAll('[data-doc-toc] a[href^="#"]'));
  if (docLinks.length) {
    const sections = docLinks
      .map((link) => {
        const id = link.getAttribute('href').slice(1);
        return { link, el: document.getElementById(id) };
      })
      .filter((item) => item.el);

    const updateActiveToc = () => {
      let current = sections[0];
      for (const item of sections) {
        if (item.el.getBoundingClientRect().top <= 160) {
          current = item;
        }
      }
      sections.forEach(({ link }) => {
        const isActive = current && link === current.link;
        const isSub = link.getAttribute('data-toc-level') === 'sub';
        link.classList.toggle('border-primary-500', isActive);
        link.classList.toggle('text-primary-500', isActive);
        link.classList.toggle('border-transparent', !isActive);
        if (isSub) {
          link.classList.toggle('text-gray-500', !isActive);
          link.classList.toggle('dark:text-gray-400', !isActive);
        } else {
          link.classList.toggle('text-gray-600', !isActive);
          link.classList.toggle('dark:text-gray-300', !isActive);
        }
      });
    };

    window.addEventListener('scroll', updateActiveToc, { passive: true });
    updateActiveToc();
  }
});
