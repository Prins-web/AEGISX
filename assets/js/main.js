// ============================================================
// AEGISX — Ultra-Premium Interactions v2.0
// Neurotex Labs | 2026
// ============================================================

console.log('%c NEUROTEX LABS ', 'background: linear-gradient(90deg, #00e5ff, #8b5cf6); color: #030711; font-weight: bold; padding: 6px 14px; border-radius: 4px; font-size: 12px;');
console.log('%c AEGIS-X System Online ', 'color: #00e5ff; font-size: 10px;');

// ---------- Page Loader ----------
window.addEventListener('load', () => {
  const loader = document.querySelector('.page-loader');
  if (loader) {
    setTimeout(() => {
      loader.classList.add('loaded');
    }, 600);
  }
});

// ---------- Scroll Progress Bar ----------
const scrollProgress = document.querySelector('.scroll-progress');
if (scrollProgress) {
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    scrollProgress.style.width = progress + '%';
  }, { passive: true });
}

// ---------- Scroll Reveal ----------
const revealElements = document.querySelectorAll('.reveal, .stagger-children');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.06,
  rootMargin: '0px 0px -30px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// ---------- Navbar Active Page Highlight ----------
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('nav a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage) {
    link.classList.add('active');
  }
});

// ---------- Mobile Nav Toggle ----------
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('nav');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    navToggle.classList.toggle('open');
  });

  // Close menu on link click
  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle.classList.remove('open');
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
      navMenu.classList.remove('open');
      navToggle.classList.remove('open');
    }
  });
}

// ---------- Enhanced Button Interactions ----------
document.querySelectorAll('.btn').forEach(btn => {
  // Ripple effect on click
  btn.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);

    ripple.style.cssText = `
      position: absolute;
      border-radius: 50%;
      background: rgba(255,255,255,0.2);
      width: ${size}px;
      height: ${size}px;
      left: ${e.clientX - rect.left - size / 2}px;
      top: ${e.clientY - rect.top - size / 2}px;
      transform: scale(0);
      animation: ripple-effect 0.6s ease-out forwards;
      pointer-events: none;
    `;

    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });

  // Press feedback
  btn.addEventListener('mousedown', () => {
    btn.style.transform = 'translateY(0) scale(0.97)';
  });
  btn.addEventListener('mouseup', () => {
    btn.style.transform = '';
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
  });
});

// Inject ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes ripple-effect {
    to { transform: scale(2.5); opacity: 0; }
  }
`;
document.head.appendChild(rippleStyle);

// ---------- Header Scroll Effect ----------
const header = document.querySelector('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;

  if (scrollTop > 60) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  lastScroll = scrollTop;
}, { passive: true });

// ---------- Animated Progress Bars ----------
const progressBars = document.querySelectorAll('.progress-bar');

const progressObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const targetWidth = entry.target.getAttribute('data-width');
      entry.target.style.width = targetWidth + '%';
    }
  });
}, { threshold: 0.3 });

progressBars.forEach(bar => {
  bar.style.width = '0%';
  progressObserver.observe(bar);
});

// ---------- Counter Animation ----------
const counters = document.querySelectorAll('[data-count]');

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const target = parseInt(entry.target.getAttribute('data-count'));
      const suffix = entry.target.getAttribute('data-suffix') || '';
      const prefix = entry.target.getAttribute('data-prefix') || '';
      const duration = 2200;
      const startTime = performance.now();

      const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

      const updateCounter = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easedProgress = easeOutQuart(progress);
        const current = Math.floor(target * easedProgress);

        entry.target.textContent = prefix + current + suffix;

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          entry.target.textContent = prefix + target + suffix;
        }
      };

      requestAnimationFrame(updateCounter);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

counters.forEach(counter => counterObserver.observe(counter));

// ---------- Typing Effect ----------
function typeWriter(element, text, speed = 40) {
  let i = 0;
  element.textContent = '';

  function type() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }

  type();
}

const heroTyping = document.querySelector('.hero-typing');
if (heroTyping) {
  const text = heroTyping.getAttribute('data-text');
  const typingObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        typeWriter(entry.target, text, 30);
        typingObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  typingObserver.observe(heroTyping);
}

// ---------- Magnetic Button Effect ----------
document.querySelectorAll('.btn-primary').forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
  });

  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
    btn.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
    setTimeout(() => { btn.style.transition = ''; }, 400);
  });
});

// ---------- Card Tilt Effect ----------
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    card.style.transform = `translateY(-8px) perspective(600px) rotateX(${y * -4}deg) rotateY(${x * 4}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
    setTimeout(() => { card.style.transition = ''; }, 500);
  });
});

