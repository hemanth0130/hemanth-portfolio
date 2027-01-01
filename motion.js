(function () {
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var h1 = document.querySelector('#hero h1');
  var i = 0, text = h1.textContent.trim();
  h1.setAttribute('aria-label', text);
  h1.innerHTML = text.split(' ').map(function (w) {
    return '<span aria-hidden="true" class="wd">' + w.split('').map(function (c) { return '<span class="ch" style="--i:' + (i++) + '">' + c + '</span>'; }).join('') + '</span>';
  }).join(' ');

  var rot = document.getElementById('rot'), words = ['PLC logic', 'HMI screens', 'SCADA systems', 'SQL data logging'], n = 0;
  if (rot) {
    if (window.__rotTimer) clearInterval(window.__rotTimer);
    window.__rotTimer = setInterval(function () {
      n = (n + 1) % words.length;
      rot.textContent = words[n];
      rot.style.animation = 'none';
      void rot.offsetWidth;
      rot.style.animation = 'ch 0.5s cubic-bezier(.16,1,.3,1)';
    }, 2200);
  }

  document.querySelectorAll('header nav, #skillFilters, #projectFilters, [role=group]').forEach(function (box) {
    var hl = document.createElement('i'), hover = null;
    hl.className = 'hl'; hl.setAttribute('aria-hidden', 'true'); box.classList.add('hlbox'); box.prepend(hl);
    function move() {
      var el = hover || box.querySelector('.active');
      if (!el || !el.offsetWidth) { hl.style.opacity = 0; return; }
      hl.style.opacity = 1; hl.style.width = el.offsetWidth + 'px'; hl.style.height = el.offsetHeight + 'px';
      hl.style.transform = 'translate(' + el.offsetLeft + 'px,' + el.offsetTop + 'px)';
    }
    if (box.tagName === 'NAV') {
      box.addEventListener('pointerover', function (e) { var a = e.target.closest('a'); if (a) { hover = a; move(); } });
      box.addEventListener('pointerleave', function () { hover = null; move(); });
    }
    new MutationObserver(move).observe(box, { subtree: true, attributes: true, attributeFilter: ['class'] });
    addEventListener('resize', move);
    if (document.fonts) document.fonts.ready.then(move);
    move();
  });

  document.addEventListener('pointermove', function (e) {
    var root = document.documentElement.style;
    root.setProperty('--mx', e.clientX + 'px'); root.setProperty('--my', e.clientY + 'px');
    var card = e.target.closest('.ui-card');
    if (card) { var b = card.getBoundingClientRect(); card.style.setProperty('--x', e.clientX - b.left + 'px'); card.style.setProperty('--y', e.clientY - b.top + 'px'); }
  }, { passive: true });

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.btn-primary-blue, .btn-secondary-ui');
    if (!btn || calm || !e.clientX) return;
    var b = btn.getBoundingClientRect(), s = document.createElement('span');
    s.className = 'rip'; s.style.left = e.clientX - b.left + 'px'; s.style.top = e.clientY - b.top + 'px';
    btn.appendChild(s); setTimeout(function () { s.remove(); }, 600);
  });
})();

/* 60fps UI/UX Animation Upgrade Layer (Additive Only) */
(function () {
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (calm) return;

  var isFinePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

  // 1. Staggered GPU Scroll Reveal for headings, cards, and interactive blocks
  var revealTargets = document.querySelectorAll(
    'main section:not(#hero) h2, main section:not(#hero) .ui-card, main section:not(#hero) .ui-card-static'
  );
  revealTargets.forEach(function (el) {
    el.classList.add('ux-reveal');
  });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      var batch = 0;
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.style.setProperty('--ux-delay', Math.min(batch * 55, 280) + 'ms');
        entry.target.classList.add('ux-in');
        batch++;
        io.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });

    revealTargets.forEach(function (el) { io.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add('ux-in'); });
  }

  // 2. Smooth staggered animation when Skills or Projects filter grids re-render
  ['skillsGrid', 'projectsGrid', 'experienceTimeline'].forEach(function (id) {
    var container = document.getElementById(id);
    if (!container) return;
    new MutationObserver(function () {
      Array.prototype.forEach.call(container.children, function (child, idx) {
        child.classList.remove('ux-reveal', 'ux-pop');
        child.classList.add('ux-in');
        void child.offsetWidth;
        child.style.setProperty('--ux-delay', Math.min(idx * 45, 240) + 'ms');
        child.classList.add('ux-pop');
      });
    }).observe(container, { childList: true });
  });

  // 3. Magnetic button pull & subtle 3D perspective card tilt (desktop fine pointer only)
  if (isFinePointer) {
    var magSelector = '.btn-primary-blue, .btn-secondary-ui';
    document.addEventListener('pointermove', function (e) {
      var btn = e.target.closest(magSelector);
      if (btn) {
        var r = btn.getBoundingClientRect();
        var dx = ((e.clientX - r.left) / r.width - 0.5) * 8;
        var dy = ((e.clientY - r.top) / r.height - 0.5) * 6;
        btn.style.transform = 'translate3d(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px,0)';
        btn._uxMag = true;
      }

      var card = e.target.closest('.ui-card');
      if (card) {
        var b = card.getBoundingClientRect();
        var rx = (((e.clientY - b.top) / b.height) - 0.5) * -5;
        var ry = (((e.clientX - b.left) / b.width) - 0.5) * 5;
        card.classList.add('ux-tilting');
        card.style.transform = 'perspective(900px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translate3d(0,-4px,0)';
      }
    }, { passive: true });

    document.addEventListener('pointerout', function (e) {
      var btn = e.target.closest(magSelector);
      if (btn && btn._uxMag && (!e.relatedTarget || !btn.contains(e.relatedTarget))) {
        btn.style.transform = '';
        btn._uxMag = false;
      }
      var card = e.target.closest('.ui-card');
      if (card && (!e.relatedTarget || !card.contains(e.relatedTarget))) {
        card.classList.remove('ux-tilting');
        card.style.transform = '';
      }
    }, { passive: true });
  }

  // 4. Smooth KPI count-up on initial hero numbers (non-destructive, exact original text preserved)
  var kpis = document.querySelectorAll('#hero .ui-card .text-xl');
  kpis.forEach(function (el) {
    var orig = el.textContent.trim();
    var m = orig.match(/^(\d+(?:\.\d+)?)(.*)$/);
    if (!m) return;
    var target = parseFloat(m[1]);
    var dec = (m[1].split('.')[1] || '').length;
    var suffix = m[2];
    var start = performance.now();
    var dur = 950;
    function tick(now) {
      var p = Math.min((now - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(dec) + suffix;
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = orig;
    }
    requestAnimationFrame(tick);
  });
})();
