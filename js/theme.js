/*
 * Fichier: theme.js
 * Nouveau système de thème robuste, piloté par un attribut data-theme sur <html>.
 * - Source de vérité: document.documentElement.dataset.theme ('light' | 'dark')
 * - Persistance: localStorage('theme')
 * - Fallback: prefers-color-scheme si aucune préférence enregistrée
 * - API: initTheme(), setTheme(mode), getTheme(), toggleTheme()
 * - Événement: 'themechange' émis sur document avec detail { theme }
 * Aucun style inline: tout passe par les variables CSS définies dans styles.css.
 */

/**
 * Fonction: toggleTheme
 * Description: Bascule le mode sombre (dark mode) de l'application.
 * Elle ajoute ou retire la classe 'dark-mode' de l'élément <body> et met à jour
 * la préférence de thème dans le localStorage. De plus, elle applique des styles
 * en ligne dynamiques aux éléments header, footer et main pour assurer une transition
 * visuelle immédiate et cohérente avec le thème.
 */
const STORAGE_KEY = 'theme';

function dispatchThemeChange(theme) {
    document.dispatchEvent(new CustomEvent('themechange', { detail: { theme } }));
}

function getSystemPreferredTheme() {
    try {
        return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch { return 'light'; }
}

export function getTheme() {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'dark' || attr === 'light') return attr;
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'dark' || stored === 'light') return stored;
    return getSystemPreferredTheme();
}

export function setTheme(mode) {
    const theme = mode === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem(STORAGE_KEY, theme); } catch {}
    // Synchronise l'interrupteur des paramètres si présent
    const settingsToggle = document.getElementById('theme-toggle');
    if (settingsToggle) settingsToggle.checked = theme === 'dark';
    dispatchThemeChange(theme);
}

export function toggleTheme() {
    setTheme(getTheme() === 'dark' ? 'light' : 'dark');
}

/**
 * Fonction: saveTheme
 * Description: Sauvegarde la préférence de thème de l'utilisateur dans le localStorage.
 * Cela permet de conserver le thème choisi même après la fermeture du navigateur.
 * @param {string} theme - La chaîne de caractères représentant le thème à sauvegarder ('dark' ou 'light').
 */
function saveTheme(theme) { /* legacy no-op retained for backward compat */ }

/**
 * Fonction: loadTheme
 * Description: Charge la préférence de thème depuis le localStorage et l'applique au <body>.
 * Si aucune préférence n'est trouvée (première visite), le thème par défaut est le mode clair.
 * Cette fonction est appelée au chargement initial de la page.
 */
export function loadTheme() { setTheme(getTheme()); }

export function initTheme() {
    // Applique immédiatement le thème calculé
    setTheme(getTheme());
    // Met à jour si l’utilisateur change la préférence système (si aucune préférence stockée)
    try {
        const mql = window.matchMedia('(prefers-color-scheme: dark)');
        const onChange = () => {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored !== 'dark' && stored !== 'light') setTheme(getSystemPreferredTheme());
        };
        if (mql && mql.addEventListener) mql.addEventListener('change', onChange);
        else if (mql && mql.addListener) mql.addListener(onChange);
    } catch {}
}

// Écouteur d'événement: DOMContentLoaded
// Description: S'assure que le thème est chargé dès que le contenu du DOM est entièrement analysé.
// Cela garantit que le thème correct est appliqué avant que l'utilisateur n'interagisse avec la page.
document.addEventListener('DOMContentLoaded', initTheme);
