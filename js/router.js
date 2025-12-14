// js/router.js
// This script manages navigation and user authentication within the application.
// It provides functions for redirecting users, logging in, signing up, logging out,
// retrieving the current user, checking authentication status, verifying admin roles,
// and handling role-based redirection and authentication checks on page load.

import { getUsers, saveUser, getUserByEmail, initializeData } from './storage.js';

/**
 * Redirects the user to a specific page.
 * @param {string} path - The path of the page to navigate to (e.g., 'login.html').
 */
export const navigateTo = (path) => {
    window.location.href = path;
};

/**
 * Attempts to log in a user.
 * It checks the provided email and password against stored user data.
 * @param {string} email - The user's email.
 * @param {string} password - The user's password.
 * @returns {Object|null} The user object if login is successful, otherwise null.
 */
export const login = (email, password) => {
    const user = getUserByEmail(email);
    if (user && user.password === password) {
        sessionStorage.setItem('currentUser', JSON.stringify(user));
        // Notify UI that auth state changed
        try { document.dispatchEvent(new CustomEvent('authchange')); } catch(_) {}
        return user;
    }
    return null;
};

/**
 * Registers a new user.
 * It checks if the email is already in use and assigns a default role if not specified.
 * The new user is then saved to storage and set as the current session user.
 * @param {Object} userData - The data for the new user.
 * @returns {Object} The created user object.
 * @throws {Error} If the email is already registered.
 */
export const signup = (userData) => {
    // Ensure the email is not already in use.
    if (getUserByEmail(userData.email)) {
        throw new Error('Cet email est déjà enregistré.');
    }
    // Assign a default role if not specified.
    if (!userData.role) {
        userData.role = 'user';
    }
    saveUser(userData);
    sessionStorage.setItem('currentUser', JSON.stringify(userData));
    // Notify UI that auth state changed
    try { document.dispatchEvent(new CustomEvent('authchange')); } catch(_) {}
    return userData;
};

/**
 * Logs out the current user by removing their session data.
 * Redirects to the login page after logout.
 */
export const logout = () => {
    sessionStorage.removeItem('currentUser');
    // Notify UI that auth state changed
    try { document.dispatchEvent(new CustomEvent('authchange')); } catch(_) {}
    navigateTo('login.html');
};

/**
 * Retrieves the currently logged-in user from sessionStorage.
 * @returns {Object|null} The user object if a user is logged in, otherwise null.
 */
export const getCurrentUser = () => {
    const user = sessionStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
};

/**
 * Checks if a user is currently authenticated (logged in).
 * @returns {boolean} True if a user is logged in, false otherwise.
 */
export const isAuthenticated = () => {
    return getCurrentUser() !== null;
};

/**
 * Checks if the currently logged-in user has an administrator role.
 * @returns {boolean} True if the user is an admin, false otherwise.
 */
export const isAdmin = () => {
    const user = getCurrentUser();
    return user && user.role === 'admin';
};

/**
 * Redirects the user based on their role after successful login.
 * Admins are redirected to the admin panel, regular users to the user report page,
 * and unauthenticated users to the login page.
 */
export const redirectByRole = () => {
    if (isAdmin()) {
        navigateTo('admin-panel.html');
    } else if (isAuthenticated()) {
        navigateTo('user-report.html');
    } else {
        navigateTo('login.html');
    }
};

/**
 * Performs an authentication and authorization check when a page loads.
 * It redirects users if they are not authorized to access the current page.
 */
export const checkAuth = () => {
    const path = window.location.pathname.split('/').pop();
    const currentUser = getCurrentUser();

    // Pages accessible without authentication.
    const publicPages = ['index.html', 'login.html'];

    // If the user is on a public page and already logged in, redirect them based on their role.
    if (publicPages.includes(path) && currentUser) {
        redirectByRole();
        return;
    }

    // If the user is not logged in and tries to access a protected page, redirect to login.
    if (!publicPages.includes(path) && !currentUser) {
        navigateTo('login.html');
        return;
    }

    // If the user is logged in but is not an admin and tries to access admin-panel.html,
    // redirect them to the user report page.
    if (path === 'admin-panel.html' && currentUser && currentUser.role !== 'admin') {
        navigateTo('user-report.html'); // Redirect to the user report page.
        return;
    }
};

// Initialize data and set up global listeners when the DOM is fully loaded.
document.addEventListener('DOMContentLoaded', () => {
    // Initialize default data from JSON on first load
    try { initializeData(); } catch (e) { console.warn('initializeData error', e); }

    // Dynamically render navbar: account link label/target, settings visibility, and auth action
    const updateAuthNav = () => {
        const navList = document.querySelector('header nav ul');
        if (!navList) return;

        // Remove any existing auth-specific items
        navList.querySelectorAll('.logout-link, .signup-link').forEach(el => el.closest('li')?.remove());

        // Update account link (login/dashboard) label and href
        const accountLink = navList.querySelector('a[href="login.html"]');
        if (accountLink) {
            if (isAuthenticated()) {
                accountLink.textContent = 'Mon Espace';
                accountLink.setAttribute('href', isAdmin() ? 'admin-panel.html' : 'user-report.html');
            } else {
                accountLink.textContent = 'Connexion';
                accountLink.setAttribute('href', 'login.html');
            }
        }

        // Show/Hide settings link based on auth
        const settingsLink = navList.querySelector('a[href="settings.html"]');
        if (settingsLink) {
            const li = settingsLink.closest('li');
            if (li) li.style.display = isAuthenticated() ? '' : 'none';
        }

        const li = document.createElement('li');
        if (isAuthenticated()) {
            const a = document.createElement('a');
            a.href = '#';
            a.className = 'logout-link';
            a.textContent = 'Déconnexion';
            a.addEventListener('click', (e) => { e.preventDefault(); logout(); });
            li.appendChild(a);
        } else {
            const a = document.createElement('a');
            a.href = 'login.html';
            a.className = 'signup-link';
            a.textContent = "S'inscrire";
            li.appendChild(a);
        }
        navList.appendChild(li);
    };

    // Initial render and also re-run after potential auth state changes
    updateAuthNav();
    document.addEventListener('authchange', updateAuthNav);

    // Run auth checks
    checkAuth();
});