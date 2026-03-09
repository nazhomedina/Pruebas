/**
 * Directory page - agency listing with filters, search, and pagination
 */

const ITEMS_PER_PAGE = 20;
let currentPage = 1;
let totalPages = 1;
let activeFilters = {
    q: '',
    state: '',
    specialty: '',
    budget: '',
    sort: 'relevance',
};

// Demo data for when Supabase is not connected
const DEMO_AGENCIES = [
    { name: 'Studio Marca', slug: 'studio-marca', city: 'Ciudad de México', state: 'Ciudad de México', specialties: ['Branding', 'Packaging', 'Identidad corporativa'], short_description: 'Estudio creativo especializado en construcción de marcas con identidad única y memorable para empresas mexicanas.', budget_range: 'alto', is_featured: true, featured_tier: 'premium' },
    { name: 'Creativa MX', slug: 'creativa-mx', city: 'Guadalajara', state: 'Jalisco', specialties: ['Diseño digital', 'Naming', 'Estrategia de marca'], short_description: 'Agencia boutique de branding digital que transforma ideas en experiencias de marca excepcionales.', budget_range: 'alto', is_featured: true, featured_tier: 'elite' },
    { name: 'BrandLab', slug: 'brandlab', city: 'Monterrey', state: 'Nuevo León', specialties: ['Estrategia de marca', 'Identidad corporativa'], short_description: 'Laboratorio de marcas que combina estrategia y diseño para crear identidades corporativas poderosas.', budget_range: 'premium', is_featured: false },
    { name: 'Pixel & Co', slug: 'pixel-and-co', city: 'Puebla', state: 'Puebla', specialties: ['Branding', 'Diseño editorial'], short_description: 'Diseño editorial y branding con enfoque artístico y contemporáneo para marcas con visión.', budget_range: 'medio', is_featured: false },
    { name: 'Nómada Brand', slug: 'nomada-brand', city: 'Querétaro', state: 'Querétaro', specialties: ['Packaging', 'Ilustración'], short_description: 'Especialistas en packaging artesanal e ilustración para marcas de consumo mexicanas.', budget_range: 'medio', is_featured: true, featured_tier: 'basico' },
    { name: 'Fusión Creativa', slug: 'fusion-creativa', city: 'Ciudad de México', state: 'Ciudad de México', specialties: ['Motion graphics', 'Diseño digital'], short_description: 'Agencia creativa multidisciplinaria enfocada en motion graphics y experiencias digitales innovadoras.', budget_range: 'alto', is_featured: false },
    { name: 'Raíz Estudio', slug: 'raiz-estudio', city: 'Oaxaca', state: 'Oaxaca', specialties: ['Branding', 'Packaging', 'Ilustración'], short_description: 'Estudio de diseño con raíces en la cultura mexicana, creando marcas con identidad auténtica.', budget_range: 'bajo', is_featured: false },
    { name: 'Código Visual', slug: 'codigo-visual', city: 'Monterrey', state: 'Nuevo León', specialties: ['Diseño digital', 'Identidad corporativa', 'Señalética'], short_description: 'Agencia de diseño integral que conecta marcas con sus audiencias a través de experiencias visuales.', budget_range: 'alto', is_featured: false },
    { name: 'Marca Viva', slug: 'marca-viva', city: 'Guadalajara', state: 'Jalisco', specialties: ['Naming', 'Estrategia de marca', 'Branding'], short_description: 'Consultora de branding estratégico enfocada en dar vida a marcas con propósito.', budget_range: 'premium', is_featured: false },
    { name: 'Tinta Studio', slug: 'tinta-studio', city: 'Mérida', state: 'Yucatán', specialties: ['Branding', 'Diseño editorial', 'Packaging'], short_description: 'Estudio de diseño gráfico y branding con un enfoque fresco y contemporáneo desde el sureste.', budget_range: 'bajo', is_featured: false },
    { name: 'Forma & Fondo', slug: 'forma-y-fondo', city: 'Ciudad de México', state: 'Ciudad de México', specialties: ['Identidad corporativa', 'Señalética', 'Diseño editorial'], short_description: 'Firma de diseño que equilibra forma y función para crear sistemas de identidad duraderos.', budget_range: 'premium', is_featured: true, featured_tier: 'premium' },
    { name: 'Punto Creativo', slug: 'punto-creativo', city: 'León', state: 'Guanajuato', specialties: ['Packaging', 'Branding'], short_description: 'Especialistas en diseño de empaque y branding para la industria del calzado y moda.', budget_range: 'medio', is_featured: false },
];

/**
 * Initialize directory page
 */
