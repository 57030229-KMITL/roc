import dom from './domUtils.js';

// --- MODAL & NOTIFICATION LOGIC ---

let confirmCallback = null;
let choiceCallback = null;

/**
 * Adds a message to the notification log in the UI.
 * @param {string} message The message to display.
 * @param {'info'|'success'|'error'|'warning'} type The type of message, for styling.
 */
export function addLogEntry(message, type = 'info') {
    const notificationLogEl = dom.resolve('notificationLog');
    if (!notificationLogEl) return;

    const placeholder = notificationLogEl.querySelector('p');
    if (placeholder) placeholder.remove();

    const eventDiv = document.createElement('div');
    eventDiv.className = 'text-sm p-2 bg-white rounded shadow-sm border-l-4';

    switch (type) {
        case 'success': eventDiv.classList.add('border-green-500'); break;
        case 'error': eventDiv.classList.add('border-red-500'); break;
        case 'warning': eventDiv.classList.add('border-yellow-500'); break;
        case 'info':
        default: eventDiv.classList.add('border-blue-500'); break;
    }

    const p = document.createElement('p');
    p.className = 'text-gray-800';
    p.textContent = message;
    eventDiv.appendChild(p);
    notificationLogEl.prepend(eventDiv);
}

/**
 * Shows a simple event notification.
 * @param {{title: string, description: string, effect?: function}} event 
 */
export function showEvent(event) {
    // Sanitize input to prevent XSS
    const title = String(event.title || '').replace(/[<>"'&]/g, '');
    const description = String(event.description || '').replace(/[<>"'&]/g, '');
    addLogEntry(`${title}: ${description}`);
    if (event.effect && typeof event.effect === 'function') {
        event.effect();
    }
}

/**
 * Shows a confirmation modal with a message and a callback for the 'Yes' button.
 * @param {string} message The message to display.
 * @param {function} callback The function to execute when 'Yes' is clicked.
 */
export function showConfirmModal(message, callback) {
    dom.setText('confirmMessage', message);
    confirmCallback = callback;
    dom.resolve('confirmModal').classList.remove('opacity-0', 'pointer-events-none');
}

export function hideConfirmModal() {
    dom.resolve('confirmModal').classList.add('opacity-0', 'pointer-events-none');
    confirmCallback = null;
}

/**
 * Shows a modal with multiple choices.
 * @param {string} title The modal title.
 * @param {string} description The modal description.
 * @param {Array<{id: string, text: string, description?: string}>} choices Array of choice objects.
 * @param {function} callback The function to execute when a choice is made.
 */
export function showChoiceModal(title, description, choices, callback) {
    dom.setText('choiceTitle', title);
    dom.setText('choiceDescription', description);
    const choiceButtonsEl = dom.resolve('choiceButtons');
    choiceButtonsEl.innerHTML = '';

    choices.forEach(choice => {
        const button = document.createElement('button');
        button.className = 'main-button w-full text-left';
        button.textContent = choice.text;
        if (choice.description) {
            const desc = document.createElement('div');
            desc.className = 'text-xs font-normal';
            desc.textContent = choice.description;
            button.appendChild(desc);
        }
        button.onclick = () => {
            if (callback) callback(choice.id);
            hideChoiceModal();
        };
        choiceButtonsEl.appendChild(button);
    });

    choiceCallback = callback; // Fallback for close button
    dom.resolve('choiceModal').classList.remove('opacity-0', 'pointer-events-none');
}

export function hideChoiceModal() {
    dom.resolve('choiceModal').classList.add('opacity-0', 'pointer-events-none');
    choiceCallback = null;
}

/**
 * Shows the promotion modal.
 * @param {string} description The promotion message.
 */
export function showPromotionModal(description) {
    dom.setText('promotionDescription', description);
    dom.resolve('promotionModal').classList.remove('opacity-0', 'pointer-events-none');
}

export function hidePromotionModal() {
    dom.resolve('promotionModal').classList.add('opacity-0', 'pointer-events-none');
}

/**
 * Shows the game over modal.
 * @param {string} title The game over title.
 * @param {string} description The game over reason.
 */
export function showGameOverModal(title, description) {
    dom.setText('gameOverTitle', title);
    dom.setText('gameOverDescription', description);
    dom.resolve('gameOverModal').classList.remove('opacity-0', 'pointer-events-none');
}
