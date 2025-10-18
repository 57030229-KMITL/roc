import dom from './domUtils.js';

// Tabs module: initializes main tab click handlers and provides bank tab helpers.

export function initTabs() {
    if (document.body.dataset.tabsInit === '1') return; // already initialized
    document.body.dataset.tabsInit = '1';

    const tabs = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');

    const stockMarketEl = document.getElementById('stockMarket');
    const summaryEl = document.getElementById('governmentFinanceSummary');

    tabs.forEach(tab => {
        // avoid double-binding by checking a flag
        if (tab.dataset.bound === '1') return;
        tab.dataset.bound = '1';

        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(c => c.classList.add('hidden'));
            tab.classList.add('active');

            const contentId = tab.dataset.tab + 'Tab';
            const activeTab = document.getElementById(contentId);
            if (activeTab) activeTab.classList.remove('hidden');

            // investments setup
            if (tab.dataset.tab === 'investments') {
                if (stockMarketEl && stockMarketEl.innerHTML === '') {
                    if (typeof window.setupStocksUI === 'function') {
                        window.setupStocksUI();
                    }
                }
            }

            // show government summary for politicians
            try {
                const s = (window.state) ? window.state : (window.getState ? window.getState() : null);
                const isPolitician = s && (s.career && (s.career.id === 'politician' || s.career.id === 'senator'));
                if (tab.dataset.tab === 'career' && isPolitician) {
                    if (summaryEl) summaryEl.classList.remove('hidden');
                } else {
                    if (summaryEl) summaryEl.classList.add('hidden');
                }
            } catch (e) {
                // ignore
            }
        });
    });
}

export function switchBankTab(tabName, businessId) {
    const business = (window.state && window.state.businesses) ? window.state.businesses.find(b => b.id === businessId) : null;
    if (!business) return;

    // Sanitize inputs to prevent XSS
    const safeTabName = String(tabName).replace(/[^a-zA-Z0-9_-]/g, '');
    const safeBusinessId = Number(business.id);
    if (isNaN(safeBusinessId)) return;

    document.querySelectorAll('.tab-button-bank').forEach(btn => btn.classList.remove('active'));
    // Use data attributes instead of onclick for safer selection
    const btn = document.querySelector(`.tab-button-bank[data-tab="${safeTabName}"][data-business-id="${safeBusinessId}"]`);
    if (btn) btn.classList.add('active');

    const contentEl = document.getElementById('bank-tab-content');
    if (!contentEl) return;

    if (tabName === 'lending') {
        if (typeof window.renderBankLendingTab === 'function') {
            window.renderBankLendingTab(business, contentEl);
        }
    } else if (tabName === 'investment' || tabName === 'investments') {
        if (typeof window.renderBankInvestmentTab === 'function') {
            window.renderBankInvestmentTab(business, contentEl);
        }
    } else {
        // default fallback
        contentEl.textContent = '';
    }
}

export function switchBankManagementTab(businessId, tabName) {
    const business = (window.state && window.state.businesses) ? window.state.businesses.find(b => b.id === businessId) : null;
    if (!business) return;

    const selector = `#bank-tabs-${businessId} .tab-button-bank`;
    document.querySelectorAll(selector).forEach(btn => btn.classList.remove('active'));
    const target = document.querySelector(`#bank-tabs-${businessId} .tab-button-bank[data-tab="${tabName}"]`);
    if (target) target.classList.add('active');

    const contentEl = document.getElementById(`bank-management-content-container-${businessId}`);
    if (!contentEl) return;
    contentEl.innerHTML = '';

    if (tabName === 'lending') {
        if (typeof window.renderBankLendingTab === 'function') window.renderBankLendingTab(business, contentEl);
    } else if (tabName === 'products') {
        if (typeof window.renderBankProductsTab === 'function') window.renderBankProductsTab(business, contentEl);
    } else if (tabName === 'upgrades') {
        if (typeof window.renderBankUpgradesTab === 'function') window.renderBankUpgradesTab(business, contentEl);
    } else if (tabName === 'policy') {
        if (typeof window.renderBankPolicyTab === 'function') window.renderBankPolicyTab(business, contentEl);
    } else if (tabName === 'insurance') {
        if (typeof window.renderBankInsuranceTab === 'function') window.renderBankInsuranceTab(business, contentEl);
    }
}

// Attach globals for backward compatibility with inline onclick attributes
window.switchBankTab = switchBankTab;
window.switchBankManagementTab = switchBankManagementTab;

export default { initTabs, switchBankTab, switchBankManagementTab };