function initDirectory() {
    // Read URL params
    activeFilters.q = getParam('q') || '';
    activeFilters.state = getParam('state') || '';
    activeFilters.specialty = getParam('specialty') || '';
    activeFilters.budget = getParam('budget') || '';

    // Populate filter inputs
    const searchInput = document.getElementById('dir-search');
    if (searchInput && activeFilters.q) searchInput.value = activeFilters.q;

    renderFilters();
    loadAgencies();
    bindFilterEvents();
}

/**
 * Render filter sidebar options
 */
function renderFilters() {
    // State filter
    const stateContainer = document.getElementById('filter-states');
    if (stateContainer) {
        stateContainer.innerHTML = STATES.map(state => `
            <label class="filters__option">
                <input type="radio" name="state" value="${state}" ${activeFilters.state === state ? 'checked' : ''}>
                ${state}
            </label>
        `).join('');
    }

    // Specialty filter
    const specContainer = document.getElementById('filter-specialties');
    if (specContainer) {
        specContainer.innerHTML = SPECIALTIES.map(spec => `
            <label class="filters__option">
                <input type="checkbox" name="specialty" value="${spec}" ${activeFilters.specialty === spec ? 'checked' : ''}>
                ${spec}
            </label>
        `).join('');
    }

    // Budget filter
    const budgetContainer = document.getElementById('filter-budget');
    if (budgetContainer) {
        budgetContainer.innerHTML = Object.entries(BUDGET_LABELS).map(([key, label]) => `
            <label class="filters__option">
                <input type="radio" name="budget" value="${key}" ${activeFilters.budget === key ? 'checked' : ''}>
                ${label}
            </label>
        `).join('');
    }
}

/**
 * Bind filter event handlers
 */
function bindFilterEvents() {
    // Search input
    const searchInput = document.getElementById('dir-search');
    if (searchInput) {
        let timeout;
        searchInput.addEventListener('input', (e) => {
            clearTimeout(timeout);
            timeout = setTimeout(() => {
                activeFilters.q = e.target.value;
                currentPage = 1;
                loadAgencies();
            }, 300);
        });
    }

    // State radio buttons
    document.querySelectorAll('input[name="state"]').forEach(input => {
        input.addEventListener('change', (e) => {
            activeFilters.state = e.target.value;
            currentPage = 1;
            loadAgencies();
            updateURL();
        });
    });

    // Specialty checkboxes
    document.querySelectorAll('input[name="specialty"]').forEach(input => {
        input.addEventListener('change', (e) => {
            activeFilters.specialty = e.target.checked ? e.target.value : '';
            currentPage = 1;
            loadAgencies();
            updateURL();
        });
    });

    // Budget radio buttons
    document.querySelectorAll('input[name="budget"]').forEach(input => {
        input.addEventListener('change', (e) => {
            activeFilters.budget = e.target.value;
            currentPage = 1;
            loadAgencies();
            updateURL();
        });
    });

    // Sort select
    const sortSelect = document.getElementById('dir-sort');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            activeFilters.sort = e.target.value;
            loadAgencies();
        });
    }

    // Clear filters
    const clearBtn = document.getElementById('clear-filters');
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            activeFilters = { q: '', state: '', specialty: '', budget: '', sort: 'relevance' };
            const searchInput = document.getElementById('dir-search');
            if (searchInput) searchInput.value = '';
            document.querySelectorAll('.filters input[type="radio"], .filters input[type="checkbox"]').forEach(i => i.checked = false);
            currentPage = 1;
            loadAgencies();
            updateURL();
        });
    }
}

/**
 * Load agencies from Supabase or demo data
 */
async function loadAgencies() {
    const container = document.getElementById('agencies-grid');
    const countEl = document.getElementById('agencies-count');
    if (!container) return;

    // Show loading
    container.innerHTML = Array(6).fill('<div class="skeleton" style="height: 320px;"></div>').join('');

    try {
        if (typeof window.supabaseClient === 'undefined') {
            const filtered = filterDemoAgencies();
            renderAgencies(container, countEl, filtered);
            return;
        }

        let query = window.supabaseClient
            .from('agencies')
            .select('*', { count: 'exact' })
            .eq('status', 'active');

        if (activeFilters.q) {
            query = query.or(`name.ilike.%${activeFilters.q}%,short_description.ilike.%${activeFilters.q}%`);
        }
        if (activeFilters.state) {
            query = query.eq('state', activeFilters.state);
        }
        if (activeFilters.specialty) {
            query = query.contains('specialties', [activeFilters.specialty]);
        }
        if (activeFilters.budget) {
            query = query.eq('budget_range', activeFilters.budget);
        }

        // Sorting
        if (activeFilters.sort === 'name') {
            query = query.order('name');
        } else if (activeFilters.sort === 'recent') {
            query = query.order('created_at', { ascending: false });
        } else {
            // Relevance: featured first
            query = query.order('is_featured', { ascending: false }).order('name');
        }

        // Pagination
        const from = (currentPage - 1) * ITEMS_PER_PAGE;
        query = query.range(from, from + ITEMS_PER_PAGE - 1);

        const { data, count, error } = await query;

        if (error) {
            const filtered = filterDemoAgencies();
            renderAgencies(container, countEl, filtered);
            return;
        }

        totalPages = Math.ceil((count || 0) / ITEMS_PER_PAGE);
        renderAgencies(container, countEl, data || [], count);
    } catch (e) {
        const filtered = filterDemoAgencies();
        renderAgencies(container, countEl, filtered);
    }
}

