/**
 * Agency Owner Panel - profile editing
 */

let currentAgency = null;

async function initOwnerPanel() {
    const ownerData = await requireOwner();
    if (!ownerData) return;

    currentAgency = ownerData.agencies[0]?.agencies;
    if (!currentAgency) {
        document.getElementById('panel-content').innerHTML = `
            <div class="empty-state">
                <h3 class="empty-state__title">No tienes agencias asignadas</h3>
                <p class="empty-state__text">Contacta al administrador si crees que es un error.</p>
            </div>
        `;
        return;
    }

    populateForm();
}

function populateForm() {
    const a = currentAgency;
    const form = document.getElementById('profile-form');
    if (!form) return;

    form.querySelector('[name="name"]').value = a.name || '';
    form.querySelector('[name="short_description"]').value = a.short_description || '';
    form.querySelector('[name="description"]').value = a.description || '';
    form.querySelector('[name="city"]').value = a.city || '';
    form.querySelector('[name="website"]').value = a.website || '';
    form.querySelector('[name="email"]').value = a.email || '';
    form.querySelector('[name="phone"]').value = a.phone || '';

    if (a.social_links) {
        form.querySelector('[name="instagram"]').value = a.social_links.instagram || '';
        form.querySelector('[name="linkedin"]').value = a.social_links.linkedin || '';
        form.querySelector('[name="behance"]').value = a.social_links.behance || '';
    }

    // Agency name in header
    const nameEl = document.getElementById('agency-name');
    if (nameEl) nameEl.textContent = a.name;

    // Profile link
    const linkEl = document.getElementById('profile-link');
    if (linkEl) linkEl.href = `../agencia.html?slug=${a.slug}`;
}

async function saveProfile(e) {
    e.preventDefault();
    if (!currentAgency) return;

    const form = e.target;

    const updateData = {
        name: form.querySelector('[name="name"]').value,
        short_description: form.querySelector('[name="short_description"]').value,
        description: form.querySelector('[name="description"]').value,
        city: form.querySelector('[name="city"]').value,
        website: form.querySelector('[name="website"]').value,
        email: form.querySelector('[name="email"]').value,
        phone: form.querySelector('[name="phone"]').value,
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
        const filePath = `logos/${currentAgency.slug}-${Date.now()}.${file.name.split('.').pop()}`;
        try {
            const { data } = await window.supabaseClient.storage.from('agency-assets').upload(filePath, file);
            if (data) {
                const { data: { publicUrl } } = window.supabaseClient.storage.from('agency-assets').getPublicUrl(filePath);
                updateData.logo_url = publicUrl;
            }
        } catch (e) { /* skip */ }
    }

    try {
        await window.supabaseClient
            .from('agencies')
            .update(updateData)
            .eq('id', currentAgency.id);

        Toast.success('Perfil actualizado.');
    } catch (e) {
        Toast.error('Error al guardar los cambios.');
    }
}

document.addEventListener('DOMContentLoaded', initOwnerPanel);
