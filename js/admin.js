// js/admin.js
// This script manages the administrative functionalities of the crime reporting system.
// It handles loading, saving, displaying, filtering, searching, approving, and rejecting crime reports.
// It interacts with localStorage for data persistence and uses imported functions for user authentication and data storage.

import { getCurrentUser } from './router.js';
import { loadFromLocalStorage, saveToLocalStorage, getUsers, initializeData } from './storage.js';

/**
 * @typedef {Object} Crime
 * @property {string} id - Unique identifier for the crime.
 * @property {string} date - Date and time of the crime.
 * @property {string} type - Type of infraction.
 * @property {string} location - Location of the crime.
 * @property {string} description - Detailed description of the crime.
 * @property {string} status - Current status of the crime (pending, approved, rejected).
 * @property {string} reporterId - ID of the user who reported the crime.
 * @property {string} [retrievalCode] - Code for retrieving the report, if approved.
 */

// Helpers to normalize status between FR and EN
function normalizeStatus(raw) {
    if (!raw) return 'pending';
    const v = String(raw).toLowerCase();
    if (v === 'approuvé' || v === 'approved') return 'approved';
    if (v === 'rejeté' || v === 'rejete' || v === 'rejected') return 'rejected';
    if (v === 'en attente' || v === 'pending') return 'pending';
    return 'pending';
}

function toFrenchStatus(en) {
    switch (normalizeStatus(en)) {
        case 'approved': return 'approuvé';
        case 'rejected': return 'rejeté';
        default: return 'en attente';
    }
}

/**
 * Loads crime data. For client-side simulation, it loads from localStorage.
 * In a real application, this would fetch from a server-side API (e.g., /api/crimes).
 * @returns {Promise<Array<Crime>>} A promise that resolves with an array of crime objects.
 */
async function getCrimes() {
    // Simulate fetching from a server or loading from a local JSON file.
    // For this client-side implementation, we'll use localStorage.
    return loadFromLocalStorage('crimes') || [];
}

/**
 * Saves crime data. For client-side simulation, it saves to localStorage.
 * In a real application, this would send data to a server-side API (e.g., POST /api/crimes).
 * @param {Array<Crime>} crimes - The array of crime objects to save.
 * @returns {Promise<void>} A promise that resolves when the crimes are saved.
 */
async function saveCrimes(crimes) {
    // Simulate saving to a server or local JSON file.
    // For this client-side implementation, we'll use localStorage.
    saveToLocalStorage('crimes', crimes);
}

/**
 * Displays crimes in the admin panel table.
 * It dynamically generates table rows based on the provided crime data and updates report counters.
 * @param {Array<Crime>} crimesToDisplay - Optional array of crimes to display. If not provided, fetches all crimes.
 */
async function loadCrimes(crimesToDisplay) {
    const tableBody = document.querySelector('#admin-crimes-table-body');
    if (!tableBody) {
        console.warn('Table body element not found');
        return;
    }

    const crimes = crimesToDisplay || await getCrimes();
    const users = getUsers();
    
    console.log('Loading crimes:', crimes);
    console.log('Users:', users);
    
    tableBody.innerHTML = ''; // Clear the table

    let pendingCount = 0;
    let approvedCount = 0;
    let rejectedCount = 0;

    if (!crimes || crimes.length === 0) {
        const emptyRow = tableBody.insertRow();
        emptyRow.innerHTML = '<td colspan="6" style="text-align: center; padding: 20px; color: #999;">Aucun signalement pour le moment.</td>';
    }

    crimes.forEach(crime => {
        const statusValue = normalizeStatus(crime.status || crime.statut);
        
        // Get user information
        const userId = crime.reporterId || crime.userId;
        const reporterUser = users.find(u => String(u.id) === String(userId));
        const userDisplay = reporterUser ? `${reporterUser.prenom} ${reporterUser.nom}` : `User#${userId}`;
        
        // Format date: combine date and time fields if available
        let dateDisplay = '';
        if (crime.date) {
            const dateStr = crime.date;
            const timeStr = crime.heure || '00:00';
            try {
                const dateObj = new Date(`${dateStr}T${timeStr}`);
                dateDisplay = dateObj.toLocaleString('fr-FR');
            } catch (e) {
                dateDisplay = `${dateStr} ${timeStr}`;
            }
        }
        
        const row = tableBody.insertRow();
        let statusClass = '';
        switch (statusValue) {
            case 'approved':
                statusClass = 'status-approved';
                approvedCount++;
                break;
            case 'rejected':
                statusClass = 'status-rejected';
                rejectedCount++;
                break;
            case 'pending':
            default:
                statusClass = 'status-pending';
                pendingCount++;
                break;
        }

        // Populate table row with crime details and action buttons.
        // Buttons are disabled if the crime is not in 'pending' status.
        row.innerHTML = `
            <td>${crime.id}</td>
            <td>${dateDisplay}</td>
            <td>${crime.type}</td>
            <td>${userDisplay}</td>
            <td><span class="${statusClass}">${toFrenchStatus(statusValue)}</span></td>
            <td>
                <button class="btn btn-success approve-btn" data-id="${crime.id}" ${statusValue !== 'pending' ? 'disabled' : ''}>Approuver</button>
                <button class="btn btn-danger reject-btn" data-id="${crime.id}" ${statusValue !== 'pending' ? 'disabled' : ''}>Rejeter</button>
            </td>
        `;
    });

    // Update the display counters for pending, approved, and rejected reports.
    const total = pendingCount + approvedCount + rejectedCount;
    const totalEl = document.getElementById('total-crimes');
    const pendingEl = document.getElementById('pending-crimes');
    const approvedEl = document.getElementById('approved-crimes');
    const rejectedEl = document.getElementById('rejected-crimes');
    if (totalEl) totalEl.textContent = total;
    if (pendingEl) pendingEl.textContent = pendingCount;
    if (approvedEl) approvedEl.textContent = approvedCount;
    if (rejectedEl) rejectedEl.textContent = rejectedCount;

    // Attach event listeners to the newly created buttons.
    attachAdminEventListeners();
}

