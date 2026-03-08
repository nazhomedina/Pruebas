/**
 * Blog - handles blog listing and individual post pages
 */

const BLOG_PER_PAGE = 9;
let blogPage = 1;
let blogTotalPages = 1;
let activeCategory = '';

// Demo blog posts
const DEMO_POSTS = [
    { title: '10 tendencias de branding para 2026 en México', slug: 'tendencias-branding-2026', category: 'Tendencias', excerpt: 'Descubre las tendencias de branding que están transformando la forma en que las marcas mexicanas se comunican con sus audiencias este año.', date: '2026-03-08', content: '<p>El mundo del branding en México está en constante evolución. En 2026, vemos tendencias claras que definen cómo las marcas se conectan con sus audiencias.</p><h2>1. Minimalismo con personalidad</h2><p>Las marcas están adoptando estéticas más limpias, pero con elementos distintivos que las hacen memorables. Ya no basta con ser simple; hay que ser simple y único.</p><h2>2. Branding con causa social</h2><p>Los consumidores mexicanos valoran cada vez más las marcas que tienen un propósito más allá del comercial. La responsabilidad social se ha convertido en un pilar del branding.</p><h2>3. Identidades adaptativas</h2><p>Las marcas necesitan funcionar en múltiples plataformas y contextos. Los sistemas de identidad flexibles son la norma.</p>' },
    { title: 'Cómo elegir la agencia de branding correcta', slug: 'como-elegir-agencia-branding', category: 'Guías', excerpt: 'Una guía completa para evaluar y seleccionar la agencia de branding que mejor se adapte a las necesidades y presupuesto de tu empresa.', date: '2026-03-05', content: '<p>Elegir una agencia de branding es una de las decisiones más importantes para tu empresa. Aquí te damos una guía paso a paso.</p><h2>Define tus objetivos</h2><p>Antes de buscar agencia, ten claro qué necesitas: ¿un rebrand completo, una identidad desde cero, o solo ajustes visuales?</p><h2>Investiga su portafolio</h2><p>Revisa los trabajos previos de la agencia. ¿Han trabajado en tu industria? ¿Su estilo resonará con tu audiencia?</p><h2>Evalúa su proceso</h2><p>Una buena agencia tiene un proceso claro de trabajo, con etapas definidas de investigación, estrategia, diseño y entrega.</p>' },
    { title: 'El poder del packaging en el punto de venta', slug: 'poder-packaging-punto-venta', category: 'Packaging', excerpt: 'Análisis de cómo un buen diseño de packaging puede incrementar significativamente las ventas de tu producto en tiendas físicas.', date: '2026-03-01', content: '<p>En el punto de venta, tu packaging es tu vendedor silencioso. Un diseño efectivo puede ser la diferencia entre que un consumidor elija tu producto o el de la competencia.</p><h2>La primera impresión cuenta</h2><p>Tienes aproximadamente 3 segundos para captar la atención del consumidor. Tu packaging debe comunicar valor inmediatamente.</p>' },
    { title: 'Naming: el arte de ponerle nombre a tu marca', slug: 'naming-arte-nombre-marca', category: 'Branding', excerpt: 'El proceso creativo y estratégico detrás de crear nombres de marca memorables que conecten con tu audiencia objetivo.', date: '2026-02-25', content: '<p>El nombre de tu marca es la primera pieza de tu identidad. Un buen nombre es memorable, pronunciable y evoca las emociones correctas.</p>' },
    { title: 'Branding para startups: guía esencial', slug: 'branding-startups-guia', category: 'Guías', excerpt: 'Todo lo que necesitas saber sobre branding cuando estás lanzando una startup en México, incluyendo presupuestos y prioridades.', date: '2026-02-20', content: '<p>Cuando lanzas una startup, el branding puede parecer un lujo. Pero es una inversión fundamental que define cómo te percibe el mercado.</p>' },
    { title: 'Identidad visual vs. identidad de marca', slug: 'identidad-visual-vs-marca', category: 'Branding', excerpt: 'Entiende la diferencia entre identidad visual e identidad de marca, y por qué necesitas trabajar ambas para construir una marca sólida.', date: '2026-02-15', content: '<p>Muchas personas confunden identidad visual con identidad de marca, pero son conceptos diferentes aunque complementarios.</p>' },
];

/**
 * Initialize blog listing page
 */
async function initBlogListing() {
    activeCategory = getParam('category') || '';
    loadCategories();
    loadBlogPosts();
}

/**
 * Load categories for filter
 */
async function loadCategories() {
    const container = document.getElementById('blog-categories');
    if (!container) return;

    let categories = ['Tendencias', 'Guías', 'Packaging', 'Branding', 'Diseño', 'Marketing'];

    try {
        if (typeof window.supabaseClient !== 'undefined') {
            const { data } = await window.supabaseClient.from('categories').select('*');
            if (data && data.length > 0) {
                categories = data.map(c => c.name);
            }
        }
    } catch (e) { /* use defaults */ }

    container.innerHTML = `
        <button class="tag ${!activeCategory ? 'tag--accent' : ''}" onclick="filterByCategory('')">Todos</button>
        ${categories.map(c => `
            <button class="tag ${activeCategory === c ? 'tag--accent' : ''}" onclick="filterByCategory('${c}')">${c}</button>
        `).join('')}
    `;
}

function filterByCategory(category) {
    activeCategory = category;
    blogPage = 1;
    loadBlogPosts();
    loadCategories(); // refresh active state

    const params = new URLSearchParams();
    if (category) params.set('category', category);
    const url = params.toString() ? `?${params}` : window.location.pathname;
    history.replaceState(null, '', url);
}

