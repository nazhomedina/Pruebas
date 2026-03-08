/**
 * Authentication module - handles login, register, and session management
 */

/**
 * Check if user is authenticated
 */
async function requireAuth(redirectTo = 'login.html') {
    if (typeof window.supabaseClient === 'undefined') {
        window.location.href = redirectTo;
        return null;
    }

    const { data: { session } } = await window.supabaseClient.auth.getSession();
    if (!session) {
        window.location.href = redirectTo;
        return null;
    }

    return session;
}

/**
 * Check if user is admin
 */
async function requireAdmin() {
    const session = await requireAuth('../login.html');
    if (!session) return null;

    const { data: profile } = await window.supabaseClient
        .from('user_profiles')
        .select('role')
        .eq('id', session.user.id)
        .single();

    if (!profile || profile.role !== 'admin') {
        window.location.href = '../index.html';
        return null;
    }

    return session;
}

/**
 * Check if user is agency owner
 */
async function requireOwner() {
    const session = await requireAuth('../login.html');
    if (!session) return null;

    const { data: ownership } = await window.supabaseClient
        .from('agency_owners')
        .select('*, agencies(*)')
        .eq('user_id', session.user.id);

    if (!ownership || ownership.length === 0) {
        window.location.href = '../index.html';
        return null;
    }

    return { session, agencies: ownership };
}

/**
 * Login with email and password
 */
async function loginUser(email, password) {
    if (typeof window.supabaseClient === 'undefined') {
        return { error: { message: 'Supabase no está configurado. Configura las credenciales en js/supabase-config.js' } };
    }

    const { data, error } = await window.supabaseClient.auth.signInWithPassword({
        email,
        password,
    });

    return { data, error };
}

/**
 * Register a new user
 */
async function registerUser(email, password, fullName) {
    if (typeof window.supabaseClient === 'undefined') {
        return { error: { message: 'Supabase no está configurado. Configura las credenciales en js/supabase-config.js' } };
    }

    const { data, error } = await window.supabaseClient.auth.signUp({
        email,
        password,
        options: {
            data: { full_name: fullName },
        },
    });

    if (!error && data.user) {
        // Create user profile
        await window.supabaseClient.from('user_profiles').insert({
            id: data.user.id,
            full_name: fullName,
            role: 'user',
        });
    }

    return { data, error };
}

/**
 * Logout user
 */
async function logoutUser() {
    if (typeof window.supabaseClient !== 'undefined') {
        await window.supabaseClient.auth.signOut();
    }
    window.location.href = 'index.html';
}

/**
 * Get current user profile with role
 */
async function getCurrentUserProfile() {
    if (typeof window.supabaseClient === 'undefined') return null;

    const { data: { session } } = await window.supabaseClient.auth.getSession();
    if (!session) return null;

    const { data: profile } = await window.supabaseClient
        .from('user_profiles')
        .select('*')
        .eq('id', session.user.id)
        .single();

    return { user: session.user, profile };
}

/**
 * Redirect based on user role after login
 */
async function redirectByRole() {
    const userInfo = await getCurrentUserProfile();
    if (!userInfo) return;

    if (userInfo.profile?.role === 'admin') {
        window.location.href = 'admin/index.html';
    } else {
        // Check if they own an agency
        const { data: ownership } = await window.supabaseClient
            .from('agency_owners')
            .select('id')
            .eq('user_id', userInfo.user.id);

        if (ownership && ownership.length > 0) {
            window.location.href = 'panel/index.html';
        } else {
            window.location.href = 'index.html';
        }
    }
}
