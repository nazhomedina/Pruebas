/**
 * Admin Agencies - CRUD operations for agencies
 */

async function initAdminAgencies() {
    await requireAdmin();
    loadAgenciesList();
}

async function loadAgenciesList() {
    const container = document.getElementById('agencies-table-body');
    if (!container) return;

    try {
        if (typeof window.supabaseClient !== 'undefined') {
            const { data, error } = await window.supabaseClient
                .from('agencies')
                .select('*')
                .order('created_at', { ascending: false });

            if (!error && data) {
                renderAgenciesTable(container, data);
                return;
            }
        }
    } catch (e) { /* fall through */ }

    container.innerHTML = '<tr><td colspan="6" class="text-muted text-center" style="padding: var(--space-8);">Configura Supabase para gestionar agencias.</td></tr>';
}

function renderAgenciesTable(container, agencies) {
    if (agencies.length === 0) {
        container.innerHTML = '<tr><td colspan="6" class="text-muted text-center" style="padding: var(--space-8);">No hay agencias registradas.</td></tr>';
        return;
    }

    container.innerHTML = agencies.map(a => `
        <tr>
            <td><strong>${a.name}</strong><br><small class="text-muted">${a.slug}</small></td>
            <td>${a.city || '—'}, ${a.state || ''}</td>
            <td>${(a.specialties || []).slice(0, 2).map(s => `<span class="tag" style="margin: 1px;">${s}</span>`).join('')}</td>
            <td><span class="badge ${a.status === 'active' ? 'badge--success' : a.status === 'draft' ? 'badge--warning' : 'badge--error'}">${a.status}</span></td>
            <td>${a.is_featured ? `<span class="badge badge--gold">${a.featured_tier || 'Sí'}</span>` : '—'}</td>
            <td class="admin-table__actions">
                <a href="agencia-form.html?id=${a.id}" class="btn btn--ghost btn--sm">Editar</a>
                <button class="btn btn--ghost btn--sm" style="color: var(--color-error);" onclick="toggleAgencyStatus('${a.id}', '${a.status}')">
                    ${a.status === 'active' ? 'Desactivar' : 'Activar'}
                </button>
            </td>
        </tr>
    `).join('');
}

async function toggleAgencyStatus(id, currentStatus) {
    const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
    try {
        await window.supabaseClient.from('agencies').update({ status: newStatus }).eq('id', id);
        Toast.success(`Agencia ${newStatus === 'active' ? 'activada' : 'desactivada'}.`);
        loadAgenciesList();
    } catch (e) {
        Toast.error('Error al actualizar la agencia.');
    }
}

/**
 * Agency Form - Create/Edit
 */
async function initAgencyForm() {
    await requireAdmin();
    const agencyId = getParam('id');

    if (agencyId) {
        document.getElementById('form-title').textContent = 'Editar agencia';
        loadAgencyData(agencyId);
    }

    // Populate specialties checkboxes
    const specContainer = document.getElementById('form-specialties');
    if (specContainer) {
        specContainer.innerHTML = SPECIALTIES.map(s => `
            <label class="form-checkbox">
                <input type="checkbox" name="specialties" value="${s}"> ${s}
            </label>
        `).join('');
    }

    // Populate states
    const stateSelect = document.getElementById('form-state');
    if (stateSelect) {
        stateSelect.innerHTML = '<option value="">Seleccionar estado</option>' +
            STATES.map(s => `<option value="${s}">${s}</option>`).join('');
    }
}

