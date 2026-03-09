/**
 * Admin Packages - manage promotion packages
 */

async function initAdminPaquetes() {
    await requireAdmin();
    loadPackages();
}

async function loadPackages() {
    const container = document.getElementById('packages-grid');
    if (!container) return;

    let packages = [
        { id: '1', name: 'Básico', price_monthly: 999, features: ['Badge "Destacada"', 'Prioridad en búsqueda', 'Perfil verificado'], badge_color: '#6B6B6B', sort_boost: 1, is_active: true },
        { id: '2', name: 'Premium', price_monthly: 2499, features: ['Badge "Premium" dorado', 'Top 10 en búsqueda', 'Perfil verificado', 'Banner en homepage', 'Estadísticas de visitas'], badge_color: '#C8956C', sort_boost: 5, is_active: true },
        { id: '3', name: 'Elite', price_monthly: 4999, features: ['Badge "Elite"', 'Posición #1 en búsqueda', 'Perfil verificado', 'Banner en homepage', 'Estadísticas avanzadas', 'Post patrocinado en blog', 'Soporte prioritario'], badge_color: '#E85D3A', sort_boost: 10, is_active: true },
    ];

    try {
        if (typeof window.supabaseClient !== 'undefined') {
            const { data } = await window.supabaseClient
                .from('promotion_packages')
                .select('*')
                .order('price_monthly');

            if (data && data.length > 0) packages = data;
        }
    } catch (e) { /* use defaults */ }

    container.innerHTML = packages.map(pkg => `
        <div class="stat-card" style="border-left: 4px solid ${pkg.badge_color || 'var(--color-gray-300)'};">
            <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: var(--space-4);">
                <div>
                    <h3 style="font-size: var(--text-xl); font-weight: var(--weight-bold);">${pkg.name}</h3>
                    <span class="badge ${pkg.is_active ? 'badge--success' : 'badge--error'}">${pkg.is_active ? 'Activo' : 'Inactivo'}</span>
                </div>
                <div style="text-align: right;">
                    <div style="font-size: var(--text-2xl); font-weight: var(--weight-bold); font-family: var(--font-mono);">$${pkg.price_monthly?.toLocaleString() || 0}</div>
                    <small class="text-muted">MXN/mes</small>
                </div>
            </div>
            <ul style="margin-bottom: var(--space-5);">
                ${(pkg.features || []).map(f => `
                    <li style="font-size: var(--text-sm); color: var(--color-gray-600); padding: var(--space-1) 0; display: flex; align-items: center; gap: var(--space-2);">
                        <span style="color: var(--color-success);">&#10003;</span> ${f}
                    </li>
                `).join('')}
            </ul>
            <div style="font-size: var(--text-xs); color: var(--color-gray-500);">Boost de posición: +${pkg.sort_boost || 0}</div>
        </div>
    `).join('');
}

document.addEventListener('DOMContentLoaded', initAdminPaquetes);
