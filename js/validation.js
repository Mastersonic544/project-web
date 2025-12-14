/**
 * @file js/validation.js
 * @description Handles form validation for various input fields.
 * This file provides utility functions to validate individual input elements and entire forms,
 * as well as setting up real-time validation feedback.
 */

// Gère la validation des formulaires

/**
 * Valide un champ de formulaire.
 * @param {HTMLElement} inputElement - L'élément input à valider.
 * @returns {boolean} - True si le champ est valide, False sinon.
 * @description Checks the validity of a given input element using its built-in `checkValidity()` method.
 * Applies Bootstrap's `is-valid` or `is-invalid` classes based on the validation result.
 */
export const validateInput = (inputElement) => {
    if (inputElement.checkValidity()) {
        inputElement.classList.remove('is-invalid');
        inputElement.classList.add('is-valid');
        return true;
    } else {
        inputElement.classList.remove('is-valid');
        inputElement.classList.add('is-invalid');
        return false;
    }
};

/**
 * Valide un formulaire complet.
 * @param {HTMLFormElement} formElement - L'élément formulaire à valider.
 * @returns {boolean} - True si tous les champs du formulaire sont valides, False sinon.
 * @description Iterates through all input, select, and textarea elements within a form
 * and validates each one using `validateInput`. Returns `true` only if all fields are valid.
 */
export const validateForm = (formElement) => {
    let isValid = true;
    const inputs = formElement.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        if (!validateInput(input)) {
            isValid = false;
        }
    });
    return isValid;
};

/**
 * Ajoute des écouteurs d'événements pour la validation en temps réel.
 * @param {HTMLFormElement} formElement - L'élément formulaire.
 * @description Sets up event listeners for 'input' and 'blur' events on all input, select,
 * and textarea elements within a form to provide real-time validation feedback as the user types or leaves a field.
 */
export const setupRealtimeValidation = (formElement) => {
    const inputs = formElement.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('input', () => validateInput(input));
        input.addEventListener('blur', () => validateInput(input));
    });
};