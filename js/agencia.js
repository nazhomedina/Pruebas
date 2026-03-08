/**
 * Agency Profile Page - loads individual agency data
 */

// Demo agency data for when Supabase is not connected
const DEMO_AGENCY_DATA = {
    'studio-marca': {
        name: 'Studio Marca', slug: 'studio-marca', city: 'Ciudad de México', state: 'Ciudad de México',
        description: '<p>Studio Marca es un estudio creativo fundado en 2015, especializado en la construcción de marcas con identidad única y memorable para empresas mexicanas.</p><p>Nuestro equipo multidisciplinario combina estrategia, diseño y creatividad para desarrollar marcas que conectan con sus audiencias de forma auténtica. Hemos trabajado con más de 150 clientes en diversos sectores, desde startups tecnológicas hasta empresas de consumo masivo.</p><p>Creemos que una marca poderosa es aquella que logra comunicar su esencia de forma clara y memorable, generando una conexión emocional con su público objetivo.</p>',
        short_description: 'Estudio creativo especializado en construcción de marcas con identidad única y memorable para empresas mexicanas.',
        specialties: ['Branding', 'Packaging', 'Identidad corporativa', 'Diseño editorial'],
        budget_range: 'alto', website: 'https://studiomarca.mx', email: 'hola@studiomarca.mx', phone: '+52 55 1234 5678',
        social_links: { instagram: 'studiomarca', linkedin: 'studio-marca', behance: 'studiomarca' },
        portfolio_images: [], founded_year: 2015, team_size: '16-50',
        is_featured: true, featured_tier: 'premium', is_claimed: true, status: 'active',
    },
    'creativa-mx': {
        name: 'Creativa MX', slug: 'creativa-mx', city: 'Guadalajara', state: 'Jalisco',
        description: '<p>Creativa MX es una agencia boutique de branding digital con sede en Guadalajara. Nos especializamos en transformar ideas en experiencias de marca excepcionales.</p><p>Con un enfoque centrado en el usuario y las últimas tendencias digitales, creamos identidades visuales que destacan en el mundo digital.</p>',
        short_description: 'Agencia boutique de branding digital que transforma ideas en experiencias de marca excepcionales.',
        specialties: ['Diseño digital', 'Naming', 'Estrategia de marca'],
        budget_range: 'alto', website: 'https://creativamx.com', email: 'info@creativamx.com', phone: '+52 33 9876 5432',
        social_links: { instagram: 'creativamx', linkedin: 'creativa-mx' },
        portfolio_images: [], founded_year: 2018, team_size: '6-15',
        is_featured: true, featured_tier: 'elite', is_claimed: false, status: 'active',
    },
};

/**
 * Initialize agency profile page
 */
async function initAgencyProfile() {
    const slug = getParam('slug');
    if (!slug) {
        window.location.href = 'directorio.html';
        return;
    }

    try {
        let agency;

        if (typeof window.supabaseClient !== 'undefined') {
            const { data, error } = await window.supabaseClient
                .from('agencies')
                .select('*')
                .eq('slug', slug)
                .eq('status', 'active')
                .single();

            if (!error && data) {
                agency = data;
            }
        }

        if (!agency) {
            agency = DEMO_AGENCY_DATA[slug];
        }

        if (!agency) {
            document.getElementById('profile-content').innerHTML = `
                <div class="empty-state" style="grid-column: 1 / -1; padding: var(--space-32) 0;">
                    <h3 class="empty-state__title">Agencia no encontrada</h3>
                    <p class="empty-state__text">La agencia que buscas no existe o ha sido desactivada.</p>
                    <a href="directorio.html" class="btn btn--primary" style="margin-top: var(--space-6);">Volver al directorio</a>
                </div>
            `;
            return;
        }

        renderAgencyProfile(agency);
        loadReviews(agency.id || slug);
        updatePageMeta(agency);
        injectStructuredData(agency);
    } catch (e) {
        console.error('Error loading agency:', e);
    }
}

/**
 * Render the full agency profile
 */
