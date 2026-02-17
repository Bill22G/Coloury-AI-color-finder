

const PERSONA_DATA = {
    artist: {
        id: { title: "Bebaskan Jiwa Senimu", desc: "Temukan palet warna yang ekspresif dan berani untuk karyamu." },
        en: { title: "Unleash Your Art", desc: "Find expressive and bold color palettes for your masterpieces." }
    },
    dev: {
        id: { title: "Bangun UI yang Indah", desc: "Koleksi warna modern dan aksesibel untuk antarmuka pengguna." },
        en: { title: "Build Beautiful UIs", desc: "Modern and accessible color collections for user interfaces." }
    },
    creator: {
        id: { title: "Desain dengan Hati", desc: "Warna-warna estetik untuk konten media sosial dan branding." },
        en: { title: "Design with Soul", desc: "Aesthetic colors for social media content and branding." }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const savedPersona = localStorage.getItem('coloury_persona');

    const path = window.location.pathname;

    const isIndex = path.endsWith('/index.html') ||
        path.endsWith('/') ||
        (path.indexOf('.html') === -1 && path.split('/').pop().indexOf('.') === -1);

    if (!savedPersona && isIndex) {
        showOnboarding();
    } else if (savedPersona) {

        applyPersonaText(savedPersona);
    }
});



function showOnboarding() {

    const overlay = document.createElement('div');
    overlay.className = 'onboarding-overlay';
    overlay.innerHTML = `
        <div class="onboarding-content">
            <h2 class="onboarding-title">Welcome to Coloury</h2>
            <p class="onboarding-desc">Pilih persona kreatifmu untuk memulai pengalaman yang dipersonalisasi.</p>
            
            <div class="persona-grid">
                <!-- Artist -->
                <div class="persona-item p-artist" onclick="selectPersona('artist')">
                    <div class="persona-glow"></div>
                    <svg viewBox="0 0 24 24" class="persona-icon" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M12 19l7-7 3 3-7 7-3-3z"></path>
                        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path>
                        <path d="M2 2l7.586 7.586"></path>
                        <circle cx="11" cy="11" r="2"></circle>
                    </svg>
                    <span class="persona-name">Artist</span>
                    <span class="persona-tagline">Digital & Traditional Art</span>
                </div>
                
                <!-- Developer -->
                <div class="persona-item p-dev" onclick="selectPersona('dev')">
                    <div class="persona-glow"></div>
                    <svg viewBox="0 0 24 24" class="persona-icon" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="16 18 22 12 16 6"></polyline>
                        <polyline points="8 6 2 12 8 18"></polyline>
                    </svg>
                    <span class="persona-name">Developer</span>
                    <span class="persona-tagline">UI/UX & Web Design</span>
                </div>
                
                <!-- Creator -->
                <div class="persona-item p-creator" onclick="selectPersona('creator')">
                    <div class="persona-glow"></div>
                    <svg viewBox="0 0 24 24" class="persona-icon" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                    </svg>
                    <span class="persona-name">Creator</span>
                    <span class="persona-tagline">Content & Branding</span>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(overlay);

    requestAnimationFrame(() => {
        overlay.classList.add('active');
    });
}

window.selectPersona = function (persona) {
    localStorage.setItem('coloury_persona', persona);

    const overlay = document.querySelector('.onboarding-overlay');
    if (overlay) {
        overlay.style.opacity = '0';
        setTimeout(() => overlay.remove(), 500);
    }

    applyPersonaText(persona);

    const msgs = { artist: "Mode Seniman diaktifkan!", dev: "Mode Developer diaktifkan!", creator: "Mode Kreator diaktifkan!" };
    showToast(msgs[persona] || "Persona dipilih!");
};

window.applyPersonaText = function (persona) {
    if (!PERSONA_DATA[persona]) return;

    const lang = localStorage.getItem('coloury_lang') || 'id';
    const data = PERSONA_DATA[persona][lang];

    const titleEl = document.querySelector('.hero-title');
    const descEl = document.querySelector('.hero-desc');

    if (titleEl) {
        titleEl.textContent = data.title;
        titleEl.setAttribute('data-i18n-custom', `persona_${persona}_title`);
    }
    if (descEl) {
        descEl.textContent = data.desc;
        descEl.setAttribute('data-i18n-custom', `persona_${persona}_desc`);
    }
};

const originalSetLanguage = window.setLanguage;

const langObserver = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'lang') {
            const persona = localStorage.getItem('coloury_persona');
            if (persona) applyPersonaText(persona);
        }
    });
});

langObserver.observe(document.documentElement, { attributes: true });

