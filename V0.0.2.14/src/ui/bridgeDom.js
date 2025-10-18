// Bridge DOM elements into window.UI for use by new ES modules.
// This does not remove or modify legacy code that also queries DOM — it provides a shared access point.

const ids = [
    // Header controls
    'saveBtn','loadBtn','restartBtn','devModeBtn',
    // Stats
    'cashValue','netWorthValue','gdpValue','happinessValue','debtValue','date','economyStatus',
    // Buttons
    'nextDayBtn',
    // Tabs and tab contents
    // The code can query more specific ids as needed; we collect common ones present in the HTML
    'careerTab','educationTab','freelanceTab','investmentsTab','realEstateTab','businessTab','bankTab','lifestyleTab',
    // Containers
    'notificationLog','promotionModal','gameOverModal','promotionDescription','closePromotionBtn',
    'confirmModal','confirmMessage','confirmYesBtn','confirmNoBtn','choiceModal','choiceTitle','choiceDescription','choiceButtons','closeChoiceBtn',
    'budgetModal','closeBudgetBtn','gdpGrowthPercentage','budgetRevenue','budgetExpenses','budgetNetContainer','budgetNet'
];

function buildUI() {
    const UI = window.UI || {};
    ids.forEach(id => {
        const el = document.getElementById(id);
        if (el) UI[id] = el;
    });

    // Collect sets
    UI.tabs = document.querySelectorAll('.tab-button');
    UI.tabContents = document.querySelectorAll('.tab-content');
    UI.notificationLog = UI.notificationLog || document.getElementById('notificationLog');

    window.UI = UI;
    return UI;
}

// Auto-run when this script is imported after DOMContentLoaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', buildUI);
} else {
    buildUI();
}

export default buildUI;
