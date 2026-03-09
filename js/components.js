/**
 * Shared UI Components - Header, Footer, and utilities
 * Injected into all public pages via JS
 */

// SVG Icons used across the site
const Icons = {
    search: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="7" cy="7" r="5.5" stroke="currentColor" stroke-width="1.5"/><path d="M11 11L14 14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
    arrow: '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 7H13M13 7L7 1M13 7L7 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    location: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 1C5.24 1 3 3.24 3 6C3 9.75 8 15 8 15S13 9.75 13 6C13 3.24 10.76 1 8 1ZM8 7.5C7.17 7.5 6.5 6.83 6.5 6S7.17 4.5 8 4.5S9.5 5.17 9.5 6S8.83 7.5 8 7.5Z" fill="currentColor"/></svg>',
    star: '<svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M7 1L8.76 4.94L13 5.52L9.88 8.26L10.76 13L7 10.77L3.24 13L4.12 8.26L1 5.52L5.24 4.94L7 1Z"/></svg>',
    globe: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.5"/><path d="M1.5 8H14.5M8 1.5C9.5 3.5 10 5.5 10 8S9.5 12.5 8 14.5M8 1.5C6.5 3.5 6 5.5 6 8S6.5 12.5 8 14.5" stroke="currentColor" stroke-width="1.5"/></svg>',
    mail: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="1.5" y="3" width="13" height="10" rx="1.5" stroke="currentColor" stroke-width="1.5"/><path d="M1.5 4.5L8 9L14.5 4.5" stroke="currentColor" stroke-width="1.5"/></svg>',
    phone: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3.5 1.5H6L7.5 5L5.75 6.25C6.5 7.75 8.25 9.5 9.75 10.25L11 8.5L14.5 10V12.5C14.5 13.33 13.83 14 13 14C7 14 2 9 2 3C2 2.17 2.67 1.5 3.5 1.5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
    instagram: '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="1.5" y="1.5" width="15" height="15" rx="4" stroke="currentColor" stroke-width="1.5"/><circle cx="9" cy="9" r="3.5" stroke="currentColor" stroke-width="1.5"/><circle cx="13" cy="5" r="1" fill="currentColor"/></svg>',
    linkedin: '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="1.5" y="1.5" width="15" height="15" rx="2" stroke="currentColor" stroke-width="1.5"/><path d="M5.5 7.5V12.5M5.5 5V5.01M8 12.5V9.5C8 8.5 8.5 7.5 10 7.5S11.5 8.5 11.5 9.5V12.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
    close: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 4L12 12M12 4L4 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
    chevronDown: '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    check: '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 7L6 10L11 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};

/**
 * Get current page name from URL
 */
function getCurrentPage() {
    const path = window.location.pathname;
    const page = path.split('/').pop().replace('.html', '') || 'index';
    return page;
}

/**
 * Render the site header
 */
function renderHeader() {
    const currentPage = getCurrentPage();
    const header = document.createElement('header');
    header.className = 'header';
    header.id = 'site-header';

    header.innerHTML = `
        <div class="container">
            <div class="header__inner">
                <a href="index.html" class="header__logo">
                    agenciasde<span>branding</span>
                </a>
                <nav class="header__nav" id="main-nav">
                    <a href="directorio.html" class="header__link ${currentPage === 'directorio' ? 'active' : ''}">Directorio</a>
                    <a href="blog.html" class="header__link ${currentPage === 'blog' || currentPage === 'post' ? 'active' : ''}">Blog</a>
                    <a href="contacto.html" class="header__link ${currentPage === 'contacto' ? 'active' : ''}">Contacto</a>
                </nav>
                <div class="header__actions">
                    <a href="login.html" class="btn btn--outline btn--sm" id="header-auth-btn">Iniciar sesión</a>
                    <a href="directorio.html" class="btn btn--primary btn--sm">Explorar agencias</a>
                </div>
                <button class="header__toggle" id="menu-toggle" aria-label="Menú">
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </div>
    `;

    document.body.prepend(header);

    // Mobile menu toggle
    const toggle = document.getElementById('menu-toggle');
    const nav = document.getElementById('main-nav');
    toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        nav.classList.toggle('open');
    });

    // Header scroll effect
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 10);
    });

    // Update auth button based on session
    updateAuthButton();
}

/**
 * Update the header auth button based on login status
 */
function updateAuthButton() {
    const btn = document.getElementById('header-auth-btn');
    if (!btn) return;

    // Check if Supabase is available and user is logged in
    if (typeof window.supabaseClient !== 'undefined') {
        window.supabaseClient.auth.getSession().then(({ data: { session } }) => {
            if (session) {
                btn.textContent = 'Mi cuenta';
                btn.href = 'panel/index.html';
            }
        });
    }
}

/**
 * Render the site footer
 */
