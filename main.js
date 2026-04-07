// ============================================================
// RapidSMT Landing — Interactions
// ============================================================

// ---------- Mobile Nav Toggle ----------
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');

navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
});

// Close mobile nav when a link is clicked
navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinks.classList.remove('open');
    });
});

// ---------- Smooth Scroll ----------
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
        const id = anchor.getAttribute('href');
        if (id === '#') return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

// ---------- Scroll-Triggered Animations (Intersection Observer) ----------
const animatedEls = document.querySelectorAll('.animate-in');

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // only animate once
            }
        });
    },
    {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px',
    }
);

animatedEls.forEach((el) => observer.observe(el));

// ---------- FAQ Accordion ----------
document.querySelectorAll('.accordion__trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
        const isExpanded = trigger.getAttribute('aria-expanded') === 'true';

        // Collapse all others
        document.querySelectorAll('.accordion__trigger').forEach((other) => {
            other.setAttribute('aria-expanded', 'false');
        });

        // Toggle current
        if (!isExpanded) {
            trigger.setAttribute('aria-expanded', 'true');
        }
    });
});

// ---------- Navbar Background on Scroll ----------
const nav = document.getElementById('nav');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;

    if (currentScroll > 60) {
        nav.style.background = 'rgba(10, 10, 10, 0.92)';
    } else {
        nav.style.background = 'rgba(10, 10, 10, 0.7)';
    }

    lastScroll = currentScroll;
}, { passive: true });
// ============================================================
// HERO CYCLING TAGLINE (matching auth login pattern)
// ============================================================

const heroCyclingText = document.getElementById('hero-cycling-text');

if (heroCyclingText) {
    const phrases = ['On Your Desktop.', 'With AI Vision.', 'In Minutes.', 'Track Every Part.'];
    let phraseIndex = 0;

    setInterval(() => {
        // Fade out
        heroCyclingText.classList.add('fading');

        setTimeout(() => {
            // Swap text
            phraseIndex = (phraseIndex + 1) % phrases.length;
            heroCyclingText.textContent = phrases[phraseIndex];

            // Fade in
            heroCyclingText.classList.remove('fading');
        }, 400);
    }, 3000);
}

// ============================================================
// APP WIDGET — all animations handled via CSS @keyframes
// (pcbScan, nozzlePulse, compBlink, activeRowPulse, ledPulse)
// ============================================================
