/* ==========================================
   RAMADAN KAREEM - Interactive Script
   For Jidda 🌙
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
    createStars();
    setupScrollReveal();
    setupModal();
    setupParticles();
});

/* === Generate Twinkling Stars === */
function createStars() {
    const container = document.getElementById('starsContainer');
    const starCount = window.innerWidth < 768 ? 80 : 160;

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');

        const size = Math.random() * 2.5 + 0.5;
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const duration = Math.random() * 4 + 2;
        const delay = Math.random() * 5;
        const minOpacity = Math.random() * 0.2 + 0.1;
        const maxOpacity = Math.random() * 0.5 + 0.4;

        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.left = `${x}%`;
        star.style.top = `${y}%`;
        star.style.setProperty('--twinkle-duration', `${duration}s`);
        star.style.setProperty('--twinkle-delay', `${delay}s`);
        star.style.setProperty('--star-min-opacity', minOpacity);
        star.style.setProperty('--star-max-opacity', maxOpacity);

        // Some stars have a warm golden tint
        if (Math.random() > 0.7) {
            star.style.background = 'rgba(240, 214, 138, 0.9)';
        }

        container.appendChild(star);
    }
}

/* === Scroll Reveal Animation === */
function setupScrollReveal() {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe glass cards
    document.querySelectorAll('.glass-card').forEach(card => {
        observer.observe(card);
    });

    // Observe section headers
    document.querySelectorAll('.section-header').forEach(header => {
        observer.observe(header);
    });
}

/* === Modal Interaction === */
function setupModal() {
    const btn = document.getElementById('blessingBtn');
    const overlay = document.getElementById('modalOverlay');
    const closeBtn = document.getElementById('modalClose');

    btn.addEventListener('click', () => {
        overlay.classList.add('active');
        createParticleBurst(btn);
    });

    closeBtn.addEventListener('click', () => {
        overlay.classList.remove('active');
    });

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.classList.remove('active');
        }
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            overlay.classList.remove('active');
        }
    });
}

/* === Particle Burst Effect === */
function setupParticles() {
    // Pre-warm — nothing needed here, just keeping the function
}

function createParticleBurst(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const colors = ['#d4a843', '#f0d68a', '#b8860b', '#fff', '#ffd700'];

    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');

        const size = Math.random() * 6 + 3;
        const angle = (Math.PI * 2 * i) / 20;
        const distance = Math.random() * 80 + 40;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;

        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${centerX}px`;
        particle.style.top = `${centerY}px`;
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.setProperty('--tx', `${tx}px`);
        particle.style.setProperty('--ty', `${ty}px`);

        document.body.appendChild(particle);

        setTimeout(() => {
            particle.remove();
        }, 800);
    }
}