// ---------- Floating Particles ----------
const particleCanvas = document.getElementById('particles-canvas') || (() => {
  const canvas = document.createElement('canvas');
  canvas.id = 'particles-canvas';
  canvas.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:0;opacity:0.4;';
  document.body.prepend(canvas);
  return canvas;
})();

const ctx = particleCanvas.getContext('2d');
const particles = [];
const floatingParticles = [];

function resizeCanvas() {
  particleCanvas.width = window.innerWidth;
  particleCanvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Initialize floating particles
for (let i = 0; i < 50; i++) {
  floatingParticles.push({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    size: Math.random() * 1.5 + 0.3,
    speedX: (Math.random() - 0.5) * 0.3,
    speedY: (Math.random() - 0.5) * 0.3,
    alpha: Math.random() * 0.5 + 0.1,
    pulse: Math.random() * Math.PI * 2,
    color: Math.random() > 0.7 ? '139, 92, 246' : '0, 229, 255'
  });
}

let mouseX = -200, mouseY = -200;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  // Cursor trail particles
  if (Math.random() > 0.7) {
    particles.push({
      x: mouseX,
      y: mouseY,
      size: Math.random() * 2 + 0.3,
      alpha: 0.8,
      vx: (Math.random() - 0.5) * 0.8,
      vy: (Math.random() - 0.5) * 0.8,
    });
  }
});

function animateParticles() {
  ctx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);

  // Draw floating particles
  for (const p of floatingParticles) {
    p.x += p.speedX;
    p.y += p.speedY;
    p.pulse += 0.02;

    // Wrap around
    if (p.x < 0) p.x = particleCanvas.width;
    if (p.x > particleCanvas.width) p.x = 0;
    if (p.y < 0) p.y = particleCanvas.height;
    if (p.y > particleCanvas.height) p.y = 0;

    const pulseAlpha = p.alpha * (0.5 + 0.5 * Math.sin(p.pulse));

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${p.color}, ${pulseAlpha})`;
    ctx.fill();

    // Draw connections
    for (const p2 of floatingParticles) {
      const dx = p.x - p2.x;
      const dy = p.y - p2.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120 && dist > 0) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = `rgba(0, 229, 255, ${0.03 * (1 - dist / 120)})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }

    // Mouse interaction
    const dxM = p.x - mouseX;
    const dyM = p.y - mouseY;
    const distM = Math.sqrt(dxM * dxM + dyM * dyM);
    if (distM < 150) {
      const force = (150 - distM) / 150;
      p.x += (dxM / distM) * force * 0.8;
      p.y += (dyM / distM) * force * 0.8;
    }
  }

  // Draw cursor trail particles
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.alpha -= 0.018;
    p.x += p.vx;
    p.y += p.vy;

    if (p.alpha <= 0) {
      particles.splice(i, 1);
      continue;
    }

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(0, 229, 255, ${p.alpha})`;
    ctx.fill();
  }

  // Cap particles
  if (particles.length > 50) {
    particles.splice(0, particles.length - 50);
  }

  requestAnimationFrame(animateParticles);
}

animateParticles();

// ---------- Smooth Parallax on Scroll ----------
const heroSection = document.querySelector('.section-hero');
if (heroSection) {
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
      const heroContent = heroSection.querySelector('h1');
      if (heroContent) {
        heroContent.style.transform = `translateY(${scrolled * 0.15}px)`;
        heroContent.style.opacity = 1 - scrolled * 0.002;
      }
    }
  }, { passive: true });
}

// ---------- Intersection Observer for Status Cards ----------
const statusCards = document.querySelectorAll('.status-card');
statusCards.forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.borderColor = 'rgba(0, 229, 255, 0.15)';
    this.style.boxShadow = '0 0 30px rgba(0, 229, 255, 0.06)';
  });
  card.addEventListener('mouseleave', function() {
    this.style.borderColor = '';
    this.style.boxShadow = '';
  });
});

// ---------- Logo Click -> Home ----------
const logo = document.querySelector('.logo');
if (logo) {
  logo.addEventListener('click', () => {
    window.location.href = 'index.html';
  });
}

// ---------- Keyboard Navigation ----------
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (navMenu && navMenu.classList.contains('open')) {
      navMenu.classList.remove('open');
      navToggle.classList.remove('open');
    }
  }
});