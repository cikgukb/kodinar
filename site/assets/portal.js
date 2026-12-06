(function () {
      'use strict';

      // Mobile / Drawer menu toggle
      try {
        var menuToggle = document.getElementById('menuToggle');
        var mobileDrawer = document.getElementById('mobileDrawer');
        if (menuToggle && mobileDrawer) {
          menuToggle.addEventListener('click', function () {
            var expanded = menuToggle.getAttribute('aria-expanded') === 'true';
            setMenuOpen(!expanded);
            if (!expanded) mobileDrawer.querySelector('a').focus();
          });

          function setMenuOpen(open) {
            menuToggle.setAttribute('aria-expanded', String(open));
            menuToggle.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
            mobileDrawer.classList.toggle('is-open', open);
          }

          document.documentElement.classList.add('drawer-ready');
          document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
              setMenuOpen(false);
              menuToggle.focus();
            }
          });
        }
      } catch (e) {}

      // Respect reduced motion
      var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) {
        return;
      }

      // Scroll reveals
      try {
        if ('IntersectionObserver' in window) {
          document.documentElement.classList.add('js-ready');
          var revealEls = document.querySelectorAll('[data-reveal]');
          var observer = new IntersectionObserver(function (entries, obs) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                obs.unobserve(entry.target);
              }
            });
          }, {
            threshold: 0.14,
            rootMargin: '0px 0px -40px 0px'
          });

          revealEls.forEach(function (el) {
            observer.observe(el);
          });
        }
      } catch (e) {}

      // Subtle parallax drift on Education photograph (max 30px, 1/5 scroll speed)
      try {
        var eduImg = document.getElementById('eduParallaxImg');
        if (eduImg) {
          var ticking = false;
          var updateParallax = function () {
            ticking = false;
            var frame = eduImg.parentElement;
            if (!frame) return;
            var rect = frame.getBoundingClientRect();
            var vh = window.innerHeight || 800;
            if (rect.bottom < 0 || rect.top > vh) return;
            var centerOffset = (rect.top + rect.height * 0.5 - vh * 0.5);
            var drift = Math.max(-30, Math.min(30, centerOffset * 0.2));
            eduImg.style.transform = 'translateY(' + (-30 + drift).toFixed(1) + 'px)';
          };

          window.addEventListener('scroll', function () {
            if (!ticking) {
              ticking = true;
              window.requestAnimationFrame(updateParallax);
            }
          }, { passive: true });
        }
      } catch (e) {}
    })();
