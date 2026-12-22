// Effects for the DX Solutions site. The page reads fine without this file.
{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  // Menu on phones
  const bar = $('.bar'), menu = $('.menu');
  const setMenu = (open) => { bar.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
  menu.addEventListener('click', () => setMenu(!bar.classList.contains('open')));
  $$('.bar nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

  // Numbers count up
  const count = (el) => {
    const end = +el.dataset.to, start = performance.now();
    const write = (v) => { el.firstChild.data = Math.round(v).toLocaleString('en-US'); };
    if (still.matches) return write(end);
    const step = (t) => {
      const k = clamp((t - start) / 1500, 0, 1);
      write(end * (1 - (1 - k) ** 3));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  // Appear on scroll
  const seen = new IntersectionObserver((list) => list.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('seen');
    $$('[data-to]', e.target).forEach(count);
    setTimeout(() => e.target.classList.add('done'), 1300);
    seen.unobserve(e.target);
  }), { threshold: 0.15 });
  $$('.show').forEach((el) => seen.observe(el));

  // Highlight the current section in the menu
  const here = new IntersectionObserver((list) => list.forEach((e) => {
    if (e.isIntersecting) $$('.bar nav a').forEach((a) => a.classList.toggle('on', a.hash === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50%' });
  $$('main > [id], #contact').forEach((s) => here.observe(s));

  // Scroll: header, progress bar, picture drift, process line
  const steps = $('.steps'), moves = $$('.move'), progress = $('.progress');
  let queued = false;
  const onScroll = () => {
    queued = false;
    const h = innerHeight, y = scrollY;
    bar.classList.toggle('solid', y > 30);
    progress.style.transform = `scaleX(${y / Math.max(1, document.documentElement.scrollHeight - h)})`;
    if (!still.matches) moves.forEach((m) => {
      const r = m.parentNode.getBoundingClientRect();
      if (r.bottom > 0 && r.top < h) m.style.transform = `translateY(${((r.top + r.height / 2 - h / 2) / h * -5).toFixed(2)}%)`;
    });
    const r = steps.getBoundingClientRect();
    const p = still.matches ? 1 : clamp((h * 0.82 - r.top) / (h * 0.42), 0, 1);
    steps.style.setProperty('--p', p);
    $$('li', steps).forEach((li, i) => li.classList.toggle('lit', p > i / 4 + 0.02));
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  // Project cards tilt and light up under the mouse
  if (matchMedia('(hover: hover)').matches) $$('.card').forEach((c) => {
    c.addEventListener('pointermove', (e) => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--x', x * 100 + '%');
      c.style.setProperty('--y', y * 100 + '%');
      if (still.matches) return;
      c.style.setProperty('--ry', (x - 0.5) * 9 + 'deg');
      c.style.setProperty('--rx', (0.5 - y) * 9 + 'deg');
    });
    c.addEventListener('pointerleave', () => { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
  });

  // Run a canvas only while it is on screen
  const animate = (canvas, draw) => {
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, on = false, id = 0;
    const size = () => {
      const d = Math.min(devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * d; canvas.height = h * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
      draw(ctx, w, h, performance.now(), true);
    };
    const loop = (t) => { draw(ctx, w, h, t, false); id = on && !still.matches ? requestAnimationFrame(loop) : 0; };
    const sizes = new ResizeObserver(size);
    sizes.observe(canvas);
    const visible = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !id) id = requestAnimationFrame(loop); });
    visible.observe(canvas);
    still.addEventListener('change', () => { if (on && !id) id = requestAnimationFrame(loop); });
  };

  // Hero: sparks travel along the magnetic field lines of the motor
  const sparks = Array.from({ length: 90 }, () => ({
    size: 0.07 + Math.random() * 0.14, side: Math.random() < 0.5 ? 1 : -1,
    t: Math.random(), v: 0.05 + Math.random() * 0.09, r: 0.7 + Math.random() * 1.3,
  }));
  let last = 0;
  animate($('.hero-art canvas'), (c, w, h, now) => {
    const dt = Math.min((now - last) / 1000, 0.05); last = now;
    // Where the motor sits in the picture (1376 x 768, "cover", 58% 50%)
    const k = Math.max(w / 1376, h / 768), iw = 1376 * k, ih = 768 * k;
    const ox = (w - iw) * 0.58 + iw * 0.575, oy = (h - ih) * 0.5 + ih * 0.5;
    const at = (s, t) => {
      const a = 0.32 + t * (Math.PI - 0.64), r = s.size * iw * Math.sin(a) ** 2 * 1.15;
      return [ox - Math.cos(a) * (r + iw * 0.075), oy + s.side * Math.sin(a) * r];
    };
    c.clearRect(0, 0, w, h);
    c.lineCap = 'round';
    for (const s of sparks) {
      s.t += Math.max(dt, 0) * s.v * 2.4;
      if (s.t > 1) s.t -= 1;
      const fade = Math.sin(Math.PI * s.t);
      for (let i = 0; i < 7; i++) {
        const a = at(s, Math.max(0, s.t - i * 0.012)), b = at(s, Math.max(0, s.t - (i + 1) * 0.012));
        c.strokeStyle = `rgba(150, 245, 255, ${fade * (1 - i / 7) * 0.95})`;
        c.lineWidth = s.r * (1.9 - i * 0.18);
        c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke();
      }
    }
  });

  // Contact: a moving network of points
  const dots = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), a: (Math.random() - 0.5) * 0.02, b: (Math.random() - 0.5) * 0.02 }));
  let before = 0;
  animate($('.contact > canvas'), (c, w, h, now) => {
    const dt = clamp((now - before) / 1000, 0, 0.05); before = now;
    c.clearRect(0, 0, w, h);
    const reach = Math.min(170, w * 0.28), list = w < 700 ? dots.slice(0, 34) : dots;
    for (const d of list) {
      d.x = (d.x + d.a * dt + 1) % 1; d.y = (d.y + d.b * dt + 1) % 1;
    }
    list.forEach((p, i) => {
      for (const q of list.slice(i + 1)) {
        const dist = Math.hypot((p.x - q.x) * w, (p.y - q.y) * h);
        if (dist > reach) continue;
        c.strokeStyle = `rgba(34, 211, 238, ${(1 - dist / reach) * 0.24})`;
        c.beginPath(); c.moveTo(p.x * w, p.y * h); c.lineTo(q.x * w, q.y * h); c.stroke();
      }
      c.fillStyle = 'rgba(120, 235, 255, .6)';
      c.fillRect(p.x * w - 1.2, p.y * h - 1.2, 2.4, 2.4);
    });
  });
}
