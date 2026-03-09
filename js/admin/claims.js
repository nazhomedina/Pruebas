/**
 * Admin Claims - manage agency claim requests
 */

async function initAdminClaims() {
    await requireAdmin();
    loadClaims();
}

async function loadClaims() {
    const container = document.getElementById('claims-table-body');
    if (!container) return;

    try {
        if (typeof window.supabaseClient !== 'undefined') {
            const { data } = await window.supabaseClient
                .from('claim_requests')
                .select('*, agencies(name, slug), user:user_id(email)')
                .order('created_at', { ascending: false });

            if (data && data.length > 0) {
                container.innerHTML = data.map(c => `
                    <tr>
                        <td><strong>${c.agencies?.name || '—'}</strong></td>
                        <td>${c.user?.email || '—'}</td>
                        <td style="max-width: 200px; overflow: hidden; text-overflow: ellipsis;">${c.message || '—'}</td>
                        <td>
                            ${c.proof_document_url ? `<a href="${c.proof_document_url}" target="_blank" class="btn btn--ghost btn--sm">Ver</a>` : '—'}
                        </td>
                        <td><span class="badge ${c.status === 'approved' ? 'badge--success' : c.status === 'rejected' ? 'badge--error' : 'badge--warning'}">${c.status}</span></td>
                        <td class="admin-table__actions">
                            ${c.status === 'pending' ? `
                                <button class="btn btn--sm btn--primary" onclick="handleClaim('${c.id}', '${c.user_id || ''}', '${c.agency_id}', 'approved')">Aprobar</button>
                                <button class="btn btn--sm btn--ghost" style="color: var(--color-error);" onclick="handleClaim('${c.id}', '', '', 'rejected')">Rechazar</button>
                            ` : '—'}
                        </td>
                    </tr>
                `).join('');
                return;
            }
        }
    } catch (e) { /* fall through */ }

    container.innerHTML = '<tr><td colspan="6" class="text-muted" style="padding: var(--space-8); text-align: center;">No hay solicitudes de claim.</td></tr>';
}

async function handleClaim(claimId, userId, agencyId, newStatus) {
    try {
        const { data: { session } } = await window.supabaseClient.auth.getSession();

        // Update claim status
        await window.supabaseClient
            .from('claim_requests')
            .update({ status: newStatus, reviewed_by: session.user.id })
            .eq('id', claimId);

        if (newStatus === 'approved' && userId && agencyId) {
            // Create agency ownership
            await window.supabaseClient.from('agency_owners').insert({
                user_id: userId,
                agency_id: agencyId,
                role: 'owner',
            });

            // Mark agency as claimed
            await window.supabaseClient.from('agencies').update({ is_claimed: true }).eq('id', agencyId);

            // Update user role
            await window.supabaseClient.from('user_profiles').update({ role: 'agency_owner' }).eq('id', userId);
        }

        Toast.success(`Solicitud ${newStatus === 'approved' ? 'aprobada' : 'rechazada'}.`);
        loadClaims();
    } catch (e) {
        Toast.error('Error al procesar la solicitud.');
    }
}

document.addEventListener('DOMContentLoaded', initAdminClaims);
