/* Homepage interactions adapted from https://w-r-s.github.io/assets/academic-glass.js. */
(() => {
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const header = document.querySelector('.glass-header');
  const nav = header.querySelector('.glass-nav');
  const indicator = nav.querySelector('.glass-nav-indicator');
  const links = [...nav.querySelectorAll('a')];
  const targets = links.map(link => document.getElementById(link.hash.slice(1)));
  const toggle = header.querySelector('.theme-toggle');
  const progress = document.querySelector('.reading-progress');
  const backToTop = document.getElementById('backToTop');
  const content = document.getElementById('academic-content');

  function themeLabel() {
    const dark = root.dataset.theme === 'dark';
    toggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    toggle.setAttribute('aria-pressed', String(dark));
  }

  themeLabel();
  toggle.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem('academic-theme', root.dataset.theme);
    } catch (_) {
      // The toggle still works without persistent storage.
    }
    themeLabel();
  });

  function select(link) {
    links.forEach(item => {
      if (item === link) item.setAttribute('aria-current', 'location');
      else item.removeAttribute('aria-current');
    });
    const wrapped = links[0].offsetTop !== links[links.length - 1].offsetTop;
    indicator.hidden = wrapped;
    nav.classList.toggle('has-indicator', !wrapped);
    indicator.style.width = link.offsetWidth + 'px';
    indicator.style.transform = 'translateX(' + link.offsetLeft + 'px)';
  }

  let queued = false;
  function update() {
    queued = false;
    const max = root.scrollHeight - innerHeight;
    let active = links[0];
    const clearance = Math.max(104, header.getBoundingClientRect().bottom + 24);
    targets.forEach((target, index) => {
      if (target && target.getBoundingClientRect().top <= clearance + 8) active = links[index];
    });
    if (max > 0 && scrollY >= max - 1) active = links[links.length - 1];
    select(active);
    progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, scrollY / max) : 0) + ')';
    backToTop.classList.toggle('visible', scrollY > 300);
  }

  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  }

  function resize() {
    root.style.setProperty('--nav-clearance', Math.max(104, header.getBoundingClientRect().bottom + 24) + 'px');
    schedule();
  }

  new ResizeObserver(resize).observe(header);
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', resize);
  links.forEach(link => link.addEventListener('click', () => select(link)));
  backToTop.addEventListener('click', () => window.scrollTo(0, 0));
  document.fonts.ready.then(resize);
  resize();
  update();

  const copyEmail = content.querySelector('.portrait-email-copy');
  if (copyEmail) {
    const status = content.querySelector('.portrait-copy-status');
    let statusTimer;
    copyEmail.addEventListener('click', async () => {
      let copied = false;
      try {
        await navigator.clipboard.writeText(copyEmail.dataset.email);
        copied = true;
      } catch (_) {
        // The Clipboard API requires a secure origin.
        const field = document.createElement('textarea');
        field.value = copyEmail.dataset.email;
        field.readOnly = true;
        field.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
        document.body.append(field);
        field.select();
        try {
          copied = document.execCommand('copy');
        } catch (_) {
          // The browser can also block the fallback.
        } finally {
          field.remove();
          copyEmail.focus({ preventScroll: true });
        }
      }
      clearTimeout(statusTimer);
      status.textContent = copied ? 'Email copied' : 'Could not copy email';
      statusTimer = setTimeout(() => { status.textContent = ''; }, 2000);
    });
  }

  for (const surface of document.querySelectorAll('.glass-nav, .theme-toggle, .mountain-cta')) {
    surface.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse' || reduced.matches) return;
      const rect = surface.getBoundingClientRect();
      surface.style.setProperty('--shine-x', (event.clientX - rect.left) + 'px');
      surface.style.setProperty('--shine-y', (event.clientY - rect.top) + 'px');
    });
  }

  const newsItems = [...document.querySelectorAll('#news-items > li')];
  const newsToggle = document.querySelector('.news-toggle');
  const olderNews = newsItems.slice(5);
  let newsExpanded = false;

  function updateNews() {
    olderNews.forEach(item => { item.hidden = !newsExpanded; });
    newsToggle.hidden = olderNews.length === 0;
    newsToggle.textContent = newsExpanded ? 'Show fewer news items' : 'Show ' + olderNews.length + ' more news ' +
      (olderNews.length === 1 ? 'item' : 'items');
    newsToggle.setAttribute('aria-expanded', String(newsExpanded));
    schedule();
  }

  newsToggle.addEventListener('click', () => {
    newsExpanded = !newsExpanded;
    updateNews();
  });
  updateNews();

  content.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || reduced.matches) return;
    const row = event.target.closest('.updates li, .detail-list li, .links-people li, .paper-box');
    if (!row) return;
    const rect = row.getBoundingClientRect();
    row.style.setProperty('--light', (event.clientX - rect.left + 14) + 'px');
    row.style.setProperty('--light-y', (event.clientY - rect.top - 3) + 'px');
  });

  const key = content.querySelector('.paper-key');
  if (!reduced.matches && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return;
      observer.disconnect();
      key.classList.add('show-symbols');
      setTimeout(() => key.classList.remove('show-symbols'), 950);
    }, { threshold: .75 });
    observer.observe(key);
  }

  const dialog = document.getElementById('figure-view');
  const image = dialog.querySelector('img');
  content.querySelectorAll('.zoom-figure').forEach(button => {
    button.addEventListener('click', () => {
      image.src = button.querySelector('img').src;
      image.alt = button.closest('.paper-box').querySelector('.paper-box-text a').textContent;
      dialog.showModal();
      if (!reduced.matches) {
        dialog.animate([{ opacity: .25, transform: 'translateY(5px)' }, { opacity: 1, transform: 'none' }], 230);
      }
    });
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
})();
// The half turn reverses both ribbon edges after one circuit.
(() => {
  const home = document.querySelector('.glass-monogram');
  const canvas = home.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const tau = 2 * Math.PI;
  let phase = 0, speed = 1, target = 1, frame = 0, last = 0;
  function draw() {
    const scale = canvas.width / 48;
    ctx.setTransform(scale,0,0,scale,0,0);
    ctx.clearRect(0,0,48,48);
    ctx.fillStyle = getComputedStyle(home).color;
    const tilt = .15 * Math.sin(phase);
    for (let i = 0; i < 56; i++) {
      const t = tau * i / 56 + phase;
      const x = Math.cos(t), z = Math.sin(t);
      const twist = t / 2 - phase + .4;
      const light = (1 + z) / 2;
      for (let j = -2; j <= 2; j++) {
        const width = j * 1.84;
        const radius = 17.6 + width * Math.cos(twist);
        const px = radius * x;
        const py = radius * z * (x * .91 + tilt) + width * Math.sin(twist);
        ctx.globalAlpha = .32 + light * .68;
        ctx.beginPath();
        ctx.arc(24 + px,24 + py - px * .13,.59 + .18 * light,0,tau);
        ctx.fill();
      }
    }
  }
  function tick(now) {
    frame = 0;
    if (!last || now - last >= 32) {
      speed += (target - speed) * .14;
      phase += Math.min(65, last ? now - last : 0) * .00053 * speed;
      last = now;
      draw();
    }
    frame = requestAnimationFrame(tick);
  }
  function refresh() {
    cancelAnimationFrame(frame);
    last = 0;
    if (document.hidden || !canvas.offsetWidth) return;
    canvas.width = canvas.height = 48 * Math.max(2,Math.ceil(devicePixelRatio));
    draw();
    if (!reduced.matches) frame = requestAnimationFrame(tick);
  }
  home.addEventListener('pointerenter', () => target = 2.6);
  home.addEventListener('pointerleave', () => target = 1);
  reduced.addEventListener('change',refresh);
  document.addEventListener('visibilitychange',refresh);
  new ResizeObserver(refresh).observe(home);
  new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  refresh();
})();
// Keep the native cursor hotspot accurate. Only the decorative ring trails it.
(() => {
  const enabled = matchMedia('(any-hover:hover) and (any-pointer:fine) and (prefers-reduced-motion:no-preference) and (forced-colors:none)');
  const ring = document.createElement('div');
  ring.className = 'pointer-orbit';
  ring.setAttribute('aria-hidden', 'true');
  ring.hidden = true;
  document.body.append(ring);
  const hide = () => { ring.hidden = true; };
  const position = e => e.clientX + 'px ' + e.clientY + 'px';
  document.addEventListener('pointermove', e => {
    if (!enabled.matches || e.pointerType !== 'mouse' || e.buttons) return hide();
    const interactive = e.target.closest('a[href],button:enabled,summary,[role="button"]');
    if (!interactive && e.target.closest('p,blockquote,input,textarea,[contenteditable="true"],.publication-authors')) return hide();
    ring.style.translate = position(e);
    ring.classList.toggle('over-link', !!interactive);
    ring.hidden = false;
  }, {passive:true});
  document.addEventListener('pointerdown', e => {
    if (!enabled.matches || e.pointerType !== 'mouse' || e.button !== 0) return;
    const wave = document.createElement('div');
    wave.className = 'pointer-wave';
    wave.setAttribute('aria-hidden', 'true');
    wave.style.translate = position(e);
    document.body.append(wave);
    setTimeout(() => wave.remove(), 500);
  }, {passive:true});
  document.documentElement.addEventListener('pointerleave', hide);
  document.addEventListener('pointercancel', hide);
  window.addEventListener('blur', hide);
  window.addEventListener('scroll', hide, {passive:true});
  enabled.addEventListener('change', () => {
    hide();
    document.querySelectorAll('.pointer-wave').forEach(wave => wave.remove());
  });
})();

