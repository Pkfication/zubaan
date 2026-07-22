// Root Bootstrap & Mobile Drawer Module
import { initTheme } from './theme.js';
import { initModal } from './modal.js';

document.addEventListener('DOMContentLoaded', () => {
  // Bootstrap modules
  initTheme();
  initModal();

  // Mobile Hamburger Drawer controls
  const drawer = document.getElementById('mobile-nav-drawer');
  const overlay = document.getElementById('drawer-overlay');
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const closeBtn = document.getElementById('drawer-close');
  const drawerLinks = document.querySelectorAll('.drawer-link, .drawer-cta-wrapper button');

  if (drawer && overlay && toggleBtn) {
    const openDrawer = () => {
      drawer.classList.add('open');
      overlay.classList.add('visible');
      toggleBtn.setAttribute('aria-expanded', 'true');
      drawer.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden'; // lock scroll
    };

    const closeDrawer = () => {
      drawer.classList.remove('open');
      overlay.classList.remove('visible');
      toggleBtn.setAttribute('aria-expanded', 'false');
      drawer.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = ''; // unlock scroll
    };

    toggleBtn.addEventListener('click', () => {
      const isOpen = drawer.classList.contains('open');
      if (isOpen) closeDrawer();
      else openDrawer();
    });

    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    overlay.addEventListener('click', closeDrawer);
    
    // Close drawer when links inside are clicked (smooth scrolling anchor links)
    drawerLinks.forEach(link => {
      link.addEventListener('click', closeDrawer);
    });
  }

  // Scroll reveal entrance animations fallback for older browsers
  const supportsCSSScrollTimeline = CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
  
  if (!supportsCSSScrollTimeline) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target); // trigger once
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -60px 0px'
    });

    document.querySelectorAll('.scroll-reveal').forEach(el => {
      revealObserver.observe(el);
    });
  } else {
    document.querySelectorAll('.scroll-reveal').forEach(el => {
      el.classList.add('revealed');
    });
  }
});