function renderFooter() {
    const footer = document.createElement('footer');
    footer.className = 'footer';

    const currentYear = new Date().getFullYear();

    footer.innerHTML = `
        <div class="container">
            <div class="footer__grid">
                <div>
                    <div class="footer__brand">agenciasde<span>branding</span></div>
                    <p class="footer__desc">
                        El directorio más completo de agencias de branding en México.
                        Encuentra la agencia perfecta para tu proyecto.
                    </p>
                </div>
                <div>
                    <h4 class="footer__heading">Directorio</h4>
                    <nav class="footer__links">
                        <a href="directorio.html" class="footer__link">Todas las agencias</a>
                        <a href="directorio.html?specialty=branding" class="footer__link">Branding</a>
                        <a href="directorio.html?specialty=packaging" class="footer__link">Packaging</a>
                        <a href="directorio.html?specialty=digital" class="footer__link">Digital</a>
                        <a href="directorio.html?specialty=naming" class="footer__link">Naming</a>
                    </nav>
                </div>
                <div>
                    <h4 class="footer__heading">Ciudades</h4>
                    <nav class="footer__links">
                        <a href="directorio.html?city=CDMX" class="footer__link">Ciudad de México</a>
                        <a href="directorio.html?city=Guadalajara" class="footer__link">Guadalajara</a>
                        <a href="directorio.html?city=Monterrey" class="footer__link">Monterrey</a>
                        <a href="directorio.html?city=Puebla" class="footer__link">Puebla</a>
                        <a href="directorio.html?city=Queretaro" class="footer__link">Querétaro</a>
                    </nav>
                </div>
                <div>
                    <h4 class="footer__heading">Recursos</h4>
                    <nav class="footer__links">
                        <a href="blog.html" class="footer__link">Blog</a>
                        <a href="contacto.html" class="footer__link">Contacto</a>
                        <a href="login.html" class="footer__link">Registra tu agencia</a>
                    </nav>
                </div>
            </div>
            <div class="footer__bottom">
                <span>&copy; ${currentYear} agenciasdebranding.com — Todos los derechos reservados</span>
                <div class="footer__social">
                    <a href="#" aria-label="Instagram">${Icons.instagram}</a>
                    <a href="#" aria-label="LinkedIn">${Icons.linkedin}</a>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(footer);
}

/**
 * Toast notification system
 */
const Toast = {
    container: null,

    init() {
        this.container = document.createElement('div');
        this.container.className = 'toast-container';
        document.body.appendChild(this.container);
    },

    show(message, type = 'default') {
        if (!this.container) this.init();

        const toast = document.createElement('div');
        toast.className = `toast toast--${type}`;
        toast.textContent = message;
        this.container.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(10px)';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    },

    success(msg) { this.show(msg, 'success'); },
    error(msg) { this.show(msg, 'error'); },
};

/**
 * Intersection Observer for fade-in animations
 */
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

/**
 * Generate slug from text
 */
function slugify(text) {
    return text
        .toString()
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
}

/**
 * Format date to Spanish
 */
function formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString('es-MX', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

/**
 * Get query parameter value
 */
function getParam(name) {
    return new URLSearchParams(window.location.search).get(name);
}

/**
 * Budget range labels
 */
const BUDGET_LABELS = {
    bajo: 'Menos de $50,000 MXN',
    medio: '$50,000 - $200,000 MXN',
    alto: '$200,000 - $500,000 MXN',
    premium: 'Más de $500,000 MXN',
};

/**
 * Specialty labels
 */
const SPECIALTIES = [
    'Branding',
    'Packaging',
    'Naming',
    'Diseño digital',
    'Identidad corporativa',
    'Estrategia de marca',
    'Diseño editorial',
    'Señalética',
    'Ilustración',
    'Motion graphics',
];

/**
 * Mexican states
 */
const STATES = [
    'Aguascalientes', 'Baja California', 'Baja California Sur', 'Campeche',
    'Chiapas', 'Chihuahua', 'Ciudad de México', 'Coahuila', 'Colima',
    'Durango', 'Estado de México', 'Guanajuato', 'Guerrero', 'Hidalgo',
    'Jalisco', 'Michoacán', 'Morelos', 'Nayarit', 'Nuevo León', 'Oaxaca',
    'Puebla', 'Querétaro', 'Quintana Roo', 'San Luis Potosí', 'Sinaloa',
    'Sonora', 'Tabasco', 'Tamaulipas', 'Tlaxcala', 'Veracruz', 'Yucatán',
    'Zacatecas'
];

/**
 * Initialize common components on page load
 */
document.addEventListener('DOMContentLoaded', () => {
    // Only render header/footer on public pages (not admin/panel)
    const path = window.location.pathname;
    const isAdmin = path.includes('/admin/');
    const isPanel = path.includes('/panel/');

    if (!isAdmin && !isPanel) {
        renderHeader();
        renderFooter();
    }

    // Activate scroll animations
    initScrollAnimations();
});