async function loadAgencyData(id) {
    try {
        const { data, error } = await window.supabaseClient
            .from('agencies')
            .select('*')
            .eq('id', id)
            .single();

        if (error || !data) return;

        // Fill form
        const form = document.getElementById('agency-form');
        form.querySelector('[name="name"]').value = data.name || '';
        form.querySelector('[name="slug"]').value = data.slug || '';
        form.querySelector('[name="short_description"]').value = data.short_description || '';
        form.querySelector('[name="description"]').value = data.description || '';
        form.querySelector('[name="city"]').value = data.city || '';
        document.getElementById('form-state').value = data.state || '';
        form.querySelector('[name="budget_range"]').value = data.budget_range || '';
        form.querySelector('[name="website"]').value = data.website || '';
        form.querySelector('[name="email"]').value = data.email || '';
        form.querySelector('[name="phone"]').value = data.phone || '';
        form.querySelector('[name="founded_year"]').value = data.founded_year || '';
        form.querySelector('[name="team_size"]').value = data.team_size || '';
        form.querySelector('[name="is_featured"]').checked = data.is_featured || false;
        form.querySelector('[name="featured_tier"]').value = data.featured_tier || '';

        // Check specialties
        if (data.specialties) {
            data.specialties.forEach(s => {
                const checkbox = form.querySelector(`[name="specialties"][value="${s}"]`);
                if (checkbox) checkbox.checked = true;
            });
        }

        // Social links
        if (data.social_links) {
            form.querySelector('[name="instagram"]').value = data.social_links.instagram || '';
            form.querySelector('[name="linkedin"]').value = data.social_links.linkedin || '';
            form.querySelector('[name="behance"]').value = data.social_links.behance || '';
        }
    } catch (e) {
        Toast.error('Error al cargar datos de la agencia.');
    }
}

async function saveAgency(e) {
    e.preventDefault();
    const form = e.target;
    const agencyId = getParam('id');

    const specialties = Array.from(form.querySelectorAll('[name="specialties"]:checked')).map(c => c.value);
    const name = form.querySelector('[name="name"]').value;
    const slug = form.querySelector('[name="slug"]').value || slugify(name);

    const agencyData = {
        name,
        slug,
        short_description: form.querySelector('[name="short_description"]').value,
        description: form.querySelector('[name="description"]').value,
        city: form.querySelector('[name="city"]').value,
        state: document.getElementById('form-state').value,
        budget_range: form.querySelector('[name="budget_range"]').value || null,
        specialties,
        website: form.querySelector('[name="website"]').value,
        email: form.querySelector('[name="email"]').value,
        phone: form.querySelector('[name="phone"]').value,
        founded_year: parseInt(form.querySelector('[name="founded_year"]').value) || null,
        team_size: form.querySelector('[name="team_size"]').value,
        is_featured: form.querySelector('[name="is_featured"]').checked,
        featured_tier: form.querySelector('[name="featured_tier"]').value || null,
        social_links: {
            instagram: form.querySelector('[name="instagram"]').value,
            linkedin: form.querySelector('[name="linkedin"]').value,
            behance: form.querySelector('[name="behance"]').value,
        },
        updated_at: new Date().toISOString(),
    };

    // Handle logo upload
    const logoInput = form.querySelector('[name="logo"]');
    if (logoInput && logoInput.files.length > 0) {
        const file = logoInput.files[0];
        const filePath = `logos/${slug}-${Date.now()}.${file.name.split('.').pop()}`;
        const { data: uploadData } = await window.supabaseClient.storage.from('agency-assets').upload(filePath, file);
        if (uploadData) {
            const { data: { publicUrl } } = window.supabaseClient.storage.from('agency-assets').getPublicUrl(filePath);
            agencyData.logo_url = publicUrl;
        }
    }

    try {
        if (agencyId) {
            await window.supabaseClient.from('agencies').update(agencyData).eq('id', agencyId);
            Toast.success('Agencia actualizada.');
        } else {
            agencyData.status = 'active';
            agencyData.created_at = new Date().toISOString();
            await window.supabaseClient.from('agencies').insert(agencyData);
            Toast.success('Agencia creada.');
        }
        setTimeout(() => window.location.href = 'agencias.html', 1000);
    } catch (e) {
        Toast.error('Error al guardar la agencia.');
    }
}

// Auto-generate slug from name
document.addEventListener('DOMContentLoaded', () => {
    const nameInput = document.querySelector('[name="name"]');
    const slugInput = document.querySelector('[name="slug"]');
    if (nameInput && slugInput) {
        nameInput.addEventListener('input', () => {
            if (!getParam('id')) {
                slugInput.value = slugify(nameInput.value);
            }
        });
    }
});
