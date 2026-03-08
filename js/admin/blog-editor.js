/**
 * Admin Blog Editor - WYSIWYG with Quill.js
 */

let quillEditor = null;

async function initBlogEditor() {
    await requireAdmin();

    // Initialize Quill
    quillEditor = new Quill('#editor', {
        theme: 'snow',
        placeholder: 'Escribe tu artículo aquí...',
        modules: {
            toolbar: {
                container: [
                    [{ 'header': [2, 3, false] }],
                    ['bold', 'italic', 'underline', 'strike'],
                    [{ 'list': 'ordered' }, { 'list': 'bullet' }],
                    ['blockquote'],
                    ['link', 'image'],
                    ['clean'],
                ],
                handlers: {
                    image: imageHandler,
                },
            },
        },
    });

    // Load categories
    loadEditorCategories();

    // Check if editing existing post
    const postId = getParam('id');
    if (postId) {
        document.getElementById('editor-title').textContent = 'Editar artículo';
        loadPostData(postId);
    }

    // Auto-generate slug
    const titleInput = document.querySelector('[name="title"]');
    const slugInput = document.querySelector('[name="slug"]');
    if (titleInput && slugInput) {
        titleInput.addEventListener('input', () => {
            if (!getParam('id')) slugInput.value = slugify(titleInput.value);
        });
    }
}

async function loadEditorCategories() {
    const select = document.getElementById('post-category');
    if (!select) return;

    let categories = [
        { name: 'Tendencias', id: '1' },
        { name: 'Guías', id: '2' },
        { name: 'Packaging', id: '3' },
        { name: 'Branding', id: '4' },
        { name: 'Diseño', id: '5' },
        { name: 'Marketing', id: '6' },
    ];

    try {
        if (typeof window.supabaseClient !== 'undefined') {
            const { data } = await window.supabaseClient.from('categories').select('*');
            if (data && data.length > 0) categories = data;
        }
    } catch (e) { /* use defaults */ }

    select.innerHTML = '<option value="">Seleccionar categoría</option>' +
        categories.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
}

async function loadPostData(id) {
    try {
        const { data, error } = await window.supabaseClient
            .from('blog_posts')
            .select('*')
            .eq('id', id)
            .single();

        if (error || !data) return;

        document.querySelector('[name="title"]').value = data.title || '';
        document.querySelector('[name="slug"]').value = data.slug || '';
        document.querySelector('[name="excerpt"]').value = data.excerpt || '';
        document.querySelector('[name="tags"]').value = (data.tags || []).join(', ');
        document.getElementById('post-category').value = data.category_id || '';

        if (quillEditor && data.content) {
            quillEditor.root.innerHTML = data.content;
        }
    } catch (e) {
        Toast.error('Error al cargar el artículo.');
    }
}

function imageHandler() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = async () => {
        const file = input.files[0];
        if (!file) return;

        try {
            if (typeof window.supabaseClient !== 'undefined') {
                const filePath = `blog/${Date.now()}-${file.name}`;
                const { data } = await window.supabaseClient.storage.from('blog-images').upload(filePath, file);
                if (data) {
                    const { data: { publicUrl } } = window.supabaseClient.storage.from('blog-images').getPublicUrl(filePath);
                    const range = quillEditor.getSelection(true);
                    quillEditor.insertEmbed(range.index, 'image', publicUrl);
                }
            } else {
                Toast.error('Configura Supabase para subir imágenes.');
            }
        } catch (e) {
            Toast.error('Error al subir imagen.');
        }
    };
    input.click();
}

async function saveBlogPost(e, status) {
    e.preventDefault();
    const form = document.getElementById('blog-post-form');
    const postId = getParam('id');

    const title = form.querySelector('[name="title"]').value;
    const slug = form.querySelector('[name="slug"]').value || slugify(title);
    const tagsStr = form.querySelector('[name="tags"]').value;
    const tags = tagsStr ? tagsStr.split(',').map(t => t.trim()).filter(Boolean) : [];

    const postData = {
        title,
        slug,
        content: quillEditor.root.innerHTML,
        excerpt: form.querySelector('[name="excerpt"]').value,
        category_id: document.getElementById('post-category').value || null,
        tags,
        status,
    };

    if (status === 'published' && !postId) {
        postData.published_at = new Date().toISOString();
    }

    // Featured image upload
    const imageInput = form.querySelector('[name="featured_image"]');
    if (imageInput && imageInput.files.length > 0) {
        const file = imageInput.files[0];
        const filePath = `blog/covers/${slug}-${Date.now()}.${file.name.split('.').pop()}`;
        try {
            const { data } = await window.supabaseClient.storage.from('blog-images').upload(filePath, file);
            if (data) {
                const { data: { publicUrl } } = window.supabaseClient.storage.from('blog-images').getPublicUrl(filePath);
                postData.featured_image_url = publicUrl;
            }
        } catch (e) { /* skip image */ }
    }

    try {
        if (typeof window.supabaseClient === 'undefined') {
            Toast.error('Configura Supabase para guardar artículos.');
            return;
        }

        if (postId) {
            await window.supabaseClient.from('blog_posts').update(postData).eq('id', postId);
            Toast.success('Artículo actualizado.');
        } else {
            const { data: { session } } = await window.supabaseClient.auth.getSession();
            postData.author_id = session.user.id;
            postData.created_at = new Date().toISOString();
            await window.supabaseClient.from('blog_posts').insert(postData);
            Toast.success(status === 'published' ? 'Artículo publicado.' : 'Borrador guardado.');
        }

        setTimeout(() => window.location.href = 'blog.html', 1000);
    } catch (e) {
        Toast.error('Error al guardar el artículo.');
    }
}

document.addEventListener('DOMContentLoaded', initBlogEditor);