function renderAgencyProfile(agency) {
    // Update hero section
    document.getElementById('profile-logo').src = agency.logo_url || 'assets/placeholder-agency.svg';
    document.getElementById('profile-logo').alt = agency.name;
    document.getElementById('profile-name').textContent = agency.name;
    document.getElementById('profile-location').textContent = `${agency.city || ''}, ${agency.state || ''}`;

    // Featured badge
    const badgeEl = document.getElementById('profile-badge');
    if (agency.is_featured && badgeEl) {
        badgeEl.textContent = agency.featured_tier || 'Destacada';
        badgeEl.classList.remove('hidden');
    }

    // Tags
    const tagsContainer = document.getElementById('profile-tags');
    if (tagsContainer && agency.specialties) {
        tagsContainer.innerHTML = agency.specialties.map(s => `<span class="tag">${s}</span>`).join('');
    }

    // Claim button visibility
    const claimBtn = document.getElementById('claim-btn');
    if (claimBtn && agency.is_claimed) {
        claimBtn.classList.add('hidden');
    }

    // Description
    const descEl = document.getElementById('profile-description');
    if (descEl) {
        descEl.innerHTML = agency.description || `<p>${agency.short_description || ''}</p>`;
    }

    // Portfolio gallery
    const galleryEl = document.getElementById('profile-gallery');
    if (galleryEl && agency.portfolio_images && agency.portfolio_images.length > 0) {
        galleryEl.innerHTML = agency.portfolio_images.map(img => `
            <div class="gallery__item">
                <img src="${img}" alt="Portafolio de ${agency.name}" loading="lazy">
            </div>
        `).join('');
    } else if (galleryEl) {
        galleryEl.closest('.profile-section').classList.add('hidden');
    }

    // Sidebar info
    const setInfo = (id, value) => {
        const el = document.getElementById(id);
        if (el) el.textContent = value || '—';
    };

    setInfo('info-budget', BUDGET_LABELS[agency.budget_range] || agency.budget_range || '—');
    setInfo('info-team', agency.team_size ? `${agency.team_size} personas` : '—');
    setInfo('info-founded', agency.founded_year || '—');

    // Website link
    const websiteEl = document.getElementById('info-website');
    if (websiteEl && agency.website) {
        websiteEl.innerHTML = `<a href="${agency.website}" target="_blank" rel="noopener" style="color: var(--color-accent);">${agency.website.replace(/^https?:\/\//, '')}</a>`;
    }

    // Contact info
    const emailEl = document.getElementById('info-email');
    if (emailEl && agency.email) {
        emailEl.innerHTML = `<a href="mailto:${agency.email}" style="color: var(--color-accent);">${agency.email}</a>`;
    }

    const phoneEl = document.getElementById('info-phone');
    if (phoneEl && agency.phone) {
        phoneEl.textContent = agency.phone;
    }

    // Social links
    const socialEl = document.getElementById('profile-social');
    if (socialEl && agency.social_links) {
        const links = [];
        if (agency.social_links.instagram) links.push(`<a href="https://instagram.com/${agency.social_links.instagram}" target="_blank" rel="noopener" class="btn btn--ghost btn--sm">Instagram</a>`);
        if (agency.social_links.linkedin) links.push(`<a href="https://linkedin.com/company/${agency.social_links.linkedin}" target="_blank" rel="noopener" class="btn btn--ghost btn--sm">LinkedIn</a>`);
        if (agency.social_links.behance) links.push(`<a href="https://behance.net/${agency.social_links.behance}" target="_blank" rel="noopener" class="btn btn--ghost btn--sm">Behance</a>`);
        socialEl.innerHTML = links.join('');
    }
}

/**
 * Load reviews for agency
 */
async function loadReviews(agencyId) {
    const container = document.getElementById('reviews-list');
    if (!container) return;

    try {
        if (typeof window.supabaseClient !== 'undefined' && agencyId) {
            const { data } = await window.supabaseClient
                .from('reviews')
                .select('*')
                .eq('agency_id', agencyId)
                .eq('is_approved', true)
                .order('created_at', { ascending: false });

            if (data && data.length > 0) {
                container.innerHTML = data.map(renderReview).join('');
                return;
            }
        }
    } catch (e) { /* fall through to empty state */ }

    container.innerHTML = '<p class="text-muted text-sm">Aún no hay reseñas para esta agencia.</p>';
}

function renderReview(review) {
    const stars = Array(5).fill(0).map((_, i) =>
        `<span class="rating__star ${i < review.rating ? 'filled' : ''}">&#9733;</span>`
    ).join('');

    return `
        <div style="padding: var(--space-5) 0; border-bottom: var(--border);">
            <div style="display: flex; align-items: center; gap: var(--space-3); margin-bottom: var(--space-2);">
                <strong style="font-size: var(--text-sm);">${review.author_name}</strong>
                <div class="rating">${stars}</div>
            </div>
            <p style="font-size: var(--text-sm); color: var(--color-gray-600);">${review.comment || ''}</p>
            <small class="text-muted">${formatDate(review.created_at)}</small>
        </div>
    `;
}

/**
 * Update page meta tags
 */
function updatePageMeta(agency) {
    document.title = `${agency.name} — Agencia de Branding en ${agency.city || 'México'} | agenciasdebranding.com`;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
        metaDesc.content = agency.short_description || `${agency.name} es una agencia de branding en ${agency.city}, ${agency.state}.`;
    }
}

/**
 * Inject JSON-LD structured data
 */
function injectStructuredData(agency) {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        'name': agency.name,
        'description': agency.short_description || '',
        'url': agency.website || `https://agenciasdebranding.com/agencia.html?slug=${agency.slug}`,
        'address': {
            '@type': 'PostalAddress',
            'addressLocality': agency.city || '',
            'addressRegion': agency.state || '',
            'addressCountry': 'MX',
        },
        'telephone': agency.phone || '',
        'email': agency.email || '',
        'image': agency.logo_url || '',
        'priceRange': agency.budget_range === 'bajo' ? '$' : agency.budget_range === 'medio' ? '$$' : agency.budget_range === 'alto' ? '$$$' : '$$$$',
        'foundingDate': agency.founded_year ? `${agency.founded_year}` : undefined,
    });
    document.head.appendChild(script);
}

/**
 * Submit review form
 */
async function submitReview(e) {
    e.preventDefault();
    const form = e.target;
    const data = {
        agency_id: getParam('slug'), // will need actual ID in production
        author_name: form.querySelector('[name="author_name"]').value,
        author_email: form.querySelector('[name="author_email"]').value,
        rating: parseInt(form.querySelector('[name="rating"]').value),
        comment: form.querySelector('[name="comment"]').value,
    };

    try {
        if (typeof window.supabaseClient !== 'undefined') {
            await window.supabaseClient.from('reviews').insert(data);
        }
        Toast.success('Reseña enviada. Será publicada después de ser aprobada.');
        form.reset();
    } catch (e) {
        Toast.error('Error al enviar la reseña.');
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', initAgencyProfile);
