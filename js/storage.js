// js/storage.js
// This script manages persistent data storage using localStorage for the crime reporting system.
// It provides core functions for loading/saving data, initializing default data from JSON files,
// and managing user and crime report data with error handling and unique ID generation.

/**
 * Loads data from localStorage with error handling and default value fallback.
 * Parses JSON data and returns a default value if the key doesn't exist or parsing fails.
 * @param {string} key - The localStorage key to retrieve data from.
 * @param {Array} defaultValue - The value to return if the key is missing or invalid (defaults to empty array).
 * @returns {Array} The parsed data or the default value.
 */
export const loadFromLocalStorage = (key, defaultValue = []) => {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
        console.error(`Erreur lors du chargement de ${key} depuis localStorage:`, error);
        return defaultValue;
    }
};

/**
 * Saves data to localStorage with JSON stringification and error handling.
 * @param {string} key - The localStorage key to save data under.
 * @param {Array} data - The data to be saved (must be JSON-serializable).
 */
export const saveToLocalStorage = (key, data) => {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
        console.error(`Erreur lors de la sauvegarde de ${key} dans localStorage:`, error);
    }
};

/**
 * Initializes default user and crime report data from JSON files if localStorage is empty.
 * Fetches data from ./data/users.json and ./data/crimes.json to populate localStorage on first load.
 */
export const initializeData = async () => {
    let users = loadFromLocalStorage('users');
    let crimes = loadFromLocalStorage('crimes');

    if (users.length === 0) {
        try {
            const response = await fetch('./data/users.json');
            const data = await response.json();
            saveToLocalStorage('users', data);
            users = data;
        } catch (error) {
            console.error('Erreur lors du chargement initial des utilisateurs:', error);
        }
    }

    if (crimes.length === 0) {
        try {
            const response = await fetch('./data/crimes.json');
            const data = await response.json();
            saveToLocalStorage('crimes', data);
            crimes = data;
        } catch (error) {
            console.error('Erreur lors du chargement initial des signalements:', error);
        }
    }

    console.log('Données initialisées:', { users, crimes });
};

/**
 * Retrieves all users from localStorage.
 * Wraps the loadFromLocalStorage function to target the 'users' key specifically.
 * @returns {Array} An array of all user objects stored in localStorage.
 */
export const getUsers = () => {
    return loadFromLocalStorage('users');
};

/**
 * Adds a new user to localStorage with a unique auto-incremented ID if not provided.
 * @param {Object} user - The user object to be added (must contain required user fields).
 */
export const saveUser = (user) => {
    const users = getUsers();
    // Assign a unique ID if the user object doesn't include one
    if (!user.id) {
        user.id = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
    }
    users.push(user);
    saveToLocalStorage('users', users);
};

/**
 * Finds a user by their email address in localStorage.
 * @param {string} email - The email address to search for (case-sensitive match).
 * @returns {Object|undefined} The matching user object or undefined if no user is found.
 */
export const getUserByEmail = (email) => {
    const users = getUsers();
    return users.find(user => user.email === email);
};

/**
 * Retrieves all crime reports from localStorage.
 * Wraps the loadFromLocalStorage function to target the 'crimes' key specifically.
 * @returns {Array} An array of all crime report objects stored in localStorage.
 */
export const getCrimes = () => {
    return loadFromLocalStorage('crimes');
};

/**
 * Adds a new crime report to localStorage with a unique auto-incremented ID.
 * @param {Object} crime - The crime report object to be added (must contain required report fields).
 */
export const saveCrime = (crime) => {
    const crimes = getCrimes();
    // Assign a unique auto-incremented ID to the new crime report
    crime.id = crimes.length > 0 ? Math.max(...crimes.map(c => c.id)) + 1 : 1;
    crimes.push(crime);
    saveToLocalStorage('crimes', crimes);
};

/**
 * Updates the status of a specific crime report in localStorage.
 * Logs a warning if the crime report with the given ID is not found.
 * @param {number} crimeId - The unique ID of the crime report to update.
 * @param {string} newStatus - The new status to assign to the crime report (e.g., 'en attente', 'approuvé', 'rejeté').
 */
export const updateCrimeStatus = (crimeId, newStatus) => {
    const crimes = getCrimes();
    const crimeIndex = crimes.findIndex(crime => crime.id === crimeId);
    if (crimeIndex > -1) {
        crimes[crimeIndex].statut = newStatus;
        saveToLocalStorage('crimes', crimes);
    } else {
        console.warn(`Signalement de crime avec l'ID ${crimeId} non trouvé.`);
    }
};

/**
 * Filters crime reports to retrieve only those submitted by a specific user.
 * @param {number} userId - The unique ID of the user to filter crime reports by.
 * @returns {Array} An array of crime report objects submitted by the specified user.
 */
export const getCrimesByUser = (userId) => {
    const crimes = getCrimes();
    return crimes.filter(crime => crime.userId === userId);
};