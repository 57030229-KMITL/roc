
import { getState } from './state.js';
import dom from './ui/domUtils.js';
import { addLogEntry } from './ui/core.js';

// --- DEV MODE FUNCTIONS ---

// These functions are intended to be attached to the window object by the bootstrap process
// so they can be called from inline onclick attributes in index.html.

export function toggleDevMode() {
    const devPanel = dom.resolve('devPanel');
    if (devPanel) {
        devPanel.classList.toggle('hidden');
    }
}

export function devAddCash() {
    const state = getState();
    if (!state) return;
    const amount = parseInt(dom.resolve('devCashAmount').value);
    if (!isNaN(amount) && amount > 0) {
        state.cash += amount;
        if (window.updateUI) window.updateUI();
    }
}

export function devSetCashAmount() {
    const state = getState();
    if (!state) return;
    const el = dom.resolve('devSetCashAmount');
    if (!el) return;
    const amount = parseFloat(el.value);
    if (isNaN(amount)) return;
    const old = state.cash;
    state.cash = amount;
    addLogEntry(`[DEV] กำหนดเงินสดจาก ฿${Math.floor(old).toLocaleString()} เป็น ฿${Math.floor(amount).toLocaleString()}`, 'success');
    if (window.updateUI) window.updateUI();
}

export function devAddBudget() {
    const state = getState();
    if (!state) return;
    const amount = parseInt(dom.resolve('devBudgetAmount').value);
    if (!isNaN(amount) && amount > 0) {
        state.government.budget += amount;
        addLogEntry(`[DEV] เพิ่มงบประมาณแผ่นดินจำนวน ฿${amount.toLocaleString()}`, 'success');
        if (window.updateUI) window.updateUI();
    }
}

export function devAddDays() {
    const days = parseInt(dom.resolve('devDaysAmount').value);
    if (!isNaN(days) && days > 0) {
        const nextDayBtn = dom.resolve('nextDayBtn');
        if (nextDayBtn) nextDayBtn.disabled = true;
        
        // This relies on the global nextDay function
        if (window.nextDay) {
            for (let i = 0; i < days; i++) {
                window.nextDay();
            }
        }
        
        if (nextDayBtn) nextDayBtn.disabled = false;
    }
}

export function devAddSkill() {
    const state = getState();
    if (!state) return;
    const skillId = dom.resolve('devSkillSelect').value;
    const amount = parseInt(dom.resolve('devSkillAmount').value);
    if (skillId && !isNaN(amount)) {
        // SKILL_CAPS is a global from gameData.js
        const skillCap = window.SKILL_CAPS ? window.SKILL_CAPS[skillId] : 100;
        state.skills[skillId] = Math.min(skillCap, (state.skills[skillId] || 0) + amount);
        if (window.updateUI) window.updateUI();
    }
}

export function devGrantEducation() {
    const state = getState();
    if (!state) return;
    const degreeId = dom.resolve('devEducationSelect').value;
    if (degreeId && !state.degrees.includes(degreeId)) {
        state.degrees.push(degreeId);
        if (window.updateUI) window.updateUI();
    }
}

export function devForcePromotion() {
    addLogEntry('[DEV] Force Promotion button clicked.', 'info');
    const state = getState();
    if (!state || !state.career.id) {
        addLogEntry('[DEV] Promotion failed: You do not have a job.', 'error');
        return;
    }

    const career = window.CAREERS ? window.CAREERS[state.career.id] : null;
    if (!career) {
        addLogEntry(`[DEV] Promotion failed: Cannot find data for career ID: ${state.career.id}.`, 'error');
        return;
    }

    let promoted = false;
    if (career.isComplex) {
        const currentLevelData = career.levels[state.career.level];
        if (currentLevelData && currentLevelData.next && currentLevelData.next.length > 0) {
            state.career.level = currentLevelData.next[0]; // Promote to the first available path
            state.career.daysInLevel = 0;
            promoted = true;
        }
    } else {
        if (state.career.level < career.levels.length - 1) {
            state.career.level++;
            state.career.daysInLevel = 0;
            promoted = true;
        }
    }

    if (promoted) {
        addLogEntry('[DEV] Promotion successful!', 'success');
    } else {
        addLogEntry('[DEV] Promotion failed: Already at the highest level.', 'warning');
    }

    if (window.updateUI) window.updateUI();
}

export function devSetEconomy() {
    const state = getState();
    if (!state) return;
    const economyCycle = dom.resolve('devEconomySelect').value;
    if (economyCycle) {
        state.economy.cycle = economyCycle;
        addLogEntry(`[DEV] เปลี่ยนสถานะเศรษฐกิจเป็น: ${economyCycle}`, 'info');
        if (window.updateUI) window.updateUI();
    }
}

export function devMaxAllSkills() {
    const state = getState();
    if (!state) return;
    
    // SKILL_CAPS is a global from gameData.js
    if (window.SKILL_CAPS) {
        for (const skillId in window.SKILL_CAPS) {
            state.skills[skillId] = window.SKILL_CAPS[skillId];
        }
    }
    
    addLogEntry('[DEV] อัปเกรดทักษะทั้งหมดเป็นระดับสูงสุดแล้ว!', 'success');
    if (window.updateUI) window.updateUI();
}
