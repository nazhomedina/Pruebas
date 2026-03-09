/**
 * Agency Owner - Package selection page
 */

async function initPackageSelection() {
    const ownerData = await requireOwner();
    if (!ownerData) return;

    loadAvailablePackages();
}

async function loadAvailablePackages() {
    const container = document.getElementById('packages-display');
    if (!container) return;

    let packages = [
        { id: '1', name: 'Básico', price_monthly: 999, features: ['Badge "Destacada" en tu perfil', 'Prioridad en resultados de búsqueda', 'Perfil verificado con insignia'], badge_color: '#6B6B6B' },
        { id: '2', name: 'Premium', price_monthly: 2499, features: ['Badge "Premium" dorado', 'Top 10 en resultados de búsqueda', 'Perfil verificado con insignia', 'Aparición en homepage', 'Estadísticas de visitas a tu perfil'], badge_color: '#C8956C' },
        { id: '3', name: 'Elite', price_monthly: 4999, features: ['Badge "Elite" destacado', 'Posición #1 en búsquedas', 'Perfil verificado con insignia', 'Aparición permanente en homepage', 'Estadísticas avanzadas de tráfico', 'Post patrocinado mensual en blog', 'Soporte prioritario dedicado'], badge_color: '#E85D3A' },
    ];

    try {
        if (typeof window.supabaseClient !== 'undefined') {
            const { data } = await window.supabaseClient
                .from('promotion_packages')
                .select('*')
                .eq('is_active', true)
                .order('price_monthly');

            if (data && data.length > 0) packages = data;
        }
    } catch (e) { /* use defaults */ }

    container.innerHTML = packages.map((pkg, i) => `
        <div class="stat-card" style="border: ${i === 1 ? '2px solid var(--color-accent)' : 'var(--border)'}; position: relative;">
            ${i === 1 ? '<div style="position: absolute; top: -12px; left: 50%; transform: translateX(-50%); background: var(--color-accent); color: white; padding: 2px 12px; border-radius: var(--radius-full); font-size: var(--text-xs); font-weight: var(--weight-semibold);">Más popular</div>' : ''}
            <div style="text-align: center; padding: var(--space-4) 0;">
                <h3 style="font-size: var(--text-2xl); font-weight: var(--weight-bold); margin-bottom: var(--space-2);">${pkg.name}</h3>
                <div style="margin-bottom: var(--space-6);">
                    <span style="font-size: var(--text-4xl); font-weight: var(--weight-bold); font-family: var(--font-mono);">$${pkg.price_monthly?.toLocaleString() || 0}</span>
                    <span class="text-muted" style="font-size: var(--text-sm);"> MXN/mes</span>
                </div>
            </div>
            <ul style="margin-bottom: var(--space-8);">
                ${(pkg.features || []).map(f => `
                    <li style="font-size: var(--text-sm); color: var(--color-gray-600); padding: var(--space-2) 0; display: flex; align-items: start; gap: var(--space-2); border-bottom: var(--border);">
                        <span style="color: var(--color-success); flex-shrink: 0;">&#10003;</span> ${f}
                    </li>
                `).join('')}
            </ul>
            <button class="btn ${i === 1 ? 'btn--accent' : 'btn--outline'}" style="width: 100%; padding: var(--space-4);" onclick="selectPackage('${pkg.id}', '${pkg.name}')">
                Seleccionar ${pkg.name}
            </button>
        </div>
    `).join('');
}

function selectPackage(packageId, packageName) {
    Toast.success(`Paquete "${packageName}" seleccionado. Te contactaremos para completar el pago.`);
}

document.addEventListener('DOMContentLoaded', initPackageSelection);
