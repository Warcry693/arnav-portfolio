function createGlobalStyles() {
  const style = document.createElement('style');
  style.textContent = `
    .hidden {
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.5s ease;
    }

    #particleCanvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      display: block;
      pointer-events: none;
      z-index: 0;
    }

    #modal-overlay {
      position: fixed;
      inset: 0;
      display: none;
      align-items: center;
      justify-content: center;
      background: rgba(0,0,0,0.85);
      padding: 24px;
      z-index: 2000;
    }

    #modal-overlay.open {
      display: flex;
    }

    .modal-card {
      width: min(560px, 100%);
      background: rgba(10, 10, 20, 0.94);
      border: 1px solid rgba(255,255,255,0.12);
      border-radius: 24px;
      padding: 36px;
      box-shadow: 0 28px 70px rgba(0,0,0,0.35);
      position: relative;
      color: #fff;
    }

    #modal-close {
      position: absolute;
      top: 16px;
      right: 16px;
      background: transparent;
      border: none;
      color: #fff;
      font-size: 1.8rem;
      cursor: pointer;
      line-height: 1;
    }

    #modal-title {
      font-size: 1.5rem;
      margin-bottom: 16px;
      background: linear-gradient(135deg, #00d4ff, #7b2ff7);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    #modal-body {
      font-size: 1rem;
      line-height: 1.8;
      color: #a0a0b0;
    }

    .reveal {
      opacity: 0;
      transform: translateY(40px);
      transition: opacity 0.7s ease, transform 0.7s ease;
    }

    .reveal.visible {
      opacity: 1;
      transform: translateY(0);
    }

    .timeline-item.left {
      opacity: 0;
      transform: translateX(-60px);
      transition: opacity 0.7s ease, transform 0.7s ease;
    }

    .timeline-item.right {
      opacity: 0;
      transform: translateX(60px);
      transition: opacity 0.7s ease, transform 0.7s ease;
    }

    .timeline-item.visible {
      opacity: 1;
      transform: translateX(0);
    }
  `;
  document.head.appendChild(style);
}

function initLoadingScreen() {
  const loading = document.getElementById('loading-screen');
  if (!loading) return;
  setTimeout(() => {
    loading.classList.add('hidden');
  }, 2000);
}