/**
 * Filter demo agencies based on active filters
 */
function filterDemoAgencies() {
    return DEMO_AGENCIES.filter(a => {
        if (activeFilters.q) {
            const q = activeFilters.q.toLowerCase();
            if (!a.name.toLowerCase().includes(q) && !a.short_description.toLowerCase().includes(q)) return false;
        }
        if (activeFilters.state && a.state !== activeFilters.state) return false;
        if (activeFilters.specialty && !a.specialties.includes(activeFilters.specialty)) return false;
        if (activeFilters.budget && a.budget_range !== activeFilters.budget) return false;
        return true;
    }).sort((a, b) => {
        if (activeFilters.sort === 'name') return a.name.localeCompare(b.name);
        // Featured first by default
        if (a.is_featured && !b.is_featured) return -1;
        if (!a.is_featured && b.is_featured) return 1;
        return 0;
    });
}

/**
 * Render agencies grid
 */
function renderAgencies(container, countEl, agencies, totalCount) {
    if (countEl) {
        countEl.textContent = `${totalCount || agencies.length} agencia${(totalCount || agencies.length) !== 1 ? 's' : ''} encontrada${(totalCount || agencies.length) !== 1 ? 's' : ''}`;
    }

    if (agencies.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <div class="empty-state__icon">&#x1F50D;</div>
                <h3 class="empty-state__title">No se encontraron agencias</h3>
                <p class="empty-state__text">Intenta modificar los filtros o la búsqueda</p>
            </div>
        `;
        return;
    }

    container.innerHTML = agencies.map(agency => {
        const badgeHTML = agency.is_featured
            ? `<span class="agency-card__badge">${agency.featured_tier || 'Destacada'}</span>`
            : '';

        const tagsHTML = (agency.specialties || []).slice(0, 3)
            .map(s => `<span class="tag">${s}</span>`).join('');

        return `
            <a href="agencia.html?slug=${agency.slug}" class="agency-card ${agency.is_featured ? 'agency-card--featured' : ''}">
                ${badgeHTML}
                <img src="${agency.logo_url || 'assets/placeholder-agency.svg'}" alt="${agency.name}" class="agency-card__logo" loading="lazy">
                <div class="agency-card__body">
                    <h3 class="agency-card__name">${agency.name}</h3>
                    <p class="agency-card__location">${agency.city || ''}, ${agency.state || ''}</p>
                    <p class="agency-card__description">${agency.short_description || ''}</p>
                    <div class="agency-card__tags">${tagsHTML}</div>
                </div>
            </a>
        `;
    }).join('');

    renderPagination();
}

/**
 * Render pagination controls
 */
function renderPagination() {
    const container = document.getElementById('pagination');
    if (!container || totalPages <= 1) {
        if (container) container.innerHTML = '';
        return;
    }

    let html = `<button class="pagination__btn" ${currentPage === 1 ? 'disabled' : ''} onclick="goToPage(${currentPage - 1})">&larr;</button>`;

    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || Math.abs(i - currentPage) <= 2) {
            html += `<button class="pagination__btn ${i === currentPage ? 'active' : ''}" onclick="goToPage(${i})">${i}</button>`;
        } else if (i === currentPage - 3 || i === currentPage + 3) {
            html += `<span class="pagination__btn">...</span>`;
        }
    }

    html += `<button class="pagination__btn" ${currentPage === totalPages ? 'disabled' : ''} onclick="goToPage(${currentPage + 1})">&rarr;</button>`;

    container.innerHTML = html;
}

function goToPage(page) {
    currentPage = page;
    loadAgencies();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * Update URL with current filters
 */
function updateURL() {
    const params = new URLSearchParams();
    if (activeFilters.q) params.set('q', activeFilters.q);
    if (activeFilters.state) params.set('state', activeFilters.state);
    if (activeFilters.specialty) params.set('specialty', activeFilters.specialty);
    if (activeFilters.budget) params.set('budget', activeFilters.budget);

    const url = params.toString() ? `?${params}` : window.location.pathname;
    history.replaceState(null, '', url);
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', initDirectory);