(() => {
  const image = document.querySelector('.mountain-img');
  const directory = 'images/homepage-template/';
  const landscapes = [
    ['background-1440.webp', '50%'],
    ['background-mountain.webp', '50%'],
    ['footer-fjord.webp', '32%'],
    ['footer-dunes.webp', '63%'],
    ['footer-coast.webp', '17%'],
    ['footer-rings.webp', '84%'],
    ['footer-forest.webp', '30%'],
    ['footer-volcano.webp', '86%'],
    ['footer-bamboo.webp', '18%'],
    ['footer-whale.webp', '22%']
  ];
  const storageKey = 'homepage-footer-landscapes';
  let seen = [];

  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved)) seen = saved;
  } catch (_) {
    // Use the full set when storage is unavailable.
  }

  let choices = landscapes.filter(([file]) => !seen.includes(file));
  if (!choices.length) {
    choices = landscapes.filter(([file]) => file !== seen[seen.length - 1]);
    seen = [];
  }
  const [file, focus] = choices[Math.floor(Math.random() * choices.length)];
  image.style.objectPosition = focus + ' center';
  image.src = directory + file;
  try {
    localStorage.setItem(storageKey, JSON.stringify([...seen, file]));
  } catch (_) {
    // The selected landscape still works without storage.
  }
})();