function initParticleBackground() {
  const hero = document.getElementById('hero');
  if (!hero) return;

  let canvas = document.getElementById('particleCanvas');
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.id = 'particleCanvas';
    hero.insertBefore(canvas, hero.firstChild);
  }

  const ctx = canvas.getContext('2d');
  let particles = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    particles = [];
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5),
        vy: (Math.random() - 0.5),
        radius: Math.random() * 2 + 1,
        alpha: Math.random() * 0.6 + 0.2,
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0,212,255,${p.alpha})`;
      ctx.fill();
    });

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          ctx.strokeStyle = `rgba(0,212,255,${1 - dist / 100})`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', resize);
  draw();
}

function initTypingEffect() {
  const el = document.getElementById('typed-text');
  if (!el) return;

  const words = [
    'Business Analyst',
    'Strategy Consultant',
    'Consultant in Making',
    'Singer',
    'Explorer'
  ];

  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const word = words[wordIndex];
    if (!deleting) {
      el.textContent = word.slice(0, charIndex + 1);
      charIndex++;
      if (charIndex === word.length) {
        deleting = true;
        setTimeout(tick, 1500);
        return;
      }
      setTimeout(tick, 100);
    } else {
      el.textContent = word.slice(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(tick, 300);
        return;
      }
      setTimeout(tick, 50);
    }
  }

  tick();
}

function initNavbar() {
  const navbar = document.getElementById('navbar');
  const links = Array.from(document.querySelectorAll('.nav-links a'));
  const sections = Array.from(document.querySelectorAll('section[id]'));

  function update() {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);

    const mid = window.scrollY + window.innerHeight / 2;
    let current = sections.length ? sections[0].id : null;

    sections.forEach(sec => {
      const top = window.scrollY + sec.getBoundingClientRect().top;
      if (mid >= top && mid < top + sec.offsetHeight) current = sec.id;
    });

    links.forEach(link => {
      const href = link.getAttribute('href');
      if (!href) return;
      const id = href.replace('#', '');
      if (id === current) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
}

function initReveal() {
  const elements = Array.from(document.querySelectorAll('.reveal'));

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15 });

  elements.forEach(el => observer.observe(el));
}

function initProgressBars() {
  const fills = Array.from(document.querySelectorAll('.skill-fill[data-width]'));
  if (!fills.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const fill = entry.target;
      const target = parseInt(fill.dataset.width, 10) || 0;
      const start = performance.now();

      function animate(now) {
        const progress = Math.min((now - start) / 1500, 1);
        fill.style.width = (target * progress).toFixed(1) + '%';
        if (progress < 1) requestAnimationFrame(animate);
      }

      requestAnimationFrame(animate);
      observer.unobserve(fill);
    });
  }, { threshold: 0.3 });

  fills.forEach(fill => {
    fill.style.width = '0%';
    observer.observe(fill);
  });
}

function initTimeline() {
  const items = Array.from(document.querySelectorAll('.timeline-item'));

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.2 });

  items.forEach(item => observer.observe(item));
}

function initFlipCards() {
  const cards = Array.from(document.querySelectorAll('.flip-card'));
  if (!cards.length) return;

  document.addEventListener('touchstart', e => {
    const card = e.target.closest('.flip-card');
    cards.forEach(c => { if (c !== card) c.classList.remove('flipped'); });
    if (card) card.classList.toggle('flipped');
  });
}

function initModals() {
  const content = {
    odin: {
      title: 'Odin — The Allfather',
      body: 'He gave up his eye to see the future. He hung on Yggdrasil for nine days to gain wisdom. Odin is the god of sacrifice for knowledge — and to me, he represents the consultant mindset. You give something to gain an edge. Every time.'
    },
    thor: {
      title: 'Thor — The Thunderer',
      body: 'Raw strength guided by duty and purpose. Thor is not just powerful — he shows up. Reliability, protection, commitment. Strength means nothing if it is not in service of something real.'
    },
    loki: {
      title: 'Loki — The Trickster',
      body: 'Every system needs a Loki. Disruption is not always destruction. Sometimes chaos is the only thing that forces a stagnant system to evolve. I respect the trickster.'
    },
    ragnarok: {
      title: 'Ragnarok — The End and Rebirth',
      body: 'The end of the world that makes the next world possible. I think about Ragnarok whenever I see a company or idea that needs to fail before something better can replace it. Destruction as prerequisite for growth.'
    },
    yggdrasil: {
      title: 'Yggdrasil — The World Tree',
      body: 'The world tree connecting every realm. A perfect metaphor for how I think about business ecosystems — nothing exists in isolation. Every decision ripples through the whole system.'
    }
  };

  const overlay = document.getElementById('modal-overlay');
  const titleEl = document.getElementById('modal-title');
  const bodyEl = document.getElementById('modal-body');
  const closeBtn = document.getElementById('modal-close');

  if (!overlay || !titleEl || !bodyEl) return;

  function open(key) {
    const data = content[key];
    if (!data) return;
    titleEl.textContent = data.title;
    bodyEl.textContent = data.body;
    overlay.style.display = 'flex';
    requestAnimationFrame(() => overlay.classList.add('open'));
  }

  function close() {
    overlay.classList.remove('open');
    setTimeout(() => { overlay.style.display = 'none'; }, 300);
  }

  document.querySelectorAll('.norse-card[data-modal]').forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', () => open(card.dataset.modal));
  });

  if (closeBtn) closeBtn.addEventListener('click', close);

  overlay.addEventListener('click', e => {
    if (e.target === overlay) close();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') close();
  });

  overlay.style.display = 'none';
}

function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  btn.style.opacity = '0';
  btn.style.pointerEvents = 'none';
  btn.style.transition = 'opacity 0.3s ease';

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      btn.style.opacity = '1';
      btn.style.pointerEvents = 'auto';
    } else {
      btn.style.opacity = '0';
      btn.style.pointerEvents = 'none';
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function initSmoothAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      e.preventDefault();
      const id = anchor.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  createGlobalStyles();
  initLoadingScreen();
  initParticleBackground();
  initTypingEffect();
  initNavbar();
  initReveal();
  initProgressBars();
  initTimeline();
  initFlipCards();
  initModals();
  initBackToTop();
  initSmoothAnchors();
});