/**
 * Admin Dashboard - shows overview stats
 */

async function initAdminDashboard() {
    await requireAdmin();
    loadDashboardStats();
    loadRecentActivity();
}

async function loadDashboardStats() {
    const stats = { agencies: 0, posts: 0, claims: 0, reviews: 0 };

    try {
        if (typeof window.supabaseClient !== 'undefined') {
            const [agenciesRes, postsRes, claimsRes, reviewsRes] = await Promise.all([
                window.supabaseClient.from('agencies').select('*', { count: 'exact', head: true }),
                window.supabaseClient.from('blog_posts').select('*', { count: 'exact', head: true }),
                window.supabaseClient.from('claim_requests').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
                window.supabaseClient.from('reviews').select('*', { count: 'exact', head: true }).eq('is_approved', false),
            ]);

            stats.agencies = agenciesRes.count || 0;
            stats.posts = postsRes.count || 0;
            stats.claims = claimsRes.count || 0;
            stats.reviews = reviewsRes.count || 0;
        }
    } catch (e) {
        // Demo stats
        stats.agencies = 247;
        stats.posts = 18;
        stats.claims = 5;
        stats.reviews = 12;
    }

    document.getElementById('stat-agencies').textContent = stats.agencies;
    document.getElementById('stat-posts').textContent = stats.posts;
    document.getElementById('stat-claims').textContent = stats.claims;
    document.getElementById('stat-reviews').textContent = stats.reviews;

    // Update claims badge in sidebar
    const claimsBadge = document.getElementById('claims-badge');
    if (claimsBadge && stats.claims > 0) {
        claimsBadge.textContent = stats.claims;
        claimsBadge.style.display = 'inline';
    }
}

async function loadRecentActivity() {
    const container = document.getElementById('recent-activity');
    if (!container) return;

    try {
        if (typeof window.supabaseClient !== 'undefined') {
            const { data: recentAgencies } = await window.supabaseClient
                .from('agencies')
                .select('name, slug, created_at, status')
                .order('created_at', { ascending: false })
                .limit(5);

            if (recentAgencies && recentAgencies.length > 0) {
                container.innerHTML = `
                    <table class="admin-table">
                        <thead><tr><th>Agencia</th><th>Estado</th><th>Fecha</th></tr></thead>
                        <tbody>
                            ${recentAgencies.map(a => `
                                <tr>
                                    <td><strong>${a.name}</strong></td>
                                    <td><span class="badge ${a.status === 'active' ? 'badge--success' : 'badge--warning'}">${a.status}</span></td>
                                    <td class="text-muted">${formatDate(a.created_at)}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                `;
                return;
            }
        }
    } catch (e) { /* fall through */ }

    container.innerHTML = '<p class="text-muted text-sm" style="padding: var(--space-6);">No hay actividad reciente.</p>';
}

document.addEventListener('DOMContentLoaded', initAdminDashboard);