/**
 * Filters the crime table by status.
 * Fetches all crimes, then filters them based on the provided status, and reloads the table.
 * @param {string} status - The status to filter by (e.g., 'pending', 'approved', 'rejected', 'all').
 */
async function filterByStatus(status) {
    const allCrimes = await getCrimes();
    if (status === 'all') {
        loadCrimes(allCrimes);
    } else {
        const filteredCrimes = allCrimes.filter(crime => normalizeStatus(crime.status || crime.statut) === status);
        loadCrimes(filteredCrimes);
    }
}

/**
 * Searches the crime table by type, location, or user name.
 * Fetches all crimes, then filters them based on a case-insensitive search query, and reloads the table.
 * @param {string} query - The search query.
 */
async function searchCrimes(query) {
    const allCrimes = await getCrimes();
    const users = getUsers();
    const lowerCaseQuery = query.toLowerCase();
    
    const searchedCrimes = allCrimes.filter(crime => {
        const userId = crime.reporterId || crime.userId;
        const reporterUser = users.find(u => u.id === userId);
        const userDisplay = reporterUser ? `${reporterUser.prenom} ${reporterUser.nom}` : `User#${userId}`;
        
        return (crime.type || '').toLowerCase().includes(lowerCaseQuery) ||
               (crime.location || crime.localisation || '').toLowerCase().includes(lowerCaseQuery) ||
               userDisplay.toLowerCase().includes(lowerCaseQuery) ||
               String(crime.id).includes(lowerCaseQuery);
    });
    loadCrimes(searchedCrimes);
}

/**
 * Approves a crime and generates a random retrieval code.
 * Updates the crime's status to 'approved' and assigns a unique retrieval code.
 * @param {string} crimeId - The ID of the crime to approve.
 */
async function approveCrime(crimeId) {
    let crimes = await getCrimes();
    const crimeIndex = crimes.findIndex(c => String(c.id) === String(crimeId));

    const currentStatus = normalizeStatus(crimes[crimeIndex]?.status || crimes[crimeIndex]?.statut);
    if (crimeIndex > -1 && currentStatus === 'pending') {
        crimes[crimeIndex].status = 'approved';
        crimes[crimeIndex].statut = toFrenchStatus('approved');
        // Generate a random alphanumeric retrieval code.
        const code = Math.random().toString(36).substring(2, 8).toUpperCase();
        crimes[crimeIndex].retrievalCode = code;
        crimes[crimeIndex].codeRetrait = code;
        await saveCrimes(crimes);
        await loadCrimes(); // Refresh the table to reflect the change.
    }
}

/**
 * Rejects a crime.
 * Updates the crime's status to 'rejected' and removes any associated retrieval code.
 * @param {string} crimeId - The ID of the crime to reject.
 */
async function rejectCrime(crimeId) {
    let crimes = await getCrimes();
    const crimeIndex = crimes.findIndex(c => String(c.id) === String(crimeId));

    const currentStatus = normalizeStatus(crimes[crimeIndex]?.status || crimes[crimeIndex]?.statut);
    if (crimeIndex > -1 && currentStatus === 'pending') {
        crimes[crimeIndex].status = 'rejected';
        crimes[crimeIndex].statut = toFrenchStatus('rejected');
        delete crimes[crimeIndex].retrievalCode; // Remove retrieval code if it exists.
        delete crimes[crimeIndex].codeRetrait;
        await saveCrimes(crimes);
        await loadCrimes(); // Refresh the table to reflect the change.
    }
}

/**
 * Attaches event listeners for admin panel actions.
 * This includes listeners for approve/reject buttons, status filter, and search input.
 */
function attachAdminEventListeners() {
    // Attach click listeners to all approve buttons.
    document.querySelectorAll('.approve-btn').forEach(button => {
        button.onclick = () => approveCrime(button.dataset.id);
    });

    // Attach click listeners to all reject buttons.
    document.querySelectorAll('.reject-btn').forEach(button => {
        button.onclick = () => rejectCrime(button.dataset.id);
    });

    // Attach change listener to the status filter dropdown.
    const filterStatus = document.getElementById('filter-status');
    if (filterStatus) {
        filterStatus.onchange = (e) => filterByStatus(e.target.value);
    }

    // Attach keyup listener to the search input for real-time searching.
    const searchInput = document.getElementById('search-report');
    if (searchInput) {
        searchInput.onkeyup = (e) => searchCrimes(e.target.value);
    }
}

/**
 * Retrieves personal crime history for the current user.
 * Filters all crimes to find those reported by the currently logged-in user.
 * @returns {Promise<Array<Crime>>} A promise that resolves with an array of crime objects reported by the current user.
 */
async function getCrimesByUser() {
    const currentUser = getCurrentUser();
    if (!currentUser) {
        return [];
    }
    const allCrimes = await getCrimes();
    return allCrimes.filter(crime => String(crime.reporterId || crime.userId) === String(currentUser.id));
}

// Export functions for use in other modules.
export {
    getCrimes,
    saveCrimes,
    loadCrimes,
    filterByStatus,
    searchCrimes,
    approveCrime,
    rejectCrime,
    getCrimesByUser,
    attachAdminEventListeners
};