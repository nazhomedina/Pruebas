/**
 * Router - route protection and auth state management
 */

/**
 * Check route access on page load
 */
async function checkRouteAccess() {
    const path = window.location.pathname;

    // Admin routes require admin role
    if (path.includes('/admin/')) {
        const session = await requireAdmin();
        if (!session) return false;
    }

    // Panel routes require agency owner
    if (path.includes('/panel/')) {
        const ownerData = await requireOwner();
        if (!ownerData) return false;
    }

    return true;
}

/**
 * Listen for auth state changes
 */
function initAuthListener() {
    if (typeof window.supabaseClient === 'undefined') return;

    window.supabaseClient.auth.onAuthStateChange((event, session) => {
        if (event === 'SIGNED_OUT') {
            const path = window.location.pathname;
            if (path.includes('/admin/') || path.includes('/panel/')) {
                window.location.href = '../login.html';
            }
        }
    });
}

// Initialize on load
document.addEventListener('DOMContentLoaded', initAuthListener);