/**
 * Load blog posts
 */
async function loadBlogPosts() {
    const container = document.getElementById('blog-grid');
    if (!container) return;

    container.innerHTML = Array(6).fill('<div class="skeleton" style="height: 360px;"></div>').join('');

    try {
        if (typeof window.supabaseClient !== 'undefined') {
            let query = window.supabaseClient
                .from('blog_posts')
                .select('*, categories(name)', { count: 'exact' })
                .eq('status', 'published')
                .order('published_at', { ascending: false });

            if (activeCategory) {
                query = query.eq('categories.name', activeCategory);
            }

            const from = (blogPage - 1) * BLOG_PER_PAGE;
            query = query.range(from, from + BLOG_PER_PAGE - 1);

            const { data, count, error } = await query;

            if (!error && data && data.length > 0) {
                blogTotalPages = Math.ceil((count || 0) / BLOG_PER_PAGE);
                renderBlogPosts(container, data);
                return;
            }
        }
    } catch (e) { /* fall through */ }

    // Demo data
    let posts = DEMO_POSTS;
    if (activeCategory) {
        posts = posts.filter(p => p.category === activeCategory);
    }
    renderBlogPosts(container, posts);
}

function renderBlogPosts(container, posts) {
    if (posts.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <h3 class="empty-state__title">No hay artículos en esta categoría</h3>
                <p class="empty-state__text">Próximamente publicaremos contenido nuevo.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = posts.map(post => {
        const category = post.categories ? post.categories.name : (post.category || '');
        const date = formatDate(post.published_at || post.date);

        return `
            <a href="post.html?slug=${post.slug}" class="blog-card">
                <img src="${post.featured_image_url || 'assets/placeholder-agency.svg'}" alt="${post.title}" class="blog-card__image" loading="lazy">
                <div class="blog-card__body">
                    <span class="blog-card__category">${category}</span>
                    <h3 class="blog-card__title">${post.title}</h3>
                    <p class="blog-card__excerpt">${post.excerpt || ''}</p>
                    <span class="blog-card__date">${date}</span>
                </div>
            </a>
        `;
    }).join('');
}

/**
 * Initialize single post page
 */
async function initSinglePost() {
    const slug = getParam('slug');
    if (!slug) {
        window.location.href = 'blog.html';
        return;
    }

    let post;

    try {
        if (typeof window.supabaseClient !== 'undefined') {
            const { data, error } = await window.supabaseClient
                .from('blog_posts')
                .select('*, categories(name)')
                .eq('slug', slug)
                .eq('status', 'published')
                .single();

            if (!error && data) post = data;
        }
    } catch (e) { /* fall through */ }

    if (!post) {
        post = DEMO_POSTS.find(p => p.slug === slug);
    }

    if (!post) {
        document.getElementById('post-content-area').innerHTML = `
            <div class="empty-state" style="padding: var(--space-32) 0;">
                <h3 class="empty-state__title">Artículo no encontrado</h3>
                <p class="empty-state__text">El artículo que buscas no existe.</p>
                <a href="blog.html" class="btn btn--primary" style="margin-top: var(--space-6);">Volver al blog</a>
            </div>
        `;
        return;
    }

    renderSinglePost(post);
    loadRelatedPosts(post);
}

function renderSinglePost(post) {
    const category = post.categories ? post.categories.name : (post.category || '');
    const date = formatDate(post.published_at || post.date);

    document.getElementById('post-category').textContent = category;
    document.getElementById('post-title').textContent = post.title;
    document.getElementById('post-date').textContent = date;

    const imgEl = document.getElementById('post-image');
    if (imgEl && post.featured_image_url) {
        imgEl.src = post.featured_image_url;
        imgEl.alt = post.title;
        imgEl.closest('.post-featured-image').classList.remove('hidden');
    }

    document.getElementById('post-body').innerHTML = post.content || '';

    // Update page meta
    document.title = `${post.title} | Blog | agenciasdebranding.com`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.content = post.excerpt || '';

    // JSON-LD
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Article',
        'headline': post.title,
        'description': post.excerpt || '',
        'datePublished': post.published_at || post.date,
        'author': { '@type': 'Organization', 'name': 'agenciasdebranding.com' },
        'publisher': { '@type': 'Organization', 'name': 'agenciasdebranding.com' },
    });
    document.head.appendChild(script);
}

async function loadRelatedPosts(currentPost) {
    const container = document.getElementById('related-posts');
    if (!container) return;

    let related = DEMO_POSTS.filter(p => p.slug !== currentPost.slug).slice(0, 3);

    try {
        if (typeof window.supabaseClient !== 'undefined') {
            const { data } = await window.supabaseClient
                .from('blog_posts')
                .select('title, slug, excerpt, featured_image_url, published_at, categories(name)')
                .eq('status', 'published')
                .neq('slug', currentPost.slug)
                .order('published_at', { ascending: false })
                .limit(3);

            if (data && data.length > 0) related = data;
        }
    } catch (e) { /* use demo */ }

    container.innerHTML = related.map(post => {
        const category = post.categories ? post.categories.name : (post.category || '');
        return `
            <a href="post.html?slug=${post.slug}" class="blog-card">
                <img src="${post.featured_image_url || 'assets/placeholder-agency.svg'}" alt="${post.title}" class="blog-card__image" loading="lazy">
                <div class="blog-card__body">
                    <span class="blog-card__category">${category}</span>
                    <h3 class="blog-card__title">${post.title}</h3>
                </div>
            </a>
        `;
    }).join('');
}
