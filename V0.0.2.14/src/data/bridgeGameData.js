// Bridge module: after legacy scripts have been loaded, collect commonly used data
// objects from the global scope and store them under window.GAME_DATA for future modules.

const keys = [
    'LUXURY_GOODS_TEMPLATES', 'MINISTRIES', 'FACULTIES', 'TV_PROGRAMS', 'PRIVATE_JET_TYPES',
    'CHARTER_CONTRACTS', 'TAX_RATES', 'PERSONAL_INCOME_TAX_BRACKETS', 'POLITICIAN_DUTIES',
    'PILOT_DUTIES', 'POLICE_DUTIES', 'MEDICAL_DUTIES', 'LAWYER_DUTIES', 'FINANCE_CAREER_DUTIES',
    'REAL_ESTATE_DUTIES', 'SENATOR_DUTIES', 'TECH_DUTIES', 'MILITARY_DUTIES', 'TEACHER_DUTIES',
    'MARKETING_DUTIES', 'CHEF_DUTIES', 'ARTIST_DUTIES', 'CONSULTANT_DUTIES', 'IT_CAREER_DUTIES',
    'SCIENTIST_ACADEMIC_DUTIES'
];

window.GAME_DATA = window.GAME_DATA || {};

keys.forEach(k => {
    if (typeof window[k] !== 'undefined') {
        // Attach reference (do not deep clone to keep memory/time low)
        window.GAME_DATA[k] = window[k];
    }
});

// Export the central GAME_DATA for ES modules
export default window.GAME_DATA;

// Also export named getters for convenience
export function get(key) {
    return window.GAME_DATA ? window.GAME_DATA[key] : undefined;
}
