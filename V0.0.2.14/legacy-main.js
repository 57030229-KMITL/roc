// --- GAME STATE ---
// --- GAME STATE ---
const state = {
    cash: 500,
    savingsBalance: 0,
    annualIncome: 0, 
    maxedOutCareerId: null, // <<-- เพิ่มบรรทัดนี้
    activeBuffs: [],
    happiness: 70,
    isLivingOnLoan: false,
    date: { day: 1, year: 1 },
    economy: { cycle: 'stable', daysInCycle: 0, tempModifier: 0, policyRate: 0.03, marketDemand: 1.0, personalLoanRate: 0.05 },// << เพิ่ม personalLoanRate
    daysInBankruptcy: 0,
    degrees: [],
    luxuryMarket: [],
    isEducating: null,
    dutyCounters: {},
    government: {
        budget: 50000000,
        gdp: 1000000000,
        gdpGrowthModifier: 0,
        nationalTaxRate: 0.05,
        cabinet: {}, // { ministryId: candidateId, ... }
        dailyMinisterCandidates: {}, // { ministryId: [candidate, ...], ... }
        publicOpinion: 60,
        deputyPms: [null, null, null, null], // Array สำหรับรองนายกฯ 4 ตำแหน่ง
        dailyDeputyPmCandidates: [], // แคนดิเดตรายวันสำหรับรองนายกฯ
        // เพิ่มหนี้เริ่มต้นเพื่อให้มีการจ่ายดอกเบี้ยในวันแรก
        debtPayments: [
             { 
                 description: 'ดอกเบี้ยพันธบัตรรัฐบาล (เก่า)', 
                 dailyPayment: 1.37, // 50000 * 0.01 / 365 = ~1.37
                 principal: 50000, 
                 daysRemaining: 3650, 
                 bondSymbol: 'GOV_BOND' 
             }
        ],
        policies: [],
        daysUntilElection: 1825
    },
    skills: { finance: 0, marketing: 0, leadership: 0, programming: 0, negotiation: 0, research: 0, creativity: 0, logic: 0, mechanics: 0, charisma: 0, writing: 0, art: 0, science: 0, cooking: 0 },
    career: { id: null, level: 0, daysInLevel: 0, specialDutyUsedToday: false },
    assets: { stocks: {}, realEstate: [], purchasedLifestyle: [] },
    businesses: [],
    loans: [],
    currentLifestyleId: 'modest',
    ui: { selectedBusinessId: null },
    netWorth: 0,
    hasReachedMaxLevel: false,
    corruption: { riskLevel: 0, bannedFromPolitics: false, atonementDaysLeft: 0, reputationPoints: 0, hasFoundedCharity: false },
    pension: { isActive: false, dailyAmount: 0 }
};

// Expose legacy state to window so new ES modules can access the same object.
if (typeof window !== 'undefined') window.state = state;

window.setStockDividend = (symbol) => {
    const allStocks = { ...STOCKS };
    state.businesses.forEach(b => { if (b.isPublic) allStocks[`BIZ-${b.id}`] = { bizId: b.id, isPlayerBiz: true, currentDividendYield: b.dividendYield }; });
    const stock = allStocks[symbol];
    if (!stock) return;

    // determine if player is majority
    let playerShares = 0;
    let total = stock.totalShares || 1000000;
    if (symbol.startsWith('BIZ-')) {
        const bizId = parseInt(symbol.split('-')[1]);
        const biz = state.businesses.find(b => b.id === bizId);
        playerShares = biz ? (biz.sharesOwned || 0) : 0;
        total = biz ? (biz.totalShares || total) : total;
    } else {
        const holding = state.assets.stocks[symbol] || { shares: 0 };
        playerShares = holding.shares || 0;
    }
    const isMajority = (playerShares / total) > 0.51;
    if (!isMajority) { showEvent({ title: 'สิทธิ์ถูกปฏิเสธ', description: 'เฉพาะผู้ถือหุ้นใหญ่อย่างเดียวที่สามารถตั้งปันผลได้' }); return; }

    const input = document.getElementById(`stock-dividend-input-${symbol}`);
    if (!input) return;
    const newYield = parseFloat(input.value) / 100;
    if (!state.governanceAudit) state.governanceAudit = [];
    state.governanceAudit.push({ time: Date.now(), symbol, action: 'setDividend', by: 'player', from: stock.currentDividendYield || 0, to: newYield });

    // apply
    if (symbol.startsWith('BIZ-')) {
        const bizId = parseInt(symbol.split('-')[1]);
        const biz = state.businesses.find(b => b.id === bizId);
        if (biz) biz.dividendYield = newYield;
    } else {
        STOCKS[symbol].currentDividendYield = newYield;
    }
    addLogEntry(`ตั้งปันผลของ ${symbol} เป็น ${(newYield*100).toFixed(2)}%`, 'success');
    updateUI();
};

window.setStockCeoSalary = (symbol) => {
    const salaryEl = document.getElementById(`stock-ceo-salary-${symbol}`);
    if (!salaryEl) return;
    const newSalary = parseInt(salaryEl.value);
    if (isNaN(newSalary) || newSalary < 0) return;
    if (!state.governanceAudit) state.governanceAudit = [];
    state.governanceAudit.push({ time: Date.now(), symbol, action: 'setCeoSalary', by: 'player', to: newSalary });
    if (symbol.startsWith('BIZ-')) {
        const bizId = parseInt(symbol.split('-')[1]);
        const biz = state.businesses.find(b => b.id === bizId);
        if (biz) biz.ceoSalary = newSalary;
    } else {
        STOCKS[symbol].ceoSalary = newSalary;
    }
    addLogEntry(`ตั้งเงินเดือน CEO ของ ${symbol} เป็น ${window.__FORMAT && window.__FORMAT.formatCurrency ? window.__FORMAT.formatCurrency(newSalary) : ('$' + newSalary.toLocaleString())}`, 'success');
    updateUI();
};

window.appointStockCeo = (symbol) => {
    const nameEl = document.getElementById(`stock-ceo-name-${symbol}`);
    if (!nameEl || !nameEl.value) return;
    const newName = nameEl.value;
    if (!state.governanceAudit) state.governanceAudit = [];
    state.governanceAudit.push({ time: Date.now(), symbol, action: 'appointCeo', by: 'player', to: newName });
    if (symbol.startsWith('BIZ-')) {
        const bizId = parseInt(symbol.split('-')[1]);
        const biz = state.businesses.find(b => b.id === bizId);
        if (biz) biz.ceoName = newName;
    } else {
        STOCKS[symbol].ceoName = newName;
        // mark player as CEO owner for payout mechanics
        STOCKS[symbol].ceoOwner = 'player';
    }
    addLogEntry(`แต่งตั้ง ${newName} เป็น CEO ของ ${symbol}`, 'success');
    updateUI();
};

// [!! เพิ่มฟังก์ชันใหม่นี้เข้าไป !!]
// main.js - ในฟังก์ชัน getAllPolicies


// --- DOM ELEMENTS ---
const devSkipBtn = document.getElementById('devSkipBtn');
const cashEl = document.getElementById('cash');
const netWorthEl = document.getElementById('netWorth');
const happinessEl = document.getElementById('happiness');
const debtEl = document.getElementById('debt');
const dateEl = document.getElementById('date');
const economyStatusEl = document.getElementById('economyStatus');
const nextDayBtn = document.getElementById('nextDayBtn');
const tabs = document.querySelectorAll('.tab-button');
const tabContents = document.querySelectorAll('.tab-content');
const careerDescriptionEl = document.getElementById('careerDescription');
const careerNameEl = document.getElementById('careerName');
const careerLevelEl = document.getElementById('careerLevel');
const careerSalaryEl = document.getElementById('careerSalary');
const careerExperienceEl = document.getElementById('careerExperience');
const skillFinanceEl = document.getElementById('skillFinance');
const skillMarketingEl = document.getElementById('skillMarketing');
const skillLeadershipEl = document.getElementById('skillLeadership');
const skillProgrammingEl = document.getElementById('skillProgramming');
const skillNegotiationEl = document.getElementById('skillNegotiation');
const skillResearchEl = document.getElementById('skillResearch');
const skillCreativityEl = document.getElementById('skillCreativity');
const skillLogicEl = document.getElementById('skillLogic');
const skillMechanicsEl = document.getElementById('skillMechanics');
const skillCharismaEl = document.getElementById('skillCharisma');
const skillWritingEl = document.getElementById('skillWriting');
const skillArtEl = document.getElementById('skillArt');
const skillScienceEl = document.getElementById('skillScience');
const skillCookingEl = document.getElementById('skillCooking');
const educationStatusEl = document.getElementById('educationStatus');
const educationInProgressEl = document.getElementById('educationInProgress');
const quitJobContainerEl = document.getElementById('quitJobContainer');
const nextPromotionContainerEl = document.getElementById('nextPromotionContainer');
const stockMarketEl = document.getElementById('stockMarket');
const realEstateMarketEl = document.getElementById('realEstateMarket');
const businessTabEl = document.getElementById('businessTab');
const bankTabEl = document.getElementById('bankTab');
const lifestyleTabEl = document.getElementById('lifestyleTab');
const notificationLogEl = document.getElementById('notificationLog');
const gameOverModalEl = document.getElementById('gameOverModal');
const gameOverTitleEl = document.getElementById('gameOverTitle');
const gameOverDescriptionEl = document.getElementById('gameOverDescription');
const restartGameBtn = document.getElementById('restartGameBtn');
const promotionModalEl = document.getElementById('promotionModal');
const promotionDescriptionEl = document.getElementById('promotionDescription');
const closePromotionBtn = document.getElementById('closePromotionBtn');
const confirmModalEl = document.getElementById('confirmModal');
const confirmMessageEl = document.getElementById('confirmMessage');
const confirmYesBtn = document.getElementById('confirmYesBtn');
const confirmNoBtn = document.getElementById('confirmNoBtn');
const choiceModalEl = document.getElementById('choiceModal');
const choiceTitleEl = document.getElementById('choiceTitle');
const choiceDescriptionEl = document.getElementById('choiceDescription');
const choiceButtonsEl = document.getElementById('choiceButtons');
const closeChoiceBtn = document.getElementById('closeChoiceBtn');
const saveBtn = document.getElementById('saveBtn');
const loadBtn = document.getElementById('loadBtn');
const restartBtn = document.getElementById('restartBtn');
const gdpEl = document.getElementById('gdp');
const budgetModalEl = document.getElementById('budgetModal');
const closeBudgetBtn = document.getElementById('closeBudgetBtn');
const cashValueEl = document.getElementById('cashValue');
const netWorthValueEl = document.getElementById('netWorthValue');
const gdpValueEl = document.getElementById('gdpValue');
const happinessValueEl = document.getElementById('happinessValue');
const debtValueEl = document.getElementById('debtValue');

// Lightweight helper for legacy code: prefer window.UI (bridge) and window.__FORMAT when available.
const __domCache = new Map();
function __getEl(id) {
    if (!id) return null;
    if (__domCache.has(id)) return __domCache.get(id);
    const el = (window.UI && window.UI[id]) || document.getElementById(id) || null;
    if (el) __domCache.set(id, el);
    return el;
}
function __setText(id, value) {
    const el = (id instanceof Element) ? id : __getEl(id);
    if (!el) return false;
    const fmt = (window.__FORMAT && window.__FORMAT.formatNumber) ? window.__FORMAT.formatNumber : null;
    const newText = (typeof value === 'number' && fmt) ? fmt(value) : String(value === undefined || value === null ? '' : value);
    if (el.textContent === newText) return true;
    el.textContent = newText;
    return true;
}

// --- GAME LOGIC ---
// วางโค้ดนี้ในส่วน "⚙️ ฟังก์ชันตรรกะของเกมและธุรกิจ (Logic Functions)"
// main.js -> ในโซน Logic Functions

// main.js -> ในโซน Logic Functions

/**
 * [ฟังก์ชันใหม่] จัดการการเสนอนโยบายโดยอัตโนมัติจากรองนายกรัฐมนตรี
 * โดยรองนายกฯ จะผลักดันนโยบายที่สอดคล้องกับ "Effect" ของตนเอง
 */
// [!! วางทับฟังก์ชัน handleDeputyPmProposals เดิมทั้งหมด !!]

function handleDeputyPmProposals() {
    // สุ่มโอกาสเกิดเหตุการณ์ 5% ต่อวัน
    if (Math.random() > 0.05) return;

    // วนลูปตรวจสอบรองนายกฯ ทีละคน
    state.government.deputyPms.forEach(dpmSlot => {
        // ถ้าไม่มีการแต่งตั้ง หรือ ไม่ได้มอบหมายกระทรวงให้ดูแล ก็ข้ามไป
        if (!dpmSlot || !dpmSlot.oversees || dpmSlot.oversees.length === 0) {
            return;
        }

        const dpm = DEPUTY_PM_CANDIDATES[dpmSlot.dpmId];

        // 1. รวบรวมนโยบายทั้งหมดที่เป็นไปได้จาก "ทุกกระทรวงที่ดูแล"
        const allPossiblePolicies = Object.entries(MINISTER_PROPOSALS)
            .map(([id, policy]) => ({ ...policy, id })) // เพิ่ม id เข้าไปใน object policy
            .filter(policy => 
                dpmSlot.oversees.includes(policy.ministry) && 
                !state.government.policies.some(p => p.id === policy.id)
            );

        if (allPossiblePolicies.length === 0) return;

        // 2. สุ่มเลือก 1 นโยบายจากรายการที่เป็นไปได้
        const policyToPropose = allPossiblePolicies[Math.floor(Math.random() * allPossiblePolicies.length)];
        
        // 3. ใช้อำนาจอนุมัติอัตโนมัติ ถ้ามีงบประมาณเพียงพอ
        if (state.government.budget >= policyToPropose.cost) {
            // หักงบประมาณ
            state.government.budget -= policyToPropose.cost;
            
            // เพิ่มนโยบายเข้ารัฐบาล
            state.government.policies.push({ id: policyToPropose.id, daysActive: 0 });
            
            // เรียกใช้ Effect ของนโยบาย
            if (policyToPropose.successEffect) {
                policyToPropose.successEffect(state);
            }
            
            // Log ที่ระบุว่าใครเป็นคนอนุมัติ (ข้อความใน successEffect จะแสดงผลเองอยู่แล้ว)
            addLogEntry(`📢 รองนายกฯ ${dpm.name} ใช้อำนาจอนุมัติโครงการ "${policyToPropose.name}" (ในนามกระทรวง${MINISTRIES[policyToPropose.ministry].name})`, 'success');
        }
    });
}

function simulateLuxuryMarket() {
    // 1. อัปเดตราคาสินค้าที่ผู้เล่นถือครอง
    if (state.assets.luxuryGoods) {
        state.assets.luxuryGoods.forEach(item => {
            // ราคาจะค่อยๆ เพิ่มขึ้นในระยะยาว (1.0005) แต่มีความผันผวนรายวัน
            const volatility = 0.02;
            const drift = 1.0005;
            item.currentValue *= (drift + (Math.random() - 0.5) * volatility);
        });
    }

    // 2. สุ่มสินค้าใหม่เข้าตลาดทุกๆ 7 วัน
    if (state.date.day % 7 === 1) {
        state.luxuryMarket = [];
        const items = Object.keys(LUXURY_GOODS_TEMPLATES);
        const numItemsInMarket = 3 + Math.floor(Math.random() * 3); // สุ่ม 3-5 ชิ้น

        for (let i = 0; i < numItemsInMarket; i++) {
            const randomId = items[Math.floor(Math.random() * items.length)];
            const template = LUXURY_GOODS_TEMPLATES[randomId];
            
            // สุ่มราคาเริ่มต้นให้มีความหลากหลาย
            const priceFluctuation = 1 + (Math.random() - 0.5) * 0.3; // ผันผวน +/- 15%
            
            state.luxuryMarket.push({
                id: Date.now() + i,
                templateId: randomId,
                name: template.name,
                category: template.category,
                currentPrice: template.basePrice * priceFluctuation
            });
        }
    } 
    // อัปเดตราคาในตลาดทุกวัน
    else {
        state.luxuryMarket.forEach(item => {
            const volatility = 0.015;
            item.currentPrice *= (1 + (Math.random() - 0.5) * volatility);
        });
    }
}

// ให้สินค้าฟุ่มเฟือยทุกชิ้นให้บัฟความสุขเล็กน้อยต่อวัน
function applyLuxuryHappinessBuffs() {
    if (!state.assets || !state.assets.luxuryGoods || state.assets.luxuryGoods.length === 0) return;

    let totalBuff = 0;
    state.assets.luxuryGoods.forEach(item => {
        // ถ้ามี templateId ให้ดึงจาก LUXURY_GOODS_TEMPLATES
        const template = item.templateId && LUXURY_GOODS_TEMPLATES[item.templateId] ? LUXURY_GOODS_TEMPLATES[item.templateId] : null;
        const buff = (template && typeof template.happinessBuff === 'number') ? template.happinessBuff : (item.happinessBuff || 0.2);
        totalBuff += buff;
    });

    if (totalBuff !== 0) {
        state.happiness = Math.min(100, state.happiness + totalBuff);
    }
}

function runMediaLogic(business, businessType, getEmployeeEfficiency) {
    // --- [!! เพิ่มโค้ดป้องกัน Error !!] ---
    if (!business.state) {
        business.state = { reach: 1000, reputation: 50 };
    }
    // --- [!! สิ้นสุดส่วนที่เพิ่ม !!] ---

    let revenue = 0;
    const costs = 0; // ต้นทุนหลักคือเงินเดือนซึ่งถูกหักไปแล้ว

    // --- 1. คำนวณการเปลี่ยนแปลงของผู้ติดตาม (Reach) ---
    const journalistPower = getEmployeeEfficiency(['journalist']); // พลังการสร้างคอนเทนต์
    const marketerPower = getEmployeeEfficiency(['marketer_media']); // พลังการโปรโมท
    const editorPower = getEmployeeEfficiency(['editor']);       // พลังการเพิ่มคุณภาพ

    // คุณภาพของคอนเทนต์ส่งผลต่อการเติบโตของผู้ติดตาม
    const qualityMultiplier = 1 + (editorPower / 200); // ทุก 200 efficiency ของ บก. จะเพิ่มการเติบโต 100%

    // ผู้ติดตามใหม่ = (พลังนักข่าว + พลังการตลาด) * คุณภาพ
    const dailyReachGain = (journalistPower + marketerPower) * qualityMultiplier;

    // ผู้ติดตามจะลดลงเล็กน้อยทุกวันหากไม่มีคอนเทนต์ใหม่
    const reachDecay = business.state.reach * 0.01; // ลดลง 1% ต่อวัน

    business.state.reach += dailyReachGain - reachDecay;
    if (business.state.reach < 0) business.state.reach = 0;

    // --- 2. คำนวณรายได้จากค่าโฆษณา ---
    const salesPower = getEmployeeEfficiency(['sales_media']); // พลังการขายโฆษณา
    
    // อัตราค่าโฆษณาพื้นฐานต่อผู้ติดตาม 1 คน
    const baseAdRate = 0.01; 

    // พลังการขายช่วยเพิ่มอัตราค่าโฆษณา
    const salesMultiplier = 1 + (salesPower / 100);

    // สภาวะเศรษฐกิจส่งผลต่อค่าโฆษณา
    let economyMultiplier = 1.0;
    if (state.economy.cycle === 'boom') economyMultiplier = 1.5;
    if (state.economy.cycle === 'recession') economyMultiplier = 0.6;

    const finalAdRate = baseAdRate * salesMultiplier * economyMultiplier;
    revenue = business.state.reach * finalAdRate;

    return { revenue, costs };
}

// main.js -> ใกล้ๆ กับฟังก์ชัน run อื่นๆ

// main.js -> ใกล้ๆ กับฟังก์ชัน run อื่นๆ

function runTvStationLogic(business, businessType, getEmployeeEfficiency) {
    // --- [!! เพิ่มโค้ดป้องกัน !!] ---
    if (!business.state) {
        business.state = { ...BUSINESS_TYPES.tv_station.initialState };
    }
    // --- [!! สิ้นสุดส่วนที่เพิ่ม !!] ---

    let revenue = 0;
    const costs = 0;

    // ... (โค้ดส่วนที่เหลือของฟังก์ชันเหมือนเดิม) ...
    // --- 1. จัดการการผลิตรายการ ---
    if (business.state.activeProduction) {
        const producerPower = getEmployeeEfficiency(['producer', 'scriptwriter']);
        business.state.activeProduction.timeRemaining -= producerPower;

        if (business.state.activeProduction.timeRemaining <= 0) {
            const programId = business.state.activeProduction.programId;
            const programData = TV_PROGRAMS[programId];
            
            const editorPower = getEmployeeEfficiency(['producer']);
            const finalQuality = Math.min(100, programData.quality + (editorPower / 10));

            business.state.programs.push({
                id: programId,
                name: programData.name,
                quality: finalQuality
            });
            
            addLogEntry(`สถานี "${business.name}" ผลิตรายการ "${programData.name}" เสร็จสิ้น! (คุณภาพ: ${finalQuality.toFixed(0)}/100)`, 'success');
            business.state.activeProduction = null;
        }
    }

    // --- 2. คำนวณรายได้จากค่าโฆษณาตามผังรายการ ---
    let totalViewership = 0;
    let totalQuality = 0;
    let programCount = 0;

    if (business.state.schedule.off_peak) {
        const program = business.state.programs.find(p => p.id === business.state.schedule.off_peak);
        if (program) {
            totalViewership += TV_PROGRAMS[program.id].baseViewership * (program.quality / 100);
            totalQuality += program.quality;
            programCount++;
        }
    }
    if (business.state.schedule.prime_time) {
        const program = business.state.programs.find(p => p.id === business.state.schedule.prime_time);
        if (program) {
            totalViewership += (TV_PROGRAMS[program.id].baseViewership * (program.quality / 100)) * 2.5;
            totalQuality += program.quality;
            programCount++;
        }
    }
    
    const reputationBonus = business.state.reputation / 100;
    totalViewership *= (1 + reputationBonus);
    
    if (programCount > 0) {
        const averageQuality = totalQuality / programCount;
        if (averageQuality > business.state.reputation) {
            business.state.reputation = Math.min(100, business.state.reputation + 0.1);
        } else {
            business.state.reputation = Math.max(0, business.state.reputation - 0.1);
        }
    } else {
        business.state.reputation = Math.max(0, business.state.reputation - 0.5);
    }
    
    const salesPower = getEmployeeEfficiency(['ad_sales_tv']);
    const adRatePerViewer = 0.005 * (1 + (salesPower / 100));
    
    let economyMultiplier = 1.0;
    if (state.economy.cycle === 'boom') economyMultiplier = 1.5;
    if (state.economy.cycle === 'recession') economyMultiplier = 0.6;
    
    revenue = totalViewership * adRatePerViewer * economyMultiplier;
    business.state.viewership = totalViewership;

    return { revenue, costs };
}

// main.js -> ใกล้ๆ กับฟังก์ชัน run อื่นๆ

function runMiningLogic(business, businessType, getEmployeeEfficiency) {
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.mining.initialState));
    }
    const bizState = business.state;
    let revenue = 0;
    const costs = 0;

    // --- 1. การสกัดแร่ (Extraction) ---
    const minerPower = getEmployeeEfficiency(['miner']);
    const engineerBonus = 1 + (getEmployeeEfficiency(['mining_engineer']) / 100); // วิศวกรเพิ่มประสิทธิภาพการขุด
    let totalExtraction = minerPower * engineerBonus;

    bizState.sites.forEach(site => {
        if (totalExtraction > 0 && site.richness > 0) {
            const extractAmount = Math.min(totalExtraction, site.richness);
            business.inventory[site.type] = (business.inventory[site.type] || 0) + extractAmount;
            site.richness -= extractAmount;
            totalExtraction -= extractAmount;
        }
    });

    // --- 2. การแปรรูป (Smelting & Production) ---
    const smelterPower = getEmployeeEfficiency(['smelter_operator']) * (1 + bizState.smelterLevel * 0.5);

    // 2.1 ถลุงเหล็กแท่ง (Iron Ingot)
    const ironIngotRecipe = businessType.products.find(p => p.id === 'iron_ingot');
    if (smelterPower > 0) {
        const maxProduceFromOre = Math.floor((business.inventory['iron_ore'] || 0) / ironIngotRecipe.materialCost.iron_ore);
        const maxProduceFromCoal = Math.floor((business.inventory['coal'] || 0) / ironIngotRecipe.materialCost.coal);
        const canProduceIngot = Math.min(smelterPower, maxProduceFromOre, maxProduceFromCoal);

        if (canProduceIngot > 0) {
            business.inventory['iron_ore'] -= canProduceIngot * ironIngotRecipe.materialCost.iron_ore;
            business.inventory['coal'] -= canProduceIngot * ironIngotRecipe.materialCost.coal;
            business.inventory['iron_ingot'] = (business.inventory['iron_ingot'] || 0) + canProduceIngot;
        }
    }

    // 2.2 ผลิตเหล็กกล้า (Steel Beam) - ต้องมีโรงถลุง Level 1 ขึ้นไป
    const steelBeamRecipe = businessType.products.find(p => p.id === 'steel_beam');
    if (smelterPower > 0 && bizState.smelterLevel >= 1) {
        const maxProduceFromIngot = Math.floor((business.inventory['iron_ingot'] || 0) / steelBeamRecipe.materialCost.iron_ingot);
        const canProduceSteel = Math.min(smelterPower, maxProduceFromIngot);

        if (canProduceSteel > 0) {
            business.inventory['iron_ingot'] -= canProduceSteel * steelBeamRecipe.materialCost.iron_ingot;
            business.inventory['steel_beam'] = (business.inventory['steel_beam'] || 0) + canProduceSteel;
        }
    }
    
    // 3. การขาย (ทำเหมือน Producer ทั่วไป)
    const salesPower = getEmployeeEfficiency(['salesperson']); // อาจต้องเพิ่ม salesperson หรือใช้ general_manager แทน
    let salesLeft = salesPower > 0 ? salesPower : getEmployeeEfficiency(['general_manager']);
    
    ['steel_beam', 'iron_ingot'].forEach(productId => {
        if (salesLeft <= 0) return;
        const stock = business.inventory[productId] || 0;
        if (stock > 0) {
            const productData = businessType.products.find(p => p.id === productId);
            const sales = Math.min(stock, salesLeft);
            business.inventory[productId] -= sales;
            revenue += sales * productData.price;
            salesLeft -= sales;
        }
    });

    return { revenue, costs };
}

// main.js -> ในโซน Logic Functions

function generateDailyDeputyPmCandidates() {
    state.government.dailyDeputyPmCandidates = [];
    
    // ดึงแคนดิเดตทั้งหมดจาก DEPUTY_PM_CANDIDATES ที่เราทำความสะอาดแล้ว
    const allCandidates = Object.values(DEPUTY_PM_CANDIDATES);
    
    // สลับตำแหน่ง Array แบบสุ่ม (Fisher-Yates Shuffle)
    for (let i = allCandidates.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [allCandidates[i], allCandidates[j]] = [allCandidates[j], allCandidates[i]];
    }
    
    // เลือกมา 8 คน เพื่อให้มีตัวเลือกหลากหลายในแต่ละวัน
    state.government.dailyDeputyPmCandidates = allCandidates.slice(0, 3);
}

// main.js -> ในโซน Player Actions

/**
 * [ฟังก์ชันใหม่] แต่งตั้งรองนายกรัฐมนตรี
 */
// [!! วางทับฟังก์ชัน appointDeputyPm และ dismissDeputyPm เดิม และเพิ่ม 2 ฟังก์ชันใหม่ !!]

/**
 * [ฟังก์ชันที่แก้ไข] แต่งตั้งรองนายกรัฐมนตรี
 */
window.appointDeputyPm = (slotIndex, candidateId) => {
    if (slotIndex < 0 || slotIndex > 3) return;
    const dpm = DEPUTY_PM_CANDIDATES[candidateId];
    if (!dpm) return;
    
    // สร้าง Object ใหม่สำหรับรองนายกฯ ที่มีรายชื่อกระทรวงว่างเปล่ารอการมอบหมาย
    state.government.deputyPms[slotIndex] = {
        dpmId: candidateId,
        oversees: [] // Array ของ ministryId ที่ดูแล
    };

    addLogEntry(`คุณได้แต่งตั้ง "${dpm.name}" เป็นรองนายกรัฐมนตรีคนที่ ${slotIndex + 1}`, 'success');
    updateUI();
};

/**
 * [ฟังก์ชันที่แก้ไข] ปลดรองนายกรัฐมนตรี
 */
window.dismissDeputyPm = (slotIndex) => {
    if (slotIndex < 0 || slotIndex > 3) return;

    const dismissedDpmSlot = state.government.deputyPms[slotIndex];
    if (dismissedDpmSlot) {
        const dpm = DEPUTY_PM_CANDIDATES[dismissedDpmSlot.dpmId];
        state.government.deputyPms[slotIndex] = null; // ทำให้ตำแหน่งว่าง
        addLogEntry(`คุณได้ปลด "${dpm ? dpm.name : 'รองนายกฯ'}" ออกจากตำแหน่ง`, 'warning');
        updateUI();
    }
};

/**
 * [ฟังก์ชันใหม่] มอบหมายกระทรวงให้รองนายกฯ ดูแล
 */
window.assignMinistryToDpm = (dpmSlotIndex) => {
    const ministryId = document.getElementById(`assign-ministry-select-${dpmSlotIndex}`).value;
    if (!ministryId) return;

    const dpmSlot = state.government.deputyPms[dpmSlotIndex];
    if (dpmSlot && !dpmSlot.oversees.includes(ministryId)) {
        dpmSlot.oversees.push(ministryId);
        addLogEntry(`มอบหมายให้ ${DEPUTY_PM_CANDIDATES[dpmSlot.dpmId].name} กำกับดูแล ${MINISTRIES[ministryId].name}`, 'info');
        updateUI();
    }
};

/**
 * [ฟังก์ชันใหม่] ถอดถอนกระทรวงจากการดูแลของรองนายกฯ
 */
window.removeMinistryFromDpm = (dpmSlotIndex, ministryId) => {
    const dpmSlot = state.government.deputyPms[dpmSlotIndex];
    if (dpmSlot) {
        dpmSlot.oversees = dpmSlot.oversees.filter(id => id !== ministryId);
        addLogEntry(`ถอดถอน ${MINISTRIES[ministryId].name} จากการกำกับดูแลของ ${DEPUTY_PM_CANDIDATES[dpmSlot.dpmId].name}`, 'info');
        updateUI();
    }
};

// main.js -> ในฟังก์ชัน init() (ให้แน่ใจว่าได้เรียกใช้ฟังก์ชันนี้)

function init() {
    // ... (โค้ดส่วนอื่น ๆ) ...
    // ... (ฟังก์ชัน dev) ...
    
    // [!! เพิ่มบรรทัดนี้ใน init() !!]
    generateDailyDeputyPmCandidates(); 
    // [!! สิ้นสุดการเพิ่ม !!]

    updateUI();
}

// main.js -> ใน renderCareerTab() (เพื่อให้ปุ่มจัดการรองนายกฯ แสดงผล)

function renderCareerTab() {
    // ... (โค้ดส่วนอื่น ๆ) ...

    // เรียกฟังก์ชันย่อยอื่นๆ
    renderGovernmentFinanceSummary();
    renderJobMarket();
    renderQuitJobButton();
    renderSpecialDutyButton();
    renderRedemptionArc(); 
    renderPoliticalActions();
    renderCabinetManagement();
    renderDeputyPmManagement(); // <<-- [!! เพิ่มฟังก์ชันใหม่ !!]
}

// main.js -> ในโซน UI Rendering Functions

/**
 * [ฟังก์ชันใหม่] สร้าง UI สำหรับจัดการรองนายกรัฐมนตรี
 */
// [!! วางทับฟังก์ชัน renderDeputyPmManagement เดิมทั้งหมด !!]
function renderDeputyPmManagement() {
    const container = document.getElementById('cabinetManagementContainer');
    if (!container) return; 

    const isPrimeMinister = state.career.id === 'politician' && CAREERS.politician.levels[state.career.level].name === 'นายกรัฐมนตรี';

    if (!isPrimeMinister) {
        return; 
    }
    
    // 1. หารายชื่อกระทรวงทั้งหมดที่ "ยังไม่ได้" ถูกมอบหมายให้ใคร
    const allOverseenMinistries = state.government.deputyPms
        .filter(Boolean) // กรอง slot ที่เป็น null ออก
        .flatMap(dpm => dpm.oversees); // รวม array 'oversees' ทั้งหมดเป็น array เดียว
    
    const unassignedMinistries = Object.keys(MINISTRIES)
        .filter(id => !allOverseenMinistries.includes(id));

    // 2. สร้าง HTML หลัก
    let html = `<hr class="my-6 border-dashed"><h2 class="text-2xl font-bold mb-4">ทีมรองนายกรัฐมนตรี (4 ตำแหน่ง)</h2>`;
    html += `<div class="grid md:grid-cols-2 lg:grid-cols-2 gap-6">`; // แก้เป็น 2 columns เพื่อพื้นที่ที่กว้างขึ้น
    
    const appointedDpmIds = new Set(state.government.deputyPms.filter(Boolean).map(d => d.dpmId));
    const availableCandidates = state.government.dailyDeputyPmCandidates.filter(c => !appointedDpmIds.has(c.id));

    // 3. วนลูปสร้าง Card สำหรับรองนายกฯ 4 คน
    for (let i = 0; i < 4; i++) {
        const dpmSlot = state.government.deputyPms[i];
        
        html += `<div class="p-4 border rounded-lg bg-gray-50 flex flex-col">`;
        html += `<h3 class="font-bold text-lg border-b pb-2 mb-3">รองนายกฯ คนที่ ${i + 1}</h3>`;

        if (dpmSlot) {
           const dpm = DEPUTY_PM_CANDIDATES[dpmId];
            html += `
                <div class="text-center mb-4">
                    <p class="font-semibold">${dpm.name}</p>
                    <p class="text-xs text-gray-600 italic mt-1">"${dpm.description}"</p>
                </div>
                
                <div class="mb-4">
                    <h4 class="font-semibold text-sm mb-2">กระทรวงในกำกับดูแล:</h4>
                    <div class="space-y-2 text-sm">
                        ${dpmSlot.oversees.length > 0 ? dpmSlot.oversees.map(mId => `
                            <div class="flex justify-between items-center bg-white p-2 rounded">
                                <span>${MINISTRIES[mId].name}</span>
                                <button class="text-red-500 hover:text-red-700 text-xs" onclick="removeMinistryFromDpm(${i}, '${mId}')">ถอดถอน</button>
                            </div>
                        `).join('') : '<p class="text-xs text-gray-400">ยังไม่มีกระทรวงในกำกับ</p>'}
                    </div>
                </div>

                <div class="mt-auto pt-4 border-t">
                    <h4 class="font-semibold text-sm mb-2">มอบหมายกระทรวง:</h4>
                    <div class="flex gap-2">
                        <select id="assign-ministry-select-${i}" class="w-full border rounded px-2 py-1 text-sm bg-white">
                            <option value="">-- เลือกกระทรวง --</option>
                            ${unassignedMinistries.map(mId => `<option value="${mId}">${MINISTRIES[mId].name}</option>`).join('')}
                        </select>
                        <button class="bg-blue-600 text-white px-3 py-1 rounded text-sm" onclick="assignMinistryToDpm(${i})">มอบหมาย</button>
                    </div>
                </div>

                <button class="w-full bg-red-600 text-white text-sm py-1 rounded hover:bg-red-700 mt-4" onclick="dismissDeputyPm(${i})">
                    ปลดจากตำแหน่ง
                </button>
            `;
        } else {
            // ส่วนแสดงเมื่อตำแหน่งว่าง
            html += `<p class="text-sm font-semibold text-center text-gray-500 mb-3 flex-grow">ตำแหน่งว่าง</p>`;
            if (availableCandidates.length > 0) {
                html += `<div class="space-y-2 max-h-60 overflow-y-auto pr-2 mt-auto">`;
                availableCandidates.forEach(candidate => {
                    html += `
                        <div class="p-2 border rounded bg-white text-center">
                            <p class="font-semibold text-sm">${candidate.name}</p>
                            <p class="text-xs text-gray-500 mb-1">"${candidate.description}"</p>
                            <button class="w-full bg-green-600 text-white text-xs py-1 rounded hover:bg-green-700" onclick="appointDeputyPm(${i}, '${candidate.id}')">
                                แต่งตั้ง
                            </button>
                        </div>
                    `;
                });
                html += `</div>`;
            } else {
                html += `<p class="text-xs text-center text-gray-400 mt-auto">ไม่มีแคนดิเดตเหลือสำหรับวันนี้</p>`;
            }
        }
        html += `</div>`;
    }

    html += `</div>`;
    
    // ต่อท้าย HTML ของ Cabinet เดิม
    container.innerHTML += html;
}

function renderMiningUI(business, type, infoEl, actionsEl) {
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.mining.initialState));
    }
    const bizState = business.state;

    // --- Info Container ---
    // Build static info container once, then update dynamic numbers
    if (!infoEl.__built) {
        infoEl.innerHTML = `
            <p class="text-sm text-gray-500">สถานะโรงถลุงและเหมือง</p>
            <p class="font-semibold mt-1">ระดับโรงถลุง: <span id="smelterLevel-${business.id}"></span></p>
            <p class="font-semibold">จำนวนเหมือง: <span id="sitesCount-${business.id}"></span> แห่ง</p>
            <hr class="my-2">
            <p class="text-sm text-gray-500">สินค้า/วัตถุดิบในสต็อก</p>
            <div class="text-xs space-y-1 mt-1">
                <p>แร่เหล็ก: <span id="ironOre-${business.id}"></span> หน่วย</p>
                <p>ถ่านหิน: <span id="coal-${business.id}"></span> หน่วย</p>
                <p>เหล็กแท่ง: <span id="ironIngot-${business.id}"></span> หน่วย</p>
                <p>เหล็กกล้า: <span id="steelBeam-${business.id}"></span> หน่วย</p>
            </div>`;
        infoEl.__built = true;
    }
    // Update dynamic values
    __setText(`smelterLevel-${business.id}`, bizState.smelterLevel);
    __setText(`sitesCount-${business.id}`, bizState.sites.length);
    __setText(`ironOre-${business.id}`, (business.inventory['iron_ore'] || 0));
    __setText(`coal-${business.id}`, (business.inventory['coal'] || 0));
    __setText(`ironIngot-${business.id}`, (business.inventory['iron_ingot'] || 0));
    __setText(`steelBeam-${business.id}`, (business.inventory['steel_beam'] || 0));

    // --- Actions Container ---
    actionsEl.innerHTML = '';

    // 1. ส่วนการสำรวจและอัปเกรด
    let managementHTML = `<h4 class="font-bold mb-2">การจัดการและพัฒนา</h4>`;
    managementHTML += `<div class="p-3 border rounded-lg space-y-3">`;
    const geologistCount = business.employees.filter(e => e.type === 'geologist').length;
    // ปุ่มสำรวจ
    managementHTML += `
        <div>
            <p class="font-semibold text-sm">สำรวจหาแหล่งแร่ใหม่</p>
            <p class="text-xs text-gray-600 mb-2">ส่งนักธรณีวิทยาไปสำรวจ (ยิ่งมีมาก โอกาสเจอแหล่งแร่คุณภาพดีก็ยิ่งสูง)</p>
            <button class="w-full bg-blue-600 text-white py-2 rounded disabled:bg-gray-400"
                    onclick="exploreNewSite(${business.id})" ${geologistCount === 0 || business.cash < 250000 ? 'disabled' : ''}>
                สำรวจ (ใช้เงิน ${(window.__FORMAT && window.__FORMAT.formatCurrency) ? window.__FORMAT.formatCurrency(250000) : '$250,000'})
            </button>
        </div><hr>`;
    // ปุ่มอัปเกรดโรงถลุง
    const upgradeCost = (bizState.smelterLevel + 1) * 2000000;
    managementHTML += `
        <div>
            <p class="font-semibold text-sm">อัปเกรดโรงถลุงเป็น Level ${bizState.smelterLevel + 1}</p>
            <p class="text-xs text-gray-600 mb-2">เพิ่มประสิทธิภาพการถลุงและปลดล็อกการผลิตเหล็กกล้า</p>
            <button class="w-full bg-indigo-600 text-white py-2 rounded disabled:bg-gray-400"
                    onclick="upgradeSmelter(${business.id})" ${business.cash < upgradeCost ? 'disabled' : ''}>
                อัปเกรด (ใช้เงิน ${(window.__FORMAT && window.__FORMAT.formatCurrency) ? window.__FORMAT.formatCurrency(upgradeCost) : ('$' + upgradeCost.toLocaleString())})
            </button>
        </div>`;
    managementHTML += `</div>`;
    actionsEl.innerHTML += managementHTML;

    // 2. ส่วนแสดงแหล่งแร่ที่มี
    let sitesHTML = `<h4 class="font-bold mt-4 mb-2">แหล่งแร่ที่ค้นพบ</h4>`;
    sitesHTML += `<div class="p-3 border rounded-lg space-y-2 max-h-60 overflow-y-auto pr-2">`;
    if (bizState.sites.length > 0) {
        bizState.sites.forEach(site => {
            sitesHTML += `
                <div class="bg-white p-2 rounded shadow-sm">
                    <p class="font-semibold text-sm">แหล่ง${site.type === 'iron_ore' ? 'แร่เหล็ก' : 'ถ่านหิน'} #${site.id.toString().slice(-4)}</p>
                    <p class="text-xs">ความสมบูรณ์: ${Math.ceil(site.richness).toLocaleString()} หน่วย</p>
                </div>`;
        });
    } else {
        sitesHTML += `<p class="text-sm text-gray-500">ยังไม่ค้นพบแหล่งแร่</p>`;
    }
    sitesHTML += `</div>`;
    actionsEl.innerHTML += sitesHTML;
}
// main.js -> ใกล้ๆ กับฟังก์ชัน run อื่นๆ
// main.js -> ใกล้ๆ กับฟังก์ชัน run อื่นๆ

// main.js -> ใกล้ๆ กับฟังก์ชัน run อื่นๆ

function runFashionHouseLogic(business, businessType, getEmployeeEfficiency) {
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.fashion_house.initialState));
    }
    const bizState = business.state;
    let revenue = 0;
    const costs = 0;

    // 1. การขายสินค้า (จากสต็อกของเมื่อวาน)
    const salesPower = getEmployeeEfficiency(['brand_manager', 'general_manager']);
    let salesCapacity = salesPower * 2;
    const inventoryIds = Object.keys(bizState.inventory);

    for (const collectionId of inventoryIds) {
        if (salesCapacity <= 0) break;
        
        const stock = bizState.inventory[collectionId] || 0;
        if (stock > 0) {
            const collectionData = FASHION_COLLECTIONS[collectionId];
            const unitsToSell = Math.min(stock, salesCapacity);

            // --- [!! จุดแก้ไขที่สำคัญ !!] ---
            // สูตรใหม่: ราคาขาย = ราคาพื้นฐาน * (1 + (ชื่อเสียง / 100))
            // ที่ชื่อเสียง 0 จะขายได้ราคาพื้นฐาน, ที่ชื่อเสียง 100 จะขายได้ 2 เท่า
            const salePrice = collectionData.baseRevenuePerUnit * (1 + (bizState.reputation / 100));
            // --- [!! สิ้นสุดจุดแก้ไข !!] ---
            
            revenue += unitsToSell * salePrice;
            bizState.inventory[collectionId] -= unitsToSell;
            salesCapacity -= unitsToSell;
        }
    }

    // 2. จัดการการออกแบบคอลเลคชั่น (เหมือนเดิม)
    if (bizState.activeCollection) {
        const designPower = getEmployeeEfficiency(['fashion_designer', 'pattern_maker']);
        bizState.activeCollection.powerRemaining -= designPower;

        if (bizState.activeCollection.powerRemaining <= 0) {
            const collectionId = bizState.activeCollection.collectionId;
            const collectionData = FASHION_COLLECTIONS[collectionId];
            
            const qualityBonus = getEmployeeEfficiency(['fashion_designer']) / 100;
            bizState.reputation = Math.min(100, bizState.reputation + (5 * qualityBonus));

            bizState.inventory[collectionId] = (bizState.inventory[collectionId] || 0) + collectionData.unitsProduced;
            
            addLogEntry(`แบรนด์ "${business.name}" ออกคอลเลคชั่นใหม่ "${collectionData.name}" สำเร็จ!`, 'success');
            bizState.activeCollection = null;
        }
    }
    
    // 3. ชื่อเสียงจะค่อยๆ ลดลงถ้าไม่มีกิจกรรม (เหมือนเดิม)
    bizState.reputation = Math.max(10, bizState.reputation * 0.998);

    return { revenue, costs };
}
    
// main.js -> ใกล้ๆ กับฟังก์ชัน run อื่นๆ

// main.js -> ใกล้ๆ กับฟังก์ชัน run อื่นๆ

function runEntertainmentConglomerateLogic(business, businessType, getEmployeeEfficiency) {
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.entertainment_conglomerate.initialState));
    }
    const bizState = business.state;
    let revenue = 0;
    let costs = 0;

    const park = bizState.themePark;
    
    // --- ตรวจสอบสถานะการเปิด-ปิด ---
    const managerCount = business.employees.filter(e => e.type === 'park_manager' || e.type === 'general_manager').length;
    const attendantCount = business.employees.filter(e => e.type === 'park_attendant').length;

    if (park.attractions.length === 0 || managerCount === 0 || attendantCount === 0) {
        park.operationalStatus = 'Closed';
        park.dailyVisitors = 0;
        return { revenue: 0, costs: 0 }; // ถ้าปิด ก็ไม่มีรายรับ-รายจ่าย
    }
    park.operationalStatus = 'Open';

    // 1. คำนวณต้นทุน
    costs += park.marketingBudget; // หักงบการตลาด
    park.attractions.forEach(attractionId => {
        costs += THEME_PARK_ATTRACTIONS[attractionId].dailyUpkeep;
    });

    // 2. คำนวณศักยภาพของสวนสนุก
    let totalAppeal = 0;
    let totalCapacity = 0;
    let attendantsNeeded = 0;
    park.attractions.forEach(id => {
        const attraction = THEME_PARK_ATTRACTIONS[id];
        if (attendantsNeeded < attendantCount) { // เครื่องเล่นจะเปิดได้เท่าที่มีพนักงาน
            totalAppeal += attraction.appeal;
            totalCapacity += attraction.visitorCapacity;
            attendantsNeeded += attraction.requiredAttendants;
        }
    });

    // 3. ระบบเครื่องเล่นพัง
    const imagineerPower = getEmployeeEfficiency(['imagineer']);
    const breakdownChance = Math.max(0.001, 0.01 - (imagineerPower / 1000));
    if (Math.random() < breakdownChance) {
        totalAppeal *= 0.7; // ถ้าพัง Appeal ลดลง 30% ในวันนั้น
        addLogEntry(`เครื่องเล่นในสวนสนุกของ "${business.name}" เกิดขัดข้อง! ส่งผลกระทบต่อจำนวนผู้เข้าชม`, 'error');
    }

    // 4. คำนวณจำนวนผู้เข้าชม
    const potentialVisitors = totalAppeal * 50 * state.economy.marketDemand;
    const marketingPower = getEmployeeEfficiency(['park_manager']);
    const marketingEffect = (marketingPower * 100 + park.marketingBudget) / 100000; // ทุกๆ $100k ของงบ+พลัง ผจก. จะดึงดูดคนได้มากขึ้น
    
    let visitors = potentialVisitors * marketingEffect;
    visitors = Math.min(visitors, totalCapacity); // คนเข้าได้ไม่เกินความจุ
    park.dailyVisitors = Math.floor(visitors);

    // 5. คำนวณรายได้
    let parkRevenue = park.dailyVisitors * park.ticketPrice;
    let revenueBoost = 1.0;
    park.expansions.forEach(expId => {
        revenueBoost += THEME_PARK_EXPANSIONS[expId].revenueBoost;
    });
    parkRevenue *= revenueBoost;
    revenue += parkRevenue;

    return { revenue, costs };
}

// main.js -> UI Rendering Functions

// main.js -> UI Rendering Functions

function renderEntertainmentConglomerateUI(business, type, infoEl, actionsEl, employeeActionsEl) { // <<-- เพิ่ม employeeActionsEl
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.entertainment_conglomerate.initialState));
    }
    const bizState = business.state;
    const park = bizState.themePark;
    const totalAppeal = park.attractions.reduce((sum, id) => sum + THEME_PARK_ATTRACTIONS[id].appeal, 0);

    // --- Info Container ---
    const statusColor = park.operationalStatus === 'Open' ? 'text-green-600' : 'text-red-600';
    infoEl.innerHTML = `
        <p class="text-sm text-gray-500">ภาพรวมสวนสนุก</p>
        <p class="font-semibold mt-1">สถานะ: <span class="font-bold ${statusColor}">${park.operationalStatus}</span></p>
        <p class="font-semibold">ผู้เข้าชม (วันล่าสุด): ${park.dailyVisitors.toLocaleString()} คน</p>
        <p class="font-semibold">ค่าความน่าดึงดูด (Appeal): ${totalAppeal}</p>
        <div class="mt-2">
            <label class="text-sm font-semibold">ราคาตั๋ว: ${(window.__FORMAT && window.__FORMAT.formatCurrency) ? window.__FORMAT.formatCurrency(park.ticketPrice) : ('$' + park.ticketPrice)}</label>
            <input type="range" min="10" max="200" value="${park.ticketPrice}" class="w-full" oninput="setThemeParkTicketPrice(${business.id}, this.value)">
        </div>
        <hr class="my-2">
        <p class="text-sm text-gray-500">ส่วนขยายที่สร้างแล้ว</p>
        <div class="text-xs space-y-1 mt-1">${park.expansions.length > 0 ? park.expansions.map(id => `<p>- ${THEME_PARK_EXPANSIONS[id].name}</p>`).join('') : '<p class="text-gray-400">ยังไม่มี</p>'}</div>
    `;

    // --- Actions Container ---
    actionsEl.innerHTML = '';

    // 1. ส่วนการตลาด
    let marketingHTML = `<h4 class="font-bold mb-2">แคมเปญการตลาด</h4>`;
    marketingHTML += `<div class="p-3 border rounded-lg space-y-2">
        <label for="mkt-budget-${business.id}" class="text-sm font-semibold">ตั้งงบประมาณการตลาดรายวัน</label>
        <div class="flex items-center gap-2">
            <input type="number" id="mkt-budget-${business.id}" class="w-full border rounded px-2 py-1 text-sm" placeholder="งบประมาณ" value="${park.marketingBudget}">
            <button class="bg-purple-600 text-white px-4 py-1 rounded text-sm" onclick="setMarketingBudget(${business.id})">ตั้งค่า</button>
        </div>
    </div>`;
    actionsEl.innerHTML += marketingHTML;

    // 2. ส่วนสร้างเครื่องเล่น (render with fragment for performance)
    {
        const container = document.createElement('div');
        const header = document.createElement('h4');
        header.className = 'font-bold mt-4 mb-2';
        header.textContent = 'สร้างเครื่องเล่นใหม่';
        container.appendChild(header);

        const box = document.createElement('div');
        box.className = 'p-3 border rounded-lg space-y-3';

        for (const attractionId in THEME_PARK_ATTRACTIONS) {
            const attraction = THEME_PARK_ATTRACTIONS[attractionId];
            const isBuilt = park.attractions.includes(attractionId);
            const canBuild = !isBuilt && business.cash >= attraction.buildCost;

            const row = document.createElement('div');
            row.className = 'flex justify-between items-center';

            const left = document.createElement('div');
            const title = document.createElement('p');
            title.className = 'font-semibold text-sm';
            title.textContent = attraction.name;
            const cost = document.createElement('p');
            cost.className = 'text-xs text-red-500';
            cost.textContent = (window.__FORMAT && window.__FORMAT.formatCurrency) ? window.__FORMAT.formatCurrency(attraction.buildCost) : ('$' + attraction.buildCost.toLocaleString());
            left.appendChild(title);
            left.appendChild(cost);

            const btn = document.createElement('button');
            btn.className = 'bg-green-600 text-white text-sm px-3 py-1 rounded disabled:bg-gray-400';
            btn.disabled = (!canBuild || isBuilt);
            btn.textContent = isBuilt ? 'สร้างแล้ว' : 'สร้าง';
            btn.addEventListener('click', () => buildThemeParkAttraction(business.id, String(attractionId)));

            row.appendChild(left);
            row.appendChild(btn);
            box.appendChild(row);
        }

        container.appendChild(box);
        actionsEl.appendChild(container);
    }
    
    // 3. ส่วนสร้างส่วนขยาย
    let expansionHTML = `<h4 class="font-bold mt-4 mb-2">สร้างส่วนขยาย</h4><div class="p-3 border rounded-lg space-y-3">`;
    // 3. ส่วนสร้างส่วนขยาย (use DOM nodes)
    {
        const container = document.createElement('div');
        const header = document.createElement('h4');
        header.className = 'font-bold mt-4 mb-2';
        header.textContent = 'สร้างส่วนขยาย';
        container.appendChild(header);

        const box = document.createElement('div');
        box.className = 'p-3 border rounded-lg space-y-3';

        for (const expId in THEME_PARK_EXPANSIONS) {
            const expansion = THEME_PARK_EXPANSIONS[expId];
            const isBuilt = park.expansions.includes(expId);
            const canBuild = !isBuilt && business.cash >= expansion.cost;

            const row = document.createElement('div');
            row.className = 'flex justify-between items-center';

            const title = document.createElement('p');
            title.className = 'font-semibold text-sm';
            title.textContent = expansion.name;

            const btn = document.createElement('button');
            btn.className = 'bg-indigo-600 text-white text-sm px-3 py-1 rounded disabled:bg-gray-400';
            btn.disabled = (!canBuild || isBuilt);
            if (isBuilt) btn.textContent = 'สร้างแล้ว';
            else btn.textContent = `สร้าง (${(window.__FORMAT && window.__FORMAT.formatCurrency) ? window.__FORMAT.formatCurrency(expansion.cost) : ('$' + expansion.cost.toLocaleString())})`;
            btn.addEventListener('click', () => buildThemeParkExpansion(business.id, String(expId)));

            row.appendChild(title);
            row.appendChild(btn);
            box.appendChild(row);
        }

        container.appendChild(box);
        actionsEl.appendChild(container);
    }

    // <<-- เพิ่มส่วนนี้ทั้งหมดเข้าไปท้ายฟังก์ชัน -->>
    // --- ส่วนที่ 3: แสดงปุ่มจ้างพนักงาน (Employee Actions) ---
    employeeActionsEl.innerHTML = '';
    type.employeeTypes.forEach(empType => {
        const empData = EMPLOYEES[empType];
        const isHireDisabled = (['general_manager', 'park_manager'].includes(empType) && business.employees.some(e => e.type === empType));
        const buttonText = isHireDisabled ? `มี${empData.name}แล้ว` : `จ้าง${empData.name}`;

        const row = document.createElement('div');
        row.className = 'flex items-center gap-2';

        const btn = document.createElement('button');
        btn.className = 'bg-indigo-600 text-white px-3 py-1 text-sm rounded hover:bg-indigo-700 disabled:bg-gray-400';
        btn.disabled = isHireDisabled;
        btn.textContent = buttonText;
        btn.addEventListener('click', () => hireEmployee(business.id, empType));

        const p = document.createElement('p');
        p.className = 'text-xs text-gray-500';
        p.textContent = `ค่าจ้าง: ${(window.__FORMAT && window.__FORMAT.formatCurrency) ? window.__FORMAT.formatCurrency(empData.hireCost) : ('$' + empData.hireCost.toLocaleString())} | เงินเดือน: ${(window.__FORMAT && window.__FORMAT.formatCurrency) ? window.__FORMAT.formatCurrency(empData.salary) : ('$' + empData.salary)}/วัน`;

        row.appendChild(btn);
        row.appendChild(p);
        employeeActionsEl.appendChild(row);
    });
    // <<-- สิ้นสุดส่วนที่เพิ่ม -->>
}

// main.js -> ใกล้ๆ กับฟังก์ชัน run อื่นๆ

// main.js -> ใกล้ๆ กับฟังก์ชัน run อื่นๆ

// main.js -> 🔴 วางทับฟังก์ชัน runWasteManagementLogic เดิมทั้งหมด

function runWasteManagementLogic(business, businessType, getEmployeeEfficiency) {
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.waste_management.initialState));
    }
    // --- ⬇️ จุดที่แก้ไข ⬇️ ---
    if (!business.inventory) { // ตรวจสอบและสร้าง inventory หากยังไม่มี
        business.inventory = {};
    }
    // --- ⬆️ จุดที่แก้ไข ⬆️ ---
    const bizState = business.state;
    let revenue = 0;
    let costs = 0;

    // 1. การเก็บขยะ (Collection)
    const collectorPower = getEmployeeEfficiency(['waste_collector']);
    const maxCollection = bizState.trucks * 100; // รถ 1 คัน เก็บได้ 100 หน่วย
    const actualCollection = Math.min(collectorPower, maxCollection);
    
    // รายได้จากสัญญาเก็บขยะ
    revenue += bizState.collectionContracts * actualCollection * 5; // $5 ต่อหน่วย
    business.inventory['unsorted_waste'] = (business.inventory['unsorted_waste'] || 0) + actualCollection;

    // 2. การคัดแยกและรีไซเคิล (Sorting & Recycling)
    if (bizState.recyclingCenterLevel > 0) {
        const center = RECYCLING_UPGRADES[bizState.recyclingCenterLevel - 1];
        costs += center.upkeep;
        
        const technicianPower = getEmployeeEfficiency(['sorting_technician']);
        const managerBonus = 1 + (getEmployeeEfficiency(['recycling_manager']) / 100);
        const sortCapacity = technicianPower * 10 * managerBonus;
        
        const wasteToSort = Math.min((business.inventory['unsorted_waste'] || 0), sortCapacity);
        
        if (wasteToSort > 0) {
            business.inventory['unsorted_waste'] -= wasteToSort;
            
            const recycledAmount = wasteToSort * center.sort_efficiency;
            // 60% เป็นพลาสติก, 40% เป็นเหล็ก (โดยประมาณ)
            business.inventory['recycled_plastic'] = (business.inventory['recycled_plastic'] || 0) + (recycledAmount * 0.6);
            business.inventory['scrap_metal'] = (business.inventory['scrap_metal'] || 0) + (recycledAmount * 0.4);
            
            // ขยะที่รีไซเคิลไม่ได้ต้องเสียค่ากำจัด
            const landfillCost = (wasteToSort - recycledAmount) * 15;
            costs += landfillCost;
        }
    }

    // 3. การขายวัตถุดิบรีไซเคิล
    const salesPower = getEmployeeEfficiency(['recycling_manager', 'general_manager']);
    let salesCapacity = salesPower * 5;
    
    ['scrap_metal', 'recycled_plastic'].forEach(productId => {
        if (salesCapacity <= 0) return;
        const stock = business.inventory[productId] || 0;
        if (stock > 0) {
            const productData = businessType.products.find(p => p.id === productId);
            const unitsToSell = Math.min(stock, salesCapacity);
            revenue += unitsToSell * productData.price;
            business.inventory[productId] -= unitsToSell;
            salesCapacity -= unitsToSell;
        }
    });

    return { revenue, costs };
}

// main.js -> UI Rendering Functions

function renderWasteManagementUI(business, type, infoEl, actionsEl) {
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.waste_management.initialState));
    }
    const bizState = business.state;
    const center = bizState.recyclingCenterLevel > 0 ? RECYCLING_UPGRADES[bizState.recyclingCenterLevel - 1] : null;

    // --- Info Container ---
    infoEl.innerHTML = `
        <p class="text-sm text-gray-500">ภาพรวมปฏิบัติการ</p>
        <p class="font-semibold mt-1">จำนวนสัญญา: ${bizState.collectionContracts} สัญญา</p>
        <p class="font-semibold">จำนวนรถเก็บขยะ: ${bizState.trucks} คัน</p>
        <p class="font-semibold">ศูนย์คัดแยก: ${center ? center.name : 'ยังไม่ได้สร้าง'}</p>
        <hr class="my-2">
        <p class="text-sm text-gray-500">สต็อกวัตถุดิบ/สินค้า</p>
        <div class="text-xs space-y-1 mt-1 max-h-40 overflow-y-auto pr-2">
            <p>ขยะ (รอคัดแยก): ${(business.inventory['unsorted_waste'] || 0).toLocaleString()} ตัน</p>
            <p>พลาสติกรีไซเคิล: ${(business.inventory['recycled_plastic'] || 0).toLocaleString()} ตัน</p>
            <p>เศษเหล็ก: ${(business.inventory['scrap_metal'] || 0).toLocaleString()} ตัน</p>
        </div>
    `;

    // --- Actions Container ---
    actionsEl.innerHTML = '';

    // 1. ส่วนการจัดการสัญญาและยานพาหนะ
    let contractHTML = `<h4 class="font-bold mb-2">การดำเนินงาน</h4>`;
    contractHTML += `<div class="p-3 border rounded-lg space-y-3">
        <div class="flex justify-between items-center">
            <p class="font-semibold text-sm">ประมูลสัญญาเก็บขยะเทศบาล</p>
            <button class="bg-blue-600 text-white text-sm px-3 py-1 rounded" onclick="bidWasteContract(${business.id})">ประมูล ($5,000,000)</button>
        </div>
        <div class="flex justify-between items-center">
            <p class="font-semibold text-sm">ซื้อรถเก็บขยะ</p>
            <button class="bg-blue-600 text-white text-sm px-3 py-1 rounded" onclick="buyWasteTruck(${business.id})">ซื้อ ($1,500,000)</button>
        </div>
    </div>`;
    actionsEl.innerHTML += contractHTML;
    
    // 2. ส่วนพัฒนาศูนย์รีไซเคิล
    let devHTML = `<h4 class="font-bold mt-4 mb-2">พัฒนาศูนย์รีไซเคิล</h4>`;
    devHTML += `<div class="p-3 border rounded-lg space-y-3">`;
    if (bizState.recyclingCenterLevel < RECYCLING_UPGRADES.length) {
        const nextUpgrade = RECYCLING_UPGRADES[bizState.recyclingCenterLevel];
        devHTML += `
            <div class="flex justify-between items-center">
                <div>
                    <p class="font-semibold text-sm">สร้าง/อัปเกรดเป็น "${nextUpgrade.name}"</p>
                    <p class="text-xs text-gray-500">ประสิทธิภาพการคัดแยก: ${(nextUpgrade.sort_efficiency * 100)}%</p>
                </div>
                <button class="bg-indigo-600 text-white text-sm px-3 py-1 rounded" onclick="upgradeRecyclingCenter(${business.id})">ลงทุน ($${nextUpgrade.cost.toLocaleString()})</button>
            </div>`;
    } else {
        devHTML += `<p class="text-sm text-gray-500">ศูนย์คัดแยกของคุณอยู่ในระดับสูงสุดแล้ว</p>`;
    }
    devHTML += `</div>`;
    actionsEl.innerHTML += devHTML;
}

// main.js -> REPLACE the entire runSportsClubLogic function

function runSportsClubLogic(business, businessType, getEmployeeEfficiency) {
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.sports_club.initialState));
    }
    const bizState = business.state;
    let revenue = 0;
    let costs = 0;

    // --- 1. ต้นทุนและการพัฒนารายวัน ---
    costs += (bizState.stadiumLevel > 0) ? STADIUM_UPGRADES[bizState.stadiumLevel - 1].upkeep : 0;
    costs += bizState.roster.reduce((sum, player) => sum + (player.salary || 5000), 0);

    const coachPower = getEmployeeEfficiency(['head_coach']);
    const physioPower = getEmployeeEfficiency(['physiotherapist']);
    bizState.roster.forEach(player => {
        // การพัฒนานักเตะ
        if (player.age < 30 && Math.random() < (coachPower / 200)) {
            player.skill += (bizState.trainingGroundsLevel * 0.05);
        }
        // การบาดเจ็บ
        if (player.status === 'Active' && Math.random() < Math.max(0.001, 0.01 - (physioPower / 1000))) {
            player.status = 'Injured';
            player.injuryDays = Math.floor(Math.random() * 30) + 10;
            addLogEntry(`นักเตะ "${player.name}" บาดเจ็บ! ต้องพัก ${player.injuryDays} วัน`, 'warning');
        }
        // การฟื้นตัว
        if (player.status === 'Injured') {
            player.injuryDays--;
            if (player.injuryDays <= 0) {
                player.status = 'Active';
                addLogEntry(`นักเตะ "${player.name}" หายเจ็บกลับมาซ้อมได้แล้ว`, 'success');
            }
        }
    });

    // --- 2. ตรรกะวันแข่งขัน ---
    bizState.league.nextMatchIn--;
    if (bizState.league.nextMatchIn <= 0) {
        bizState.league.nextMatchIn = 7; // แข่งทุกสัปดาห์
        bizState.league.matchesPlayed++;

        if (bizState.roster.length >= 11 && bizState.stadiumLevel > 0) {
            const activePlayers = bizState.roster.filter(p => p.status === 'Active');
            const teamSkill = activePlayers.reduce((sum, p) => sum + p.skill, 0);
            const teamMorale = activePlayers.reduce((sum, p) => sum + p.morale, 0) / activePlayers.length;
            const teamStrength = teamSkill * (1 + (teamMorale / 200)) * (1 + (coachPower / 100));
            const opponentStrength = (Math.random() * 500) + (4 - bizState.league.division) * 400;

            let result;
            if (teamStrength > opponentStrength * 1.3) result = 'win';
            else if (teamStrength < opponentStrength * 0.7) result = 'loss';
            else result = 'draw';

            if (result === 'win') {
                bizState.league.wins++;
                bizState.league.points += 3;
                bizState.fanBase *= 1.02;
                bizState.roster.forEach(p => p.morale = Math.min(100, p.morale + 10));
                addLogEntry(`⚽ สโมสร "${business.name}" ชนะการแข่งขัน! คว้า 3 แต้มสำคัญ`, 'success');
            } else if (result === 'loss') {
                bizState.league.losses++;
                bizState.fanBase *= 0.99;
                bizState.roster.forEach(p => p.morale = Math.max(0, p.morale - 10));
                addLogEntry(`⚽ สโมสร "${business.name}" พ่ายแพ้อย่างน่าเสียดาย`, 'error');
            } else {
                bizState.league.draws++;
                bizState.league.points += 1;
                bizState.fanBase *= 1.005;
                bizState.roster.forEach(p => p.morale = Math.min(100, p.morale + 2));
                addLogEntry(`⚽ ผลเสมอในการแข่งขันที่สูสี`, 'info');
            }

            const stadium = STADIUM_UPGRADES[bizState.stadiumLevel - 1];
            const attendance = Math.min(stadium.capacity, bizState.fanBase * (bizState.league.division === 1 ? 0.9 : 0.7));
            revenue += attendance * (50 * (4 - bizState.league.division));
        }
    }

    // --- 3. ตรรกะจบฤดูกาล (38 นัด) ---
    if (bizState.league.matchesPlayed >= 38) {
        const league = SPORTS_LEAGUES[bizState.league.division];
        revenue += league.prizeMoney;
        revenue += league.tvRevenue;
        addLogEntry(`ฤดูกาลสิ้นสุด! สโมสรได้รับเงินรางวัลและค่าลิขสิทธิ์รวม $${(league.prizeMoney + league.tvRevenue).toLocaleString()}`, 'success');

        const rank = 10 - Math.floor((bizState.league.points / (38 * 3)) * 10); // คำนวณอันดับคร่าวๆ
        if (rank <= league.promotionSpots && bizState.league.division > 1) {
            bizState.league.division--;
            addLogEntry(`🏆 เลื่อนชั้น! สโมสรได้ขึ้นสู่ ${SPORTS_LEAGUES[bizState.league.division].name}!`, 'success');
        } else if (rank > (10 - league.relegationSpots) && bizState.league.division < 3) {
            bizState.league.division++;
            addLogEntry(`😭 ตกชั้น! สโมสรต้องลงไปเล่นใน ${SPORTS_LEAGUES[bizState.league.division].name}`, 'error');
        }

        // รีเซ็ตฤดูกาล
        bizState.league.points = 0; bizState.league.wins = 0; bizState.league.draws = 0;
        bizState.league.losses = 0; bizState.league.matchesPlayed = 0;
        bizState.roster.forEach(p => p.age++);
    }

    // 4. รายได้จากการขายของที่ระลึก
    revenue += bizState.fanBase * 1.5 * (4 - bizState.league.division);

    return { revenue, costs };
}

// main.js -> UI Rendering Functions

// main.js -> REPLACE the renderSportsClubUI function

function renderSportsClubUI(business, type, infoEl, actionsEl) {
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.sports_club.initialState));
    }
    const bizState = business.state;
    const stadium = bizState.stadiumLevel > 0 ? STADIUM_UPGRADES[bizState.stadiumLevel - 1] : null;
    const league = SPORTS_LEAGUES[bizState.league.division];

    // --- Info Container ---
    infoEl.innerHTML = `
        <p class="text-sm text-gray-500">ภาพรวมสโมสร</p>
        <p class="font-semibold mt-1">ลีก: <span class="text-blue-600 font-bold">${league.name}</span></p>
        <p class="font-semibold">อันดับ: ${bizState.league.points} คะแนน (แข่ง ${bizState.league.matchesPlayed}/38)</p>
        <p class="font-semibold">ฐานแฟนคลับ: ${Math.floor(bizState.fanBase).toLocaleString()} คน</p>
        <p class="font-semibold">สนาม: ${stadium ? `${stadium.name} (${stadium.capacity.toLocaleString()} ที่นั่ง)` : 'ยังไม่มี'}</p>
        <p class="font-semibold text-red-600">นัดต่อไปในอีก: ${bizState.league.nextMatchIn} วัน</p>
        <hr class="my-2">
        <p class="text-sm text-gray-500">รายชื่อนักเตะ (${bizState.roster.length} คน)</p>
        <div class="text-xs space-y-2 mt-1 max-h-60 overflow-y-auto pr-2">
            ${bizState.roster.length > 0 ? bizState.roster.map(p => `
                <div class="p-2 border rounded ${p.status === 'Injured' ? 'bg-red-50' : 'bg-white'}">
                    <div class="flex justify-between">
                        <p class="font-semibold">${p.name} (อายุ ${p.age})</p>
                        <button class="bg-red-600 text-white text-xs px-2" onclick="releasePlayer(${business.id}, ${p.id})">ปล่อยตัว</button>
                    </div>
                    <p>ความสามารถ: ${p.skill.toFixed(1)} | ขวัญกำลังใจ: ${p.morale.toFixed(0)} | สัญญา: ${p.contractYears} ปี</p>
                    <p>สถานะ: <span class="${p.status === 'Injured' ? 'text-red-500' : 'text-green-500'}">${p.status === 'Injured' ? `เจ็บ (${p.injuryDays} วัน)` : 'พร้อม'}</span></p>
                </div>
            `).join('') : '<p class="text-gray-400">ยังไม่มีนักเตะ</p>'}
        </div>
    `;

    // --- Actions Container ---
    actionsEl.innerHTML = '';
    let scoutHTML = `<h4 class="font-bold mb-2">ตลาดซื้อขายนักเตะ</h4><div class="p-3 border rounded-lg space-y-3"><button class="w-full bg-blue-600 text-white py-2 rounded" onclick="scoutNewPlayers(${business.id})">ส่งแมวมอง (ใช้เงิน $500,000)</button><div class="space-y-2 max-h-48 overflow-y-auto pr-2">`;
    if (bizState.scoutedPlayers.length > 0) {
        bizState.scoutedPlayers.forEach(p => {
            const canSign = business.cash >= p.signingBonus;
            scoutHTML += `<div class="flex justify-between items-center p-2 border rounded bg-blue-50"><div><p class="font-semibold text-sm">${p.name} (อายุ ${p.age}, Skill ${p.skill.toFixed(1)})</p><p class="text-xs text-red-500">ค่าเซ็น: $${p.signingBonus.toLocaleString()}</p></div><button class="bg-green-600 text-white text-sm px-3 disabled:bg-gray-400" ${!canSign ? 'disabled' : ''} onclick="signPlayer(${business.id}, ${p.id})">เซ็นสัญญา</button></div>`;
        });
    } else {
        scoutHTML += `<p class="text-sm text-gray-500 text-center">ยังไม่มีนักเตะที่แมวมองหาเจอ</p>`;
    }
    scoutHTML += `</div></div>`;
    actionsEl.innerHTML += scoutHTML;

    let devHTML = `<h4 class="font-bold mt-4 mb-2">พัฒนาสโมสร</h4><div class="p-3 border rounded-lg space-y-3">`;
    if (bizState.stadiumLevel < STADIUM_UPGRADES.length) {
        const nextStadium = STADIUM_UPGRADES[bizState.stadiumLevel];
        const canUpgrade = business.cash >= nextStadium.cost && bizState.league.division <= nextStadium.requiredDivision;
        devHTML += `<div class="flex justify-between items-center"><div><p class="font-semibold text-sm">อัปเกรดสนามเป็น "${nextStadium.name}"</p><p class="text-xs text-gray-500">ต้องอยู่ในดิวิชั่น ${nextStadium.requiredDivision} หรือสูงกว่า</p></div><button class="bg-indigo-600 text-white text-sm px-3 py-1 rounded disabled:bg-gray-400" ${!canUpgrade ? 'disabled' : ''} onclick="upgradeStadium(${business.id})">ลงทุน ($${nextStadium.cost.toLocaleString()})</button></div>`;
    }
    const trainingUpgradeCost = bizState.trainingGroundsLevel * 50000000;
    devHTML += `<div class="flex justify-between items-center"><p class="font-semibold text-sm">อัปเกรดศูนย์ฝึกซ้อม (Level ${bizState.trainingGroundsLevel + 1})</p><button class="bg-indigo-600 text-white text-sm px-3 py-1 rounded disabled:bg-gray-400" ${business.cash < trainingUpgradeCost ? 'disabled' : ''} onclick="upgradeTrainingGrounds(${business.id})">ลงทุน ($${trainingUpgradeCost.toLocaleString()})</button></div>`;
    devHTML += `</div>`;
    actionsEl.innerHTML += devHTML;
}

// main.js -> REPLACE player management actions

window.signPlayer = (businessId, playerId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    const playerIndex = business.state.scoutedPlayers.findIndex(p => p.id === playerId);
    if (playerIndex === -1) return;
    const player = business.state.scoutedPlayers[playerIndex];
    if (business.cash < player.signingBonus) return;

    business.cash -= player.signingBonus;
    business.state.roster.push({ ...player, status: 'Active' });
    business.state.scoutedPlayers.splice(playerIndex, 1);
    addLogEntry(`สโมสร "${business.name}" เซ็นสัญญาคว้าตัว "${player.name}" สำเร็จ!`, 'success');
    renderBusiness();
};
window.releasePlayer = (businessId, playerId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    const player = business.state.roster.find(p => p.id === playerId);
    if(player) {
        const fee = player.salary * 30 * player.contractYears;
        showConfirmModal(`คุณต้องจ่ายค่าชดเชยยกเลิกสัญญาเป็นเงิน $${fee.toLocaleString()} ยืนยันหรือไม่?`, () => {
             if(business.cash < fee) {
                 showEvent({title: "เงินไม่พอ!", description: "สโมสรไม่มีเงินพอจ่ายค่าชดเชย"});
                 return;
             }
             business.cash -= fee;
             business.state.roster = business.state.roster.filter(p => p.id !== playerId);
             addLogEntry(`สโมสรได้ปล่อยตัวนักเตะออกจากทีม`, 'warning');
             renderBusiness();
        });
    }
};
window.upgradeStadium = (businessId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business || business.state.stadiumLevel >= STADIUM_UPGRADES.length) return;
    const nextStadium = STADIUM_UPGRADES[business.state.stadiumLevel];
    if (business.cash < nextStadium.cost || business.state.league.division > nextStadium.requiredDivision) {
        showEvent({title: "อัปเกรดไม่ได้!", description: `คุณต้องมีเงินทุนเพียงพอและสโมสรต้องอยู่ในดิวิชั่น ${nextStadium.requiredDivision} หรือสูงกว่า`});
        return;
    }

    business.cash -= nextStadium.cost;
    business.state.stadiumLevel++;
    addLogEntry(`สโมสร "${business.name}" ได้อัปเกรดสนามเป็น "${nextStadium.name}"!`, 'success');
    renderBusiness();
};
// main.js -> Player Actions

// main.js -> Player Actions

// main.js -> Player Actions

window.upgradeTrainingGrounds = (businessId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if(!business) return;

    // --- [!! จุดแก้ไขที่สำคัญ !!] ---
    const bizState = business.state;
    // --- [!! สิ้นสุดจุดแก้ไข !!] ---

    const cost = bizState.trainingGroundsLevel * 50000000;
    if(business.cash < cost) return;

    business.cash -= cost;
    bizState.trainingGroundsLevel++;
    addLogEntry(`สโมสร "${business.name}" ได้อัปเกรดศูนย์ฝึกซ้อมเป็น Level ${bizState.trainingGroundsLevel}!`, 'success');
    renderBusiness();
};

/**
 * ฟังก์ชันผู้ช่วย: ตรวจสอบว่าผู้เล่นเคยไปถึงตำแหน่งสูงสุดของสายข้าราชการหรือไม่
 * @returns {boolean}
 */
function hasReachedMaxCivilServantLevel() {
    if (!state.hasReachedMaxLevel || !state.maxedOutCareerId) {
        return false;
    }
    // รายชื่อ ID ของอาชีพที่ถือเป็นสายข้าราชการ
    const civilServantCareers = [
        'politician', 'military', 'police', 'teacher', 
        'scientist_academic', 'judicial_officer', 'senator'
    ];
    return civilServantCareers.includes(state.maxedOutCareerId);
}

function runSpaceCompanyLogic(business, businessType, getEmployeeEfficiency) {
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.space_company.initialState));
    }
    const bizState = business.state;
    let revenue = 0;
    const costs = 0;

    // --- [!! ส่วนที่ 1: ตรรกะการวิจัยอัตโนมัติของ "หัวหน้าทีมวิจัย" !!] ---
    const hasHeadOfResearch = business.employees.some(e => e.type === 'head_of_research_space');
    if (hasHeadOfResearch && !bizState.researching) {
        const unresearchedParts = Object.keys(ROCKET_PARTS)
            .filter(partId => !bizState.blueprints.includes(partId))
            .sort((a, b) => ROCKET_PARTS[a].researchTime - ROCKET_PARTS[b].researchTime);

        if (unresearchedParts.length > 0) {
            const partToResearch = unresearchedParts[0];
            bizState.researching = {
                partId: partToResearch,
                powerRemaining: ROCKET_PARTS[partToResearch].researchTime
            };
            addLogEntry(`หัวหน้าทีมวิจัยของ "${business.name}" ได้เริ่มโครงการวิจัย "${ROCKET_PARTS[partToResearch].name}" โดยอัตโนมัติ!`, 'info');
        }
    }

    // --- [!! ส่วนที่ 2: ตรรกะการเตรียมภารกิจอัตโนมัติของ "ผู้อำนวยการภารกิจ" !!] ---
    const hasMissionDirector = business.employees.some(e => e.type === 'mission_director');
    // จะทำงานก็ต่อเมื่อไม่มีโปรเจกต์ใดๆ ดำเนินอยู่เลย
    if (hasMissionDirector && !bizState.researching && bizState.manufacturing.length === 0 && !bizState.missionControl) {
        // เรียงลำดับภารกิจจากผลตอบแทนสูงสุดไปต่ำสุด
        const sortedMissions = Object.keys(MISSIONS).sort((a, b) => MISSIONS[b].baseReward - MISSIONS[a].baseReward);

        for (const missionId of sortedMissions) {
            const missionData = MISSIONS[missionId];
            
            // ตรวจสอบว่ามีชิ้นส่วนครบและมีเงินพอหรือไม่
            const hasEnoughParts = missionData.requiredParts.every(partId => (bizState.partsInventory[partId] || 0) >= 1);
            const hasEnoughCash = business.cash >= missionData.launchCost;

            if (hasEnoughParts && hasEnoughCash) {
                // ถ้าพร้อม ให้เริ่มภารกิจทันทีและออกจากลูป
                business.cash -= missionData.launchCost;
                missionData.requiredParts.forEach(partId => {
                    bizState.partsInventory[partId]--;
                });

                bizState.missionControl = {
                    missionId: missionId,
                    daysUntilLaunch: 15,
                    successChanceBonus: 0
                };
                addLogEntry(`ผู้อำนวยการภารกิจของ "${business.name}" ได้เริ่มเตรียมภารกิจ "${missionData.name}" โดยอัตโนมัติ!`, 'info');
                break; // เริ่มแค่ภารกิจเดียวต่อวัน
            }
        }
    }

    // --- ส่วนการทำงานปกติ (เหมือนเดิม) ---
    // จัดการการวิจัย (R&D)
    if (bizState.researching) {
        const researchPower = getEmployeeEfficiency(['scientist_space']);
        bizState.researching.powerRemaining -= researchPower;
        if (bizState.researching.powerRemaining <= 0) {
            const partId = bizState.researching.partId;
            if (!bizState.blueprints.includes(partId)) {
                bizState.blueprints.push(partId);
            }
            addLogEntry(`🚀 บริษัท "${business.name}" วิจัยพิมพ์เขียว "${ROCKET_PARTS[partId].name}" สำเร็จ!`, 'success');
            bizState.researching = null;
        }
    }

    // จัดการการผลิต (Manufacturing)
    const engineerPower = getEmployeeEfficiency(['aerospace_engineer']);
    if (engineerPower > 0 && bizState.manufacturing.length > 0) {
        const powerPerProject = engineerPower / bizState.manufacturing.length;
        const finishedProjects = [];
        bizState.manufacturing.forEach(project => {
            project.powerRemaining -= powerPerProject;
            if (project.powerRemaining <= 0) {
                bizState.partsInventory[project.partId] = (bizState.partsInventory[project.partId] || 0) + 1;
                addLogEntry(`ผลิต "${ROCKET_PARTS[project.partId].name}" สำเร็จ 1 ชิ้น`, 'success');
                finishedProjects.push(project.id);
            }
        });
        bizState.manufacturing = bizState.manufacturing.filter(p => !finishedProjects.includes(p.id));
    }

    // จัดการภารกิจที่กำลังเตรียมปล่อย (Mission Control)
    if (bizState.missionControl) {
        bizState.missionControl.daysUntilLaunch--;
        const missionPrepPower = getEmployeeEfficiency(['astronaut', 'aerospace_engineer']);
        bizState.missionControl.successChanceBonus += (missionPrepPower / 20000);
        if (bizState.missionControl.daysUntilLaunch <= 0) {
            const missionId = bizState.missionControl.missionId;
            const missionData = MISSIONS[missionId];
            const finalSuccessChance = missionData.baseSuccessRate + bizState.missionControl.successChanceBonus;

            if (Math.random() < finalSuccessChance) {
                revenue += missionData.baseReward;
                bizState.reputation = Math.min(100, bizState.reputation + 15);
                addLogEntry(`🎉 ภารกิจ "${missionData.name}" สำเร็จ! (โอกาส ${(finalSuccessChance * 100).toFixed(1)}%) บริษัทได้รับเงินรางวัล $${missionData.baseReward.toLocaleString()}`, 'success');
            } else {
                bizState.reputation = Math.max(0, bizState.reputation - 25);
                addLogEntry(`💥 ภารกิจ "${missionData.name}" ล้มเหลว! (โอกาสสำเร็จ ${(finalSuccessChance * 100).toFixed(1)}%) จรวดระเบิด สูญเสียการลงทุนทั้งหมด`, 'error');
            }
            bizState.missionControl = null;
        }
    }

    return { revenue, costs };
}

// main.js -> UI Rendering Functions

// main.js -> UI Rendering Functions

// main.js -> UI Rendering Functions

function renderSpaceCompanyUI(business, type, infoEl, actionsEl) {
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.space_company.initialState));
    }
    const bizState = business.state;

    // --- Info Container ---
    infoEl.innerHTML = `
        <p class="text-sm text-gray-500">สถานะโครงการอวกาศ</p>
        <p class="font-semibold mt-1">ชื่อเสียง: ${bizState.reputation.toFixed(1)} / 100</p>
        <hr class="my-2">
        <div id="space-project-status"></div>
        <hr class="my-2">
        <p class="text-sm text-gray-500">คลังชิ้นส่วนจรวด</p>
        <div class="text-xs space-y-1 mt-1">
            ${Object.keys(bizState.partsInventory).map(id => 
                (bizState.partsInventory[id] > 0) ? `<p>- ${ROCKET_PARTS[id].name}: ${bizState.partsInventory[id].toLocaleString()} ชิ้น</p>` : ''
            ).join('') || '<p class="text-gray-400">ยังไม่มีชิ้นส่วน</p>'}
        </div>
    `;
    
    const statusEl = infoEl.querySelector('#space-project-status');
    statusEl.innerHTML = '';
    if (bizState.researching) {
        const part = ROCKET_PARTS[bizState.researching.partId];
        const progress = ((part.researchTime - bizState.researching.powerRemaining) / part.researchTime) * 100;
        statusEl.innerHTML += `<div class="p-2 border rounded bg-blue-50"><p class="font-semibold text-blue-600">กำลังวิจัย: ${part.name}</p><div class="w-full bg-gray-200 rounded-full h-2 my-1"><div class="bg-blue-500 h-2 rounded-full" style="width:${progress}%"></div></div></div>`;
    }
    bizState.manufacturing.forEach(proj => {
        const part = ROCKET_PARTS[proj.partId];
        // --- [!! จุดแก้ไข !!] ---
        const progress = ((part.productionTime - proj.powerRemaining) / part.productionTime) * 100;
        statusEl.innerHTML += `<div class="p-2 border rounded bg-green-50 mt-1"><p class="font-semibold text-green-600">กำลังผลิต: ${part.name}</p><div class="w-full bg-gray-200 rounded-full h-2 my-1"><div class="bg-green-500 h-2 rounded-full" style="width:${progress}%"></div></div></div>`;
    });
    if (bizState.missionControl) {
        const mission = MISSIONS[bizState.missionControl.missionId];
        statusEl.innerHTML += `<div class="p-2 border rounded bg-red-50 mt-1"><p class="font-semibold text-red-600">เตรียมปล่อยจรวด: ${mission.name} (ใน ${bizState.missionControl.daysUntilLaunch} วัน)</p><p class="text-xs">โอกาสสำเร็จ: ${(mission.baseSuccessRate + bizState.missionControl.successChanceBonus).toFixed(2)*100}%</p></div>`;
    }
    if (!bizState.researching && bizState.manufacturing.length === 0 && !bizState.missionControl) {
        statusEl.innerHTML = `<p class="font-semibold text-gray-600">โรงงานว่าง</p>`;
    }

    // --- Actions Container (เหมือนเดิม) ---
    actionsEl.innerHTML = '';
    let researchHTML = `<h4 class="font-bold mb-2">วิจัยพิมพ์เขียว (R&D)</h4><div class="p-3 border rounded-lg space-y-2">`;
    for(const partId in ROCKET_PARTS){
        const part = ROCKET_PARTS[partId];
        const hasBlueprint = bizState.blueprints.includes(partId);
        researchHTML += `<div class="flex justify-between items-center"><p class="font-semibold text-sm ${hasBlueprint ? 'text-gray-400' : ''}">${part.name}</p><button class="bg-blue-600 text-white text-sm px-3 py-1 rounded disabled:bg-gray-400" onclick="startRocketPartResearch(${business.id}, '${partId}')" ${hasBlueprint || bizState.researching ? 'disabled' : ''}>${hasBlueprint ? 'วิจัยแล้ว' : 'วิจัย'}</button></div>`;
    }
    researchHTML += `</div>`;
    actionsEl.innerHTML += researchHTML;
    
    let manuHTML = `<h4 class="font-bold mt-4 mb-2">สายการผลิตชิ้นส่วน</h4><div class="p-3 border rounded-lg space-y-2">`;
    bizState.blueprints.forEach(partId => {
        const part = ROCKET_PARTS[partId];
        manuHTML += `<div class="flex justify-between items-center"><p class="font-semibold text-sm">ผลิต ${part.name}</p><button class="bg-green-600 text-white text-sm px-3 py-1 rounded" onclick="startRocketPartProduction(${business.id}, '${partId}')">ผลิต ($${part.productionCost.toLocaleString()})</button></div>`;
    });
    if (bizState.blueprints.length === 0) {
        manuHTML += `<p class="text-sm text-gray-500">กรุณาวิจัยพิมพ์เขียวเพื่อเริ่มการผลิต</p>`;
    }
    manuHTML += `</div>`;
    actionsEl.innerHTML += manuHTML;

    let missionHTML = `<h4 class="font-bold mt-4 mb-2">เตรียมภารกิจ</h4><div class="p-3 border rounded-lg space-y-2">`;
    for(const missionId in MISSIONS){
        const mission = MISSIONS[missionId];
        missionHTML += `<div class="flex justify-between items-center"><p class="font-semibold text-sm">${mission.name}</p><button class="bg-red-600 text-white text-sm px-3 py-1 rounded disabled:bg-gray-400" onclick="prepareSpaceMission(${business.id}, '${missionId}')" ${bizState.missionControl || bizState.researching ? 'disabled' : ''}>เตรียมปล่อย</button></div>`;
    }
    missionHTML += `</div>`;
    actionsEl.innerHTML += missionHTML;
}

function runDataCenterLogic(business, businessType, getEmployeeEfficiency) {
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.data_center.initialState));
    }
    const bizState = business.state;
    let revenue = 0;
    let costs = 0;

    // 1. คำนวณรายได้
    const serviceData = CLOUD_SERVICES[bizState.offeredService];
    const dailyRevenuePerRack = serviceData.monthlyRevenuePerRack / 30;
    const engineerPower = getEmployeeEfficiency(['network_engineer', 'sysadmin', 'cloud_architect']);
    
    // ประสิทธิภาพพนักงานช่วยเพิ่มรายได้ (จำลองการหาลูกค้าเพิ่มและการจัดการที่ดี)
    const efficiencyBonus = 1 + (engineerPower / 500);
    revenue = bizState.serverRacks * dailyRevenuePerRack * efficiencyBonus;

    // 2. คำนวณต้นทุน (ค่าไฟ)
    const totalPowerConsumption = bizState.serverRacks * serviceData.powerConsumptionPerRack;
    const basePowerCost = 20; // ราคาพลังงานพื้นฐานต่อหน่วย
    
    // ระบบไฟฟ้าและหล่อเย็นที่ดีช่วยลดค่าไฟ
    const infrastructureEfficiency = (bizState.powerGridLevel + bizState.coolingSystemLevel) / 2;
    const powerCostMultiplier = Math.max(0.5, 1 - (infrastructureEfficiency * 0.05));
    
    const totalPowerCost = totalPowerConsumption * basePowerCost * powerCostMultiplier;
    costs += totalPowerCost;

    return { revenue, costs };
}

// main.js -> UI Rendering Functions

function renderDataCenterUI(business, type, infoEl, actionsEl) {
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.data_center.initialState));
    }
    const bizState = business.state;
    const maxCapacity = bizState.powerGridLevel * 50; // 1 level รองรับได้ 50 racks

    // --- Info Container ---
    infoEl.innerHTML = `
        <p class="text-sm text-gray-500">ภาพรวมศูนย์ข้อมูล</p>
        <p class="font-semibold mt-1">จำนวนชั้นวางเซิร์ฟเวอร์: <span class="${bizState.serverRacks > maxCapacity ? 'text-red-500' : ''}">${bizState.serverRacks} / ${maxCapacity}</span> Racks</p>
        <p class="font-semibold">บริการที่ให้บริการ: <span class="text-blue-600">${CLOUD_SERVICES[bizState.offeredService].name}</span></p>
        <hr class="my-2">
        <p class="text-sm text-gray-500">โครงสร้างพื้นฐาน</p>
        <p class="text-xs">- โครงข่ายไฟฟ้า: Level ${bizState.powerGridLevel}</p>
        <p class="text-xs">- ระบบหล่อเย็น: Level ${bizState.coolingSystemLevel}</p>
    `;

    // --- Actions Container ---
    actionsEl.innerHTML = '';

    // 1. ส่วนขยายและอัปเกรด
    let infraHTML = `<h4 class="font-bold mb-2">ขยายและอัปเกรด</h4>`;
    infraHTML += `<div class="p-3 border rounded-lg space-y-3">
        <div class="flex justify-between items-center">
            <p class="font-semibold text-sm">ติดตั้งชั้นวางเซิร์ฟเวอร์ (+1 Rack)</p>
            <button class="bg-green-600 text-white text-sm px-3 py-1 rounded" onclick="installServerRack(${business.id})">ติดตั้ง ($100,000)</button>
        </div>
        <hr>
        <div class="flex justify-between items-center">
            <p class="font-semibold text-sm">อัปเกรดโครงข่ายไฟฟ้า (Level ${bizState.powerGridLevel + 1})</p>
            <button class="bg-indigo-600 text-white text-sm px-3 py-1 rounded" onclick="upgradeDataCenterInfra(${business.id}, 'power')">อัปเกรด ($${(bizState.powerGridLevel) * 2000000})</button>
        </div>
        <div class="flex justify-between items-center">
            <p class="font-semibold text-sm">อัปเกรดระบบหล่อเย็น (Level ${bizState.coolingSystemLevel + 1})</p>
            <button class="bg-indigo-600 text-white text-sm px-3 py-1 rounded" onclick="upgradeDataCenterInfra(${business.id}, 'cooling')">อัปเกรด ($${(bizState.coolingSystemLevel) * 1500000})</button>
        </div>
    </div>`;
    actionsEl.innerHTML += infraHTML;

    // 2. ส่วนเปลี่ยนประเภทบริการ
    let serviceHTML = `<h4 class="font-bold mt-4 mb-2">ปรับเปลี่ยนบริการ</h4>`;
    serviceHTML += `<div class="p-3 border rounded-lg space-y-2">
        <label class="text-sm font-semibold">เลือกประเภทบริการที่ต้องการให้บริการ:</label>
        <select id="service-select-${business.id}" class="w-full border rounded px-2 py-1 text-sm bg-white">
            ${Object.keys(CLOUD_SERVICES).map(id => `<option value="${id}" ${bizState.offeredService === id ? 'selected' : ''}>${CLOUD_SERVICES[id].name}</option>`).join('')}
        </select>
        <button class="w-full bg-blue-600 text-white py-2 rounded text-sm" onclick="setDataCenterService(${business.id})">ยืนยัน</button>
    </div>`;
    actionsEl.innerHTML += serviceHTML;
}

// [!! วางทับฟังก์ชัน runFilmStudioLogic เดิมทั้งหมด !!]
function runFilmStudioLogic(business, businessType, getEmployeeEfficiency) {
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.film_studio.initialState));
    }
    const bizState = business.state;
    let revenue = 0;
    const costs = 0;

    // --- [!! ส่วนที่แก้ไข: คำนวณโบนัสจากการอัปเกรด !!] ---
    let productionTimeModifier = 1.0;
    let qualityBonus = 0;
    let qualityBonusSciFi = 0;
    (bizState.upgrades || []).forEach(upgradeId => {
        const upgrade = FILM_STUDIO_UPGRADES[upgradeId];
        if (upgrade && upgrade.effects) {
            if (upgrade.effects.productionTimeModifier) productionTimeModifier += upgrade.effects.productionTimeModifier;
            if (upgrade.effects.qualityBonus) qualityBonus += upgrade.effects.qualityBonus;
            if (upgrade.effects.qualityBonusSciFi) qualityBonusSciFi += upgrade.effects.qualityBonusSciFi;
        }
    });
    // --- [!! สิ้นสุดส่วนที่แก้ไข !!] ---

    // 1. จัดการการถ่ายทำ (Production)
    if (bizState.activeProject) {
        const productionPower = getEmployeeEfficiency(['film_crew']);
        bizState.activeProject.powerRemaining -= productionPower;

        if (bizState.activeProject.powerRemaining <= 0) {
            const projectId = bizState.activeProject.projectId;
            const directorPower = getEmployeeEfficiency(['director']);
            const writerPower = getEmployeeEfficiency(['screenwriter']);
            
            // --- [!! ส่วนที่แก้ไข: นำโบนัสมาใช้คำนวณคุณภาพ !!] ---
            let finalQuality = (directorPower * 0.6) + (writerPower * 0.4) + (Math.random() * 10) + qualityBonus;
            // เพิ่มโบนัสพิเศษสำหรับหนังไซไฟ/ซูเปอร์ฮีโร่
            if ((projectId === 'sci_fi_blockbuster' || projectId === 'superhero_franchise') && qualityBonusSciFi > 0) {
                finalQuality += qualityBonusSciFi;
            }
            finalQuality = Math.min(120, finalQuality); // คุณภาพอาจเกิน 100 ได้
            // --- [!! สิ้นสุดส่วนที่แก้ไข !!] ---

            bizState.postProduction = { projectId: projectId, quality: finalQuality };
            addLogEntry(`🎬 สตูดิโอ "${business.name}" ถ่ายทำ "${FILM_PROJECTS[projectId].name}" เสร็จสิ้น! (คุณภาพ: ${finalQuality.toFixed(0)}/100)`, 'success');
            bizState.activeProject = null;
        }
    } 
    // 2. จัดการการเข้าฉาย (Box Office)
    else if (bizState.releasingFilm) {
        const film = bizState.releasingFilm;
        film.daysInTheaters++;

        const decayFactor = Math.max(0.05, 1 - (film.daysInTheaters / 45)); 
        const dailyBoxOffice = film.initialBuzz * (film.quality / 100) * state.economy.marketDemand * decayFactor;
        revenue += dailyBoxOffice;
        film.totalBoxOffice += dailyBoxOffice;

        if (film.daysInTheaters >= 30) {
            addLogEntry(`ภาพยนตร์ "${film.name}" สิ้นสุดการฉาย ทำรายได้รวม $${Math.floor(film.totalBoxOffice).toLocaleString()}`, 'info');
            bizState.filmLibrary.push({ name: film.name, totalBoxOffice: film.totalBoxOffice, quality: film.quality });
            bizState.reputation = Math.min(100, bizState.reputation + (film.quality / 15));
            bizState.releasingFilm = null;
        }
    }

    // 3. สร้างรายได้จากคลังหนังเก่า
    bizState.filmLibrary.forEach(film => {
        const passiveIncome = (film.totalBoxOffice / 365) * 0.05;
        revenue += passiveIncome;
    });

    return { revenue, costs };
}

// main.js -> UI Rendering Functions

// main.js -> UI Rendering Functions

// [!! วางทับฟังก์ชัน renderFilmStudioUI เดิมทั้งหมด !!]
// [!! วางทับฟังก์ชัน renderFilmStudioUI เดิมทั้งหมด !!]
function renderFilmStudioUI(business, type, infoEl, actionsEl) {
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.film_studio.initialState));
    }
    const bizState = business.state;

    // --- Info Container (ส่วนแสดงข้อมูลเหมือนเดิม) ---
    infoEl.innerHTML = `
        <p class="text-sm text-gray-500">สถานะสตูดิโอ</p>
        <p class="font-semibold mt-1">ชื่อเสียงสตูดิโอ: ${bizState.reputation.toFixed(1)} / 100</p>
        <hr class="my-2">
        <p class="text-sm text-gray-500">สถานะโครงการ</p>
        <div id="film-project-status" class="text-xs space-y-2 mt-1"></div>
        <hr class="my-2">
        <p class="text-sm text-gray-500">คลังภาพยนตร์ (${bizState.filmLibrary.length} เรื่อง)</p>
        <div class="text-xs space-y-1 mt-1 max-h-40 overflow-y-auto pr-2">
            ${bizState.filmLibrary.length > 0 ? bizState.filmLibrary.map(f =>
                `<p>- ${f.name} (รายได้รวม: $${Math.floor(f.totalBoxOffice).toLocaleString()})</p>`
            ).join('') : '<p class="text-gray-400">ยังไม่มี</p>'}
        </div>
    `;
    const projectStatusEl = infoEl.querySelector('#film-project-status');
    if (bizState.activeProject) {
        const project = FILM_PROJECTS[bizState.activeProject.projectId];
        const progress = ((project.productionTime - bizState.activeProject.powerRemaining) / project.productionTime) * 100;
        projectStatusEl.innerHTML = `<div class="p-2 border rounded bg-yellow-50"><p class="font-semibold">กำลังถ่ายทำ: ${project.name}</p><div class="w-full bg-gray-200 rounded-full h-2 my-1"><div class="bg-orange-500 h-2 rounded-full" style="width: ${progress.toFixed(1)}%"></div></div></div>`;
    } else if (bizState.postProduction) {
        const project = FILM_PROJECTS[bizState.postProduction.projectId];
        projectStatusEl.innerHTML = `<div class="p-2 border rounded bg-blue-50"><p class="font-semibold">รอฉาย: ${project.name}</p><p>คุณภาพหนัง: ${bizState.postProduction.quality.toFixed(1)}/100</p><p class="text-blue-600">กรุณาเลือกแคมเปญการตลาดเพื่อเข้าฉาย</p></div>`;
    } else if (bizState.releasingFilm) {
        projectStatusEl.innerHTML = `<div class="p-2 border rounded bg-green-50"><p class="font-semibold">กำลังเข้าฉาย: ${bizState.releasingFilm.name}</p><p>รายได้รวม: $${Math.floor(bizState.releasingFilm.totalBoxOffice).toLocaleString()}</p><p>เหลือเวลาฉาย: ${30 - bizState.releasingFilm.daysInTheaters} วัน</p></div>`;
    } else {
        projectStatusEl.innerHTML = '<p class="font-semibold text-green-600">พร้อมเริ่มโปรเจกต์ใหม่</p>';
    }

    // --- Actions Container (ส่วนแสดงปุ่มคำสั่งที่แก้ไขแล้ว) ---
    actionsEl.innerHTML = ''; 

    if (bizState.postProduction) {
        // [!! แก้ไข !!] ถ้ามีหนังรอฉาย ให้แสดงเฉพาะส่วนแคมเปญการตลาด
        actionsEl.innerHTML = `<h4 class="font-bold mb-2">เลือกแคมเปญการตลาด</h4>`;
        const marketingContainer = document.createElement('div');
        marketingContainer.className = 'p-3 border rounded-lg space-y-3';
        for (const campaignId in MARKETING_CAMPAIGNS) {
            const campaign = MARKETING_CAMPAIGNS[campaignId];
            const canAfford = business.cash >= campaign.cost;
            marketingContainer.innerHTML += `
                <div class="flex justify-between items-center">
                    <div>
                        <p class="font-semibold text-sm">${campaign.name}</p>
                        <p class="text-xs text-red-500">ค่าใช้จ่าย: $${campaign.cost.toLocaleString()}</p>
                    </div>
                    <button class="bg-purple-600 text-white text-sm px-3 py-1 rounded disabled:bg-gray-400"
                            onclick="launchFilm(${business.id}, '${campaignId}')" ${!canAfford ? 'disabled' : ''}>
                        เลือก
                    </button>
                </div>`;
        }
        actionsEl.appendChild(marketingContainer);

    } else {
        // [!! แก้ไข !!] ถ้าไม่มีหนังรอฉาย ให้แสดงส่วนโปรเจกต์ใหม่และอัปเกรด
        // 1. ส่วน Greenlight Project
        let projectsHTML = `<h4 class="font-bold mb-2">เปิดไฟเขียวโปรเจกต์ใหม่ (Greenlight)</h4>`;
        projectsHTML += `<div class="p-3 border rounded-lg space-y-3">`;
        for (const projId in FILM_PROJECTS) {
            const project = FILM_PROJECTS[projId];
            const canStart = !bizState.activeProject && !bizState.releasingFilm && business.cash >= project.productionCost;
            projectsHTML += `<div class="flex justify-between items-center"><div><p class="font-semibold text-sm">${project.name}</p><p class="text-xs text-red-500">ต้นทุนสร้าง: $${project.productionCost.toLocaleString()}</p></div><button class="bg-green-600 text-white text-sm px-3 py-1 rounded disabled:bg-gray-400" onclick="greenlightFilmProject(${business.id}, '${projId}')" ${!canStart ? 'disabled' : ''}>เปิดกล้อง</button></div>`;
        }
        projectsHTML += `</div>`;
        actionsEl.innerHTML += projectsHTML;

        // 2. ส่วนอัปเกรดสตูดิโอ
        let upgradesHTML = `<h4 class="font-bold mt-6 mb-2">อัปเกรดสตูดิโอ</h4>`;
        upgradesHTML += `<div class="p-3 border rounded-lg space-y-3">`;
        for (const upgradeId in FILM_STUDIO_UPGRADES) {
            const upgrade = FILM_STUDIO_UPGRADES[upgradeId];
            const isPurchased = (bizState.upgrades || []).includes(upgradeId);
            const canAfford = business.cash >= upgrade.cost;
            upgradesHTML += `
                <div class="flex justify-between items-center">
                    <div>
                        <p class="font-semibold text-sm">${upgrade.name}</p>
                        <p class="text-xs text-gray-500">${upgrade.description}</p>
                    </div>
                    <button class="bg-indigo-600 text-white text-sm px-3 py-1 rounded disabled:bg-gray-400"
                            onclick="buyFilmStudioUpgrade(${business.id}, '${upgradeId}')" 
                            ${isPurchased || !canAfford ? 'disabled' : ''}>
                        ${isPurchased ? 'ติดตั้งแล้ว' : `ซื้อ ($${upgrade.cost.toLocaleString()})`}
                    </button>
                </div>
            `;
        }
        upgradesHTML += `</div>`;
        actionsEl.innerHTML += upgradesHTML;
    }
}
// main.js -> UI Rendering Functions

function renderFashionHouseUI(business, type, infoEl, actionsEl) {
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.fashion_house.initialState));
    }
    const bizState = business.state;

    // --- Info Container ---
    infoEl.innerHTML = `
        <p class="text-sm text-gray-500">สถานะแบรนด์</p>
        <p class="font-semibold mt-1">ชื่อเสียงแบรนด์: ${bizState.reputation.toFixed(1)} / 100</p>
        <hr class="my-2">
        <p class="text-sm text-gray-500">โครงการที่กำลังออกแบบ</p>
        <div id="fashion-project-list" class="text-xs space-y-2 mt-1"></div>
        <hr class="my-2">
        <p class="text-sm text-gray-500">สินค้าในสต็อก</p>
        <div class="text-xs space-y-1 mt-1">
            ${Object.keys(bizState.inventory).length > 0 ? Object.keys(bizState.inventory).map(id => 
                `<p>- ${FASHION_COLLECTIONS[id].name}: ${(bizState.inventory[id] || 0).toLocaleString()} หน่วย</p>`
            ).join('') : '<p class="text-gray-400">ยังไม่มีสินค้า</p>'}
        </div>
    `;
    const projectListEl = infoEl.querySelector('#fashion-project-list');
    if (bizState.activeCollection) {
        const project = FASHION_COLLECTIONS[bizState.activeCollection.collectionId];
        const progress = ((project.devTime - bizState.activeCollection.powerRemaining) / project.devTime) * 100;
        projectListEl.innerHTML = `
            <div class="p-2 border rounded bg-yellow-50">
                <p class="font-semibold">${project.name}</p>
                <div class="w-full bg-gray-200 rounded-full h-2 my-1">
                    <div class="bg-pink-500 h-2 rounded-full" style="width: ${progress.toFixed(1)}%"></div>
                </div>
            </div>`;
    } else {
        projectListEl.innerHTML = '<p class="font-semibold text-green-600">พร้อมเริ่มคอลเลคชั่นใหม่</p>';
    }

    // --- Actions Container ---
    actionsEl.innerHTML = '';

    // 1. ส่วนเริ่มคอลเลคชั่นใหม่
    let collectionHTML = `<h4 class="font-bold mb-2">เริ่มคอลเลคชั่นใหม่</h4>`;
    collectionHTML += `<div class="p-3 border rounded-lg space-y-3">`;
    for (const collectionId in FASHION_COLLECTIONS) {
        const collection = FASHION_COLLECTIONS[collectionId];
        const canStart = !bizState.activeCollection && business.cash >= collection.devCost;
        collectionHTML += `
            <div class="flex justify-between items-center">
                <div>
                    <p class="font-semibold text-sm">${collection.name}</p>
                    <p class="text-xs text-red-500">ต้นทุน: $${collection.devCost.toLocaleString()}</p>
                </div>
                <button class="bg-green-600 text-white text-sm px-3 py-1 rounded disabled:bg-gray-400"
                        onclick="startFashionCollection(${business.id}, '${collectionId}')" ${!canStart ? 'disabled' : ''}>
                    เริ่ม
                </button>
            </div>`;
    }
    collectionHTML += `</div>`;
    actionsEl.innerHTML += collectionHTML;

    // 2. ส่วนการตลาด
    let marketingHTML = `<h4 class="font-bold mt-4 mb-2">แคมเปญการตลาด</h4>`;
    marketingHTML += `<div class="p-3 border rounded-lg space-y-3">
        <div>
            <p class="font-semibold text-sm">จัดแฟชั่นโชว์</p>
            <p class="text-xs text-gray-600 mb-2">ลงทุนจัดงานแฟชั่นโชว์เพื่อเปิดตัวคอลเลคชั่นใหม่ จะช่วยเพิ่มชื่อเสียงให้แบรนด์อย่างมาก</p>
            <button class="w-full bg-purple-600 text-white py-2 rounded" onclick="runFashionShow(${business.id})">
                จัดงาน ($2,000,000)
            </button>
        </div>
    </div>`;
    actionsEl.innerHTML += marketingHTML;
}   

function runRealEstateDevelopmentLogic(business, businessType, getEmployeeEfficiency) {
    // --- [!! เพิ่มโค้ดป้องกัน !!] ---
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.real_estate_dev.initialState));
    }
    // --- [!! สิ้นสุดส่วนที่เพิ่ม !!] ---
    
    const bizState = business.state;
    let revenue = 0;
    const costs = 0;

    // 1. จัดการโครงการที่กำลังพัฒนา
    if (bizState.activeProject) {
        const devPower = getEmployeeEfficiency(['architect', 'civil_engineer']);
        bizState.activeProject.powerRemaining -= devPower;

        if (bizState.activeProject.powerRemaining <= 0) {
            const project = DEVELOPMENT_PROJECTS[bizState.activeProject.projectId];
            const land = bizState.landBank.find(l => l.id === bizState.activeProject.landId);

            // คำนวณกำไรจากการขาย
            let saleValue = project.baseSaleValue;
            if (state.economy.cycle === 'boom') saleValue *= 1.3;
            if (state.economy.cycle === 'recession') saleValue *= 0.7;

            const marketerPower = getEmployeeEfficiency(['real_estate_marketer']);
            saleValue *= (1 + (marketerPower / 200));

            revenue += saleValue;
            
            // ลบที่ดินที่ใช้ไปแล้ว
            bizState.landBank = bizState.landBank.filter(l => l.id !== bizState.activeProject.landId);
            bizState.activeProject = null;

            addLogEntry(`🎉 โครงการ "${project.name}" ของบริษัท "${business.name}" สร้างเสร็จและขายได้ในราคา $${Math.floor(saleValue).toLocaleString()}!`, 'success');
        }
    }

    return { revenue, costs };
}

// main.js -> UI Rendering Functions

function renderRealEstateDevelopmentUI(business, type, infoEl, actionsEl) {
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.real_estate_dev.initialState));
    }
    const bizState = business.state;

    // --- Info Container ---
    infoEl.innerHTML = `
        <p class="text-sm text-gray-500">ภาพรวมบริษัท</p>
        <p class="font-semibold mt-1">ที่ดินในมือ (Land Bank): ${bizState.landBank.length} แปลง</p>
        <hr class="my-2">
        <p class="text-sm text-gray-500">โครงการที่กำลังพัฒนา</p>
        <div id="re-dev-project-list" class="text-xs space-y-2 mt-1 max-h-60 overflow-y-auto pr-2"></div>
    `;
    const projectListEl = infoEl.querySelector('#re-dev-project-list');
    if (bizState.activeProject) {
        const project = DEVELOPMENT_PROJECTS[bizState.activeProject.projectId];
        const progress = ((project.devTime - bizState.activeProject.powerRemaining) / project.devTime) * 100;
        projectListEl.innerHTML = `
            <div class="p-2 border rounded bg-yellow-50">
                <p class="font-semibold">${project.name}</p>
                <div class="w-full bg-gray-200 rounded-full h-2 my-1">
                    <div class="bg-yellow-500 h-2 rounded-full" style="width: ${progress.toFixed(1)}%"></div>
                </div>
                <p>เหลือพลังพัฒนา ${Math.ceil(bizState.activeProject.powerRemaining).toLocaleString()} หน่วย</p>
            </div>`;
    } else {
        projectListEl.innerHTML = '<p class="text-gray-400 text-center font-semibold text-green-600">พร้อมเริ่มโครงการใหม่</p>';
    }

    // --- Actions Container ---
    actionsEl.innerHTML = '';

    // 1. ส่วนซื้อที่ดิน
    let landHTML = `<h4 class="font-bold mb-2">ซื้อที่ดิน (Land Banking)</h4>`;
    landHTML += `<div class="p-3 border rounded-lg space-y-3">`;
    for (const landId in LAND_TYPES) {
        const land = LAND_TYPES[landId];
        const canBuy = business.cash >= land.basePrice;
        landHTML += `
            <div class="flex justify-between items-center">
                <div>
                    <p class="font-semibold text-sm">ซื้อ${land.name}</p>
                    <p class="text-xs text-red-500">ราคา: $${land.basePrice.toLocaleString()}</p>
                </div>
                <button class="bg-blue-600 text-white text-sm px-3 py-1 rounded disabled:bg-gray-400"
                        onclick="buyDevelopmentLand(${business.id}, '${landId}')" ${!canBuy ? 'disabled' : ''}>
                    ซื้อ
                </button>
            </div>`;
    }
    landHTML += `</div>`;
    actionsEl.innerHTML += landHTML;

    // 2. ส่วนเริ่มโครงการใหม่
    let projectHTML = `<h4 class="font-bold mt-4 mb-2">เริ่มโครงการพัฒนา</h4>`;
    projectHTML += `<div class="p-3 border rounded-lg space-y-3 max-h-60 overflow-y-auto pr-2">`;
    if (bizState.activeProject) {
         projectHTML += `<p class="text-sm text-gray-500 text-center">กำลังพัฒนาโครงการอื่นอยู่</p>`;
    } else {
        for (const projId in DEVELOPMENT_PROJECTS) {
            const project = DEVELOPMENT_PROJECTS[projId];
            const availableLand = bizState.landBank.find(l => l.type === project.landType);
            const canStart = availableLand && business.cash >= project.devCost;

            projectHTML += `
                <div class="flex justify-between items-center p-2 rounded ${canStart ? 'bg-white shadow-sm' : 'bg-gray-100 opacity-60'}">
                    <div>
                        <p class="font-semibold text-sm">${project.name}</p>
                        <p class="text-xs text-gray-600">ต้นทุนพัฒนา: $${project.devCost.toLocaleString()}</p>
                        <p class="text-xs text-blue-600">ต้องการที่ดิน: ${LAND_TYPES[project.landType].name}</p>
                    </div>
                    <button class="bg-green-600 text-white text-sm px-3 py-1 rounded disabled:bg-gray-400"
                            onclick="startDevelopmentProject(${business.id}, '${projId}')" ${!canStart ? 'disabled' : ''}>
                        เริ่ม
                    </button>
                </div>`;
        }
    }
    projectHTML += `</div>`;
    actionsEl.innerHTML += projectHTML;
}

function runSecurityFirmLogic(business, businessType, getEmployeeEfficiency) {
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.security_firm.initialState));
    }
    const bizState = business.state;
    let revenue = 0;
    const costs = 0;

    // --- [!! ส่วนที่เพิ่มใหม่: ตรรกะการรับสัญญาอัตโนมัติของผู้จัดการ !!] ---
    const hasManager = business.employees.some(e => e.type === 'security_manager');

    // ตรวจสอบว่า: 1. มีผู้จัดการ 2. มีสัญญาให้เลือก
    if (hasManager && bizState.availableContracts.length > 0) {
        const hasPhysicalTeam = business.employees.some(e => e.type === 'security_guard');
        const hasCyberTeam = business.employees.some(e => e.type === 'cybersecurity_specialist');

        // ค้นหาสัญญาทั้งหมดที่บริษัทมีบุคลากรพร้อมทำ
        const acceptableContracts = bizState.availableContracts.filter(contract => {
            if (contract.type === 'Physical' && hasPhysicalTeam) return true;
            if (contract.type === 'Cyber' && hasCyberTeam) return true;
            return false;
        });

        // ถ้ามีสัญญาที่รับได้
        if (acceptableContracts.length > 0) {
            // จัดเรียงตามรายได้สูงสุด เพื่อเลือกสัญญาที่ดีที่สุด
            acceptableContracts.sort((a, b) => b.baseRevenue - a.baseRevenue);
            const bestContract = acceptableContracts[0];

            // --- ทำการรับสัญญา (เหมือนที่ผู้เล่นกดเอง) ---
            bizState.activeContracts.push({
                id: Date.now(),
                contractId: bestContract.id,
                powerRemaining: bestContract.requiredPower,
                daysRemaining: bestContract.duration
            });

            // ลบสัญญาออกจากรายการที่รอเลือก
            bizState.availableContracts = bizState.availableContracts.filter(c => c.id !== bestContract.id);

            addLogEntry(`ผู้จัดการของ "${business.name}" ได้เซ็นสัญญา "${bestContract.name}" โดยอัตโนมัติ!`, 'info');
        }
    }
    // --- [!! สิ้นสุดส่วนที่เพิ่มใหม่ !!] ---

    // 1. คำนวณพลังของทีมตามประเภทงาน (เหมือนเดิม)
    const equipmentBonus = bizState.equipment.reduce((sum, eqId) => sum + SECURITY_EQUIPMENT[eqId].efficiencyBoost, 0);
    const physicalPower = getEmployeeEfficiency(['security_guard']) * (1 + equipmentBonus);
    const cyberPower = getEmployeeEfficiency(['cybersecurity_specialist']);

    // 2. จัดการสัญญาที่กำลังทำอยู่ (เหมือนเดิม)
    const completedContracts = [];
    bizState.activeContracts.forEach(contract => {
        const contractData = SECURITY_CONTRACTS[contract.contractId];
        const powerApplied = contractData.type === 'Physical' ? physicalPower : cyberPower;
        
        contract.powerRemaining -= powerApplied;
        contract.daysRemaining--;

        if (contract.powerRemaining <= 0 || contract.daysRemaining <= 0) {
            if (contract.powerRemaining <= 0) {
                revenue += contractData.baseRevenue;
                addLogEntry(`บริษัท "${business.name}" ทำสัญญา "${contractData.name}" สำเร็จ! ได้รับเงิน $${contractData.baseRevenue.toLocaleString()}`, 'success');
            } else {
                addLogEntry(`บริษัท "${business.name}" ทำสัญญา "${contractData.name}" ไม่สำเร็จตามกำหนด! ไม่ได้รับค่าจ้าง`, 'error');
            }
            completedContracts.push(contract.id);
        }
    });
    
    bizState.activeContracts = bizState.activeContracts.filter(c => !completedContracts.includes(c.id));

    // 3. ผู้จัดการหาสัญญาใหม่ (เหมือนเดิม)
    const managerPower = getEmployeeEfficiency(['security_manager']);
    if (managerPower > 0 && Math.random() < (managerPower / 200) && bizState.availableContracts.length < 4) {
        const contractIds = Object.keys(SECURITY_CONTRACTS);
        const randomContractId = contractIds[Math.floor(Math.random() * contractIds.length)];
        if (!bizState.availableContracts.some(c => c.id === randomContractId) && !bizState.activeContracts.some(c => c.contractId === randomContractId)) {
            bizState.availableContracts.push({ id: randomContractId, ...SECURITY_CONTRACTS[randomContractId] });
        }
    }

    return { revenue, costs };
}
// main.js -> UI Rendering Functions

function renderSecurityFirmUI(business, type, infoEl, actionsEl) {
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.security_firm.initialState));
    }
    const bizState = business.state;

    // --- Info Container ---
    infoEl.innerHTML = `
        <p class="text-sm text-gray-500">ภาพรวมบริษัท</p>
        <p class="font-semibold mt-1">จำนวนสัญญาที่ดำเนินการ: ${bizState.activeContracts.length} สัญญา</p>
        <hr class="my-2">
        <p class="text-sm text-gray-500">สัญญาที่กำลังดำเนินการ</p>
        <div class="text-xs space-y-2 mt-1 max-h-60 overflow-y-auto pr-2">
            ${bizState.activeContracts.length > 0 ? bizState.activeContracts.map(c => {
                const contract = SECURITY_CONTRACTS[c.contractId];
                const progress = ((contract.requiredPower - c.powerRemaining) / contract.requiredPower) * 100;
                return `
                    <div class="p-2 border rounded bg-white">
                        <p class="font-semibold">${contract.name}</p>
                        <div class="w-full bg-gray-200 rounded-full h-2 my-1">
                            <div class="bg-blue-600 h-2 rounded-full" style="width: ${progress.toFixed(1)}%"></div>
                        </div>
                        <p>เหลือ ${c.daysRemaining} วัน</p>
                    </div>`;
            }).join('') : '<p class="text-gray-400">ยังไม่มีสัญญา</p>'}
        </div>`;

    // --- Actions Container ---
    actionsEl.innerHTML = '';

    // 1. ส่วนรับสัญญาใหม่
    let contractHTML = `<h4 class="font-bold mb-2">สัญญาใหม่</h4>`;
    contractHTML += `<div class="p-3 border rounded-lg space-y-3 max-h-60 overflow-y-auto pr-2">`;
    if (bizState.availableContracts.length > 0) {
        bizState.availableContracts.forEach(contract => {
            contractHTML += `
                <div class="flex justify-between items-center bg-white p-2 rounded shadow-sm">
                    <div>
                        <p class="font-semibold text-sm">${contract.name} (${contract.type})</p>
                        <p class="text-xs text-gray-600">รายได้: $${contract.baseRevenue.toLocaleString()} | เวลา: ${contract.duration} วัน</p>
                    </div>
                    <button class="bg-green-600 text-white text-sm px-3 py-1 rounded" onclick="acceptSecurityContract(${business.id}, '${contract.id}')">
                        รับงาน
                    </button>
                </div>`;
        });
    } else {
        contractHTML += `<p class="text-sm text-gray-500">ยังไม่มีสัญญาใหม่ (ต้องจ้างผู้จัดการ)</p>`;
    }
    contractHTML += `</div>`;
    actionsEl.innerHTML += contractHTML;

    // 2. ส่วนจัดซื้ออุปกรณ์
    let equipmentHTML = `<h4 class="font-bold mt-4 mb-2">จัดซื้ออุปกรณ์</h4>`;
    equipmentHTML += `<div class="p-3 border rounded-lg space-y-3">`;
    for (const eqId in SECURITY_EQUIPMENT) {
        const eq = SECURITY_EQUIPMENT[eqId];
        const isOwned = bizState.equipment.includes(eqId);
        const canBuy = business.cash >= eq.cost && !isOwned;
        equipmentHTML += `
            <div class="flex justify-between items-center">
                <p class="font-semibold text-sm">${eq.name}</p>
                <button class="bg-indigo-600 text-white text-sm px-3 py-1 rounded disabled:bg-gray-400"
                        onclick="buySecurityEquipment(${business.id}, '${eqId}')" ${!canBuy || isOwned ? 'disabled' : ''}>
                    ${isOwned ? 'มีแล้ว' : `ซื้อ ($${eq.cost.toLocaleString()})`}
                </button>
            </div>`;
    }
    equipmentHTML += `</div>`;
    actionsEl.innerHTML += equipmentHTML;
}

function runBreweryLogic(business, businessType, getEmployeeEfficiency) {
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.brewery.initialState));
    }
    const bizState = business.state;
    let revenue = 0;
    const costs = 0;

    // 1. การผลิตวัตถุดิบ (จากฟาร์ม)
    const farmerPower = getEmployeeEfficiency(['farmer']);
    const barleyHarvest = farmerPower * bizState.farms;
    if (barleyHarvest > 0) {
        business.inventory['barley'] = (business.inventory['barley'] || 0) + barleyHarvest;
    }

    // 2. การผลิตในโรงต้ม/กลั่น (Brewhouse)
    if (bizState.brewhouse) {
        bizState.brewhouse.daysRemaining--;
        if (bizState.brewhouse.daysRemaining <= 0) {
            const beverage = BEVERAGE_TYPES[bizState.brewhouse.beverageId];
            const brewerPower = getEmployeeEfficiency(['brewer', 'master_distiller']);
            const productionAmount = brewerPower * 10; // 1 efficiency = 10 หน่วย

            if (beverage.requiresAging) {
                // ส่งไปรอการบ่ม
                business.inventory['raw_whiskey'] = (business.inventory['raw_whiskey'] || 0) + productionAmount;
                addLogEntry(`โรงกลั่น "${business.name}" กลั่นวิสกี้ดิบได้ ${productionAmount} หน่วย`, 'success');
            } else {
                // ส่งไปรอการบรรจุขวด (เบียร์)
                business.inventory['raw_beer'] = (business.inventory['raw_beer'] || 0) + productionAmount;
                addLogEntry(`โรงเบียร์ "${business.name}" ต้มเบียร์ล็อตใหม่ได้ ${productionAmount} หน่วย`, 'success');
            }
            bizState.brewhouse = null;
        }
    }

    // 3. กระบวนการหมักบ่ม (Aging)
    bizState.barrels.forEach(barrel => {
        if (barrel.content) {
            barrel.content.daysAged++;
            // ทุกๆ 30 วัน มูลค่าจะเพิ่มขึ้น
            if (barrel.content.daysAged % 30 === 0) {
                barrel.content.value *= BARREL_TYPES[barrel.type].agingFactor;
            }
        }
    });

    // 4. การขาย (ทำเหมือน Producer ทั่วไป)
    const salesPower = getEmployeeEfficiency(['general_manager']);
    let salesLeft = salesPower * 10; // ผจก. ช่วยขาย

    ['bottled_beer', 'aged_whiskey'].forEach(productId => {
        if (salesLeft <= 0) return;
        const stock = business.inventory[productId] || 0;
        if (stock > 0) {
            const productData = businessType.products.find(p => p.id === productId);
            const sales = Math.min(stock, salesLeft);
            business.inventory[productId] -= sales;
            
            // สำหรับวิสกี้ ราคาขายจะขึ้นอยู่กับมูลค่าที่บ่มมา
            let salePrice = productData.price;
            if (productId === 'aged_whiskey') {
                // ใช้ค่าเฉลี่ยของมูลค่าที่บ่มมา
                salePrice = (bizState.lastWhiskeyValue || productData.price);
            }
            
            revenue += sales * salePrice;
            salesLeft -= sales;
        }
    });

    return { revenue, costs };
}

// main.js -> UI Rendering Functions

// main.js -> 🔴 วางทับฟังก์ชัน renderBreweryUI เดิมทั้งหมด

function renderBreweryUI(business, type, infoEl, actionsEl) {
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.brewery.initialState));
    }
    // --- ⬇️ จุดที่แก้ไข ⬇️ ---
    if (!business.inventory) { // ตรวจสอบและสร้าง inventory หากยังไม่มี
        business.inventory = {};
    }
    // --- ⬆️ จุดที่แก้ไข ⬆️ ---
    const bizState = business.state;

    // --- Info Container ---
    infoEl.innerHTML = `
        <p class="text-sm text-gray-500">ภาพรวมการผลิต</p>
        <p class="font-semibold mt-1">ฟาร์มข้าวบาร์เลย์: ${bizState.farms} แห่ง</p>
        <p class="font-semibold">ถังหมักบ่ม: ${bizState.barrels.length} ถัง</p>
        <hr class="my-2">
        <p class="text-sm text-gray-500">วัตถุดิบและสินค้าในคลัง</p>
        <div class="text-xs space-y-1 mt-1">
            <p>ข้าวบาร์เลย์: ${(business.inventory['barley'] || 0).toLocaleString()} หน่วย</p>
            <p>เบียร์ (ยังไม่บรรจุขวด): ${(business.inventory['raw_beer'] || 0).toLocaleString()} หน่วย</p>
            <p>วิสกี้ (ยังไม่บ่ม): ${(business.inventory['raw_whiskey'] || 0).toLocaleString()} หน่วย</p>
            <p>เบียร์ (พร้อมขาย): ${(business.inventory['bottled_beer'] || 0).toLocaleString()} ขวด</p>
            <p>วิสกี้ (พร้อมขาย): ${(business.inventory['aged_whiskey'] || 0).toLocaleString()} ขวด</p>
        </div>`;

    // --- Actions Container (ส่วนนี้ถูกต้องอยู่แล้ว) ---
    actionsEl.innerHTML = '';

    // 1. ส่วนการจัดการฟาร์มและวัตถุดิบ
    let farmHTML = `<h4 class="font-bold mb-2">จัดการวัตถุดิบ</h4>`;
    farmHTML += `<div class="p-3 border rounded-lg space-y-3">
        <div class="flex justify-between items-center">
            <p class="font-semibold text-sm">สร้างฟาร์มข้าวบาร์เลย์</p>
            <button class="bg-green-600 text-white text-sm px-3 py-1 rounded" onclick="buildBreweryFarm(${business.id})">สร้าง ($200,000)</button>
        </div>
        <div class="flex items-center gap-2">
            <input type="number" id="buy-barley-amount-${business.id}" class="w-24 text-sm border rounded px-2 py-1" placeholder="จำนวน">
            <button class="bg-blue-600 text-white px-3 py-1 text-sm rounded" onclick="buyBreweryIngredients(${business.id}, 'barley')">ซื้อข้าวบาร์เลย์ ($10/หน่วย)</button>
        </div>
    </div>`;
    actionsEl.innerHTML += farmHTML;

    // 2. ส่วนการผลิต
    let productionHTML = `<h4 class="font-bold mt-4 mb-2">โรงต้มและโรงกลั่น</h4>`;
    productionHTML += `<div class="p-3 border rounded-lg space-y-3">`;
    if (bizState.brewhouse) {
        productionHTML += `<p class="text-sm text-yellow-600">กำลังผลิต ${BEVERAGE_TYPES[bizState.brewhouse.beverageId].name} (เหลือ ${bizState.brewhouse.daysRemaining} วัน)</p>`;
    } else {
        for (const bevId in BEVERAGE_TYPES) {
            productionHTML += `
                <div class="flex justify-between items-center">
                    <p class="font-semibold text-sm">เริ่มผลิต ${BEVERAGE_TYPES[bevId].name}</p>
                    <button class="bg-blue-600 text-white text-sm px-3 py-1 rounded" onclick="startBreweryProduction(${business.id}, '${bevId}')">เริ่ม</button>
                </div>`;
        }
    }
    productionHTML += `</div>`;
    actionsEl.innerHTML += productionHTML;

    // 3. ส่วนการหมักบ่มและบรรจุขวด
    let agingHTML = `<h4 class="font-bold mt-4 mb-2">การหมักบ่มและบรรจุขวด</h4>`;
    agingHTML += `<div class="p-3 border rounded-lg space-y-3 max-h-60 overflow-y-auto pr-2">
        <button class="w-full bg-indigo-600 text-white py-1 text-sm rounded" onclick="buyBreweryBarrel(${business.id}, 'oak_standard')">ซื้อถังหมักบ่ม ($25,000)</button>
        <hr>
        <button class="w-full bg-gray-600 text-white py-1 text-sm rounded" onclick="bottleAgedProduct(${business.id}, 'raw_beer')">บรรจุขวดเบียร์</button>
        <hr>`;
    
    bizState.barrels.forEach(barrel => {
        if (barrel.content) {
             agingHTML += `
                <div class="p-2 border rounded bg-white">
                    <p class="font-semibold text-sm">ถัง #${barrel.id.toString().slice(-4)}: บ่ม ${barrel.content.units} หน่วย</p>
                    <p class="text-xs">อายุ: ${barrel.content.daysAged} วัน | มูลค่า: $${barrel.content.value.toFixed(0)}</p>
                    <button class="w-full mt-1 bg-gray-600 text-white py-1 text-xs rounded" onclick="bottleAgedProduct(${business.id}, null, ${barrel.id})">บรรจุขวด</button>
                </div>`;
        } else {
             agingHTML += `
                <div class="flex justify-between items-center p-2 border rounded bg-green-50">
                    <p class="font-semibold text-sm">ถัง #${barrel.id.toString().slice(-4)} (ว่าง)</p>
                    <button class="bg-green-700 text-white text-xs px-2 py-1 rounded" onclick="fillBarrel(${business.id}, ${barrel.id})">เติมวิสกี้</button>
                </div>`;
        }
    });
    agingHTML += `</div>`;
    actionsEl.innerHTML += agingHTML;
}

// main.js -> ใกล้ๆ กับฟังก์ชัน run อื่นๆ

// main.js -> ใกล้ๆ กับฟังก์ชัน run อื่นๆ

// main.js -> ใกล้ๆ กับฟังก์ชัน run อื่นๆ

function runVentureCapitalLogic(business, businessType, getEmployeeEfficiency) {
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.venture_capital.initialState));
    }
    const bizState = business.state;
    let revenue = 0;
    const costs = 0;

    // 1. สร้างดีลใหม่ๆ (Deal Flow)
    const analystPower = getEmployeeEfficiency(['vc_analyst', 'vc_associate']);
    
    // --- [!! จุดแก้ไขที่สำคัญ !!] ---
    // เปลี่ยนตัวหารจาก 500 เป็น 200 เพื่อเพิ่มโอกาสเจอดีล
    if (analystPower > 0 && Math.random() < (analystPower / 200) && bizState.dealFlow.length < 5) {
    // --- [!! สิ้นสุดจุดแก้ไข !!] ---

        const industries = ['FinTech', 'BioTech', 'AI', 'E-commerce', 'SaaS'];
        const industry = industries[Math.floor(Math.random() * industries.length)];
        const initialValuation = 1000000 + Math.random() * 9000000;
        const investmentNeeded = initialValuation * (0.1 + Math.random() * 0.2); // ต้องการเงินลงทุน 10-30%

        bizState.dealFlow.push({
            id: Date.now() + Math.random(),
            name: `Startup ${industry} #${Math.floor(Math.random() * 1000)}`,
            industry: industry,
            valuation: initialValuation,
            investment: Math.floor(investmentNeeded),
            risk: Math.random() // 0.0 - 1.0 (ยิ่งน้อยยิ่งดี)
        });
    }

    // 2. พัฒนา Portfolio ที่ลงทุนไปแล้ว (โค้ดส่วนนี้เหมือนเดิม)
    bizState.portfolio.forEach(startup => {
        if (startup.status === 'active') {
            startup.daysInvested++;
            const partnerPower = getEmployeeEfficiency(['vc_partner']);
            const growthChance = (1 - startup.risk) * 0.1 + (partnerPower / 1000);
            
            if (Math.random() < growthChance) {
                startup.valuation *= (1.005 + (Math.random() * 0.01));
            }

            const failureChance = startup.risk * 0.001;
            if (Math.random() < failureChance) {
                startup.status = 'failed';
                addLogEntry(`ข่าวร้าย! Startup "${startup.name}" ในพอร์ตของคุณไปไม่รอดและปิดตัวลง`, 'error');
            }

            const exitChance = (startup.daysInvested / 365) * 0.005;
            if (Math.random() < exitChance && startup.valuation > startup.initialInvestment * 1.5) {
                const exitValue = startup.valuation * startup.ownership;
                revenue += exitValue;
                startup.status = 'exited';
                addLogEntry(`🎉 ยินดีด้วย! "${startup.name}" ถูกซื้อกิจการ! คุณได้รับเงิน $${Math.floor(exitValue).toLocaleString()}`, 'success');
            }
        }
    });
    
    bizState.portfolio = bizState.portfolio.filter(s => s.status === 'active');

    return { revenue, costs };
}

// main.js -> UI Rendering Functions

function renderVentureCapitalUI(business, type, infoEl, actionsEl) {
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.venture_capital.initialState));
    }
    const bizState = business.state;
    const portfolioValue = bizState.portfolio.reduce((sum, s) => sum + (s.valuation * s.ownership), 0);

    // --- Info Container ---
    infoEl.innerHTML = `
        <p class="text-sm text-gray-500">ภาพรวมพอร์ตการลงทุน</p>
        <p class="font-semibold mt-1">จำนวนบริษัทในพอร์ต: ${bizState.portfolio.length} แห่ง</p>
        <p class="font-semibold">มูลค่าพอร์ตรวม: <span class="text-blue-600">$${Math.floor(portfolioValue).toLocaleString()}</span></p>
        <hr class="my-2">
        <p class="text-sm text-gray-500">บริษัทในพอร์ต</p>
        <div class="text-xs space-y-2 mt-1 max-h-60 overflow-y-auto pr-2">
            ${bizState.portfolio.length > 0 ? bizState.portfolio.map(s => `
                <div class="p-2 border rounded bg-white">
                    <p class="font-semibold">${s.name} (${s.industry})</p>
                    <p>มูลค่าปัจจุบัน: $${Math.floor(s.valuation).toLocaleString()} (ถือ ${Math.floor(s.ownership * 100)}%)</p>
                </div>
            `).join('') : '<p class="text-gray-400">ยังไม่มีการลงทุน</p>'}
        </div>
    `;

    // --- Actions Container ---
    actionsEl.innerHTML = `<h4 class="font-bold mb-2">ดีลที่น่าสนใจ (Deal Flow)</h4>`;
    const dealContainer = document.createElement('div');
    dealContainer.className = 'p-3 border rounded-lg space-y-3 max-h-96 overflow-y-auto pr-2';

    if (bizState.dealFlow.length > 0) {
        bizState.dealFlow.forEach(deal => {
            const canInvest = business.cash >= deal.investment;
            dealContainer.innerHTML += `
                <div class="flex justify-between items-center bg-white p-2 rounded shadow-sm">
                    <div>
                        <p class="font-semibold text-sm">${deal.name} (${deal.industry})</p>
                        <p class="text-xs text-gray-600">ต้องการเงิน: $${deal.investment.toLocaleString()} | ความเสี่ยง: <span class="${deal.risk > 0.6 ? 'text-red-500' : 'text-green-500'}">${(deal.risk * 100).toFixed(0)}%</span></p>
                    </div>
                    <button class="bg-green-600 text-white text-sm px-3 py-1 rounded disabled:bg-gray-400"
                            onclick="investInStartup(${business.id}, ${deal.id})" ${!canInvest ? 'disabled' : ''}>
                        ลงทุน
                    </button>
                </div>
            `;
        });
    } else {
        dealContainer.innerHTML = `<p class="text-sm text-gray-500">ยังไม่มีดีลใหม่ (ต้องจ้าง Analyst/Associate)</p>`;
    }
    actionsEl.appendChild(dealContainer);
}

function runEntertainmentGroupLogic(business, businessType, getEmployeeEfficiency) {
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.entertainment_group.initialState));
    }
    const bizState = business.state;
    let revenue = 0;
    const costs = 0;

    // --- [!! ส่วนที่เพิ่มใหม่: ตรรกะการทำงานอัตโนมัติของแมวมอง (A&R) !!] ---
    const scoutPower = getEmployeeEfficiency(['a&r_scout']);

    // ตรวจสอบว่ามีแมวมองหรือไม่ และสุ่มโอกาสในการค้นหาศิลปิน (เช่น 5% ต่อ 20 efficiency)
    if (scoutPower > 0 && Math.random() < (scoutPower / 400)) {
        
        // ค้นหาประเภทศิลปินที่ "ราคาถูกที่สุด" ที่บริษัทมีเงินพอที่จะค้นหา
        const affordableArtists = Object.keys(ARTIST_TYPES)
            .map(artistId => ({ id: artistId, ...ARTIST_TYPES[artistId] }))
            .filter(artist => business.cash >= artist.scoutCost)
            .sort((a, b) => a.scoutCost - b.scoutCost); // เรียงจากถูกไปแพง

        // ถ้ามีศิลปินที่สามารถค้นหาได้
        if (affordableArtists.length > 0) {
            const artistToScout = affordableArtists[0]; // เลือกตัวที่ถูกที่สุด

            // --- ทำการค้นหาศิลปิน (เหมือนที่ผู้เล่นกดเอง) ---
            business.cash -= artistToScout.scoutCost;

            const firstNames = ["ลิซ่า", "เจนนี่", "จีซู", "โรเซ่", "แบมแบม", "แจ็คสัน", "มาร์ค", "จินยอง"];
            const randomName = firstNames[Math.floor(Math.random() * firstNames.length)];

            const newArtist = {
                id: Date.now(),
                name: randomName,
                type: artistToScout.id,
                popularity: artistToScout.basePopularity,
                isTraining: true,
                trainTimeRemaining: artistToScout.trainTime
            };

            bizState.artists.push(newArtist);
            addLogEntry(`แมวมองของ "${business.name}" ค้นพบศิลปินใหม่ "${newArtist.name}" และเริ่มโปรแกรมฝึกโดยอัตโนมัติ!`, 'info');
        }
    }
    // --- [!! สิ้นสุดส่วนที่เพิ่มใหม่ !!] ---


    // 1. จัดการการฝึกศิลปิน (เหมือนเดิม)
    const producerPower = getEmployeeEfficiency(['music_producer']);
    bizState.artists.forEach(artist => {
        if (artist.isTraining && artist.trainTimeRemaining > 0) {
            artist.trainTimeRemaining -= producerPower;
            if (artist.trainTimeRemaining <= 0) {
                artist.isTraining = false;
                artist.popularity += Math.floor(Math.random() * 20) + 10;
                addLogEntry(`ศิลปิน "${artist.name}" ฝึกฝนสำเร็จแล้ว! พร้อมเดบิวต์`, 'success');
            }
        }
    });

    // 2. คำนวณรายได้จากศิลปิน (เหมือนเดิม)
    const managerPower = getEmployeeEfficiency(['talent_manager']);
    bizState.artists.forEach(artist => {
        if (!artist.isTraining) {
            const artistRevenue = artist.popularity * 100 * (1 + (managerPower / 100));
            revenue += artistRevenue;
            artist.popularity = Math.max(5, artist.popularity * 0.995);
        }
    });

    return { revenue, costs };
}

// main.js -> UI Rendering Functions

function renderEntertainmentGroupUI(business, type, infoEl, actionsEl) {
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.entertainment_group.initialState));
    }
    const bizState = business.state;

    // --- Info Container ---
    infoEl.innerHTML = `
        <p class="text-sm text-gray-500">ภาพรวมกลุ่มธุรกิจ</p>
        <p class="font-semibold mt-1">จำนวนศิลปินในสังกัด: ${bizState.artists.length} คน</p>
        <hr class="my-2">
        <p class="text-sm text-gray-500">ศิลปินในสังกัด</p>
        <div class="text-xs space-y-2 mt-1 max-h-60 overflow-y-auto pr-2">
            ${bizState.artists.length > 0 ? bizState.artists.map(artist => `
                <div class="p-2 border rounded ${artist.isTraining ? 'bg-yellow-50' : 'bg-white'}">
                    <p class="font-semibold">${artist.name} (${ARTIST_TYPES[artist.type].name})</p>
                    <p>ความนิยม: ${Math.floor(artist.popularity)}</p>
                    ${artist.isTraining ? `<p class="text-yellow-600">กำลังฝึก... (เหลือ ${Math.ceil(artist.trainTimeRemaining)} หน่วย)</p>` : ''}
                </div>
            `).join('') : '<p class="text-gray-400">ยังไม่มีศิลปิน</p>'}
        </div>
    `;

    // --- Actions Container ---
    actionsEl.innerHTML = '';
    const scoutPower = business.employees.filter(e => e.type === 'a&r_scout').length;

    // 1. ส่วนค้นหาศิลปิน
    let scoutHTML = `<h4 class="font-bold mb-2">ค้นหาศิลปินใหม่ (Scouting)</h4>`;
    scoutHTML += `<div class="p-3 border rounded-lg space-y-3">`;
    for (const artistId in ARTIST_TYPES) {
        const artist = ARTIST_TYPES[artistId];
        const canScout = business.cash >= artist.scoutCost && scoutPower > 0;
        scoutHTML += `
            <div class="flex justify-between items-center">
                <div>
                    <p class="font-semibold text-sm">ค้นหา ${artist.name}</p>
                    <p class="text-xs text-red-500">ค่าใช้จ่าย: $${artist.scoutCost.toLocaleString()}</p>
                </div>
                <button class="bg-green-600 text-white text-sm px-3 py-1 rounded disabled:bg-gray-400"
                        onclick="scoutNewArtist(${business.id}, '${artistId}')" ${!canScout ? 'disabled' : ''}>
                    ค้นหา
                </button>
            </div>
        `;
    }
    if (scoutPower === 0) {
        scoutHTML += `<p class="text-sm text-center text-red-500">ต้องจ้างฝ่าย A&R ก่อนจึงจะสามารถค้นหาศิลปินได้</p>`;
    }
    scoutHTML += `</div>`;
    actionsEl.innerHTML += scoutHTML;
}

// main.js -> วางทับฟังก์ชัน runSupermarketChainLogic เดิม

function runSupermarketChainLogic(business, businessType, getEmployeeEfficiency) {
    // --- [!! เพิ่มโค้ดป้องกัน Error !!] ---
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.supermarket_chain.initialState));
    }
    if (!business.inventory) { // <--- เพิ่มบรรทัดนี้
        business.inventory = {};
    }
    // --- [!! สิ้นสุดส่วนที่เพิ่ม !!] ---

    const bizState = business.state;
    let revenue = 0;
    let costs = 0;

    const salesPower = getEmployeeEfficiency(['store_manager', 'cashier', 'stocker']);
    let totalSalesCapacity = salesPower * bizState.stores.length * state.economy.marketDemand;

    bizState.stores.forEach(store => {
        costs += 500;
    });

    const productsByProfit = [...businessType.products].sort((a, b) => (b.price - b.cogs) - (a.price - a.cogs));

    for (const product of productsByProfit) {
        if (totalSalesCapacity <= 0) break;
        const stock = business.inventory[product.id] || 0;
        if (stock > 0) {
            const unitsToSell = Math.min(stock, totalSalesCapacity);
            revenue += unitsToSell * product.price;
            business.inventory[product.id] -= unitsToSell;
            totalSalesCapacity -= unitsToSell;
        }
    }

    const hasManager = business.employees.some(e => e.type === 'general_manager' || e.type === 'store_manager');
    if (hasManager) {
        businessType.products.forEach(product => {
            const currentStock = business.inventory[product.id] || 0;
            if (currentStock < 100) {
                const amountToOrder = 200;
                const orderCost = amountToOrder * product.cogs;
                if (business.cash >= orderCost) {
                    business.cash -= orderCost;
                    costs += orderCost;
                    business.inventory[product.id] = currentStock + amountToOrder;
                }
            }
        });
    }

    return { revenue, costs };
}
// main.js -> UI Rendering Functions

// main.js -> วางทับฟังก์ชัน renderSupermarketChainUI เดิม

function renderSupermarketChainUI(business, type, infoEl, actionsEl) {
    // --- [!! เพิ่มโค้ดป้องกัน Error !!] ---
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.supermarket_chain.initialState));
    }
    if (!business.inventory) { // <--- เพิ่มบรรทัดนี้
        business.inventory = {};
    }
    // --- [!! สิ้นสุดส่วนที่เพิ่ม !!] ---

    const bizState = business.state;

    // --- Info Container ---
    infoEl.innerHTML = `
        <p class="text-sm text-gray-500">ภาพรวมเครือข่าย</p>
        <p class="font-semibold mt-1">จำนวนสาขา: ${bizState.stores.length} แห่ง</p>
        <hr class="my-2">
        <p class="text-sm text-gray-500">สินค้าในคลังกลาง</p>
        <div class="text-xs space-y-1 mt-1">
            <p>สินค้าอุปโภคบริโภค: ${(business.inventory['fresh_food'] || 0).toLocaleString()} หน่วย</p>
            <p>ของใช้ในบ้าน: ${(business.inventory['household_goods'] || 0).toLocaleString()} หน่วย</p>
        </div>
    `;

    // --- Actions Container (โค้ดส่วนที่เหลือเหมือนเดิม) ---
    actionsEl.innerHTML = `<h4 class="font-bold mb-2">ขยายสาขาใหม่</h4>`;
    const buildContainer = document.createElement('div');
    buildContainer.className = 'p-3 border rounded-lg space-y-3';
    
    const storeTypes = [
        { id: 'small', name: 'สาขาขนาดเล็ก (Mini-mart)', cost: 300000 },
        { id: 'medium', name: 'สาขาขนาดกลาง', cost: 1200000 },
        { id: 'large', name: 'สาขาขนาดใหญ่ (Hypermarket)', cost: 5000000 }
    ];

    storeTypes.forEach(store => {
        const canBuild = business.cash >= store.cost;
        buildContainer.innerHTML += `
             <div class="flex justify-between items-center">
                <div>
                    <p class="font-semibold text-sm">${store.name}</p>
                    <p class="text-xs text-red-500">ต้นทุน: $${store.cost.toLocaleString()}</p>
                </div>
                <button class="bg-green-600 text-white text-sm px-3 py-1 rounded disabled:bg-gray-400"
                        onclick="openNewStore(${business.id}, '${store.id}', ${store.cost})" ${!canBuild ? 'disabled' : ''}>
                    เปิดสาขา
                </button>
            </div>
        `;
    });
    actionsEl.appendChild(buildContainer);

    if (!business.employees.some(e => e.type === 'general_manager' || e.type === 'store_manager')) {
        let stockHTML = `<h4 class="font-bold mt-4 mb-2">สั่งซื้อสินค้าเข้าคลัง</h4>`;
        stockHTML += `<div class="p-3 border rounded-lg space-y-3">`;
        type.products.forEach(product => {
            stockHTML += `
                <div class="flex items-center gap-2">
                    <input type="number" id="buy-amount-${business.id}-${product.id}" class="w-24 text-sm border rounded px-2 py-1" placeholder="จำนวน">
                    <button class="bg-blue-600 text-white px-3 py-1 text-sm rounded hover:bg-blue-700" onclick="buySupermarketStock(${business.id}, '${product.id}')">
                        ซื้อ ${product.name}
                    </button>
                    <p class="text-xs text-gray-500">($${product.cogs}/หน่วย)</p>
                </div>
            `;
        });
        stockHTML += `</div>`;
        actionsEl.innerHTML += stockHTML;
    }
}

// main.js -> วางไว้ใกล้ๆ กับฟังก์ชัน run...Logic อื่นๆ

/**
 * [ฟังก์ชันที่ต้องเพิ่มเข้าไปใหม่ทั้งหมด] ตรรกะสำหรับธุรกิจพัฒนาเกม
 */

// main.js -> UI Rendering Functions

function renderHotelChainUI(business, type, infoEl, actionsEl) {
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.hotel_chain.initialState));
    }
    const bizState = business.state;

    // --- Info Container ---
    infoEl.innerHTML = `
        <p class="text-sm text-gray-500">ภาพรวมเครือโรงแรม</p>
        <p class="font-semibold mt-1">จำนวนโรงแรม: ${bizState.properties.length} แห่ง</p>
        <hr class="my-2">
        <p class="text-sm text-gray-500">โรงแรมในเครือ</p>
        <div id="hotel-property-list" class="text-xs space-y-2 mt-1 max-h-60 overflow-y-auto pr-2"></div>
    `;
    const propertyListEl = infoEl.querySelector('#hotel-property-list');
    if (bizState.properties.length > 0) {
        propertyListEl.innerHTML = bizState.properties.map(prop => {
            const priceLabels = ['ถูกมาก', 'ถูก', 'ปานกลาง', 'แพง', 'แพงมาก'];
            return `
                <div class="p-2 border rounded bg-white">
                    <p class="font-semibold">${HOTEL_TYPES[prop.type].name} #${prop.id.toString().slice(-4)}</p>
                    <div class="flex items-center gap-2 mt-1">
                        <label class="text-xs">ราคา:</label>
                        <input type="range" min="0" max="4" value="${prop.roomPriceTier}" class="w-full" oninput="setHotelRoomPrice(${business.id}, ${prop.id}, this.value)">
                        <span class="text-xs font-bold w-20 text-center">${priceLabels[prop.roomPriceTier]}</span>
                    </div>
                </div>`;
        }).join('');
    } else {
        propertyListEl.innerHTML = '<p class="text-gray-400">ยังไม่มีโรงแรมในเครือ</p>';
    }


    // --- Actions Container ---
    actionsEl.innerHTML = `<h4 class="font-bold mb-2">สร้างโรงแรมใหม่</h4>`;
    const buildContainer = document.createElement('div');
    buildContainer.className = 'p-3 border rounded-lg space-y-3';

    for (const hotelId in HOTEL_TYPES) {
        const hotel = HOTEL_TYPES[hotelId];
        const canBuild = business.cash >= hotel.buildCost;
        buildContainer.innerHTML += `
            <div class="flex justify-between items-center">
                <div>
                    <p class="font-semibold text-sm">${hotel.name}</p>
                    <p class="text-xs text-red-500">ต้นทุนก่อสร้าง: $${hotel.buildCost.toLocaleString()}</p>
                </div>
                <button class="bg-green-600 text-white text-sm px-3 py-1 rounded disabled:bg-gray-400"
                        onclick="buildNewHotel(${business.id}, '${hotelId}')" ${!canBuild ? 'disabled' : ''}>
                    สร้าง
                </button>
            </div>
        `;
    }
    actionsEl.appendChild(buildContainer);
}

function runConsultingFirmLogic(business, businessType, getEmployeeEfficiency) {
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.consulting_firm.initialState));
    }
    const bizState = business.state;
    let revenue = 0;
    const costs = 0;

    // --- [!! ส่วนที่เพิ่มใหม่: ตรรกะการรับโปรเจกต์อัตโนมัติของผู้จัดการ !!] ---
    const hasManager = business.employees.some(e => e.type === 'project_manager_consulting');

    // ตรวจสอบว่า: 1. มีผู้จัดการ 2. ยังไม่มีโปรเจกต์ที่ทำอยู่ 3. มีโปรเจกต์ให้เลือก
    if (hasManager && !bizState.activeProject && bizState.availableProjects.length > 0) {
        
        // Logic การตัดสินใจ: เลือกโปรเจกต์ที่ให้รายได้ (Revenue) สูงที่สุด
        const bestProjectToAccept = bizState.availableProjects.sort((a, b) => b.baseRevenue - a.baseRevenue)[0];

        // --- ทำการรับโปรเจกต์ (เหมือนที่ผู้เล่นกดเอง) ---
        bizState.activeProject = {
            projectId: bestProjectToAccept.id,
            powerRemaining: bestProjectToAccept.requiredPower
        };

        // ลบโปรเจกต์ออกจากรายการที่รอเลือก
        bizState.availableProjects = bizState.availableProjects.filter(p => p.id !== bestProjectToAccept.id);

        addLogEntry(`ผู้จัดการโครงการของ "${business.name}" ได้ตอบรับโปรเจกต์ "${bestProjectToAccept.name}" โดยอัตโนมัติ!`, 'info');
    }
    // --- [!! สิ้นสุดส่วนที่เพิ่มใหม่ !!] ---

    // --- 1. จัดการโปรเจกต์ที่กำลังทำอยู่ (เหมือนเดิม) ---
    if (bizState.activeProject) {
        const consultingPower = getEmployeeEfficiency(['junior_consultant', 'senior_consultant']);
        bizState.activeProject.powerRemaining -= consultingPower;

        if (bizState.activeProject.powerRemaining <= 0) {
            const project = CONSULTING_PROJECTS[bizState.activeProject.projectId];
            const managerPowerForRisk = getEmployeeEfficiency(['project_manager_consulting']);
            const failureChance = Math.max(0.05, project.risk - (managerPowerForRisk / 500));

            if (Math.random() > failureChance) {
                revenue += project.baseRevenue;
                addLogEntry(`🎉 บริษัท "${business.name}" ทำโปรเจกต์ "${project.name}" สำเร็จ! ได้รับเงิน $${project.baseRevenue.toLocaleString()}`, 'success');
            } else {
                addLogEntry(`โปรเจกต์ "${project.name}" ของบริษัท "${business.name}" ล้มเหลว! ไม่ได้รับค่าจ้าง`, 'error');
            }
            bizState.activeProject = null;
        }
    }

    // --- 2. สุ่มหาโปรเจกต์ใหม่ (เหมือนเดิม) ---
    const managerPowerForFinding = getEmployeeEfficiency(['project_manager_consulting']);
    if (managerPowerForFinding > 0 && Math.random() < 0.1 * managerPowerForFinding && bizState.availableProjects.length < 3 && !bizState.activeProject) {
        const projectIds = Object.keys(CONSULTING_PROJECTS);
        const randomProjectId = projectIds[Math.floor(Math.random() * projectIds.length)];
        if (!bizState.availableProjects.some(p => p.id === randomProjectId)) {
            bizState.availableProjects.push({ id: randomProjectId, ...CONSULTING_PROJECTS[randomProjectId] });
        }
    }

    return { revenue, costs };
}

// main.js -> UI Rendering Functions

function renderConsultingFirmUI(business, type, infoEl, actionsEl) {
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.consulting_firm.initialState));
    }
    const bizState = business.state;

    // --- Info Container ---
    infoEl.innerHTML = `<p class="text-sm text-gray-500">สถานะโปรเจกต์</p>`;
    if (bizState.activeProject) {
        const project = CONSULTING_PROJECTS[bizState.activeProject.projectId];
        const progress = ((project.requiredPower - bizState.activeProject.powerRemaining) / project.requiredPower) * 100;
        infoEl.innerHTML += `
            <p class="font-semibold mt-1">กำลังทำ: ${project.name}</p>
            <div class="w-full bg-gray-200 rounded-full h-2.5 mt-1">
                <div class="bg-purple-600 h-2.5 rounded-full" style="width: ${progress.toFixed(2)}%"></div>
            </div>
            <p class="text-xs text-right mt-1">เหลือพลังงานอีก: ${Math.ceil(bizState.activeProject.powerRemaining).toLocaleString()} หน่วย</p>
        `;
    } else {
        infoEl.innerHTML += `<p class="font-semibold mt-1 text-green-600">พร้อมรับโปรเจกต์ใหม่</p>`;
    }

    // --- Actions Container ---
    actionsEl.innerHTML = `<h4 class="font-bold mb-2">โปรเจกต์ที่น่าสนใจ</h4>`;
    const projectsContainer = document.createElement('div');
    projectsContainer.className = 'p-3 border rounded-lg space-y-3';

    if (bizState.availableProjects.length > 0) {
        bizState.availableProjects.forEach(project => {
            const canStart = !bizState.activeProject;
            projectsContainer.innerHTML += `
                <div class="flex justify-between items-center bg-white p-2 rounded shadow-sm">
                    <div>
                        <p class="font-semibold text-sm">${project.name}</p>
                        <p class="text-xs text-gray-600">รายได้: $${project.baseRevenue.toLocaleString()} | ความเสี่ยง: ${(project.risk * 100).toFixed(0)}%</p>
                    </div>
                    <button class="bg-green-600 text-white text-sm px-3 py-1 rounded disabled:bg-gray-400"
                            onclick="startConsultingProject(${business.id}, '${project.id}')" ${!canStart ? 'disabled' : ''}>
                        รับโปรเจกต์
                    </button>
                </div>
            `;
        });
    } else {
        projectsContainer.innerHTML = `<p class="text-sm text-gray-500">ยังไม่มีโปรเจกต์ใหม่ (ต้องจ้างผู้จัดการโครงการเพื่อหาโปรเจกต์)</p>`;
    }
    actionsEl.appendChild(projectsContainer);
}

function runLogisticsLogic(business, businessType, getEmployeeEfficiency) {
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.logistics.initialState));
    }

    const bizState = business.state; // ใช้ตัวแปรย่อเพื่อให้อ่านง่ายขึ้น

    // --- [!! ส่วนที่เพิ่มใหม่: ตรรกะการทำงานอัตโนมัติของผู้จัดการ !!] ---
    const hasManager = business.employees.some(e => e.type === 'logistics_manager');

    // ตรวจสอบว่า: 1. มีผู้จัดการ 2. มีศูนย์กระจายสินค้าแล้ว 3. มีสัญญาให้เลือก
    if (hasManager && bizState.hubLevel > 0 && bizState.availableContracts.length > 0) {
        
        // คำนวณความสามารถในการขนส่งที่ยังว่างอยู่
        const totalFleetCapacity = bizState.fleet.reduce((sum, v) => sum + LOGISTICS_VEHICLES[v.type].capacity, 0);
        const usedCapacity = bizState.contracts.reduce((sum, c) => sum + c.cargoSize, 0);
        const availableCapacity = totalFleetCapacity - usedCapacity;

        // ค้นหาสัญญาทั้งหมดที่รถของเรายังขนไหว
        const acceptableContracts = bizState.availableContracts.filter(
            contract => contract.cargoSize <= availableCapacity
        );

        // ถ้ามีสัญญาที่รับได้
        if (acceptableContracts.length > 0) {
            // จัดเรียงสัญญาตามรายได้สูงสุด เพื่อเลือกสัญญาที่ดีที่สุด
            acceptableContracts.sort((a, b) => b.revenue - a.revenue);
            const bestContractToAccept = acceptableContracts[0];

            // --- ทำการรับสัญญา (เหมือนที่ผู้เล่นกดเอง) ---
            const newActiveContract = {
                id: bestContractToAccept.id,
                name: bestContractToAccept.name,
                cargoSize: bestContractToAccept.cargoSize,
                revenue: bestContractToAccept.revenue,
                daysRemaining: bestContractToAccept.duration
            };

            bizState.contracts.push(newActiveContract);

            // ลบสัญญาออกจากรายการที่รอเลือก
            bizState.availableContracts = bizState.availableContracts.filter(
                c => c.id !== bestContractToAccept.id
            );

            addLogEntry(`ผู้จัดการโลจิสติกส์ของ "${business.name}" ได้เซ็นสัญญา "${bestContractToAccept.name}" โดยอัตโนมัติ!`, 'info');
        }
    }
    // --- [!! สิ้นสุดส่วนที่เพิ่มใหม่ !!] ---

    let revenue = 0;
    let costs = 0;

    // 1. คำนวณต้นทุนบำรุงรักษารถ (เหมือนเดิม)
    bizState.fleet.forEach(vehicle => {
        costs += LOGISTICS_VEHICLES[vehicle.type].upkeep;
    });

    // 2. ประมวลผลสัญญาที่กำลังทำอยู่ (เหมือนเดิม)
    const completedContracts = [];
    bizState.contracts.forEach(contract => {
        contract.daysRemaining--;
        if (contract.daysRemaining <= 0) {
            revenue += contract.revenue;
            completedContracts.push(contract.id);
            addLogEntry(`บริษัท "${business.name}" ขนส่งสัญญา "${contract.name}" สำเร็จ! ได้รับเงิน $${contract.revenue.toLocaleString()}`, 'success');
        }
    });

    bizState.contracts = bizState.contracts.filter(c => !completedContracts.includes(c.id));

    // 3. สุ่มสร้างสัญญาใหม่โดยพนักงานจัดรถ (Dispatcher) (เหมือนเดิม)
    const dispatcherPower = getEmployeeEfficiency(['dispatcher']);
    if (dispatcherPower > 0 && Math.random() < 0.2 * dispatcherPower && bizState.availableContracts.length < 5) {
    // 1. คำนวณความสามารถในการรับงานสูงสุดของบริษัท
    const totalFleetCapacity = bizState.fleet.reduce((sum, v) => sum + LOGISTICS_VEHICLES[v.type].capacity, 0);
    
    // 2. สุ่มขนาดสัญญาให้ใหญ่ขึ้นตามความสามารถของบริษัท
    const cargoSize = Math.floor(Math.random() * (totalFleetCapacity * 0.8)) + 5;
    if (cargoSize <= 0) return { revenue, costs }; // ถ้าไม่มีรถ ก็ไม่ต้องสร้างสัญญา

    // 3. ปรับรายได้ให้สูงขึ้นอย่างมีนัยสำคัญ
    const revenuePerUnit = 800 + (Math.random() * 400); // $800 - $1200 ต่อหน่วย
    const contractRevenue = Math.floor(cargoSize * revenuePerUnit);

    // 4. ปรับระยะเวลาให้สมเหตุสมผลกับขนาด
    const duration = Math.ceil(cargoSize / 20) + Math.floor(Math.random() * 3);

    bizState.availableContracts.push({
        id: Date.now() + Math.random(),
        name: `สัญญาขนส่งสินค้า #${Math.floor(Math.random() * 1000)}`,
        cargoSize: cargoSize,
        revenue: contractRevenue,
        duration: duration
    });
    }

    return { revenue, costs };
}

// main.js -> UI Rendering Functions

function renderLogisticsUI(business, type, infoEl, actionsEl) {
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.logistics.initialState));
    }
    const businessState = business.state;
    const hubData = businessState.hubLevel > 0 ? LOGISTICS_HUBS[businessState.hubLevel - 1] : null;
    const totalFleetCapacity = businessState.fleet.reduce((sum, v) => sum + LOGISTICS_VEHICLES[v.type].capacity, 0);
    const usedCapacity = businessState.contracts.reduce((sum, c) => sum + c.cargoSize, 0);

    // --- Info Container ---
    infoEl.innerHTML = `
        <p class="text-sm text-gray-500">ภาพรวมบริษัท</p>
        <p class="font-semibold mt-1">ศูนย์กระจายสินค้า: ${hubData ? hubData.name : 'ยังไม่มี'}</p>
        <p class="font-semibold">ยานพาหนะ: ${businessState.fleet.length} คัน</p>
        <p class="font-semibold">ความสามารถในการขนส่ง: <span class="${usedCapacity > totalFleetCapacity ? 'text-red-500' : 'text-green-600'}">${usedCapacity}</span> / ${totalFleetCapacity} หน่วย</p>
        <hr class="my-2">
        <p class="text-sm text-gray-500">สัญญาที่กำลังดำเนินการ (${businessState.contracts.length} สัญญา)</p>
        <div class="text-xs space-y-1 mt-1 max-h-48 overflow-y-auto pr-2">
            ${businessState.contracts.length > 0 ? businessState.contracts.map(c => `<p>- ${c.name} (เหลือ ${c.daysRemaining} วัน)</p>`).join('') : '<p class="text-gray-400">ไม่มี</p>'}
        </div>`;

    // --- Actions Container ---
    actionsEl.innerHTML = '';

    // 1. ส่วนการจัดการศูนย์กระจายสินค้าและยานพาหนะ
    let fleetHTML = `<h4 class="font-bold mb-2">จัดการ Fleet และ Hub</h4>`;
    fleetHTML += `<div class="p-3 border rounded-lg space-y-4">`;
    // อัปเกรด Hub
    if (businessState.hubLevel < LOGISTICS_HUBS.length) {
        const nextHub = LOGISTICS_HUBS[businessState.hubLevel];
        const canUpgrade = business.cash >= nextHub.cost;
        fleetHTML += `
            <div class="flex justify-between items-center">
                <p class="font-semibold text-sm">อัปเกรดเป็น ${nextHub.name}</p>
                <button class="bg-indigo-600 text-white text-sm px-3 py-1 rounded disabled:bg-gray-400"
                        onclick="upgradeLogisticsHub(${business.id})" ${!canUpgrade ? 'disabled' : ''}>
                    อัปเกรด ($${nextHub.cost.toLocaleString()})
                </button>
            </div><hr>`;
    }
    // ซื้อรถ
    for (const vehicleId in LOGISTICS_VEHICLES) {
        const vehicle = LOGISTICS_VEHICLES[vehicleId];
        const canBuy = business.cash >= vehicle.cost;
        fleetHTML += `
            <div class="flex justify-between items-center">
                <p class="font-semibold text-sm">ซื้อ ${vehicle.name}</p>
                <button class="bg-blue-600 text-white text-sm px-3 py-1 rounded disabled:bg-gray-400"
                        onclick="buyLogisticsVehicle(${business.id}, '${vehicleId}')" ${!canBuy ? 'disabled' : ''}>
                    ซื้อ ($${vehicle.cost.toLocaleString()})
                </button>
            </div>`;
    }
    fleetHTML += `</div>`;
    actionsEl.innerHTML += fleetHTML;
    
    // 2. ส่วนรับสัญญาใหม่
    let contractHTML = `<h4 class="font-bold mt-4 mb-2">สัญญาขนส่งใหม่</h4>`;
    contractHTML += `<div class="p-3 border rounded-lg space-y-3 max-h-60 overflow-y-auto pr-2">`;
    if (businessState.availableContracts.length > 0) {
        businessState.availableContracts.forEach(contract => {
            const canAccept = (usedCapacity + contract.cargoSize) <= totalFleetCapacity && businessState.hubLevel > 0;
            contractHTML += `
                <div class="flex justify-between items-center bg-white p-2 rounded shadow-sm">
                    <div>
                        <p class="font-semibold text-sm">${contract.name}</p>
                        <p class="text-xs text-gray-600">ขนาด: ${contract.cargoSize} หน่วย | รายได้: $${contract.revenue.toLocaleString()} | เวลา: ${contract.duration} วัน</p>
                    </div>
                    <button class="bg-green-600 text-white text-sm px-3 py-1 rounded disabled:bg-gray-400"
                            onclick="acceptLogisticsContract(${business.id}, ${contract.id})" ${!canAccept ? 'disabled' : ''}>
                        รับงาน
                    </button>
                </div>`;
        });
    } else {
        contractHTML += `<p class="text-sm text-gray-500">ยังไม่มีสัญญาใหม่ (ต้องจ้างพนักงานจัดรถ)</p>`;
    }
    contractHTML += `</div>`;
    actionsEl.innerHTML += contractHTML;
}

function runPharmaceuticalLogic(business, businessType, getEmployeeEfficiency) {
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.pharmaceutical.initialState));
    }

    // --- [!! ส่วนที่เพิ่มใหม่: ตรรกะการทำงานอัตโนมัติของหัวหน้าทีมวิจัย !!] ---
    const hasHeadOfResearch = business.employees.some(e => e.type === 'head_of_research');

    // ตรวจสอบว่ามีหัวหน้าทีม, ไม่มีโครงการวิจัย, และไม่มีการทดลองทางคลินิกอยู่หรือไม่
    if (hasHeadOfResearch && !business.state.researching && !business.state.inTrial) {
        // ค้นหายาทั้งหมดที่ยังไม่เคยวิจัยสำเร็จและบริษัทมีเงินพอที่จะเริ่ม
        const affordableDrugs = Object.keys(PHARMA_DRUGS)
            .map(drugId => ({ id: drugId, ...PHARMA_DRUGS[drugId] }))
            .filter(drug => !business.state.patentedDrugs.some(p => p.drugId === drug.id)) // กรองยาที่เคยสำเร็จแล้วออก
            .filter(drug => business.cash >= drug.researchCost)
            .sort((a, b) => a.researchCost - b.researchCost); // เรียงลำดับจากต้นทุนต่ำไปสูง

        // ถ้ามียาที่สามารถเริ่มวิจัยได้
        if (affordableDrugs.length > 0) {
            const projectToStart = affordableDrugs[0]; // เลือกยาที่ต้นทุนต่ำที่สุดก่อน
            
            // หักเงินและเริ่มโครงการ
            business.cash -= projectToStart.researchCost;
            business.state.researching = {
                drugId: projectToStart.id,
                timeRemaining: projectToStart.researchTime
            };
            addLogEntry(`หัวหน้าทีมวิจัยของ "${business.name}" ได้เริ่มโครงการวิจัยยา "${projectToStart.name}" โดยอัตโนมัติ!`, 'info');
        }
    }
    // --- [!! สิ้นสุดส่วนที่เพิ่มใหม่ !!] ---

    let revenue = 0;
    const costs = 0;

    // --- 1. จัดการการวิจัย (R&D) ---
    if (business.state.researching) {
        const researchPower = getEmployeeEfficiency(['research_scientist', 'lab_technician']);
        business.state.researching.timeRemaining -= researchPower;

        if (business.state.researching.timeRemaining <= 0) {
            const drugId = business.state.researching.drugId;
            addLogEntry(`บริษัท "${business.name}" วิจัยยา "${PHARMA_DRUGS[drugId].name}" สำเร็จ! เตรียมเข้าสู่ขั้นตอนทดลองทางคลินิก`, 'success');
            business.state.inTrial = { drugId: drugId, daysRemaining: 180 };
            business.state.researching = null;
        }
    }

    // --- 2. จัดการการทดลองทางคลินิก (Clinical Trial) ---
    else if (business.state.inTrial) {
        business.state.inTrial.daysRemaining--;

        if (business.state.inTrial.daysRemaining <= 0) {
            const drugId = business.state.inTrial.drugId;
            const drugData = PHARMA_DRUGS[drugId];
            const scientistPower = getEmployeeEfficiency(['research_scientist']);
            const successChance = drugData.trialSuccessRate + (scientistPower / 1000);

            if (Math.random() < successChance) {
                addLogEntry(`🎉 ยินดีด้วย! ยา "${drugData.name}" ผ่านการทดลองทางคลินิกและได้รับการอนุมัติแล้ว!`, 'success');
                business.state.patentedDrugs.push({
                    drugId: drugId,
                    daysLeft: drugData.patentDuration,
                    marketingBudget: 0
                });
            } else {
                addLogEntry(`น่าเสียดาย... ยา "${drugData.name}" ไม่ผ่านการทดลองทางคลินิก การลงทุนทั้งหมดสูญเปล่า`, 'error');
            }
            business.state.inTrial = null;
        }
    }

    // --- 3. คำนวณรายได้จากยาที่ได้รับสิทธิบัตร ---
    business.state.patentedDrugs.forEach(drug => {
        drug.daysLeft--;
        const drugData = PHARMA_DRUGS[drug.drugId]; 
        const salesPower = getEmployeeEfficiency(['pharma_sales_rep']);
        const marketingEffect = 1 + (salesPower / 100) + (drug.marketingBudget / 500000);

        let dailyRevenue = drugData.baseRevenue * marketingEffect;

        if (drug.daysLeft <= 0) {
            dailyRevenue *= 0.1;
        }
        revenue += dailyRevenue;
    });

    business.state.patentedDrugs = business.state.patentedDrugs.filter(d => d.daysLeft > -1825);

    return { revenue, costs };
}
// main.js -> UI Rendering Functions

function renderPharmaceuticalUI(business, type, infoEl, actionsEl) {
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.pharmaceutical.initialState));
    }
    const businessState = business.state;

    // --- Info Container ---
    let infoHTML = `<p class="text-sm text-gray-500">สถานะบริษัท</p>`;
    if (businessState.researching) {
        const drug = PHARMA_DRUGS[businessState.researching.drugId];
        const progress = ((drug.researchTime - businessState.researching.timeRemaining) / drug.researchTime) * 100;
        infoHTML += `
            <p class="font-semibold mt-1">กำลังวิจัย: ${drug.name}</p>
            <div class="w-full bg-gray-200 rounded-full h-2.5 mt-1">
                <div class="bg-blue-600 h-2.5 rounded-full" style="width: ${progress.toFixed(2)}%"></div>
            </div>`;
    } else if (businessState.inTrial) {
        const drug = PHARMA_DRUGS[businessState.inTrial.drugId];
        infoHTML += `<p class="font-semibold mt-1 text-yellow-600">กำลังทดลองทางคลินิก: ${drug.name} (เหลือ ${businessState.inTrial.daysRemaining} วัน)</p>`;
    } else {
        infoHTML += `<p class="font-semibold mt-1 text-green-600">พร้อมสำหรับงานวิจัยใหม่</p>`;
    }
    infoHTML += `<hr class="my-2">
        <p class="text-sm text-gray-500">ยาในตลาด (${businessState.patentedDrugs.length} รายการ)</p>
        <div class="text-xs space-y-1 mt-1 max-h-48 overflow-y-auto pr-2">
            ${businessState.patentedDrugs.length > 0 ? businessState.patentedDrugs.map(d => {
                const drugName = PHARMA_DRUGS[d.drugId].name;
                const patentStatus = d.daysLeft > 0 ? `(สิทธิบัตรเหลือ ${d.daysLeft} วัน)` : '(หมดสิทธิบัตรแล้ว)';
                return `<p>- ${drugName} ${patentStatus}</p>`;
            }).join('') : '<p class="text-gray-400">ยังไม่มียาออกสู่ตลาด</p>'}
        </div>`;
    infoEl.innerHTML = infoHTML;

    // --- Actions Container ---
    actionsEl.innerHTML = ''; // Clear

    // 1. ส่วนการวิจัย (แสดงเมื่อไม่มีโปรเจกต์)
    if (!businessState.researching && !businessState.inTrial) {
        let researchHTML = `<h4 class="font-bold mb-2">เริ่มโครงการวิจัยใหม่</h4>`;
        researchHTML += `<div class="p-3 border rounded-lg space-y-3">`;
        for (const drugId in PHARMA_DRUGS) {
            const drug = PHARMA_DRUGS[drugId];
            const canResearch = business.cash >= drug.researchCost;
            researchHTML += `
                <div class="flex justify-between items-center">
                    <div>
                        <p class="font-semibold text-sm">${drug.name}</p>
                        <p class="text-xs text-red-500">ต้นทุนวิจัย: $${drug.researchCost.toLocaleString()}</p>
                    </div>
                    <button class="bg-blue-600 text-white text-sm px-3 py-1 rounded hover:bg-blue-700 disabled:bg-gray-400"
                            onclick="startPharmaResearch(${business.id}, '${drugId}')" ${!canResearch ? 'disabled' : ''}>
                        เริ่มวิจัย
                    </button>
                </div>`;
        }
        researchHTML += `</div>`;
        actionsEl.innerHTML += researchHTML;
    }

    // 2. ส่วนการตลาด (แสดงเมื่อมียาในตลาด)
    if (businessState.patentedDrugs.length > 0) {
        let marketingHTML = `<h4 class="font-bold mt-4 mb-2">แคมเปญการตลาด</h4>`;
        marketingHTML += `<div class="p-3 border rounded-lg space-y-3">`;
        businessState.patentedDrugs.forEach(drug => {
            if (drug.daysLeft > 0) { // ทำการตลาดได้เฉพาะยาที่ยังมีสิทธิบัตร
                marketingHTML += `
                    <div>
                        <label class="text-sm font-semibold">${PHARMA_DRUGS[drug.drugId].name}</label>
                        <div class="flex items-center gap-2 mt-1">
                            <input type="number" id="mkt-budget-${business.id}-${drug.drugId}" class="w-full border rounded px-2 py-1 text-sm" placeholder="งบประมาณการตลาด" value="${drug.marketingBudget}">
                            <button class="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700 text-sm" onclick="setPharmaMarketing(${business.id}, '${drug.drugId}')">
                                ตั้งค่า
                            </button>
                        </div>
                    </div>`;
            }
        });
        marketingHTML += `</div>`;
        actionsEl.innerHTML += marketingHTML;
    }
}

function runUniversityLogic(business, businessType, getEmployeeEfficiency) {
    // --- [!! เพิ่มโค้ดป้องกัน !!] ---
    if (!business.state) {
        business.state = { ...BUSINESS_TYPES.university.initialState };
    }
    // --- [!! สิ้นสุดส่วนที่เพิ่ม !!] ---

    let revenue = 0;
    const costs = 0;

    // ... (โค้ดส่วนที่เหลือของฟังก์ชันเหมือนเดิม) ...
    let totalTuition = 0;
    business.state.offered_courses.forEach(courseId => {
        const courseData = EDUCATION[courseId];
        if (!courseData) return;
        
        let tuitionPerDay = 0;
        if (courseData.grants === 'Bachelors') tuitionPerDay = 50;
        if (courseData.grants === 'Masters') tuitionPerDay = 150;
        if (courseData.grants === 'Doctorate') tuitionPerDay = 300;
        totalTuition += tuitionPerDay;
    });
    revenue = business.state.students * (totalTuition / (business.state.offered_courses.length || 1));

    const professorPower = getEmployeeEfficiency(['professor']);
    const deanPower = getEmployeeEfficiency(['dean']);
    const reputationGain = (professorPower / 150) + (deanPower / 100) + (business.state.offered_courses.length * 0.05);
    const studentProfessorRatio = business.state.students / (business.employees.filter(e => e.type === 'professor').length || 1);
    const reputationDecay = studentProfessorRatio > 30 ? (studentProfessorRatio - 30) * 0.15 : 0;
    
    business.state.reputation += reputationGain - reputationDecay;
    business.state.reputation = Math.max(0, Math.min(100, business.state.reputation));

    const newStudents = Math.floor((business.state.reputation / 100) * (deanPower + business.state.offered_courses.length * 5));
    const studentsLeaving = Math.floor(business.state.students * 0.003);
    
    business.state.students += newStudents - studentsLeaving;
    if (business.state.students < 0) business.state.students = 0;

    return { revenue, costs };
}

// main.js -> UI Rendering Functions

// main.js -> UI Rendering Functions

// main.js -> UI Rendering Functions

function renderUniversityUI(business, type, infoEl, actionsEl) {
    if (!business.state) {
        infoEl.innerHTML = '<p class="font-bold text-red-500">เกิดข้อผิดพลาด: ไม่พบข้อมูล state ของธุรกิจ</p>';
        actionsEl.innerHTML = '';
        return;
    }

    const businessState = business.state;

    // --- Info Container ---
    infoEl.innerHTML = `
        <p class="text-sm text-gray-500">สถานะมหาวิทยาลัย</p>
        <p class="font-semibold mt-1">จำนวนนักศึกษา: ${Math.floor(businessState.students).toLocaleString()} คน</p>
        <p class="font-semibold">ชื่อเสียง: ${businessState.reputation.toFixed(1)} / 100</p>
        <hr class="my-2">
        <p class="text-sm text-gray-500">หลักสูตรที่เปิดสอน (${businessState.offered_courses.length} หลักสูตร)</p>
        <div class="text-xs space-y-1 mt-1 max-h-24 overflow-y-auto pr-2">
            ${businessState.offered_courses.length > 0 ? businessState.offered_courses.map(id => `<p>- ${EDUCATION[id].name}</p>`).join('') : '<p class="text-gray-400">ยังไม่เปิดหลักสูตร</p>'}
        </div>
    `;

    // --- Actions Container ---
    actionsEl.innerHTML = '';

    // 1. จัดการคณะที่เปิดแล้ว
    let establishedFacultyHTML = `<h4 class="font-bold mb-2">คณะที่เปิดดำเนินการแล้ว</h4>`;
    establishedFacultyHTML += `<div class="p-3 border rounded-lg space-y-3">`;
    if (businessState.faculties.length > 0) {
        businessState.faculties.forEach(facultyId => {
            const faculty = FACULTIES[facultyId];
            establishedFacultyHTML += `
                <div class="flex justify-between items-center">
                    <p class="font-semibold text-sm">${faculty.name}</p>
                    <button class="bg-red-600 text-white text-xs px-3 py-1 rounded hover:bg-red-700"
                            onclick="dissolveFaculty(${business.id}, '${facultyId}')">
                        ยุบคณะ
                    </button>
                </div>`;
        });
    } else {
        establishedFacultyHTML += `<p class="text-sm text-gray-500">ยังไม่มีการจัดตั้งคณะ</p>`;
    }
    establishedFacultyHTML += `</div>`;
    actionsEl.innerHTML += establishedFacultyHTML;

    // 2. จัดตั้งคณะใหม่
    let newFacultyHTML = `<h4 class="font-bold mt-4 mb-2">จัดตั้งคณะใหม่</h4>`;
    newFacultyHTML += `<div class="p-3 border rounded-lg space-y-3">`;
    let availableFaculties = 0;
    for (const facultyId in FACULTIES) {
        if (!businessState.faculties.includes(facultyId)) {
            availableFaculties++;
            const faculty = FACULTIES[facultyId];
            const canEstablish = business.cash >= faculty.establishmentCost;
            newFacultyHTML += `
                <div class="flex justify-between items-center">
                    <p class="font-semibold text-sm">${faculty.name}</p>
                    <button class="bg-indigo-600 text-white text-sm px-3 py-1 rounded hover:bg-indigo-700 disabled:bg-gray-400"
                            onclick="establishFaculty(${business.id}, '${facultyId}')" ${!canEstablish ? 'disabled' : ''}>
                        จัดตั้ง ($${faculty.establishmentCost.toLocaleString()})
                    </button>
                </div>`;
        }
    }
    if (availableFaculties === 0) {
        newFacultyHTML += `<p class="text-sm text-gray-500">คุณได้จัดตั้งคณะทั้งหมดแล้ว</p>`;
    }
    newFacultyHTML += `</div>`;
    actionsEl.innerHTML += newFacultyHTML;

    // 3. อนุมัติหลักสูตรใหม่
    let courseHTML = `<h4 class="font-bold mt-4 mb-2">อนุมัติหลักสูตรใหม่</h4>`;
    courseHTML += `<div class="p-3 border rounded-lg space-y-3 max-h-60 overflow-y-auto pr-2">`;
    let availableCourses = 0;
    businessState.faculties.forEach(facultyId => {
        FACULTIES[facultyId].courseIds.forEach(courseId => {
            if (!businessState.offered_courses.includes(courseId)) {
                availableCourses++;
                const course = EDUCATION[courseId];
                courseHTML += `
                     <div class="flex justify-between items-center">
                        <p class="font-semibold text-sm">${course.name} <span class="text-xs text-gray-500">(${FACULTIES[facultyId].name})</span></p>
                        <button class="bg-green-600 text-white text-sm px-3 py-1 rounded hover:bg-green-700"
                                onclick="approveCourse(${business.id}, '${courseId}')">
                            อนุมัติ
                        </button>
                    </div>`;
            }
        });
    });
    if (availableCourses === 0) {
        courseHTML += `<p class="text-sm text-gray-500">ไม่มีหลักสูตรที่พร้อมให้อนุมัติ</p>`;
    }
    courseHTML += `</div>`;
    actionsEl.innerHTML += courseHTML;
}

// main.js -> UI Rendering Functions

function renderTvStationUI(business, type, infoEl, actionsEl) {
    const businessState = business.state;

    // --- Info Container ---
    infoEl.innerHTML = `
        <p class="text-sm text-gray-500">สถานะสถานี</p>
        <p class="font-semibold mt-1">ผู้ชมล่าสุด: ${Math.floor(businessState.viewership).toLocaleString()} คน</p>
        <p class="font-semibold">ชื่อเสียงสถานี: ${businessState.reputation.toFixed(1)} / 100</p>
        <hr class="my-2">
        <p class="text-sm text-gray-500">รายการที่ผลิตแล้ว (${businessState.programs.length} รายการ)</p>
        <div class="text-xs space-y-1 mt-1 max-h-24 overflow-y-auto pr-2">
            ${businessState.programs.length > 0 ? businessState.programs.map(p => `
                <p>- ${p.name} (คุณภาพ: ${p.quality.toFixed(0)})</p>
            `).join('') : '<p class="text-gray-400">ยังไม่มี</p>'}
        </div>
    `;

    // --- Actions Container ---
    actionsEl.innerHTML = ''; // Clear old content

    // 1. Production Section
    let productionHTML = `<h4 class="font-bold mb-2">ฝ่ายผลิตรายการ</h4>`;
    if (businessState.activeProduction) {
        const programData = TV_PROGRAMS[businessState.activeProduction.programId];
        const progress = ((programData.productionTime - businessState.activeProduction.timeRemaining) / programData.productionTime) * 100;
        productionHTML += `
            <div class="p-3 border rounded-lg bg-yellow-50">
                <p class="font-semibold">กำลังผลิต: ${programData.name}</p>
                <div class="w-full bg-gray-200 rounded-full h-2.5 mt-1">
                    <div class="bg-yellow-500 h-2.5 rounded-full" style="width: ${progress.toFixed(2)}%"></div>
                </div>
            </div>`;
    } else {
        productionHTML += `<div class="p-3 border rounded-lg space-y-3">`;
        for (const programId in TV_PROGRAMS) {
            const program = TV_PROGRAMS[programId];
            const canProduce = business.cash >= program.productionCost;
            productionHTML += `
                <div class="flex justify-between items-center">
                    <div>
                        <p class="font-semibold text-sm">${program.name}</p>
                        <p class="text-xs text-red-500">ต้นทุน: $${program.productionCost.toLocaleString()}</p>
                    </div>
                    <button class="bg-yellow-600 text-white text-sm px-3 py-1 rounded hover:bg-yellow-700 disabled:bg-gray-400" 
                            onclick="produceTvProgram(${business.id}, '${programId}')" ${!canProduce ? 'disabled' : ''}>
                        ผลิต
                    </button>
                </div>
            `;
        }
        productionHTML += `</div>`;
    }
    actionsEl.innerHTML += productionHTML;

    // 2. Schedule Section
    let scheduleHTML = `<h4 class="font-bold mt-4 mb-2">จัดผังรายการ</h4>`;
    scheduleHTML += `<div class="p-3 border rounded-lg space-y-3">`;
    const programOptions = businessState.programs.map(p => `<option value="${p.id}" ${businessState.schedule.off_peak === p.id ? 'selected' : ''}>${p.name}</option>`).join('');
    
    scheduleHTML += `
        <div>
            <label class="text-sm font-semibold">ช่วงเวลาปกติ (Off-Peak):</label>
            <select id="schedule-off-peak-${business.id}" class="w-full border rounded px-2 py-1 text-sm bg-white mt-1">
                <option value="">-- ว่าง --</option>
                ${businessState.programs.map(p => `<option value="${p.id}" ${businessState.schedule.off_peak === p.id ? 'selected' : ''}>${p.name}</option>`).join('')}
            </select>
        </div>
        <div>
            <label class="text-sm font-semibold">ช่วงไพรม์ไทม์ (Prime Time):</label>
            <select id="schedule-prime-time-${business.id}" class="w-full border rounded px-2 py-1 text-sm bg-white mt-1">
                <option value="">-- ว่าง --</option>
                ${businessState.programs.map(p => `<option value="${p.id}" ${businessState.schedule.prime_time === p.id ? 'selected' : ''}>${p.name}</option>`).join('')}
            </select>
        </div>
        <button class="w-full bg-blue-600 text-white py-2 rounded text-sm hover:bg-blue-700" onclick="setTvSchedule(${business.id})">
            ยืนยันผังรายการ
        </button>
    `;
    scheduleHTML += `</div>`;
    actionsEl.innerHTML += scheduleHTML;
}

// main.js -> ใกล้ๆ กับฟังก์ชัน run อื่นๆ

function runAirlineLogic(business, businessType, getEmployeeEfficiency) {
    // --- [!! เพิ่มโค้ดป้องกัน !!] ---
    if (!business.aircraft) {
        business.aircraft = [];
    }
    if (!business.routes) {
        business.routes = [];
    }
    // --- [!! สิ้นสุดส่วนที่เพิ่ม !!] ---

    let revenue = 0;
    let costs = 0;
    const BASE_FUEL_COST_PER_KM = 0.1;

    let fuelPriceMultiplier = 1.0;
    if (state.economy.cycle === 'boom') fuelPriceMultiplier = 1.5;
    if (state.economy.cycle === 'recession') fuelPriceMultiplier = 0.7;

    const marketerPower = getEmployeeEfficiency(['airline_marketer']);
    const mechanicPower = getEmployeeEfficiency(['aircraft_mechanic']);
    const crewPower = getEmployeeEfficiency(['cabin_crew', 'ground_staff']);

    business.routes.forEach(route => {
        const routeData = AIRLINE_ROUTES[route.routeId];
        const aircraft = business.aircraft.find(a => a.id === route.aircraftId);
        if (!routeData || !aircraft) return;

        const aircraftData = AIRCRAFT_TYPES[aircraft.type];

        const priceSensitivity = (route.ticketPrice / (routeData.distance * 0.5)) - 1;
        const demandAfterPrice = routeData.demand * Math.max(0.1, 1 - priceSensitivity);
        const demandAfterCompetition = demandAfterPrice * (1 - routeData.competition);
        const finalDemand = demandAfterCompetition * state.economy.marketDemand * (1 + (marketerPower / 100));
        
        const passengers = Math.min(aircraftData.capacity, finalDemand);
        revenue += passengers * route.ticketPrice;

        const fuelCost = routeData.distance * BASE_FUEL_COST_PER_KM * fuelPriceMultiplier;
        const maintenanceCost = aircraftData.upkeep * (1 - (mechanicPower / 200));
        const serviceCost = passengers * (10 + (crewPower / 50));
        
        costs += fuelCost + maintenanceCost + serviceCost;
    });

    business.aircraft.forEach(ac => {
        let incidentRisk = 0.0001 * (100 / ac.condition);
        incidentRisk *= (1 - (mechanicPower / 1000));
        
        if (Math.random() < incidentRisk) {
            const damage = business.cash * 0.5;
            costs += damage;
            ac.condition = Math.max(0, ac.condition - 50);
            addLogEntry(`🚨 เกิดอุบัติเหตุกับสายการบิน "${business.name}"! เสียค่าใช้จ่ายฉุกเฉิน $${damage.toLocaleString()}`, 'error');
        } else {
            ac.condition = Math.max(80, ac.condition - 0.05);
        }
    });

    return { revenue, costs };
}

function runLawFirmLogic(business, businessType, getEmployeeEfficiency) {
    let revenue = 0;
    let costs = 0;
    
    // 1. Logic การรับคดีใหม่
    const generalManagerPower = getEmployeeEfficiency(['general_manager']);
    if (generalManagerPower > 0 && Math.random() < (0.05 * generalManagerPower)) { // มีโอกาสรับคดีใหม่ทุกวัน
         const caseTypes = businessType.caseTypes;
         const newCase = caseTypes[Math.floor(Math.random() * caseTypes.length)];
         
         // เพิ่มคดีใหม่เข้าไปในสถานะของธุรกิจ
         business.activeCase = {
             id: newCase.id,
             name: newCase.name,
             revenue: newCase.baseRevenue,
             duration: newCase.duration,
             daysRemaining: newCase.duration,
             risk: newCase.risk
         };
         
         addLogEntry(`สำนักงานกฎหมาย ${business.name} ได้รับคดีใหม่: "${newCase.name}"!`, 'info');
    }
    
    // 2. Logic การทำงานคดีที่รับมา
    if (business.activeCase) {
        const lawyerPower = getEmployeeEfficiency(['lawyer']);
        const paralegalPower = getEmployeeEfficiency(['paralegal']);
        const dailyWork = (lawyerPower * 2) + paralegalPower;
        
        business.activeCase.daysRemaining -= dailyWork;
        
        // คดีเสร็จสิ้น
        if (business.activeCase.daysRemaining <= 0) {
            // คำนวณรายได้โดยหักจากความเสี่ยง
            let finalRevenue = business.activeCase.revenue;
            if (Math.random() < business.activeCase.risk) {
                 finalRevenue = finalRevenue * (Math.random() * 0.5); // ได้รายได้แค่บางส่วนหากแพ้คดี
                 addLogEntry(`สำนักงานกฎหมาย ${business.name} แพ้คดี "${business.activeCase.name}"! ได้รับรายได้เพียง $${Math.floor(finalRevenue).toLocaleString()}`, 'error');
            } else {
                 addLogEntry(`สำนักงานกฎหมาย ${business.name} ชนะคดี "${business.activeCase.name}"! ได้รับรายได้ $${Math.floor(finalRevenue).toLocaleString()}`, 'success');
            }
            revenue += finalRevenue;
            
            // จบคดี
            business.activeCase = null;
        }
    }
    
    return { revenue, costs: 0 }; // ธุรกิจบริการไม่มีค่าใช้จ่ายวัตถุดิบ
}



// --- [!! โค้ดใหม่: ฟังก์ชันย่อยสำหรับ nextDay() !!] ---

/**
 * จัดการการอัปเดตวันที่และรีเซ็ตสถานะรายวัน
 */
function updateDateAndDailyState() {
    state.date.day++;
    if (state.date.day > 365) {
        state.date.day = 1;
        state.date.year++;
    }

    if (state.career.id) {
        state.career.specialDutyUsedToday = false;
    }
    state.economy.tempModifier = 0; // รีเซ็ตบัฟเศรษฐกิจชั่วคราว
}

/**
 * จำลองการเปลี่ยนแปลงของสภาวะเศรษฐกิจ, ราคาหุ้น, และอสังหาริมทรัพย์
 */
function simulateEconomy() {
    // เปลี่ยนแปลงวัฏจักรเศรษฐกิจ
    state.economy.daysInCycle++;
    if (state.economy.daysInCycle > 180 + Math.random() * 90) {
        state.economy.daysInCycle = 0;
        const cycles = ['boom', 'stable', 'recession'];
        const newCycle = cycles[Math.floor(Math.random() * cycles.length)];
        state.economy.cycle = newCycle;

        if (newCycle === 'boom') {
            state.economy.policyRate = 0.05;
            addLogEntry(`ธนาคารกลางขึ้นอัตราดอกเบี้ยนโยบายเพื่อชะลอเศรษฐกิจ!`, 'info');
        } else if (newCycle === 'recession') {
            state.economy.policyRate = 0.01;
            addLogEntry(`ธนาคารกลางลดอัตราดอกเบี้ยนโยบายเพื่อกระตุ้นเศรษฐกิจ!`, 'info');
        } else {
            state.economy.policyRate = 0.03;
        }
        addLogEntry(`เศรษฐกิจเปลี่ยนเป็นสภาวะ: ${state.economy.cycle}`, 'info');
    }

    // อัปเดตราคาอสังหาริมทรัพย์
    REAL_ESTATE.forEach(prop => {
        let trend = 0;
        if (state.economy.cycle === 'boom') trend = 1;
        if (state.economy.cycle === 'recession') trend = -1;
        const change = prop.currentPrice * prop.volatility * (trend + (Math.random() - 0.5));
        prop.basePrice = prop.currentPrice;
        prop.currentPrice = Math.max(prop.basePrice * 0.5, prop.currentPrice + change);
    });

    // อัปเดตราคาหุ้น
    for (let symbol in STOCKS) {
        const stock = STOCKS[symbol];
        let price = stock.price;
        const min = stock.minPrice;
        const max = stock.maxPrice;
        let dailyVolatility = (Math.random() * 0.05) + 0.01;
        if(symbol.startsWith('GOV-BOND-') || symbol === 'GOV_BOND') dailyVolatility = (Math.random() * 0.005);
        const marketTrend = (state.economy.cycle === 'boom' ? 0.01 : (state.economy.cycle === 'recession' ? -0.01 : 0));
        const midPoint = (min + max) / 2;
        const pullFactor = (midPoint - price) / midPoint * 0.005;
        const changePercent = marketTrend + pullFactor + state.economy.tempModifier + (Math.random() - 0.5) * dailyVolatility;
        price = Math.max(min, Math.min(max, price * (1 + changePercent)));
        stock.price = price;
        stock.history.push(price);
        if (stock.history.length > 30) stock.history.shift();
    }

    // อัปเดตอัตราเงินปันผล
    let dividendMultiplier = 1.0;
    if (state.economy.cycle === 'boom') dividendMultiplier = 1.2;
    if (state.economy.cycle === 'recession') dividendMultiplier = 0.5;
    for (const symbol in STOCKS) {
        const baseYield = parseFloat(STOCKS[symbol].baseDividendYield) || 0;
        STOCKS[symbol].currentDividendYield = baseYield * dividendMultiplier;
    }
}

/**
 * จำลองการทำงานของรัฐบาล, GDP, งบประมาณ, และหนี้สาธารณะ
 */
    /**
 * จำลองการทำงานของรัฐบาล, GDP, งบประมาณ, และหนี้สาธารณะ
 */
// ไฟล์: main.js
// วางทับฟังก์ชันเดิมทั้งหมด


/**
 * จำลองการทำงานของรัฐบาล, GDP, งบประมาณ, และหนี้สาธารณะ
 */
/**
 * จำลองการทำงานของรัฐบาล, GDP, งบประมาณ, และหนี้สาธารณะ
 */
function simulateGovernment() {
    // การเติบโตของ GDP
    let baseGrowthRate = 0.0005;
    let economyCycleModifier = 0;
    if (state.economy.cycle === 'boom') economyCycleModifier = 0.0008;
    else if (state.economy.cycle === 'recession') economyCycleModifier = -0.0006;
    const dailyGdpGrowth = (baseGrowthRate + economyCycleModifier + state.government.gdpGrowthModifier) * state.government.gdp;
    state.government.gdp += dailyGdpGrowth;

    // รายรับจากภาษี
    const taxRevenueFromGdp = (state.government.gdp * state.government.nationalTaxRate) / 365;
    state.government.budget += taxRevenueFromGdp;
    
    const allPolicies = getAllPolicies();

    let totalPolicyUpkeep = 0;
    state.government.policies.forEach(policy => {
        const policyData = allPolicies.find(c => c.id === policy.id); 
        if (policyData && policyData.upkeepCost) {
            totalPolicyUpkeep += policyData.upkeepCost;
        }
        policy.daysActive++;
    });
    state.government.budget -= totalPolicyUpkeep;

    // --- [!! ส่วนที่เพิ่มเข้ามา !!] ---
    // คำนวณค่าใช้จ่ายต่อเนื่องของคณะรัฐมนตรี (Upkeep Cost)
    let totalMinisterUpkeep = 0;
    
    // 1. ค่าใช้จ่ายของรัฐมนตรี
    for (const ministryId in state.government.cabinet) {
        const ministerId = state.government.cabinet[ministryId];
        const minister = MINISTER_CANDIDATES[ministerId];
        if (minister && minister.effect && minister.effect.upkeepCost) {
            totalMinisterUpkeep += minister.effect.upkeepCost;
        }
    }

    // 2. ค่าใช้จ่ายของรองนายกรัฐมนตรี (ถ้ามี)
    state.government.deputyPms.forEach(dpmSlot => {
        if (dpmSlot) {
            const dpm = DEPUTY_PM_CANDIDATES[dpmSlot.dpmId];
            if (dpm && dpm.effect && dpm.effect.upkeepCost) {
                totalMinisterUpkeep += dpm.effect.upkeepCost;
            }
        }
    });

    // หักค่าใช้จ่ายทั้งหมดออกจากงบประมาณ
    state.government.budget -= totalMinisterUpkeep;
    // --- [!! สิ้นสุดส่วนที่เพิ่มเข้ามา !!] ---

    // ตรรกะการชำระหนี้ (เหมือนเดิม)
    let totalDebtPayment = 0;
    const expiredBondSymbols = [];
    let didDefault = false; 

    state.government.debtPayments = state.government.debtPayments.filter(debt => {
        if (didDefault) return true; 

        debt.daysRemaining--;
        if (debt.daysRemaining <= 0) {
            const principal = parseFloat(debt.principal) || 0;

            if (state.government.budget < principal) {
                handleGovernmentDefault(debt); 
                didDefault = true;
                return true; 
            }
            
            state.government.budget -= principal;
            expiredBondSymbols.push(debt.bondSymbol);
            addLogEntry(`รัฐบาลชำระคืนต้นเงิน ${debt.description} จำนวน $${principal.toLocaleString()}`, 'success');
            return false; 
        }
        const payment = parseFloat(debt.dailyPayment) || 0;
        totalDebtPayment += payment;
        return true; 
    });

    if (didDefault) return; 

    state.government.budget -= totalDebtPayment;

    // นำพันธบัตรที่หมดอายุออกจากตลาด (เหมือนเดิม)
    expiredBondSymbols.forEach(symbol => {
        if (STOCKS[symbol]) {
            delete STOCKS[symbol];
            addLogEntry(`'${symbol}' หมดอายุและถูกนำออกจากตลาดทุนแล้ว`, 'info');
        }
    });

    // ความนิยมของประชาชน (เหมือนเดิม)
    const budgetHealth = state.government.budget / 50000000; 
    if (budgetHealth < 0.5) state.government.publicOpinion -= 0.1; 
    else if (budgetHealth > 1.2) state.government.publicOpinion += 0.05; 
    
    if (hasAcademicPoliticalBuff()) {
        state.government.publicOpinion += 0.1;
    }
    state.government.publicOpinion = Math.max(0, Math.min(100, state.government.publicOpinion));
}
/**
 * อัปเดตการเงินส่วนตัวของผู้เล่น (รายรับ, รายจ่าย, หนี้สิน)
 */
function updatePersonalFinances() {
    // ดอกเบี้ยเงินฝาก
    state.savingsBalance += state.savingsBalance * SAVINGS_INTEREST_RATE;
    
    // เงินบำนาญ
    if (state.pension.isActive) {
        state.cash += state.pension.dailyAmount;
    }
    
    // รายได้จากอาชีพ
    if (state.career.id) {
        const career = CAREERS[state.career.id];
        const level = career.isComplex ? career.levels[state.career.level] : career.levels[state.career.level];
        if (!(state.career.id === 'doctor' && level.name === 'นักศึกษาแพทย์')) {
            state.cash += level.salary;
            state.annualIncome += level.salary;
        }
    }
    
    // ค่าครองชีพ
    const lifestyle = LIFESTYLE_LEVELS[state.currentLifestyleId];
    console.log('[nextDay] ตรวจสอบ isLivingOnLoan ก่อนหักเงิน:', state.isLivingOnLoan);
    
    if (!state.isLivingOnLoan) {
        state.cash -= lifestyle.dailyCost;
    }
    
    // การผ่อนชำระหนี้
    state.loans = state.loans.filter(loan => {
        const dailyInterest = loan.principal * (loan.interestRate / 365);
        if (!(loan.type === 'student' && state.isLivingOnLoan)) {
            state.cash -= loan.dailyPayment;
        }
        loan.principal -= (loan.dailyPayment - dailyInterest);
        loan.daysRemaining--;
        return loan.daysRemaining > 0 && loan.principal > 0;
    });
}

/**
 * อัปเดตความก้าวหน้าของผู้เล่น (การศึกษา, ประสบการณ์, ความสุข)
 */
function updatePlayerProgression() {
    // การศึกษา
    if (state.isEducating) {
        state.isEducating.daysRemaining--;
        const course = EDUCATION[state.isEducating.courseId];
        if ((course.grants === 'Masters' || course.grants === 'Doctorate') && state.career.id) {
            state.happiness = Math.max(0, state.happiness - 0.2);
        }
        if (state.isEducating.daysRemaining <= 0) {
            state.degrees.push(state.isEducating.courseId);
            let newCap = 0;
            if (course.grants === 'Bachelors') newCap = 60;
            else if (course.grants === 'Masters') newCap = 80;
            else if (course.grants === 'Doctorate') newCap = 100;

            if (newCap > 0 && course.skillGains) {
                for (const skillId in course.skillGains) {
                    if (SKILL_CAPS[skillId] < newCap) {
                        SKILL_CAPS[skillId] = newCap;
                        addLogEntry(`เพดานทักษะ ${skillId} ถูกปลดล็อกเป็น ${newCap}!`, 'success');
                    }
                }
            }
            if (course.skillGains) {
                let gainsText = [];
                for (const skillId in course.skillGains) {
                    const gainAmount = course.skillGains[skillId];
                    state.skills[skillId] = Math.min(SKILL_CAPS[skillId], (state.skills[skillId] || 0) + gainAmount);
                    gainsText.push(`${skillId} +${gainAmount}`);
                }
                addLogEntry(`ทักษะของคุณเพิ่มขึ้น: ${gainsText.join(', ')}`, 'success');
            }
            state.isEducating = null;
            if (state.isLivingOnLoan) {
                console.log('[nextDay] รีเซ็ต isLivingOnLoan เพราะเรียนจบแล้ว');
                state.isLivingOnLoan = false;
                addLogEntry('คุณเรียนจบแล้ว การสนับสนุนค่าครองชีพจากเงินกู้สิ้นสุดลง', 'info');
            }
            showEvent({ title: 'สำเร็จการศึกษา!', description: `ยินดีด้วย! คุณสำเร็จหลักสูตร ${course.name} แล้ว`, effect: () => { state.happiness = Math.min(100, state.happiness + 20); }});
        }
    }
    
    // ประสบการณ์อาชีพ
    if (state.career.id) {
        state.career.daysInLevel++;
    }

    // ความสุขจาก Lifestyle
    const lifestyle = LIFESTYLE_LEVELS[state.currentLifestyleId];
    state.happiness = Math.max(0, Math.min(100, state.happiness + lifestyle.happinessEffect));
}

/**
 * ดำเนินการตรรกะของธุรกิจทั้งหมดที่ผู้เล่นเป็นเจ้าของ
 */
/**
 * [ฟังก์ชันที่แก้ไข] ดำเนินการตรรกะของธุรกิจทั้งหมดที่ผู้เล่นเป็นเจ้าของ
 */
function runBusinessOperations() {
    state.businesses = state.businesses.filter((business) => {
        const businessType = BUSINESS_TYPES[business.typeId];
        let totalRevenue = 0;
        let totalCosts = 0;

        // เงินเดือนพนักงาน
        const salaryCost = business.employees.reduce((sum, emp) => sum + EMPLOYEES[emp.type].salary, 0);
        const ceoSalary = business.ceoSalary || 0;
        totalCosts += salaryCost + ceoSalary;
        if (ceoSalary > 0) {
            state.cash += ceoSalary;
            state.annualIncome += ceoSalary;
        }

        // หนี้สินธุรกิจ
        if (business.businessLoans && business.businessLoans.length > 0) {
            let totalPayment = 0;
            business.businessLoans = business.businessLoans.filter(loan => {
                totalPayment += loan.dailyPayment;
                loan.principal -= (loan.dailyPayment - (loan.principal * (loan.interestRate / 365)));
                loan.daysRemaining--;
                return loan.daysRemaining > 0 && loan.principal > 0;
            });
            totalCosts += totalPayment;
        }

        // ตรรกะเฉพาะของแต่ละธุรกิจ
        let netDepositFlow = 0; // ตัวแปรสำหรับเงินฝากของธนาคาร
        const logicFunction = BUSINESS_LOGIC_MAP[business.typeId];
        if (logicFunction) {
            const { revenue, costs, netDepositFlow: depositFlow } = logicFunction(business, businessType, (empTypes) => getEmployeeEfficiency(business, empTypes));
            totalRevenue += revenue || 0;
            totalCosts += costs || 0;
            if (depositFlow) {
                netDepositFlow = depositFlow;
            }
        }
        
        // --- [!! จุดแก้ไขที่สำคัญ !!] ---
        // สรุปผลประกอบการรายวัน และอัปเดต business.cash ที่นี่ที่เดียว
        const dailyProfit = totalRevenue - totalCosts;
        business.cash += dailyProfit + netDepositFlow; // นำเงินฝากที่เปลี่ยนแปลงมาคำนวณด้วย
        // --- [!! สิ้นสุดจุดแก้ไข !!] ---

        business.profitHistory.push(dailyProfit);
        if(business.profitHistory.length > 30) business.profitHistory.shift();
        business.annualProfit += dailyProfit;
        business.lastDayReport = { revenue: totalRevenue, costs: totalCosts, profit: dailyProfit };
        
        // ตรวจสอบการล้มละลายของธุรกิจ
        if (business.cash < 0) business.daysInDebt = (business.daysInDebt || 0) + 1;
        else business.daysInDebt = 0;

        if (business.daysInDebt >= 30) {
            showEvent({ title: `ธุรกิจล้มละลาย!`, description: `ธุรกิจ "${business.name}" ของคุณมีเงินทุนติดลบต่อเนื่อง 30 วันและต้องปิดตัวลง`});
            liquidateBusiness(business.id);
            state.ui.selectedBusinessId = null;
            return false;
        }
        
        // อัปเดตราคาหุ้น (ถ้าเป็นบริษัทมหาชน)
        if (business.isPublic) {
            business.sharePrice *= (1 + (dailyProfit / (business.sharePrice * business.totalShares)) * 0.5);
            business.sharePrice = Math.max(0.01, business.sharePrice);
            business.priceHistory.push(business.sharePrice);
            if(business.priceHistory.length > 30) business.priceHistory.shift();
        }
        
        return true;
    });
}

/**
 * จัดการ Event ที่เกิดขึ้นตามช่วงเวลา (รายเดือน, รายไตรมาส, รายปี)
 */
function handlePeriodicEvents() {
    // ค่าเช่ารายเดือน
    if (state.date.day % 30 === 1 && state.date.day > 1) {
        let totalRent = state.assets.realEstate.reduce((acc, id) => {
            const prop = REAL_ESTATE.find(p => p.id === id);
            return acc + (prop ? (prop.currentPrice * 0.005) : 0);
        }, 0);
        if (totalRent > 0) {
            state.cash += totalRent;
            addLogEntry(`คุณได้รับค่าเช่ารวม $${totalRent.toLocaleString()}`, 'success');
        }
    }
    
    // เงินปันผลรายไตรมาส
    if (state.date.day % 90 === 1 && state.date.day > 1) {
        let totalDividends = 0;
        for (const symbol in state.assets.stocks) {
            const holding = state.assets.stocks[symbol];
            if (holding && holding.shares > 0 && STOCKS[symbol]) {
                const dividendYield = parseFloat(STOCKS[symbol].currentDividendYield) || 0;
                totalDividends += holding.shares * STOCKS[symbol].price * dividendYield;
            }
        }
        state.businesses.forEach(b => {
            if (b.isPublic && b.dividendYield > 0) {
                const totalPayout = b.sharePrice * b.totalShares * b.dividendYield;
                if (b.cash >= totalPayout) {
                    b.cash -= totalPayout;
                    totalDividends += b.sharesOwned * b.sharePrice * b.dividendYield;
                }
            }
            if (b.portfolio) {
                let bizDividends = 0;
                for (const symbol in b.portfolio) {
                    if (b.portfolio[symbol] > 0 && STOCKS[symbol]) {
                         const dividendYield = parseFloat(STOCKS[symbol].currentDividendYield) || 0;
                        bizDividends += b.portfolio[symbol] * STOCKS[symbol].price * dividendYield;
                    }
                }
                b.cash += bizDividends;
            }
        });
        if (totalDividends > 0) {
            const dividendTax = totalDividends * TAX_RATES.DIVIDEND_TAX_RATE;
            const netDividends = totalDividends - dividendTax;
            state.cash += netDividends;
            state.government.budget += dividendTax;
            state.annualIncome += netDividends;
            showEvent({ title: 'ได้รับเงินปันผล!', description: `คุณได้รับเงินปันผลรวม $${totalDividends.toFixed(2)} (หักภาษี $${dividendTax.toFixed(2)} เหลือสุทธิ $${netDividends.toFixed(2)})` });
        }
    }
    
    // ภาษีประจำปี
    if (state.date.day === 365) {
        handleAnnualTaxes();
    }
}

/**
 * จัดการตรรกะสรุปท้ายวัน (สุ่ม Event, ตรวจสอบการเลื่อนตำแหน่ง, การล้มละลาย)
 */
// [!! วางทับฟังก์ชัน endOfDayWrapUp เดิมทั้งหมด !!]

function endOfDayWrapUp() {
    // สร้างแคนดิเดตรัฐมนตรี
    generateDailyMinisterCandidates();
    
    // [!! เพิ่มบรรทัดนี้เข้าไป !!]
    // สร้างแคนดิเดตรองนายกรัฐมนตรี
    generateDailyDeputyPmCandidates();

    // สุ่ม Event ทั่วไป
    if (Math.random() < 0.05) {
        const availableEvents = EVENTS.filter(event => !event.isInteractive || event.trigger());
        if (availableEvents.length > 0) {
            const event = availableEvents[Math.floor(Math.random() * availableEvents.length)];
            event.effect();
        }
    }
    
    // ตรวจสอบการเลื่อนตำแหน่ง
    checkForPromotion();
    
    // ตรวจสอบการล้มละลายของผู้เล่น
    if (state.cash < 0 && state.netWorth < 0) {
        state.daysInBankruptcy++;
    } else {
        state.daysInBankruptcy = 0;
    }
    if (state.daysInBankruptcy >= 30) {
        showGameOverModal('คุณล้มละลาย!', 'เงินทุนของคุณติดลบต่อเนื่อง 30 วัน ทำให้ไม่สามารถดำเนินกิจการต่อไปได้');
        nextDayBtn.disabled = true;
    }
}

// [!! วางทับฟังก์ชันเดิมทั้งหมด !!]

function handleMinisterProposals() {
    // ตรวจสอบว่าเป็นนายกฯ หรือไม่
    const isPrimeMinister = state.career.id === 'politician' && CAREERS.politician.levels[state.career.level].name === 'นายกรัฐมนตรี';
    if (!isPrimeMinister) return;

    // สุ่มโอกาสเกิดเหตุการณ์ 5%
    if (Math.random() < 0.05) {
        
        // [!! เพิ่ม !!] 1. รวบรวมรายชื่อกระทรวงทั้งหมดที่ "มีรองนายกฯ ดูแลอยู่"
        const overseenByDpm = state.government.deputyPms
            .filter(dpmSlot => dpmSlot && dpmSlot.oversees) // กรองเอารองนายกฯ ที่ได้รับการแต่งตั้งและมีกระทรวงที่ดูแล
            .flatMap(dpmSlot => dpmSlot.oversees); // รวมรายชื่อกระทรวงทั้งหมดเป็น Array เดียว

        // [!! แก้ไข !!] 2. คัดกรองให้เหลือเฉพาะกระทรวงที่ "ไม่มีรองนายกฯ ดูแล" (ขึ้นตรงกับนายกฯ)
        const ministriesUnderPm = Object.keys(state.government.cabinet)
            .filter(ministryId => !overseenByDpm.includes(ministryId));
        
        // ถ้าไม่มีกระทรวงที่ขึ้นตรงกับนายกฯ เลย ก็ไม่ต้องทำอะไรต่อ
        if (ministriesUnderPm.length === 0) return;

        // [!! แก้ไข !!] 3. สุ่มเลือกกระทรวงจากรายชื่อที่ผ่านการคัดกรองแล้ว
        const randomMinistryId = ministriesUnderPm[Math.floor(Math.random() * ministriesUnderPm.length)];
        const ministerId = state.government.cabinet[randomMinistryId];
        
        // ค้นหานโยบายทั้งหมดที่เกี่ยวข้องกับกระทรวงนี้ (เหมือนเดิม)
        const allMinisterPolicies = Object.entries(MINISTER_PROPOSALS).map(([id, policy]) => ({ ...policy, id: id }));
        const availablePolicies = allMinisterPolicies.filter(p => 
            p.ministry === randomMinistryId && 
            !state.government.policies.some(activePolicy => activePolicy.id === p.id) // กรองนโยบายที่ใช้อยู่แล้วออก
        );

        if (availablePolicies.length > 0) {
            const policyToPropose = availablePolicies[Math.floor(Math.random() * availablePolicies.length)];
            triggerMinisterProposal(ministerId, policyToPropose);
        }
    }
}


/**
 * [ฟังก์ชันหลักที่ถูก Refactor] ดำเนินการตรรกะทั้งหมดสำหรับหนึ่งวันในเกม
 */
// main.js -> วางทับฟังก์ชัน nextDay() ของเดิมทั้งหมด

/**
 * [ฟังก์ชันหลักที่ถูก Refactor] ดำเนินการตรรกะทั้งหมดสำหรับหนึ่งวันในเกม
 */
function nextDay() {
    // mark that a day-processing run is in progress so UI auto-updaters can avoid flicker
    window.nextDayInProgress = true;
    // 0. รีเซ็ตและใช้บัฟจากคณะรัฐมนตรี
    resetMinisterBuffs();
    applyMinisterBuffs();
    // 1. การจัดการเวลาและสถานะรายวัน
    updateDateAndDailyState();
    simulateLuxuryMarket();
    // ให้สินค้าฟุ่มเฟือยทุกชิ้นให้บัฟความสุขเล็กน้อยต่อวัน
    applyLuxuryHappinessBuffs();
    // 2. การจำลองเศรษฐกิจ
    simulateEconomy();
    // 2.5 การจำลองระบบรัฐบาลและ GDP
    simulateGovernment();
    // 3. การเงินส่วนตัว
    updatePersonalFinances();
    handleActiveBuffs();
    // 4. การเติบโตและกิจกรรมของผู้เล่น
    updatePlayerProgression();
    // 5. การดำเนินธุรกิจ
    runBusinessOperations();
    // 6. เหตุการณ์ตามช่วงเวลา
    handlePeriodicEvents();
    // 7. สรุปท้ายวัน
    endOfDayWrapUp();
    // เรียกใช้ฟังก์ชันเพื่อจัดการการเสนอนโยบายของรัฐมนตรีและรองนายกฯ
    handleMinisterProposals();
    handleDeputyPmProposals(); // <<-- [!! เพิ่มฟังก์ชันใหม่ !!]
    // 8. ลดคูลดาวน์การดำเนินการทางการปกครองของแต่ละบริษัท (ถ้ามี)
    if (Array.isArray(state.businesses)) {
        state.businesses.forEach(b => {
            if (b && typeof b.governanceCooldownDays === 'number' && b.governanceCooldownDays > 0) {
                b.governanceCooldownDays--;
                if (b.governanceCooldownDays === 0) {
                    addLogEntry(`คูลดาวน์การบริหารของ ${b.name} สิ้นสุดแล้ว`, 'info');
                }
            }
        });
    }

    // 8.5 Daily CEO payouts for player-appointed CEOs who control >51%
    try {
        // Businesses (BIZ-)
        state.businesses.forEach(b => {
            if (!b) return;
            const playerShares = b.sharesOwned || 0;
            const total = b.totalShares || 1;
            const isPlayerMajor = (playerShares / total) > 0.51 && b.ceoOwner === 'player';
            if (isPlayerMajor && b.ceoSalary && b.ceoSalary > 0) {
                // Pay daily salary from company to player
                const pay = Math.floor(b.ceoSalary);
                // Prevent catastrophic negative; allow small overdraft up to 10% of company valuation
                const valuation = (b.totalShares || 1) * (b.sharePrice || 0);
                const minAllowed = -(valuation * 0.1);
                if ((b.cash - pay) >= minAllowed) {
                    b.cash -= pay;
                    state.cash += pay;
                    if (!state.governanceAudit) state.governanceAudit = [];
                    state.governanceAudit.push({ time: Date.now(), bizId: b.id, action: 'ceoPayout', by: 'player', amount: pay });
                    addLogEntry(`CEO (${b.ceoName || 'คุณ'}) รับเงินเดือน $${pay.toLocaleString()} จาก ${b.name}`, 'info');
                }
            }
        });

        // Public market STOCKS (non-BIZ)
        for (const sym in STOCKS) {
            const stock = STOCKS[sym];
            if (!stock) continue;
            if (stock.ceoOwner === 'player' && (stock.ceoSalary || 0) > 0) {
                // Small daily payout scaled by economy (monthly/quarterly simplification -> divide by 30)
                const daily = Math.floor((stock.ceoSalary * (state.economy.marketDemand || 1)) / 30);
                if (daily > 0) {
                    state.cash += daily;
                    if (!state.governanceAudit) state.governanceAudit = [];
                    state.governanceAudit.push({ time: Date.now(), symbol: sym, action: 'ceoPayout', by: 'player', amount: daily });
                    addLogEntry(`CEO (${stock.ceoName || 'คุณ'}) ได้รับเงิน $${daily.toLocaleString()} จาก ${sym}`, 'info');
                }
            }
        }
    } catch (e) {
        console.error('Error in CEO payout processing:', e);
    }


    // 9. อัปเดต UI ทั้งหมด
    updateUI();
    // clear the in-progress flag so UI modules resume normal updates
    window.nextDayInProgress = false;
    try {
        import('./src/ui/header.js').then(h => { if (h && h.renderHeader) h.renderHeader(window.state); }).catch(() => {});
    } catch (e) {}
}

/**
 * [ฟังก์ชันที่อัปเดตใหม่ทั้งหมด] คำนวณประสิทธิภาพรวมของพนักงานตามประเภทที่ระบุ
 * @param {object} business - Object ของธุรกิจ
 * @param {string|string[]} employeeTypes - ประเภทพนักงาน (รับได้ทั้งชื่อเดียวและอาร์เรย์)
 * @returns {number} - ค่าประสิทธิภาพรวม
 */
function getEmployeeEfficiency(business, employeeTypes) {
    let totalEfficiency = 0;
    let efficiencyMultiplier = 1.0;

    // แปลง employeeTypes ให้เป็น Array เสมอ เพื่อให้โค้ดทำงานได้เหมือนกันทุกกรณี
    const typesArray = Array.isArray(employeeTypes) ? employeeTypes : [employeeTypes].filter(Boolean);
    if (typesArray.length === 0) return 0;

    // ตรวจสอบโบนัสพิเศษจาก Upgrades (ถ้ามี)
    (business.upgrades || []).forEach(upgradeId => {
        if (business.typeId === 'hospital') {
            const upgrade = HOSPITAL_UPGRADES[upgradeId];
            if (upgrade && upgrade.effects.employee_efficiency) {
                efficiencyMultiplier += upgrade.effects.employee_efficiency;
            }
        } else if (business.typeId === 'bank') {
            const upgrade = BANK_UPGRADES[upgradeId];
            if (upgrade && upgrade.effects.efficiencyBoost) {
                efficiencyMultiplier += upgrade.effects.efficiencyBoost;
            }
        }
    });

    // คำนวณประสิทธิภาพพื้นฐานของพนักงาน
    business.employees
        .filter(e => typesArray.includes(e.type))
        .forEach(emp => {
            if (EMPLOYEES[emp.type]) { // ตรวจสอบเพื่อให้แน่ใจว่ามีข้อมูลพนักงาน
                totalEfficiency += EMPLOYEES[emp.type].efficiency;
            }
        });

    return totalEfficiency * efficiencyMultiplier;
}
    

// ในไฟล์ main.js (ฟังก์ชัน runHospitalLogic)

    function runHospitalLogic(business, businessType, getEmployeeEfficiency) {
    let revenue = 0;
    let costs = 0;

    // --- [!! ส่วนที่เพิ่มเข้ามา: คำนวณ Bonus Effects จาก Upgrades !!] ---
    let directRevenueFactor = 1.0;
    let successRateBoost = 0;
    let bonusPatientCapacity = 0;
    let dailyCashBonus = 0;

    (business.upgrades || []).forEach(upgradeId => {
        const upgrade = HOSPITAL_UPGRADES[upgradeId];
        if (upgrade) {
            if (upgrade.effects.revenue) directRevenueFactor += upgrade.effects.revenue;
            if (upgrade.effects.successRate) successRateBoost += upgrade.effects.successRate;
            if (upgrade.effects.patientCapacity) bonusPatientCapacity += upgrade.effects.patientCapacity;
            if (upgrade.effects.dailyCashBonus) dailyCashBonus += upgrade.effects.dailyCashBonus;
        }
    });
    // --- [!! สิ้นสุดส่วนที่เพิ่ม !!] ---

    // 1. คำนวณรายได้พื้นฐานจากจำนวนพนักงาน + Bonus Capacity
    let doctorCount = business.employees.filter(e => e.type === 'doctor').length;
    let nurseCount = business.employees.filter(e => e.type === 'nurse').length;
    
    let basePatientCount = (doctorCount * 5) + (nurseCount * 3) + bonusPatientCapacity; 
    let patientCount = basePatientCount * state.economy.marketDemand;
    
    let dailyRevenue = patientCount * (Math.random() * 500 + 200);

    // 2. คำนวณผลกระทบจากการอัปเกรดที่เพิ่มประสิทธิภาพพนักงาน
    const totalEfficiency = getEmployeeEfficiency(business, ['doctor', 'nurse']);
    const baseEfficiency = (doctorCount * EMPLOYEES.doctor.efficiency) + (nurseCount * EMPLOYEES.nurse.efficiency);
    const efficiencyBoost = totalEfficiency - baseEfficiency;
    if (efficiencyBoost > 0) {
        const researchRevenue = efficiencyBoost * 50; 
        dailyRevenue += researchRevenue;
    }
    
    // 3. รวมรายได้ทั้งหมด + โบนัสเงินสด (จำลองการลดต้นทุน)
    revenue = (dailyRevenue * directRevenueFactor) + dailyCashBonus;

    // 4. คำนวณความเสี่ยง/ค่าใช้จ่ายที่ไม่คาดคิด
    if (Math.random() < (0.01 - successRateBoost)) {
        const lossAmount = dailyRevenue * (Math.random() * 0.5 + 0.5);
        costs += lossAmount;
    }

    return { revenue, costs };
}


function hidePromotionModal() {
             promotionModalEl.classList.add('opacity-0', 'pointer-events-none');
        }

function checkAndUpdateMaxLevelStatus() {
    if (state.hasReachedMaxLevel) return;
    if (state.career.id) {
        const career = CAREERS[state.career.id];
        let isMaxLevel = false;
        if (career.isComplex) {
            const currentLevel = career.levels[state.career.level];
            if (currentLevel && (!currentLevel.next || currentLevel.next.length === 0)) {
                isMaxLevel = true;
            }
        } else {
            if (career.levels && state.career.level === career.levels.length - 1) {
                isMaxLevel = true;
            }
        }
        if (isMaxLevel) {
            state.hasReachedMaxLevel = true;
            state.maxedOutCareerId = state.career.id; // <<-- เพิ่มบรรทัดนี้เพื่อบันทึก ID อาชีพ
            addLogEntry('คุณได้มาถึงตำแหน่งสูงสุดของสายอาชีพแล้ว! ปลดล็อกเงื่อนไขพิเศษบางอย่าง', 'success');
        }
    }
}



function calculateNetWorth() {
    // 1. คำนวณมูลค่าหุ้นในพอร์ตส่วนตัวและหุ้นบริษัท
    let stockValue = Object.keys(state.assets.stocks).reduce((acc, symbol) => {
        const stock = STOCKS[symbol];
        const holding = state.assets.stocks[symbol];
        return acc + (holding.shares * (stock ? stock.price : 0));
    }, 0);
    
    state.businesses.forEach(b => {
        if (b.isPublic) {
             stockValue += b.sharesOwned * b.sharePrice;
        }
    });

    // 2. คำนวณมูลค่าอสังหาริมทรัพย์
    let realEstateValue = state.assets.realEstate.reduce((acc, id) => {
        const prop = REAL_ESTATE.find(p => p.id === id);
        return acc + (prop ? prop.currentPrice : 0);
    }, 0);
    
    // 3. คำนวณมูลค่าธุรกิจทั้งหมด
    let businessValue = state.businesses.reduce((sum, b) => {
        let bizAssetsValue = 0;
        if (b.assets) {
            bizAssetsValue = b.assets.reduce((assetSum, asset) => {
                 const prop = REAL_ESTATE.find(p => p.id === asset.propertyId);
                 return assetSum + (prop ? prop.currentPrice : 0);
            }, 0);
        }
        if (b.portfolio) {
             bizAssetsValue += Object.keys(b.portfolio).reduce((stockSum, symbol) => {
                 const stock = STOCKS[symbol];
                 return stockSum + (b.portfolio[symbol] * (stock ? stock.price : 0));
             }, 0);
        }
        
        // <<-- เพิ่มส่วนนี้ -->>
        // ตรวจสอบว่าเป็นธุรกิจโรงแรมและมีโรงแรมที่สร้างแล้วหรือไม่
        if (b.typeId === 'hotel_chain' && b.state && b.state.properties) {
            // คำนวณมูลค่ารวมของโรงแรมทั้งหมดจากต้นทุนก่อสร้าง
            bizAssetsValue += b.state.properties.reduce((hotelSum, prop) => {
                const hotelData = HOTEL_TYPES[prop.type];
                return hotelSum + (hotelData ? hotelData.buildCost : 0);
            }, 0);
        }
        // <<-- สิ้นสุดส่วนที่เพิ่ม -->>
        
         return sum + b.cash + bizAssetsValue;
    }, 0);

    // 4. คำนวณมูลค่าของสะสม
    const luxuryGoodsValue = (state.assets.luxuryGoods || []).reduce((sum, item) => sum + item.currentValue, 0);    
    
    // 5. คำนวณหนี้สินทั้งหมด
    let totalDebt = state.loans.reduce((sum, loan) => sum + loan.principal, 0);
    
    // คำนวณความมั่งคั่งสุทธิเป็นขั้นตอนสุดท้าย
    state.netWorth = state.cash + state.savingsBalance + stockValue + realEstateValue + businessValue + luxuryGoodsValue - totalDebt;
}

    // main.js

// =================================================================
// 🖥️ ฟังก์ชันย่อยสำหรับอัปเดต UI แต่ละส่วน (NEW HELPER FUNCTIONS)
// =================================================================

// main.js

// 1. สร้างตัวแปรสำหรับเก็บ Element ที่จะใช้อัปเดตบ่อยๆ ไว้ด้านบนสุดของไฟล์

// (Element อื่นๆ ที่เคยอยู่ใน renderPlayerStats ก็ย้ายมาไว้ตรงนี้ด้วย)

// 2. วางโค้ดนี้ทับฟังก์ชัน renderPlayerStats เดิมทั้งหมด
function renderPlayerStats() {
    // อัปเดตเฉพาะข้อความ ไม่สร้าง HTML ใหม่ทั้งหมด
    __setText(cashValueEl, Math.floor(state.cash));
    __setText(netWorthValueEl, Math.floor(state.netWorth));
    // If the header module owns the small header widgets (date/GDP), avoid writing them here
    if (!window.__HEADER_OWNS) {
        __setText(gdpValueEl, Math.floor(state.government.gdp));
    }
    happinessValueEl.textContent = Math.floor(state.happiness);
    debtValueEl.textContent = state.loans.reduce((s, l) => s + l.principal, 0).toLocaleString();
    if (!window.__HEADER_OWNS) {
        dateEl.textContent = `ปีที่ ${state.date.year}, วันที่ ${state.date.day}`;
    }

    // ส่วน Logic การเปลี่ยนสีและข้อความของ economyStatus ยังคงเหมือนเดิม
    const economy = state.economy.cycle;
    if (economy === 'boom') {
        economyStatusEl.textContent = 'เศรษฐกิจ: รุ่งเรือง';
        economyStatusEl.className = 'text-xs font-medium text-center mt-1 p-1 rounded bg-green-100 text-green-800';
    } else if (economy === 'recession') {
        economyStatusEl.textContent = 'เศรษฐกิจ: ถดถอย';
        economyStatusEl.className = 'text-xs font-medium text-center mt-1 p-1 rounded bg-red-100 text-red-800';
    } else {
        economyStatusEl.textContent = 'เศรษฐกิจ: ปกติ';
        economyStatusEl.className = 'text-xs font-medium text-center mt-1 p-1 rounded bg-gray-100 text-gray-800';
    }

    // ส่วน Logic การแสดงสถานะการเรียน ยังคงเหมือนเดิม
    if (state.isEducating) {
        const course = EDUCATION[state.isEducating.courseId];
        educationInProgressEl.innerHTML = `กำลังศึกษาหลักสูตร: <strong>${course.name}</strong><br>เหลือเวลาอีก ${state.isEducating.daysRemaining} วัน`;
        educationInProgressEl.classList.remove('hidden');
        nextDayBtn.textContent = `เรียน (${state.isEducating.daysRemaining} วัน)`;
    } else {
        educationInProgressEl.classList.add('hidden');
        nextDayBtn.textContent = 'ดำเนินชีวิตในวันถัดไป';
    }
}

// main.js
function renderCareerTab() {
    // อัปเดตข้อมูลอาชีพ
    if (state.career.id) {
        const career = CAREERS[state.career.id];
        const level = career.isComplex ? career.levels[state.career.level] : career.levels[state.career.level];
        careerNameEl.textContent = career.name;
        careerLevelEl.textContent = level.name;
        careerDescriptionEl.textContent = level.description || 'ไม่มีคำอธิบาย';
        careerSalaryEl.textContent = `$${level.salary.toLocaleString()} / วัน`;
        careerExperienceEl.textContent = `${state.career.daysInLevel} วัน`;
    } else {
        careerNameEl.textContent = 'ว่างงาน';
        careerLevelEl.textContent = 'N/A';
        careerDescriptionEl.textContent = 'N/A';
        careerSalaryEl.textContent = '$0 / วัน';
        careerExperienceEl.textContent = `0 วัน`;
    }

    // อัปเดตการแสดงผลงบประมาณแผ่นดิน
    const governmentBudgetEl = document.getElementById('governmentBudget');
    if (governmentBudgetEl) {
        if (window.__FORMAT && window.__FORMAT.formatCurrency) {
            governmentBudgetEl.textContent = window.__FORMAT.formatCurrency(state.government.budget, { config: { currencySymbol: '$' } });
        } else {
            governmentBudgetEl.textContent = `$${Math.floor(state.government.budget).toLocaleString()}`;
        }
    }
    
    
    // เรียกฟังก์ชันย่อยอื่นๆ
    renderGovernmentFinanceSummary();
    renderJobMarket();
    renderQuitJobButton();
    renderSpecialDutyButton();
    renderRedemptionArc(); 
    renderPoliticalActions();
    renderCabinetManagement();
    renderDeputyPmManagement();
}


function renderEducationTab() {
    educationStatusEl.textContent = state.degrees.map(degId => EDUCATION[degId] ? EDUCATION[degId].name : 'Unknown').join(', ') || 'ไม่มี';
    Object.keys(state.skills).forEach(skill => {
        const el = document.getElementById(`skill${skill.charAt(0).toUpperCase() + skill.slice(1)}`);
        if (el) el.textContent = state.skills[skill];
    });
    renderEducationActions();
    renderNextPromotion();
}

// =================================================================
// ⚙️ ฟังก์ชัน `updateUI` ตัวหลักที่ถูกแก้ไขให้สั้นลง (REFACTORED MAIN FUNCTION)
// =================================================================

function updateUI() {
    // 1. คำนวณค่าต่างๆ ก่อนเสมอ
    checkAndUpdateMaxLevelStatus();
    renderActiveBuffsUI();
    calculateNetWorth();

    // 2. เรียกใช้ฟังก์ชันย่อยเพื่ออัปเดต UI แต่ละส่วน
    renderPlayerStats();
    
    // Render เฉพาะ Tab ที่กำลังเปิดอยู่เพื่อประสิทธิภาพที่ดีขึ้น (ทางเลือก)
    // หรือจะ Render ทั้งหมดเลยก็ได้ถ้าไม่ซับซ้อนมาก
    renderCareerTab();
    renderEducationTab();
    renderFreelanceJobs(); // ฟังก์ชันเดิมใช้ได้ดีอยู่แล้ว
    renderStocks();
    updateStocksUI();
    renderRealEstateTab();
    renderLifestyle();
    renderBusiness();
    renderBank();
}

function renderSpecialDutyButton() {
    const container = document.getElementById('specialDutyContainer');
    container.innerHTML = '';

    // สร้าง "ปุ่มตรวจสอบงบประมาณ" ที่นี่ หลังจากล้าง container แล้ว
   
    // --- [!! END: โค้ดที่ย้ายมา !!] ---
    // --- [!! ส่วนที่แก้ไข !!] ---
    if (!state.career.id || state.isEducating || state.career.id === 'retired_judge') return;
    // --- [!! สิ้นสุดส่วนที่แก้ไข !!] ---
    const careerDuties = SPECIAL_DUTIES[state.career.id];
    if (!careerDuties) return;

    const career = CAREERS[state.career.id];
    const levelName = career.isComplex ? career.levels[state.career.level].name : career.levels[state.career.level].name;
    const duty = careerDuties[levelName];
    if (!duty) return;

    const canPerform = state.happiness >= duty.happinessCost && !state.career.specialDutyUsedToday;
    
    const btn = document.createElement('button');
    btn.className = 'w-full bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 disabled:bg-gray-400';
    
    let effectsText = `(ความสุข -${duty.happinessCost}, ประสบการณ์ +${duty.expGain}`;
    if (duty.ecoImpact) effectsText += `, ส่งผลต่อเศรษฐกิจ`;
    if (duty.skill) effectsText += `, ทักษะ ${duty.skill.name} +${duty.skill.gain}`;
    effectsText += `)`;

    btn.innerHTML = `
        <span class="font-semibold">หน้าที่พิเศษ: ${duty.name}</span>
        <div class="text-xs">${effectsText}</div>
    `;
    
    if (!canPerform) {
        btn.disabled = true;
        btn.querySelector('span').textContent = state.career.specialDutyUsedToday ? 'ทำหน้าที่พิเศษไปแล้วสำหรับวันนี้' : 'ความสุขไม่เพียงพอ';
    }
    
    btn.onclick = performSpecialDuty;
    container.appendChild(btn);
}

// ในไฟล์ main.js

function initiateBondIssuance(duty) {
    const bondOptions = [
        { id: 'bond_rate_low',    text: 'ดอกเบี้ยต่ำ (2%): ระดมทุนได้ประมาณ 100 ล้าน', rate: 0.02, amount: 100000000 },
        { id: 'bond_rate_medium', text: 'ดอกเบี้ยปานกลาง (4%): ระดมทุนได้ประมาณ 200 ล้าน', rate: 0.04, amount: 200000000 },
        { id: 'bond_rate_high1',   text: 'ดอกเบี้ยสูง (7%): ระดมทุนได้ประมาณ 350 ล้าน', rate: 0.07, amount: 350000000 },
        { id: 'bond_rate_high2',   text: 'ดอกเบี้ยสูง (12%): ระดมทุนได้ประมาณ 500 ล้าน', rate: 0.12, amount: 500000000 },
        { id: 'bond_rate_high3',   text: 'ดอกเบี้ยสูง (15%): ระดมทุนได้ประมาณ 700 ล้าน', rate: 0.15, amount: 700000000 },
        { id: 'bond_rate_high4',   text: 'ดอกเบี้ยสูง (20%): ระดมทุนได้ประมาณ 1000 ล้าน', rate: 0.20, amount: 1000000000 }
    ];

    showChoiceModal(
        'กำหนดอัตราดอกเบี้ยพันธบัตร',
        'ยิ่งเสนออัตราดอกเบี้ยสูง ยิ่งดึงดูดนักลงทุนและระดมทุนได้มาก แต่รัฐบาลก็จะมีภาระดอกเบี้ยจ่ายสูงขึ้นในระยะยาว',
        bondOptions,
        (optionId) => {
            const selectedOption = bondOptions.find(opt => opt.id === optionId);
            if (!selectedOption) return;
            
            // 1. ประกาศค่าตัวแปรสำคัญก่อน
            const amountRaised = selectedOption.amount;
            const annualInterestRate = selectedOption.rate;
            const dailyInterestPayment = amountRaised * annualInterestRate / 365;
            const termInDays = 3650; // กำหนดอายุพันธบัตร 10 ปี
            state.government.bondCounter = (state.government.bondCounter || 0) + 1;
            const bondSymbol = `GOV-BOND-${state.date.year}-${state.government.bondCounter}`;

            // 2. เพิ่มงบประมาณและภาระหนี้
            state.government.budget += amountRaised;
            state.government.debtPayments.push({
                description: `ดอกเบี้ยพันธบัตร (ต้นเงิน ${amountRaised.toLocaleString()})`,
                dailyPayment: dailyInterestPayment,
                principal: amountRaised,
                daysRemaining: termInDays,
                bondSymbol: bondSymbol,
                annualInterestRate: annualInterestRate
            });

            // 3. สร้างพันธบัตรชิ้นใหม่เพื่อนำเข้าตลาดทุน
            const newBond = {
                name: `พันธบัตร ปี ${state.date.year} #${state.government.bondCounter} (${(annualInterestRate * 100).toFixed(0)}%)`,
                price: 1000.00,
                minPrice: 980.00,
                maxPrice: 1020.00,
                baseDividendYield: annualInterestRate / 4, // จ่ายปันผล (ดอกเบี้ย) เป็นรายไตรมาส
                history: Array(30).fill(1000.00)
            };
            STOCKS[bondSymbol] = newBond; // <--- จุดสำคัญที่ทำให้หุ้นไปขึ้นในตลาด

            addLogEntry(`รัฐบาลออกพันธบัตรสำเร็จ! ระดมทุนได้ ${amountRaised.toLocaleString()} ที่อัตราดอกเบี้ย ${(annualInterestRate * 100)}%`, 'success');
            addLogEntry(`'${newBond.name}' ถูกเพิ่มเข้าสู่ตลาดทุนแล้ว`, 'info');
            
            // 4. หักค่าใช้จ่ายและให้รางวัลการทำหน้าที่
            state.happiness -= duty.happinessCost;
            state.career.daysInLevel += duty.expGain;
            state.career.specialDutyUsedToday = true;
            updateUI();
        }
    );
}

// ใน main.js, ให้ลบฟังก์ชัน performSpecialDuty ของเก่าออกทั้งหมด แล้ววางโค้ดนี้แทนที่

// --- [!! เพิ่มใหม่ !!] ---
/**
 * [ฟังก์ชันใหม่] แสดง Modal ข้อเสนอนโยบายจากรัฐมนตรี
 * @param {string} ministerId - ID ของรัฐมนตรีที่เสนอ
 * @param {object} policy - Object ของนโยบายจาก MINISTER_PROPOSALS
 */
function triggerMinisterProposal(ministerId, policy) {
    const minister = MINISTER_CANDIDATES[ministerId];
    if (!minister || !policy) return;

    const modalTitle = `ข้อเสนอจาก ${minister.name}`;
    const modalDescription = `ในฐานะรัฐมนตรีว่าการ${MINISTRIES[policy.ministry].name}, ขอเสนอ "${policy.name}" เพื่อพัฒนาประเทศ: ${policy.description} (ใช้งบประมาณ ${policy.cost.toLocaleString()} และมีค่าใช้จ่ายต่อเนื่อง ${policy.upkeepCost.toLocaleString()}/วัน) ท่านนายกฯ จะอนุมัติหรือไม่?`;

    showChoiceModal(
        modalTitle,
        modalDescription,
        [
            { id: 'approve_policy', text: 'อนุมัติโครงการ' },
            { id: 'reject_policy', text: 'ปฏิเสธข้อเสนอ' }
        ],
        (choiceId) => {
            if (choiceId === 'approve_policy') {
                if (state.government.budget >= policy.cost) {
                    // หักงบประมาณ, เพิ่มนโยบาย, และใช้ Effect
                    state.government.budget -= policy.cost;
                    state.government.policies.push({ id: policy.id, daysActive: 0 });
                    policy.successEffect(state);
                    // ไม่ต้องมี Log ที่นี่เพราะใน successEffect มีอยู่แล้ว
                } else {
                    showEvent({ title: 'งบประมาณไม่เพียงพอ!', description: `รัฐบาลไม่มีงบประมาณเพียงพอที่จะอนุมัติโครงการนี้` });
                }
            } else {
                // กรณีปฏิเสธ
                addLogEntry(`คุณได้ปฏิเสธข้อเสนอโครงการ "${policy.name}"`, 'info');
                state.government.publicOpinion = Math.max(0, state.government.publicOpinion - 0.5); // ความนิยมลดลงเล็กน้อย
            }
            updateUI();
        }
    );
}
// --- [!! สิ้นสุดส่วนที่เพิ่ม !!] ---

   // [!! วางทับฟังก์ชัน performSpecialDuty เดิมทั้งหมด !!]
function performSpecialDuty() {
    if (!state.career.id || state.career.specialDutyUsedToday) return;

    const careerDuties = SPECIAL_DUTIES[state.career.id];
    if (!careerDuties) return;

    const career = CAREERS[state.career.id];
    const levelName = career.isComplex ? career.levels[state.career.level].name : career.levels[state.career.level].name;
    const duty = careerDuties[levelName];
    if (!duty) return;

    if (!duty.choices && state.happiness < duty.happinessCost) return;

    if (duty.choices) {
        if (state.corruption.bannedFromPolitics && state.career.id === 'politician') {
            showEvent({ title: "สิ้นสุดเส้นทางการเมือง", description: "คุณถูกแบนจากวงการเมือง ไม่สามารถดำเนินการใดๆ ได้อีก" });
            return;
        }

        const choices = duty.choices.filter(choice => true);
        if (choices.length === 0) {
            showEvent({ title: "ไม่มีทางเลือก", description: "ไม่มีตัวเลือกให้ดำเนินการในตอนนี้" });
            return;
        }

        showChoiceModal(
            duty.name,
            "เลือกการดำเนินการที่คุณต้องการ:",
            choices,
            (choiceId) => {
                const dutyId = duty.id;
                if (dutyId) {
                    state.dutyCounters[dutyId] = (state.dutyCounters[dutyId] || 0) + 1;
                }

                const choice = duty.choices.find(c => c.id === choiceId);
                if (!choice) return;

                const happinessCost = choice.happinessCost || duty.happinessCost || 0;
                if (state.happiness < happinessCost) {
                    showEvent({ title: "ความสุขไม่เพียงพอ!", description: `คุณต้องมีความสุขอย่างน้อย ${happinessCost} เพื่อดำเนินการนี้` });
                    if (dutyId) { state.dutyCounters[dutyId]--; }
                    return;
                }

                if (choice.isCorruption) {
                    const riskData = calculateCorruptionRisk();
                    const finalRisk = riskData.finalRisk;

                    showConfirmModal(
                        `การกระทำนี้เป็นการทุจริต! ${riskData.explanation} คุณจะยอมรับความเสี่ยงนี้หรือไม่?`,
                        () => {
                            state.happiness -= happinessCost;
                            state.career.daysInLevel += duty.expGain;
                            state.career.specialDutyUsedToday = true;

                            if (Math.random() > finalRisk) {
                                // --- สำเร็จ ---
                                if (choice.successEffect) {
                                    // ถ้ามี effect พิเศษ ให้เรียกใช้
                                    choice.successEffect(state);
                                } else {
                                    // ถ้าไม่มี ก็เพิ่มเงินตามปกติ
                                    state.cash += choice.amount;
                                    addLogEntry(`คุณทำการทุจริตสำเร็จ... ได้รับเงิน $${choice.amount.toLocaleString()}`, 'warning');
                                }
                                state.corruption.riskLevel += (choice.amount > 500000000 ? 5 : 3); // เพิ่มความเสี่ยงตามจำนวนเงิน
                            } else {
                                // --- ล้มเหลว ---
                                state.corruption.bannedFromPolitics = true;
                                state.corruption.atonementDaysLeft = 1825;
                                state.happiness = 0;
                                state.government.publicOpinion = Math.max(0, state.government.publicOpinion - 50);
                                addLogEntry('การทุจริตถูกเปิดโปง! คุณถูกแบนจากการเมือง 5 ปี ชื่อเสียงป่นปี้ทันที!', 'error');
                                window.quitJob();
                            }
                            updateUI();
                        }
                    );
                } else if (choice.isPersonalCost) {
                    if (state.cash < choice.cost) {
                        showEvent({ title: "เงินสดไม่เพียงพอ!", description: "คุณมีเงินสดส่วนตัวไม่พอที่จะดำเนินการนี้ได้" });
                        if (duty.id) { state.dutyCounters[duty.id]--; }
                        return;
                    }
                    showConfirmModal(`การดำเนินการนี้จะใช้เงินสดส่วนตัวของคุณจำนวน $${choice.cost.toLocaleString()} ยืนยันหรือไม่?`, () => {
                        state.cash -= choice.cost;
                        state.happiness -= happinessCost;
                        state.career.daysInLevel += duty.expGain;
                        state.career.specialDutyUsedToday = true;
                        const finalSuccessChance = (choice.successChance || 1.0);
                        if (Math.random() < finalSuccessChance) {
                            if (choice.successEffect) choice.successEffect(state);
                        } else {
                            if (choice.failureEffect) choice.failureEffect(state);
                        }
                        updateUI();
                    });
                } else if (choice.isBondIssuance) {
                    initiateBondIssuance(duty);
                } else if (choice.isDebtRepayment) {
                    // Logic for debt repayment
                } else {
                    const totalCost = choice.cost || 0;
                    if (state.government.budget < totalCost) {
                        showEvent({ title: "งบประมาณไม่เพียงพอ!", description: "รัฐบาลไม่มีงบประมาณเพียงพอที่จะดำเนินการนี้ได้" });
                        if (duty.id) { state.dutyCounters[duty.id]--; }
                        return;
                    }
                    state.government.budget -= totalCost;
                    state.happiness -= happinessCost;
                    state.career.daysInLevel += duty.expGain;
                    state.career.specialDutyUsedToday = true;

                    const finalSuccessChance = (choice.successChance || 1.0);

                    if (Math.random() < finalSuccessChance) {
                        if (choice.successEffect) choice.successEffect(state);
                        if (choice.upkeepCost !== undefined) {
                            if (!state.government.policies.some(p => p.id === choice.id)) {
                                state.government.policies.push({ id: choice.id, daysActive: 0 });
                            }
                        }
                    } else {
                        if (choice.failureEffect) {
                            choice.failureEffect(state);
                        } else {
                            state.government.publicOpinion -= 1;
                            addLogEntry(`การผลักดันนโยบาย "${choice.text}" ล้มเหลว`, 'error');
                        }
                    }
                    updateUI();
                }
            }
        );
    } else {
        const dutyId = duty.id;
        if (dutyId) {
            state.dutyCounters[dutyId] = (state.dutyCounters[dutyId] || 0) + 1;
        }
        state.happiness -= duty.happinessCost;
        state.career.daysInLevel += duty.expGain;
        state.career.specialDutyUsedToday = true;
        addLogEntry(`คุณทำหน้าที่พิเศษ "${duty.name}"`, 'info');
        updateUI();
    }
}

// --- [!! เพิ่มฟังก์ชันใหม่นี้เข้าไป !!] ---
/**
 * [ฟังก์ชันใหม่] ตรวจสอบว่าผู้เล่นได้รับบัฟนักการเมืองสายวิชาการหรือไม่
 * @returns {boolean} - คืนค่า true ถ้ามีคุณสมบัติครบ
 */
function hasAcademicPoliticalBuff() {
    if (state.career.id !== 'politician' || !hasDegree('Doctorate')) {
        return false;
    }
    const career = CAREERS.politician;
    const levelName = career.levels[state.career.level].name;
    const powerfulPositions = ['รัฐมนตรีช่วยว่าการกระทรวง', 'รัฐมนตรีว่าการกระทรวง', 'รองนายกรัฐมนตรี', 'นายกรัฐมนตรี'];
    
    return powerfulPositions.includes(levelName);
}

function hasDegree(degreeType) {
    // Support either a grants-level string ('Bachelors','Masters','Doctorate')
    // or an array/list of specific degree IDs (['ba_science','ba_engineering']).
    if (Array.isArray(degreeType)) {
        return degreeType.some(reqId => state.degrees.includes(reqId));
    }
    // If a single string is provided, it might be a grants-level string
    // (e.g., 'Bachelors','Masters','Doctorate') or a specific degree id
    if (typeof degreeType === 'string') {
        // If it's a known grants-level token, check by EDUCATION[].grants
        if (degreeType === 'Bachelors' || degreeType === 'Masters' || degreeType === 'Doctorate') {
            return state.degrees.some(degId => EDUCATION[degId] && EDUCATION[degId].grants === degreeType);
        }
        // Otherwise assume it's a specific degree id
        return state.degrees.includes(degreeType);
    }

    return false;
}

// --- ฟังก์ชันที่เพิ่มเข้ามา ---
function findDutyNameById(dutyId) {
    for (const careerId in SPECIAL_DUTIES) {
        const duties = SPECIAL_DUTIES[careerId];
        for (const levelName in duties) {
            if (duties[levelName].id === dutyId) {
                return duties[levelName].name;
            }
        }
    }
    return 'ภารกิจไม่ระบุชื่อ'; // Fallback text
}
// --- สิ้นสุดส่วนที่เพิ่ม ---

// Helper: format a course.requires value (string or array) into a human-readable name/list
function formatDegreeRequirement(req) {
    if (!req) return '';
    // Legacy grant-level strings: 'Bachelors', 'Masters', 'Doctorate'
    if (typeof req === 'string') {
        if (req === 'Bachelors') return 'ป.ตรี (Bachelors)';
        if (req === 'Masters') return 'ป.โท (Masters)';
        if (req === 'Doctorate') return 'ป.เอก (Doctorate)';

        // Otherwise assume it's a specific degree id
        const deg = EDUCATION[req];
        return deg ? deg.name : req;
    }

    // If it's an array of degree ids, map to their names and join
    if (Array.isArray(req)) {
        const names = req.map(id => (EDUCATION[id] ? EDUCATION[id].name : id));
        // join with ' หรือ ' for nicer Thai phrasing
        return names.join(' หรือ ');
    }

    // Fallback: stringify
    try { return String(req); } catch (e) { return '' }
}

function renderQuitJobButton() {
    quitJobContainerEl.innerHTML = '';
    if (state.career.id && !state.isEducating) {
        const quitBtn = document.createElement('button');
        quitBtn.className = 'bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-sm';
        quitBtn.textContent = 'ลาออกจากงาน';
        quitBtn.onclick = quitJob;
        quitJobContainerEl.appendChild(quitBtn);
    }
}

// [!! วางทับฟังก์ชัน renderJobMarket เดิมทั้งหมด !!]
function renderJobMarket() {
    const jobMarketEl = document.getElementById('jobMarket');
    jobMarketEl.innerHTML = ''; // เคลียร์ของเก่าออกก่อน
    if (!state.career.id) {
        for (const id in CAREERS) {
            // [!! เพิ่มบรรทัดนี้เข้าไป !!]
            // เงื่อนไขพิเศษ: ไม่ให้แสดงอาชีพองคมนตรีในตลาดงานทั่วไป
            if (id === 'privy_councillor') continue;

            const careerData = CAREERS[id];

            const btn = document.createElement('button');
            btn.className = 'bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 text-sm disabled:bg-gray-400 w-full text-left';
            btn.textContent = `${careerData.name}`;
            btn.onclick = () => takeJob(id);

            let requirementMet = true;
            let titleText = [];

            if (id === 'senator' && !state.hasReachedMaxLevel) {
                requirementMet = false;
                titleText.push('ต้องไปให้ถึงตำแหน่งสูงสุดในสายอาชีพอื่นก่อน');
            }
            
            if (careerData.entryReq.education && !hasDegree(careerData.entryReq.education)) {
                requirementMet = false;
                titleText.push(`ต้องการวุฒิ ${formatDegreeRequirement(careerData.entryReq.education)}`);
            }
            
            if (!requirementMet) {
                btn.disabled = true;
                btn.title = titleText.join(', ');
            }

            if (state.isEducating) {
                btn.disabled = true;
            }

            jobMarketEl.appendChild(btn);
        }
    } else {
        const p = document.createElement('p');
        p.className = 'text-sm text-gray-500 col-span-2';
        p.textContent = 'คุณมีงานทำอยู่แล้ว หากต้องการเปลี่ยนงานกรุณาลาออกก่อน';
        jobMarketEl.appendChild(p);
    }
}

// main.js

function generateEducationTooltipText(courseId) {


    const course = EDUCATION[courseId];
    if (!course) return '';

    let newCap = 0;
    if (course.grants === 'Bachelors') newCap = 60;
    else if (course.grants === 'Masters') newCap = 80;
    else if (course.grants === 'Doctorate') newCap = 100;

    let html = `<strong>${course.name}</strong><hr class="my-1 border-gray-500">`;

    // ส่วนทักษะที่จะได้รับ
    if (course.skillGains) {
        html += `<p class="mb-1">ทักษะที่จะได้รับ:</p><ul class="list-none p-0 mb-2">`;
        for (const skillId in course.skillGains) {
            html += `<li>- ${skillId}: <span class="text-green-400">+${course.skillGains[skillId]}</span></li>`;
        }
        html += `</ul>`;
    }

    // ส่วนปลดล็อกเพดานทักษะ
    if (newCap > 0 && course.skillGains) {
        const affectedSkills = Object.keys(course.skillGains).join(', ');
        html += `<p class="mb-1">สิทธิประโยชน์เพิ่มเติม:</p><ul class="list-none p-0">`;
        html += `<li>- ปลดล็อกเพดานทักษะ (${affectedSkills}) เป็น <span class="text-yellow-400">${newCap}</span></li>`;
        html += `</ul>`;
    }

    return html;
}

// main.js

function renderEducationActions() {
    const educationActionsEl = document.getElementById('educationActions');
    educationActionsEl.innerHTML = '';
    const canTakeAction = !state.isEducating;

    // ส่วนของ Skill Training
    const skillsToTrain = [
        { id: 'finance', cost: 100, name: 'การเงิน' }, { id: 'marketing', cost: 100, name: 'การตลาด' },
        { id: 'leadership', cost: 150, name: 'ภาวะผู้นำ' }, { id: 'programming', cost: 120, name: 'โปรแกรมมิ่ง' },
        { id: 'negotiation', cost: 120, name: 'การเจรจา' }, { id: 'research', cost: 180, name: 'การวิจัย' },
        { id: 'creativity', cost: 110, name: 'ความคิดสร้างสรรค์' }, { id: 'logic', cost: 160, name: 'ตรรกะ' },
        { id: 'mechanics', cost: 140, name: 'ช่าง/กลไก' }, { id: 'charisma', cost: 130, name: 'เสน่ห์' },
        { id: 'writing', cost: 110, name: 'การเขียน' }, { id: 'art', cost: 110, name: 'ศิลปะ' },
        { id: 'science', cost: 170, name: 'วิทยาศาสตร์' }, { id: 'cooking', cost: 90, name: 'การทำอาหาร' }
    ];

    const createTrainingButton = (skill, cost, name) => {
        const disabled = state.cash < cost || !canTakeAction || state.skills[skill] >= SKILL_CAPS[skill];
        const text = state.skills[skill] >= SKILL_CAPS[skill] ? `${name} (สูงสุด)` : `ฝึก${name} ($${cost})`;
        // --- [!! ส่วนที่แก้ไข: ลบ onclick และเพิ่ม data-* attributes !!] ---
        return `<button class="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 text-sm disabled:bg-gray-400" ${disabled ? 'disabled' : ''} data-action="train-skill" data-skill="${skill}" data-cost="${cost}">${text}</button>`;
    };
    let skillHTML = '<h3 class="text-lg font-semibold mb-2">ฝึกฝนทักษะ</h3><div class="grid grid-cols-2 gap-2">';
    skillsToTrain.forEach(skill => {
        skillHTML += createTrainingButton(skill.id, skill.cost, skill.name);
    });
    skillHTML += '</div>';
    educationActionsEl.innerHTML += skillHTML;

    // ส่วนของหลักสูตรการศึกษา
    let courseHTML = '<h3 class="text-lg font-semibold mt-4 mb-2">หลักสูตรการศึกษาที่โรงเรียนบ้านท่ายาง (ประชาสรรค์)</h3><div class="space-y-2">';
    for (const id in EDUCATION) {
        const course = EDUCATION[id];
        if (state.degrees.includes(id)) continue; 

        let isEligible = true;
        if(course.requires && !hasDegree(course.requires)) {
           isEligible = false;
        }

        const disabled = !canTakeAction || !isEligible;
        
        // --- [!! ส่วนที่แก้ไข: ลบ onclick และเพิ่ม data-* attributes !!] ---
        courseHTML += `
            <div class="tooltip-container">
                <button class="bg-purple-600 text-white px-3 py-1 rounded hover:bg-purple-700 text-sm disabled:bg-gray-400 w-full text-left" ${disabled ? 'disabled' : ''} data-action="start-education" data-course-id="${id}">
                    ${course.name} <span class="text-xs">($${course.cost.toLocaleString()}, ${course.duration} วัน) ${!isEligible ? `(ต้องการวุฒิ ${formatDegreeRequirement(course.requires)})` : ''}</span>
                </button>
                <span class="tooltip-text">${generateEducationTooltipText(id)}</span>
            </div>
        `;
    }
    courseHTML += '</div>';
    educationActionsEl.innerHTML += courseHTML;
}

function renderNextPromotion() {
   if (!state.career.id || state.career.id === 'retired_judge') {
        nextPromotionContainerEl.innerHTML = '<p class="text-sm text-gray-500">เลือกสายอาชีพเพื่อดูเส้นทางการเติบโต</p>';
        return;
    }

    const career = CAREERS[state.career.id];
    
    const renderRequirements = (level) => {
        let reqHtml = '<ul class="list-disc list-inside text-sm space-y-1">';
        let hasReq = false;

        if (level.exp) {
            hasReq = true;
            const isMet = state.career.daysInLevel >= level.exp;
            reqHtml += `<li class="${isMet ? 'text-green-500' : 'text-red-500'}">${isMet ? '✓' : '✗'} ประสบการณ์: ${state.career.daysInLevel}/${level.exp} วัน</li>`;
        }

        if (level.req) {
            for (const reqKey in level.req) {
                hasReq = true;
                const reqValue = level.req[reqKey];
                let isMet = false;
                let currentStatus = '';

                if (reqKey === 'education') {
                    isMet = hasDegree(reqValue);
                    currentStatus = `ต้องการวุฒิ ${reqValue}`;
                } else if (reqKey === 'duty') {
                    const dutyReq = reqValue; // reqValue is the duty object
                    const currentCount = state.dutyCounters[dutyReq.id] || 0;
                    isMet = currentCount >= dutyReq.count;
                    // --- ส่วนที่แก้ไข ---
                    const dutyName = findDutyNameById(dutyReq.id); // ค้นหาชื่อจาก ID
                    currentStatus = `ทำหน้าที่ '${dutyName}': ${currentCount}/${dutyReq.count} ครั้ง`;
                    // --- สิ้นสุดส่วนที่แก้ไข ---
                } 
                else if (reqKey === 'cash') {
                    isMet = state.cash >= reqValue;
                    currentStatus = `เงินสด: $${Math.floor(state.cash).toLocaleString()}/$${reqValue.toLocaleString()}`;
                } else {
                    const currentSkill = state.skills[reqKey] || 0;
                    isMet = currentSkill >= reqValue;
                    currentStatus = `ทักษะ ${reqKey}: ${currentSkill}/${reqValue}`;
                }
                reqHtml += `<li class="${isMet ? 'text-green-500' : 'text-red-500'}">${isMet ? '✓' : '✗'} ${currentStatus}</li>`;
            }
        }
        
        if (!hasReq) {
            reqHtml += '<li>ไม่มีเงื่อนไขเพิ่มเติม</li>';
        }
        reqHtml += '</ul>';
        return reqHtml;
    };

    if (career.isComplex) {
        const currentLevelId = state.career.level;
        const currentLevelData = career.levels[currentLevelId];
        
        if (!currentLevelData.next || currentLevelData.next.length === 0) {
             nextPromotionContainerEl.innerHTML = '<p class="font-semibold text-green-600">ยินดีด้วย! คุณอยู่ในตำแหน่งสูงสุดแล้ว</p>';
             return;
        }

        let html = `<h4 class="font-bold text-md mb-2">เงื่อนไขเลื่อนตำแหน่งถัดไป</h4>`;
        currentLevelData.next.forEach(nextLevelId => {
            const nextLevel = career.levels[nextLevelId];
            if (!nextLevel) return;

            html += `<div class="p-2 border rounded mt-2 bg-gray-50"><p class="font-semibold text-sm">${nextLevel.name}</p>`;
            html += renderRequirements(nextLevel);
            html += '</div>';
        });
        nextPromotionContainerEl.innerHTML = html;

    } else {
        const nextLevelIndex = state.career.level + 1;
        if (nextLevelIndex >= career.levels.length) {
            nextPromotionContainerEl.innerHTML = '<p class="font-semibold text-green-600">ยินดีด้วย! คุณอยู่ในตำแหน่งสูงสุดแล้ว</p>';
            return;
        }
        const nextLevel = career.levels[nextLevelIndex];
        let html = `<h4 class="font-bold text-md mb-2">เงื่อนไขเลื่อนตำแหน่ง (${nextLevel.name})</h4>`;
        html += renderRequirements(nextLevel);
        nextPromotionContainerEl.innerHTML = html;
    }
}

// main.js -> ค้นหาฟังก์ชัน renderStocks เดิมแล้ววางโค้ดนี้ทับทั้งหมด

function renderStocks() {
    // ถ้ายังไม่มีการสร้าง UI ให้สร้างขึ้นมา
    if (stockMarketEl.innerHTML.trim() === '') {
        setupStocksUI();
    }
    // อัปเดตข้อมูลล่าสุด
    updateStocksUI();
}
    
window.requestPersonalLoan = () => {
    const amountInput = document.getElementById('loanAmountInput');
    const amount = parseInt(amountInput.value);

    if (isNaN(amount) || amount <= 0) {
        showEvent({ title: "ผิดพลาด", description: "กรุณาใส่จำนวนเงินที่ถูกต้อง" });
        return;
    }
    
    // --- [!! แก้ไข !!] ---
    // ใช้ดอกเบี้ยจาก state.economy แทนค่าคงที่
    const interestRate = state.economy.personalLoanRate; 
    const termInDays = 365;
    const dailyPayment = (amount * (1 + interestRate)) / termInDays;
    // --- [!! สิ้นสุดการแก้ไข !!] ---

    state.cash += amount;
    state.loans.push({ 
        id: Date.now(), 
        name: `สินเชื่อส่วนบุคคล #${state.loans.length + 1}`, 
        principal: amount, 
        interestRate: interestRate, 
        dailyPayment: dailyPayment, 
        daysRemaining: termInDays 
    });

    showEvent({ title: "อนุมัติสินเชื่อ!", description: `คุณได้รับเงินกู้จำนวน $${amount.toLocaleString()} ดอกเบี้ย ${(interestRate * 100).toFixed(0)}% และจะเริ่มผ่อนชำระวันละ $${dailyPayment.toFixed(2)}`});
    amountInput.value = '';
    updateUI();
};

window.quitJob = () => {
    if (!state.career.id) return;

    const career = CAREERS[state.career.id];
    const level = career.isComplex ? career.levels[state.career.level] : career.levels[state.career.level];

    // --- [!! ส่วนที่เพิ่มเข้ามา: ตรวจสอบเงื่อนไขรับบำนาญ !!] ---
    if (level.isPensionable) {
        const pensionAmount = level.salary * 0.40;
        state.pension = { isActive: true, dailyAmount: pensionAmount };
        
        // ตั้งค่าสถานะพิเศษเป็น "เกษียณ"
        state.career.id = 'retired_judge';
        state.career.customStatus = 'ข้าราชการฝ่ายตุลาการเกษียณ';
        
        addLogEntry(`คุณได้เกษียณจากตำแหน่ง และจะได้รับเงินบำนาญวันละ $${pensionAmount.toLocaleString()}`, 'success');
        updateUI();
        return; // ออกจากฟังก์ชันทันที ไม่ต้องทำ Logic การลาออกปกติ
    }
    // --- [!! สิ้นสุดส่วนที่เพิ่ม !!] ---

    // Logic การลาออกปกติ
    state.career.id = null;
    state.career.level = 0;
    state.career.daysInLevel = 0;
    state.happiness = Math.max(0, state.happiness - 5);
    showEvent({ title: 'ลาออกจากงาน', description: 'คุณได้ตัดสินใจลาออกจากงานเพื่อมองหาโอกาสใหม่ๆ'});
    updateUI();
};

function startEducation(courseId) {
    const course = EDUCATION[courseId];
    if (!course || state.isEducating) return;

    if (state.cash >= course.cost) {
        if (course.grants !== 'Masters' && course.grants !== 'Doctorate' && state.career.id) {
            quitJob();
        }
        state.cash -= course.cost;
        state.isEducating = { courseId: courseId, daysRemaining: course.duration };
        addLogEntry(`ลงทะเบียนเรียนหลักสูตร "${course.name}" สำเร็จ`, 'success');
        updateUI();

    } else {
        const tuitionShortage = course.cost - state.cash;
        const loanName = `หนี้ กยศ. (${course.name})`;
        
        showConfirmModal(
            `คุณมีเงินไม่พอสำหรับค่าเล่าเรียน (ขาดอีก $${tuitionShortage.toLocaleString()}) คุณต้องการกู้ยืมเงินเพื่อการศึกษาหรือไม่? (สำหรับ ป.ตรี จะมีการรวมค่าครองชีพระดับประหยัดเข้าไปในวงเงินกู้ด้วย)`,
            () => {
                if (course.grants !== 'Masters' && course.grants !== 'Doctorate' && state.career.id) {
                    quitJob();
                }

                let totalLoanAmount = tuitionShortage;
                let loanLogMessage; 

                state.currentLifestyleId = 'modest';
                const livingExpensesCost = LIFESTYLE_LEVELS['modest'].dailyCost * course.duration;
                totalLoanAmount += livingExpensesCost;
                state.isLivingOnLoan = true;
                console.log('[startEducation] ตั้งค่า isLivingOnLoan เป็น:', state.isLivingOnLoan);
                
                loanLogMessage = `คุณได้รับอนุมัติสินเชื่อเพื่อการศึกษา (รวมค่าครองชีพ $${livingExpensesCost.toLocaleString()}) และถูกปรับระดับการใช้ชีวิตเป็น 'ประหยัด'`;

                const interestRate = 0.03;
                const termInYears = 10;
                const termInDays = 365 * termInYears;
                const dailyPayment = (totalLoanAmount * (1 + (interestRate * termInYears))) / termInDays;
                
                state.loans.push({ 
                    id: Date.now(), 
                    name: loanName, 
                    type: 'student',
                    principal: totalLoanAmount, 
                    interestRate: interestRate, 
                    dailyPayment: dailyPayment, 
                    daysRemaining: termInDays 
                });

                state.cash = 0;
                state.isEducating = { courseId: courseId, daysRemaining: course.duration };
                
                addLogEntry(loanLogMessage, 'success');
                updateUI();
            }
        );
    }
};

function trainSkill(skill, cost) { 
    if (state.cash >= cost && state.skills[skill] < SKILL_CAPS[skill]) { 
        state.cash -= cost; 
        state.skills[skill]++; 
        updateUI(); 
    } 
};

// --- SAVE/LOAD FUNCTIONS ---
function saveGame() {
    try {
        localStorage.setItem('riseOfCapitalSave', JSON.stringify(state));
        addLogEntry('เกมถูกบันทึกเรียบร้อยแล้ว!', 'success');
    } catch (error) {
        console.error("เกิดข้อผิดพลาดในการบันทึกเกม:", error);
        addLogEntry('ไม่สามารถบันทึกเกมได้', 'error');
    }
}

function loadGame() {
    const savedData = localStorage.getItem('riseOfCapitalSave');
    if (savedData) {
        try {
            const loadedState = JSON.parse(savedData);
            // ตรวจสอบและเพิ่มค่าเริ่มต้นสำหรับตัวแปรใหม่ที่อาจไม่มีในเซฟเก่า
            if (loadedState.annualIncome === undefined) loadedState.annualIncome = 0;
            if (loadedState.government.deputyPms === undefined) loadedState.deputyPms = [null, null, null, null];
            if (loadedState.government.dailyDeputyPmCandidates === undefined) loadedState.dailyDeputyPmCandidates = [];
            if (loadedState.corruption === undefined) loadedState.corruption = { riskLevel: 0, bannedFromPolitics: false, atonementDaysLeft: 0, reputationPoints: 0, hasFoundedCharity: false };
            if (loadedState.pension === undefined) loadedState.pension = { isActive: false, dailyAmount: 0 };
            
            Object.assign(state, loadedState);
            addLogEntry('โหลดข้อมูลเกมล่าสุดสำเร็จ! (ไฟล์เซฟถูกอัปเดตแล้ว)', 'info');
        } catch (error) {
            console.error("เกิดข้อผิดพลาดในการโหลดเกม:", error);
            addLogEntry('ไม่สามารถโหลดข้อมูลที่บันทึกไว้ได้ อาจเกิดจากไฟล์เสียหาย', 'error');
            localStorage.removeItem('riseOfCapitalSave');
        }
    } else {
        addLogEntry('ไม่พบข้อมูลที่บันทึกไว้', 'error');
    }
}

function renderActivePolicies() {
    const policiesContainer = document.getElementById('activePoliciesSummary');
    const policiesListEl = document.getElementById('policiesListInCareerTab');
    const allChoices = Object.values(POLITICIAN_DUTIES).flatMap(duty => duty.choices || []);

    if (state.government.policies.length === 0) {
        policiesContainer.classList.add('hidden');
        return;
    }

    policiesContainer.classList.remove('hidden');
    policiesListEl.innerHTML = ''; 

    state.government.policies.forEach(policy => {
        const policyData = allChoices.find(c => c.id === policy.id);
        if (policyData) {
            const div = document.createElement('div');
            div.className = 'flex justify-between items-center bg-white p-2 rounded';
            div.innerHTML = `
                <span class="font-semibold">${policyData.name}</span>
                <span class="text-xs text-blue-600">($${(policyData.upkeepCost || 0).toLocaleString()}/วัน)</span>
            `;
            policiesListEl.appendChild(div);
        }
    });
}


 
/**
 * [ฟังก์ชันใหม่] แสดงข้อมูลสรุปการคลังในหน้าอาชีพ (รวมรายละเอียด GDP และรายการนโยบายที่บังคับใช้)
 */
    /**
 * [ฟังก์ชันใหม่] แสดงข้อมูลสรุปการคลังในหน้าอาชีพ (รวมรายละเอียด GDP และรายการนโยบายที่บังคับใช้)
 */
// ไฟล์: main.js
// วางทับฟังก์ชันเดิมทั้งหมด

function renderGovernmentFinanceSummary() {
    const summaryEl = document.getElementById('governmentFinanceSummary');
    if (!summaryEl) return;
    
    // [!! จุดสำคัญ !!] รวมข้อมูลนโยบายจากทุกแหล่ง
    const allPolicies = getAllPolicies();

    if (state.career.id !== 'politician' && state.career.id !== 'senator') {
        summaryEl.classList.add('hidden'); 
        return; 
    }
    
    summaryEl.classList.remove('hidden'); 

    // (ส่วนคำนวณเหมือนเดิม)
    const dailyRevenue = (state.government.gdp * state.government.nationalTaxRate) / 365;
    const debtPayment = (state.government.debtPayments || []).reduce((sum, debt) => sum + (parseFloat(debt.dailyPayment) || 0), 0);
    let policyUpkeep = 0;
    state.government.policies.forEach(policy => {
        const policyData = allPolicies.find(c => c.id === policy.id);
        if (policyData && policyData.upkeepCost > 0) {
            policyUpkeep += policyData.upkeepCost;
        }
    });
    const totalExpenses = debtPayment + policyUpkeep;
    const netBalance = dailyRevenue - totalExpenses;
    let baseGrowthRate = 0.0005; 
    let economyCycleModifier = 0;
    if (state.economy.cycle === 'boom') economyCycleModifier = 0.0008;
    else if (state.economy.cycle === 'recession') economyCycleModifier = -0.0006;
    const totalDailyGrowthRate = baseGrowthRate + economyCycleModifier + state.government.gdpGrowthModifier;
    const totalDailyGrowthPercent = (totalDailyGrowthRate * 100).toFixed(4);
    const gdpGrowthColor = totalDailyGrowthRate >= 0 ? 'text-green-700' : 'text-red-700';
    const totalDebt = (state.government.debtPayments || []).reduce((sum, debt) => sum + (parseFloat(debt.principal) || 0), 0);

    // (ส่วนอัปเดต UI เหมือนเดิม)
    const revEl = document.getElementById('govSummaryRevenue');
    const expEl = document.getElementById('govSummaryExpenses');
    const debtEl = document.getElementById('govSummaryDebt');
    if (revEl) {
        if (window.__FORMAT && window.__FORMAT.formatCurrency) revEl.textContent = `+${window.__FORMAT.formatCurrency(dailyRevenue)}`;
        else revEl.textContent = `+$${Math.floor(dailyRevenue).toLocaleString()}`;
    }
    if (expEl) {
        if (window.__FORMAT && window.__FORMAT.formatCurrency) expEl.textContent = `-${window.__FORMAT.formatCurrency(totalExpenses)}`;
        else expEl.textContent = `-$${Math.floor(totalExpenses).toLocaleString()}`;
    }
    if (debtEl) {
        if (window.__FORMAT && window.__FORMAT.formatCurrency) debtEl.textContent = window.__FORMAT.formatCurrency(totalDebt);
        else debtEl.textContent = `$${Math.floor(totalDebt).toLocaleString()}`;
    }
    document.getElementById('govSummaryTaxRate').textContent = `${(state.government.nationalTaxRate * 100).toFixed(0)}%`;
    const summaryNetEl = document.getElementById('govSummaryNet');
    if (summaryNetEl) {
        if (window.__FORMAT && window.__FORMAT.formatCurrency) summaryNetEl.textContent = `${netBalance >= 0 ? '+' : ''}${window.__FORMAT.formatCurrency(netBalance)}`;
        else summaryNetEl.textContent = `${netBalance >= 0 ? '+' : ''}$${Math.floor(netBalance).toLocaleString()}`;
    }
    summaryNetEl.className = `font-semibold block text-lg ${netBalance >= 0 ? 'text-green-700' : 'text-red-700'}`;
    const gdpEl = document.getElementById('govSummaryGdp');
    if (gdpEl) {
        if (window.__FORMAT && window.__FORMAT.formatNumber) {
            // include currency symbol in legacy GDP summary for consistency
            gdpEl.textContent = window.__FORMAT.formatCurrency(state.government.gdp, { config: { currencySymbol: '$' }, short: true });
        } else {
            gdpEl.textContent = `$${Math.floor(state.government.gdp).toLocaleString()}`;
        }
    }
    const gdpGrowthEl = document.getElementById('govSummaryGdpGrowth');
    gdpGrowthEl.textContent = `${totalDailyGrowthPercent}%`;
    gdpGrowthEl.className = `font-bold text-sm ${gdpGrowthColor}`;
    document.getElementById('govSummaryOpinion').textContent = `${state.government.publicOpinion.toFixed(1)}%`;
    document.getElementById('govSummaryElectionDays').textContent = `${state.government.daysUntilElection.toLocaleString()} วัน`;
    
    const policiesContainer = document.getElementById('activePoliciesInSummary');
    let policiesHtml = '';

    if (state.government.policies.length > 0) {
        policiesHtml += '<h4 class="font-semibold text-base mt-2 mb-2 border-t pt-2 border-yellow-300">นโยบายที่บังคับใช้:</h4>';
        policiesHtml += '<div class="space-y-2">';

        state.government.policies.forEach(policy => {
            const policyData = allPolicies.find(c => c.id === policy.id);
            if (policyData) {
                const upkeepCost = (policyData.upkeepCost || 0);
                const upkeepText = upkeepCost > 0 
                    ? `<span class="text-red-600">(-$${upkeepCost.toLocaleString()}/วัน)</span>` 
                    : '<span class="text-green-600">(ไม่มีค่าใช้จ่าย)</span>';
                
                const gdpModifier = policyData.gdpGrowthModifier || 0;
                const gdpText = `${gdpModifier >= 0 ? '+' : ''}${(gdpModifier * 365 * 100).toFixed(4)}% ต่อปี`;

                policiesHtml += `
                    <div class="flex justify-between items-center bg-yellow-100 p-2 rounded border border-yellow-200 shadow-sm">
                        <div class="text-sm">
                            <p class="font-medium">${policyData.text || policyData.name}</p>
                            <p class="text-xs text-gray-700">${upkeepText} | ผลต่อ GDP: ${gdpText}</p>
                        </div>
                        <button class="bg-red-500 text-white px-2 py-1 text-xs rounded hover:bg-red-600 transition duration-150" 
                            onclick="cancelPolicy('${policy.id}')">
                            ยกเลิก
                        </button>
                    </div>
                `;
            }
        });
        policiesHtml += '</div>';
    } else {
         policiesHtml = '<p class="text-sm italic text-gray-500 mt-2 border-t pt-2 border-yellow-300">รัฐบาลยังไม่มีนโยบายที่บังคับใช้</p>';
    }

    policiesContainer.innerHTML = policiesHtml;
}
/**
 * แสดง Modal งบประมาณของรัฐบาล (Budget Modal)
 * ใช้สำหรับแสดงรายรับ/รายจ่าย/นโยบาย/หนี้สิน อย่างละเอียด
 */
/**
 * แสดง Modal งบประมาณของรัฐบาล (Budget Modal)
 * ใช้สำหรับแสดงรายรับ/รายจ่าย/นโยบาย/หนี้สิน อย่างละเอียด
 */
function showBudgetModal() {
    const budgetModalEl = document.getElementById('budgetModal');
    
    // [!! จุดสำคัญ !!] รวมข้อมูลนโยบายจากทุกแหล่ง
    const allPolicies = getAllPolicies(); // <--- แก้ไขบรรทัดนี้

    // (ส่วนคำนวณเหมือนเดิม)
    const dailyRevenue = (state.government.gdp * state.government.nationalTaxRate) / 365;
    const debtPayment = (state.government.debtPayments || []).reduce((sum, debt) => sum + (parseFloat(debt.dailyPayment) || 0), 0);
    let policyUpkeep = 0;
    state.government.policies.forEach(policy => {
        const policyData = allPolicies.find(c => c.id === policy.id);
        if (policyData && policyData.upkeepCost > 0) {
            policyUpkeep += policyData.upkeepCost;
        }
    });
    const totalExpenses = debtPayment + policyUpkeep;
    const netBalance = dailyRevenue - totalExpenses;
    let baseGrowthRate = 0.0005;
    let economyCycleModifier = 0;
    if (state.economy.cycle === 'boom') economyCycleModifier = 0.0008;
    else if (state.economy.cycle === 'recession') economyCycleModifier = -0.0006;
    const totalDailyGrowthRate = baseGrowthRate + economyCycleModifier + state.government.gdpGrowthModifier;
    const totalDailyGrowthPercent = (totalDailyGrowthRate * 100).toFixed(4);

    // (ส่วนอัปเดต UI เหมือนเดิม)
    document.getElementById('gdpGrowthPercentage').textContent = `${totalDailyGrowthPercent}%`;
    const budgetRevenueEl = document.getElementById('budgetRevenue');
    const budgetExpensesEl = document.getElementById('budgetExpenses');
    if (budgetRevenueEl) {
        if (window.__FORMAT && window.__FORMAT.formatCurrency) budgetRevenueEl.textContent = window.__FORMAT.formatCurrency(dailyRevenue);
        else budgetRevenueEl.textContent = `$${Math.floor(dailyRevenue).toLocaleString()}`;
    }
    if (budgetExpensesEl) {
        if (window.__FORMAT && window.__FORMAT.formatCurrency) budgetExpensesEl.textContent = window.__FORMAT.formatCurrency(totalExpenses);
        else budgetExpensesEl.textContent = `$${Math.floor(totalExpenses).toLocaleString()}`;
    }
    const budgetNetEl = document.getElementById('budgetNet');
    if (budgetNetEl) {
        if (window.__FORMAT && window.__FORMAT.formatCurrency) budgetNetEl.textContent = `${netBalance >= 0 ? '+' : ''}${window.__FORMAT.formatCurrency(netBalance)}`;
        else budgetNetEl.textContent = `${netBalance >= 0 ? '+' : ''}$${Math.floor(netBalance).toLocaleString()}`;
    }
    budgetNetEl.parentElement.className = `p-3 rounded-lg ${netBalance >= 0 ? 'bg-green-100' : 'bg-red-100'}`;
    budgetNetEl.className = `text-lg font-semibold ${netBalance >= 0 ? 'text-green-700' : 'text-red-700'}`;

    // (ส่วนแสดงรายการนโยบายและหนี้สิน)
    const expenseDetailsEl = document.getElementById('budgetExpenseDetails');
    expenseDetailsEl.innerHTML = '<div><h4 class="font-semibold text-sm">ค่าใช้จ่ายนโยบาย:</h4></div>';
    if (state.government.policies.length > 0) {
        state.government.policies.forEach(policy => {
            const policyData = allPolicies.find(c => c.id === policy.id);
            if (policyData && policyData.upkeepCost > 0) {
                // [!! จุดสำคัญ !!] ใช้ .text || .name เพื่อแสดงชื่อได้ถูกต้อง
                expenseDetailsEl.innerHTML += `<div class="text-xs flex justify-between"><span>- ${policyData.text || policyData.name}</span> <span class="text-red-400">($${policyData.upkeepCost.toLocaleString()})</span></div>`;
            }
        });
    } else {
        expenseDetailsEl.innerHTML += '<p class="text-xs text-gray-500">- ไม่มี -</p>';
    }

    expenseDetailsEl.innerHTML += '<div class="mt-2"><h4 class="font-semibold text-sm">ดอกเบี้ยหนี้สาธารณะ:</h4></div>';
    if (state.government.debtPayments.length > 0) {
        state.government.debtPayments.forEach(debt => {
            expenseDetailsEl.innerHTML += `<div class="text-xs flex justify-between"><span>- ${debt.description}</span> <span class="text-red-400">(${(parseFloat(debt.dailyPayment) || 0).toFixed(2)})</span></div>`;
        });
    } else {
        expenseDetailsEl.innerHTML += '<p class="text-xs text-gray-500">- ไม่มี -</p>';
    }

    budgetModalEl.classList.remove('opacity-0', 'pointer-events-none');
}

/** ซ่อนหน้าต่างภาพรวมงบประมาณ */
function hideBudgetModal() {
    budgetModalEl.classList.add('opacity-0', 'pointer-events-none');
}

/** เริ่มกระบวนการยกเลิกนโยบาย (ตรวจสอบตำแหน่งและสุ่ม) */
function initiatePolicyCancellation(policyId) {
    const policyData = Object.values(POLITICIAN_DUTIES)
        .flatMap(duty => duty.choices || [])
        .find(c => c.id === policyId);
    if (!policyData) return;

    const career = CAREERS[state.career.id];
    const levelName = career.isComplex ? career.levels[state.career.level].name : career.levels[state.career.level].name;

    // ตรวจสอบเงื่อนไขพิเศษ: ประธานสภา
    if (levelName === 'ประธานสภาผู้แทนราษฎร') {
        showConfirmModal(`ในฐานะประธานสภา คุณสามารถยกเลิกนโยบาย "${policyData.text}" ได้ทันที ยืนยันหรือไม่?`, () => {
            cancelPolicy(policyId, policyData.text);
        });
        return;
    }

    // สำหรับตำแหน่งอื่นๆ (ต้องโหวต/สุ่ม)
    showConfirmModal(`คุณต้องการเสนอยกเลิกนโยบาย "${policyData.text}" หรือไม่? การลงมติในสภามีโอกาสล้มเหลว ซึ่งจะส่งผลเสียต่อความนิยมของรัฐบาล`, () => {
        const successChance = 0.5 + ((state.skills.charisma + state.skills.negotiation) / 250); // โอกาสสำเร็จ 50% - 90%
        
        if (Math.random() < successChance) {
            // สำเร็จ
            addLogEntry('มติในสภาผ่าน! การยกเลิกนโยบายสำเร็จ', 'success');
            cancelPolicy(policyId, policyData.text);
        } else {
            // ล้มเหลว
            state.government.publicOpinion = Math.max(0, state.government.publicOpinion - 3);
            addLogEntry('มติในสภาไม่ผ่าน! การยกเลิกนโยบายล้มเหลวและความนิยมของรัฐบาลลดลง', 'error');
            hideBudgetModal(); // ซ่อนหน้าต่างเพื่อให้เห็น Log
            updateUI();
        }
    });
}

/** ฟังก์ชันยกเลิกนโยบายจริงๆ (ลบออกจาก state) */

// --- MODAL FUNCTIONS & UTILITIES ---
// ... (ฟังก์ชัน show/hide modal, addLogEntry, etc.) ...


// --- INITIALIZE GAME ---
function init() {
    for (const s in STOCKS) {
         STOCKS[s].history = Array(30).fill(STOCKS[s].price);
         STOCKS[s].currentDividendYield = STOCKS[s].baseDividendYield;
    }

    nextDayBtn.addEventListener('click', nextDay);
    const summaryEl = document.getElementById('governmentFinanceSummary'); // ดึง Element มาเก็บไว้ก่อน
    tabs.forEach(tab => { 
        tab.addEventListener('click', () => { 
            // โค้ดเดิมสำหรับสลับแท็บหลัก
            tabs.forEach(t => t.classList.remove('active')); 
            tabContents.forEach(c => c.classList.add('hidden')); 
            tab.classList.add('active'); 
            document.getElementById(tab.dataset.tab + 'Tab').classList.remove('hidden'); 
            const activeTab = document.getElementById(tab.dataset.tab + 'Tab');
            activeTab.classList.remove('hidden'); 

            // --- [!! เพิ่ม Logic ส่วนนี้เข้าไป !!] ---
            if (tab.dataset.tab === 'investments') {
                // ถ้ากดแท็บตลาดทุน และยังไม่มีเนื้อหา ให้สร้าง UI ขึ้นมา
                if (stockMarketEl.innerHTML === '') {
                    setupStocksUI();
                }
            }
            // --- [!! สิ้นสุดส่วนที่เพิ่ม !!] ---

            // --- [!! เพิ่ม Logic ส่วนนี้เข้าไป !!] ---
            const isPolitician = state.career.id === 'politician' || state.career.id === 'senator';
            // ถ้าเป็นนักการเมือง และกำลังเปิดแท็บ "อาชีพ" ให้แสดงสรุปการคลัง
            if (tab.dataset.tab === 'career' && isPolitician) {
                summaryEl.classList.remove('hidden');
            } else {
                // กรณีอื่นๆ ทั้งหมด ให้ซ่อนไว้
                summaryEl.classList.add('hidden');
            }
            // --- [!! สิ้นสุดส่วนที่เพิ่ม !!] ---
        }); 
    });
    
    restartBtn.addEventListener('click', () => { showConfirmModal('คุณแน่ใจหรือไม่ว่าต้องการเริ่มเกมใหม่? ข้อมูลที่ยังไม่บันทึกจะหายไป', () => location.reload()); });
    restartGameBtn.addEventListener('click', () => location.reload());
    closePromotionBtn.addEventListener('click', hidePromotionModal);
    confirmYesBtn.addEventListener('click', () => { if (confirmCallback) confirmCallback(); hideConfirmModal(); });
    confirmNoBtn.addEventListener('click', hideConfirmModal);
    closeChoiceBtn.addEventListener('click', hideChoiceModal);
    closeBudgetBtn.addEventListener('click', hideBudgetModal);

    // ********** [!! เพิ่มโค้ดนี้ !!] **********
    const managePolicyBtn = document.getElementById('managePolicyBtn'); // ต้องมี ID นี้ใน HTML
    if (managePolicyBtn) {
        managePolicyBtn.addEventListener('click', showBudgetModal);
    }
    // ********** [!! สิ้นสุดโค้ด !!] **********

    saveBtn.addEventListener('click', saveGame);
    loadBtn.addEventListener('click', () => {
        showConfirmModal('คุณต้องการโหลดเกมที่บันทึกไว้ใช่หรือไม่? ข้อมูลปัจจุบันจะถูกเขียนทับ', () => {
            loadGame();
            updateUI();
        });
    });

    // --- [!! โค้ดใหม่: Event Delegation !!] ---
    
    // 1. Listener สำหรับตลาดหุ้น
    stockMarketEl.addEventListener('click', (event) => {
        const target = event.target;
        const action = target.dataset.action;
        const symbol = target.dataset.symbol;

        if (!action || !symbol) return;

        if (action === 'buy-stock') {
            buyStock(symbol);
        } else if (action === 'sell-stock') {
            sellStock(symbol);
        }
    });

    // 2. Listener สำหรับหน้าการศึกษา
    const educationActionsEl = document.getElementById('educationActions');
    educationActionsEl.addEventListener('click', (event) => {
        const target = event.target;
        const action = target.dataset.action;

        if (!action) return;

        if (action === 'train-skill') {
            const skill = target.dataset.skill;
            const cost = parseInt(target.dataset.cost);
            trainSkill(skill, cost);
        } else if (action === 'start-education') {
            const courseId = target.dataset.courseId;
            startEducation(courseId);
        }
    });

    // --- [!! สิ้นสุดโค้ดใหม่ !!] ---

    document.getElementById('devModeBtn').addEventListener('click', window.toggleDevMode);
         // Populate Dev Panel Selectors
    const skillSelect = document.getElementById('devSkillSelect');
    for (const skillId in SKILL_CAPS) {
        const option = document.createElement('option');
        option.value = skillId;
        option.textContent = skillId.charAt(0).toUpperCase() + skillId.slice(1);
        skillSelect.appendChild(option);
    }

    const educationSelect = document.getElementById('devEducationSelect');
    for (const degreeId in EDUCATION) {
        const option = document.createElement('option');
        option.value = degreeId;
        option.textContent = EDUCATION[degreeId].name;
        educationSelect.appendChild(option);
    }
    // --- สิ้นสุดส่วนที่เพิ่ม ---
    updateUI();
}

        function hideConfirmModal() {
            confirmModalEl.classList.add('opacity-0', 'pointer-events-none');
            confirmCallback = null;
        }
        function hideChoiceModal() {
            choiceModalEl.classList.add('opacity-0', 'pointer-events-none');
            choiceCallback = null;
        }



/**
 * UI Rendering Functions Zone
 */

// main.js -> วางในโซน UI Rendering Functions

/**
 * [ฟังก์ชันใหม่] อัปเดต UI ส่วนพนักงานอย่างมีประสิทธิภาพ
 * @param {object} business - Object ของธุรกิจที่เลือก
 * @param {boolean} forceRedraw - ถ้าเป็น true จะวาดรายชื่อใหม่ทั้งหมด (ใช้ตอนจ้าง/ไล่ออก)
 */
function updateBusinessEmployeesUI(business, forceRedraw = false) {
    const employeeCountEl = document.getElementById(`businessEmployeeCount-${business.id}`);
    const employeesEl = document.getElementById(`businessEmployees-${business.id}`);

    if (!employeeCountEl || !employeesEl) return;

    // 1. อัปเดตแค่ตัวเลขจำนวนพนักงาน (ทำงานเร็วมาก)
    employeeCountEl.textContent = business.employees.length;

    // 2. ถ้ามีการสั่งให้วาดใหม่ (forceRedraw) หรือยังไม่มีรายชื่ออยู่เลย ถึงจะวาดใหม่
    if (forceRedraw || employeesEl.innerHTML === '') {
        if (business.employees.length === 0) {
            employeesEl.innerHTML = '<p class="text-gray-500">ยังไม่มีพนักงาน</p>';
        } else {
            employeesEl.innerHTML = '';
            business.employees.forEach(emp => {
                const empData = EMPLOYEES[emp.type];
                employeesEl.innerHTML += `
                    <div class="flex justify-between items-center">
                        <span>- ${empData.name}</span>
                        <button class="bg-red-500 text-white px-2 py-0.5 text-xs rounded hover:bg-red-600" onclick="fireEmployee(${business.id}, ${emp.id})">
                            ไล่ออก
                        </button>
                    </div>`;
            });
        }
    }
}
function setupStocksUI() {
    stockMarketEl.innerHTML = ''; // เคลียร์ของเก่าทิ้งแค่ครั้งเดียว
    const bondRemainingDaysMap = state.government.debtPayments.reduce((map, debt) => {
        if (debt.bondSymbol) {
            map[debt.bondSymbol] = debt.daysRemaining;
        }
        return map;
    }, {});

    const allStocks = { ...STOCKS };
    state.businesses.forEach(b => {
        if (b.isPublic) {
            allStocks[`BIZ-${b.id}`] = {
                name: `${b.name} (คุณ)`, price: b.sharePrice,
                currentDividendYield: b.dividendYield, history: b.priceHistory,
                isPlayerBiz: true, bizId: b.id,
                minPrice: Math.min(...b.priceHistory), maxPrice: Math.max(...b.priceHistory),
            };
        }
    });

    for (const symbol in allStocks) {
        const stock = allStocks[symbol];
    // Ensure every stock has a totalShares (default 10,000,000). No per-investor cap by default.
    const DEFAULT_TOTAL_SHARES = 10000000;
    const defaultTotal = stock.totalShares || DEFAULT_TOTAL_SHARES;
    if (!stock.totalShares) stock.totalShares = defaultTotal;
    stock.maxPerInvestor = stock.maxPerInvestor || null; // no enforced cap
        const holding = stock.isPlayerBiz ?
            { shares: state.businesses.find(b => b.id === stock.bizId)?.sharesOwned || 0 } :
            (state.assets.stocks[symbol] || { shares: 0, avgCost: 0 });

        // Determine if purchases should be disabled because of caps / no availability
        let buyDisabled = false;
        let capText = '';
        if (symbol.startsWith('BIZ-')) {
            const bizId = parseInt(symbol.split('-')[1]);
            const biz = state.businesses.find(b => b.id === bizId);
            const available = (biz && (typeof biz.availablePublicShares === 'number' ? biz.availablePublicShares : Math.max(0, (biz.totalShares || 0) - (biz.sharesOwned || 0))));
            if (!available || available <= 0) buyDisabled = true;
            if (typeof available === 'number') capText = `<p class="text-xs text-gray-500">วางขาย: ${available.toLocaleString()} หุ้น</p>`;
            // No per-investor cap displayed or enforced by default
        } else {
            // regular market stock: no per-investor cap enforced by default
        }

    const div = document.createElement('div');
        div.className = 'border p-3 rounded';

        let maturityText = '';
        if (symbol.startsWith('GOV-BOND-') || symbol === 'GOV_BOND') {
            const daysRemaining = bondRemainingDaysMap[symbol];
            if (daysRemaining !== undefined) {
                // สร้าง span พร้อม id เพื่อให้เราอัปเดตค่าได้
                maturityText = `<p class="text-sm text-yellow-600">เหลือ: <span id="bond-days-${symbol}">${daysRemaining.toLocaleString()}</span> วัน</p>`;
            }
        }

        // compute ownership percent for display
        let ownershipText = '';
        const totalForPercent = symbol.startsWith('BIZ-') ? (state.businesses.find(b => b.id === parseInt(symbol.split('-')[1]))?.totalShares || 1) : (stock.totalShares || 1000000);
        const percent = totalForPercent > 0 ? ((holding.shares / totalForPercent) * 100) : 0;
    ownershipText = `<p class="text-xs text-gray-600">สัดส่วนที่คุณถือ: ${percent.toFixed(2)}% ${percent > 51 ? '<span class="text-green-600 font-semibold">(ผู้ถือหุ้นใหญ่)</span>' : ''}</p>`;
    let ownedHtml = `<p id="stock-owned-${symbol}" class="text-sm">คุณมี: ${holding.shares.toLocaleString()} หุ้น</p>${ownershipText}`;
        if (holding.shares > 0 && holding.avgCost > 0) {
             ownedHtml += `<p class="text-sm text-purple-600">ต้นทุนเฉลี่ย: $${holding.avgCost.toFixed(2)}</p>`;
        }

        // สังเกตการเพิ่ม id ให้กับ element ที่จะอัปเดตบ่อยๆ
        div.innerHTML = `
            <p class="font-semibold">${stock.name} - <span id="stock-price-${symbol}" class="font-bold">$${stock.price.toFixed(2)}</span></p>
            <p class="text-xs text-gray-500">ราคาสูงสุด: $${(stock.maxPrice || 0).toFixed(2)} | ต่ำสุด: $${(stock.minPrice || 0).toFixed(2)}</p>
            <canvas id="chart-${symbol}" class="stock-chart my-2"></canvas>
            <p class="text-sm text-blue-600">เงินปันผล/ดอกเบี้ย: <span id="stock-dividend-${symbol}">${(stock.currentDividendYield * 100).toFixed(2)}</span>% ต่อไตรมาส</p>
            ${maturityText}
            ${ownedHtml}
            <div class="flex gap-2 mt-2 items-center">
                <input type="number" id="amount-${symbol}" class="w-24 text-sm border rounded px-2 py-1" placeholder="จำนวน" min="1">
                <button class="bg-green-500 text-white px-2 py-1 text-xs rounded hover:bg-green-600" data-action="buy-stock" data-symbol="${symbol}" ${buyDisabled ? 'disabled' : ''}>ซื้อ</button>
                <button class="bg-red-500 text-white px-2 py-1 text-xs rounded hover:bg-red-600" data-action="sell-stock" data-symbol="${symbol}">ขาย</button>
            </div>
            ${capText}
            ${!symbol.startsWith('BIZ-') && percent > 51 ? `
            <div class="mt-3 p-2 border rounded bg-white">
                <p class="font-semibold text-sm">สิทธิ์ในการบริหาร (คุณถือ ${percent.toFixed(1)}%)</p>
                <div class="space-y-2 mt-2 text-sm">
                    <div class="flex items-center gap-2">
                        <label class="w-24">ปันผล (%):</label>
                        <input id="stock-dividend-input-${symbol}" type="number" step="0.1" min="0" max="20" value="${((stock.currentDividendYield||0)*100).toFixed(1)}" class="w-32 border rounded px-2 py-1 text-sm">
                        <button class="bg-blue-600 text-white px-2 py-1 text-xs rounded" onclick="setStockDividend('${symbol}')">ตั้งค่า</button>
                    </div>
                    <div class="flex items-center gap-2">
                        <label class="w-24">เงินเดือน CEO:</label>
                        <input id="stock-ceo-salary-${symbol}" type="number" min="0" value="${(stock.ceoSalary||0)}" class="w-32 border rounded px-2 py-1 text-sm">
                        <button class="bg-green-600 text-white px-2 py-1 text-xs rounded" onclick="setStockCeoSalary('${symbol}')">ตั้งค่า</button>
                    </div>
                    <div class="flex items-center gap-2">
                        <input id="stock-ceo-name-${symbol}" type="text" placeholder="ชื่อ CEO ใหม่" class="w-48 border rounded px-2 py-1 text-sm">
                        <button class="bg-purple-600 text-white px-2 py-1 text-xs rounded" onclick="appointStockCeo('${symbol}')">แต่งตั้ง CEO</button>
                    </div>
                </div>
            </div>` : ''}
        `;
        stockMarketEl.appendChild(div);
    }
}     

// main.js -> วางฟังก์ชันใหม่นี้เข้าไปในโซน UI Rendering Functions

/**
 * [ฟังก์ชันใหม่] อัปเดตข้อมูลในตลาดหุ้น (ทำงานทุกวัน)
 */
// main.js -> วางฟังก์ชันใหม่นี้เข้าไปในโซน UI Rendering Functions

/**
 * [ฟังก์ชันใหม่] อัปเดตข้อมูลในตลาดหุ้น (ทำงานทุกวัน)
 */
function updateStocksUI() {
    const allStocks = { ...STOCKS };
    state.businesses.forEach(b => {
        if (b.isPublic) {
            allStocks[`BIZ-${b.id}`] = {
                name: `${b.name} (คุณ)`, price: b.sharePrice,
                currentDividendYield: b.dividendYield, history: b.priceHistory,
                isPlayerBiz: true, bizId: b.id
            };
        }
    });

    for (const symbol in allStocks) {
        const stock = allStocks[symbol];
        
        // อัปเดตราคา
        const priceEl = document.getElementById(`stock-price-${symbol}`);
        if (priceEl) {
            priceEl.textContent = `$${stock.price.toFixed(2)}`;
            const priceChange = stock.history[stock.history.length - 1] - stock.history[stock.history.length - 2];
            priceEl.className = `font-bold ${priceChange === 0 ? '' : (priceChange > 0 ? 'price-up' : 'price-down')}`;
        }

        // อัปเดตปันผล
        const dividendEl = document.getElementById(`stock-dividend-${symbol}`);
        if(dividendEl) {
            dividendEl.textContent = (stock.currentDividendYield * 100).toFixed(2);
        }

        // อัปเดตจำนวนที่ถือ
        const ownedEl = document.getElementById(`stock-owned-${symbol}`);
        if(ownedEl) {
             const holding = stock.isPlayerBiz ?
                { shares: state.businesses.find(b => b.id === stock.bizId)?.sharesOwned || 0 } :
                (state.assets.stocks[symbol] || { shares: 0 });
            let text = `คุณมี: ${holding.shares.toLocaleString()} หุ้น`;
            // compute percent for both BIZ and non-BIZ stocks
            let totalForPercent = 1;
            if (symbol.startsWith('BIZ-')) {
                const bizId = parseInt(symbol.split('-')[1]);
                const biz = state.businesses.find(b => b.id === bizId);
                totalForPercent = biz ? (biz.totalShares || 1) : 1;
            } else {
                totalForPercent = stock.totalShares || 10000000;
            }
            const percent = totalForPercent > 0 ? ((holding.shares / totalForPercent) * 100) : 0;
            text += `\nสัดส่วน: ${percent.toFixed(2)}%`;
            if (percent > 51) text += ' (ผู้ถือหุ้นใหญ่)';
            // show avgCost when available for market stocks
            if (!symbol.startsWith('BIZ-') && holding.shares > 0 && holding.avgCost) {
                text += `\nต้นทุนเฉลี่ย: $${holding.avgCost.toFixed(2)}`;
            }
            ownedEl.textContent = text;
        }

        // อัปเดตวันหมดอายุพันธบัตร
        if (symbol.startsWith('GOV-BOND') || symbol === 'GOV_BOND') {
            const daysEl = document.getElementById(`bond-days-${symbol}`);
            const debt = state.government.debtPayments.find(d => d.bondSymbol === symbol);
            if (daysEl && debt) {
                daysEl.textContent = debt.daysRemaining.toLocaleString();
            }
        }

        // วาดกราฟใหม่
        drawStockChart(`chart-${symbol}`, stock.history);
    }
}

         // main.js

// main.js -> วางทับฟังก์ชัน renderRealEstateTab เดิม

function renderRealEstateTab() {
    // ถ้ายังไม่มีการสร้าง UI ให้สร้างขึ้นมาก่อน (ทำงานแค่ครั้งแรกที่เปิดแท็บ)
    if (realEstateMarketEl.innerHTML.trim() === '') {
        setupRealEstateUI();
    }
    // จากนั้นให้อัปเดตข้อมูลล่าสุด (ทำงานทุกครั้งที่กดเข้ามาดูแท็บ)
    updateRealEstateUI();
}


        function drawStockChart(canvasId, data) {
            const canvas = document.getElementById(canvasId);
            if (!canvas || !data || data.length < 2) return;
            const ctx = canvas.getContext('2d');

            const padding = 5;
            const width = canvas.width;
            const height = canvas.height;
            ctx.clearRect(0, 0, width, height);

            const min = Math.min(...data);
            const max = Math.max(...data);
            const range = max - min === 0 ? 1 : max - min;

            const getX = (i) => (i / (data.length - 1)) * (width - padding * 2) + padding;
            const getY = (value) => height - ((value - min) / range) * (height - padding * 2) - padding;

            ctx.beginPath();
            ctx.moveTo(getX(0), getY(data[0]));
            for (let i = 1; i < data.length; i++) {
                ctx.lineTo(getX(i), getY(data[i]));
            }
            
            const strokeColor = data[data.length - 1] >= data[0] ? '#10b981' : '#ef4444';
            ctx.strokeStyle = strokeColor;
            ctx.lineWidth = 1.5;
            ctx.stroke();
        }

        function isPropertyOwnedByBusiness(propertyId) {
             for (const business of state.businesses) {
                if (business.typeId === 'real_estate_firm' && business.assets.some(asset => asset.propertyId === propertyId)) {
                    return business.name;
                }
            }
            return null;
        }
 function handleActiveBuffs() {
    state.activeBuffs = state.activeBuffs.filter(buff => buff.daysRemaining > 0);
    state.activeBuffs.forEach(buff => {
        buff.daysRemaining--;
        if (buff.id === 'royal_project') {
            // Apply บัฟโครงการหลวง
            state.government.gdpGrowthModifier += 0.00015;
            state.government.publicOpinion = Math.min(100, state.government.publicOpinion + 1);
            state.happiness = Math.min(100, state.happiness + 0.5);
        }
    });
}

function renderActiveBuffsUI() {
    const container = document.getElementById('activeBuffsContainer');
    if (!container) return;

    container.innerHTML = '';
    const royalProjectBuff = state.activeBuffs.find(b => b.id === 'royal_project');

    if (royalProjectBuff) {
        container.innerHTML = `
            <div class="p-3 bg-yellow-200 border border-yellow-400 rounded-lg">
                <p class="font-bold text-yellow-800">✨ บัฟพิเศษ: โครงการอันเนื่องมาจากพระราชดำริ</p>
                <p class="text-xs text-yellow-700">ส่งผลดีต่อ GDP, ความพึงพอใจ, และความสุข (เหลือเวลา ${royalProjectBuff.daysRemaining} วัน)</p>
            </div>
        `;
    }
}
// main.js -> UI Rendering Functions

// main.js -> วางทับฟังก์ชัน renderLifestyle() ของเดิมทั้งหมด

function renderLifestyle() {
    let html = `<h2 class="text-2xl font-bold mb-4">คุณภาพชีวิต</h2>`;

    // --- [!! ส่วนที่เพิ่มกลับเข้ามา: ระดับการใช้ชีวิต !!] ---
    html += `<h3 class="text-xl font-bold mb-2">ระดับการใช้ชีวิต (ค่าใช้จ่ายรายวัน)</h3>`;
    html += `<div class="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">`;
    for (const id in LIFESTYLE_LEVELS) {
        const level = LIFESTYLE_LEVELS[id];
        const isCurrent = state.currentLifestyleId === id;
        let canSelect = true;
        let reason = '';

        if (level.req && level.req.netWorth && state.netWorth < level.req.netWorth) {
            canSelect = false;
            reason = `(ต้องการความมั่งคั่ง $${level.req.netWorth.toLocaleString()})`;
        }

        html += `
            <button onclick="setLifestyle('${id}')" 
                    class="p-3 border rounded-lg text-center transition ${isCurrent ? 'bg-blue-600 text-white border-blue-700 shadow-lg' : (canSelect ? 'bg-white hover:bg-blue-50 hover:border-blue-400' : 'bg-gray-200 text-gray-500 cursor-not-allowed')}"
                    ${!canSelect ? 'disabled' : ''}>
                <p class="font-semibold">${level.name}</p>
                <p class="text-sm ${isCurrent ? 'text-blue-200' : 'text-gray-500'}">$${level.dailyCost.toLocaleString()}/วัน</p>
                ${!canSelect ? `<p class="text-xs mt-1">${reason}</p>` : ''}
            </button>
        `;
    }
    html += `</div><hr class="my-6 border-dashed">`;
    // --- [!! สิ้นสุดส่วนที่เพิ่มกลับเข้ามา !!] ---


    // --- ส่วนไอเทมฟุ่มเฟือย (One-time purchases) ---
    html += `<h3 class="text-xl font-bold mb-2">การใช้จ่ายเพื่อความสุข (ครั้งเดียว)</h3>`;
    html += `<div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-6">`;
    LIFESTYLE_ITEMS.forEach(item => {
        const isPurchased = state.assets.purchasedLifestyle.includes(item.id);
        html += `
            <div class="border p-3 rounded text-center ${isPurchased ? 'bg-gray-100' : 'bg-white'}">
                <p class="font-semibold">${item.name}</p>
                <p class="text-sm text-yellow-600">ความสุข +${item.happiness}</p>
                <p class="text-xs text-gray-500">$${item.cost.toLocaleString()}</p>
                <button class="bg-green-500 text-white px-3 py-1 text-sm rounded hover:bg-green-600 disabled:bg-gray-400 mt-2" 
                        onclick="buyLifestyleItem(${item.id})" 
                        ${isPurchased || state.cash < item.cost ? 'disabled' : ''}>
                    ${isPurchased ? 'ซื้อแล้ว' : 'ซื้อ'}
                </button>
            </div>
        `;
    });
    html += `</div>`;


    html += '<hr class="my-6 border-dashed">';

    // --- ส่วนตลาดสินค้าหรู (Luxury Market) ---
    html += `<h3 class="text-xl font-bold mb-4">ตลาดสินค้าฟุ่มเฟือย (Luxury Market)</h3>`;
    html += `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">`;
    if (state.luxuryMarket.length > 0) {
        state.luxuryMarket.forEach(item => {
            html += `
                <div class="border p-3 rounded text-center bg-gray-50"> 
                    <p class="font-semibold">${item.name}</p> 
                    <p class="text-xs text-gray-500">${item.category}</p>
                    <p class="text-lg font-bold text-blue-700 my-1">$${Math.floor(item.currentPrice).toLocaleString()}</p>
                    <button class="bg-green-600 text-white px-3 py-1 text-sm rounded hover:bg-green-700 disabled:bg-gray-400 mt-2" 
                            onclick="buyLuxuryGood(${item.id})" ${state.cash < item.currentPrice ? 'disabled' : ''}>
                        ซื้อ
                    </button> 
                </div>`;
        });
    } else {
        html += `<p class="text-gray-500 col-span-full text-center">ไม่มีสินค้าในตลาดวันนี้</p>`;
    }
    html += `</div><hr class="my-4">`;
    
    // --- ส่วนของสะสมส่วนตัว ---
    html += `<h3 class="text-xl font-bold mb-4">ของสะสมส่วนตัว</h3>`;
    html += `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">`;
    if (state.assets.luxuryGoods && state.assets.luxuryGoods.length > 0) {
        state.assets.luxuryGoods.forEach(item => {
            const profit = item.currentValue - item.purchasePrice;
            const profitColor = profit >= 0 ? 'text-green-600' : 'text-red-600';
            html += `
                <div class="border p-3 rounded text-center bg-blue-50"> 
                    <p class="font-semibold">${item.name}</p> 
                    <p class="text-xs text-gray-500">มูลค่าปัจจุบัน: $${Math.floor(item.currentValue).toLocaleString()}</p>
                    <p class="text-xs ${profitColor}">กำไร/ขาดทุน: $${Math.floor(profit).toLocaleString()}</p>
                    <button class="bg-red-600 text-white px-3 py-1 text-sm rounded hover:bg-red-700 mt-2" 
                            onclick="sellLuxuryGood(${item.id})">
                        ขาย
                    </button> 
                </div>`;
        });
    } else {
        html += `<p class="text-gray-500 col-span-full text-center">คุณยังไม่มีของสะสม</p>`;
    }
    html += `</div>`;

    lifestyleTabEl.innerHTML = html;
}


function renderBusiness() {
    const selectedBusiness = state.businesses.find(b => b.id === state.ui.selectedBusinessId);
    businessTabEl.innerHTML = '';

    if (selectedBusiness) {
        // ======================================================
        // START: MANAGEMENT VIEW (มุมมองบริหารจัดการ)
        // ======================================================
        const businessType = BUSINESS_TYPES[selectedBusiness.typeId];
        
        let managementHTML = `
        <button class="mb-4 text-sm text-blue-600 hover:underline" onclick="selectBusiness(null)">&larr; กลับไปหน้ารายชื่อธุรกิจ</button>
        <div class="grid md:grid-cols-3 gap-6">
            <div class="md:col-span-1 space-y-4">
                <h3 class="text-xl font-semibold">${selectedBusiness.name}</h3>
                <p class="text-sm text-gray-600">${businessType.description || ''}</p>
                
                <div id="financial-summary-${selectedBusiness.id}" class="p-3 bg-gray-100 rounded-lg space-y-2">
                    <p class="text-sm text-gray-500">เงินทุนหมุนเวียน (บริษัท)</p>
                    <p class="text-lg font-bold ${selectedBusiness.cash < 0 ? 'text-red-600' : 'text-green-600'}">$${Math.floor(selectedBusiness.cash).toLocaleString()}</p>
                </div>
                
                <div id="infoContainer-${selectedBusiness.id}" class="p-3 bg-gray-100 rounded-lg"></div>
                
                <div class="p-3 bg-yellow-100 border border-yellow-300 rounded-lg">
                    <p class="text-sm text-gray-600">สรุปผลประกอบการ (วันล่าสุด)</p>
                    <p id="businessDailyReport-${selectedBusiness.id}" class="text-sm font-semibold">ยังไม่มีข้อมูล</p>
                </div>
                      <div>
                          ${typeof capText !== 'undefined' ? capText : ''}
                    <h4 class="font-bold mb-2">จัดการการเงิน</h4>
                    <div class="p-3 border rounded-lg space-y-3">
                        <div class="flex items-center gap-2">
                            <input type="number" id="depositAmount-${selectedBusiness.id}" class="w-32 text-sm border rounded px-2 py-1" placeholder="จำนวนเงิน" min="1">
                            <button onclick="depositCash(${selectedBusiness.id})" class="bg-blue-600 text-white px-3 py-1 text-sm rounded hover:bg-blue-700 w-full">โอนเงินเข้าบริษัท</button>
                        </div>
                        <div class="flex items-center gap-2">
                            <input type="number" id="withdrawAmount-${selectedBusiness.id}" class="w-32 text-sm border rounded px-2 py-1" placeholder="จำนวนเงิน" min="1">
                            <button onclick="withdrawCash(${selectedBusiness.id})" class="bg-green-600 text-white px-3 py-1 text-sm rounded hover:bg-green-700 w-full">ถอนเงินเข้าตัว</button>
                        </div>
                    </div>
                </div>
                 <div>
                    <div class="p-3 border rounded-lg space-y-3">
                        <div id="business-loan-option-${selectedBusiness.id}" class="pt-3 border-t"></div>
                        </div>
                </div>
            </div>
            <div id="managementColumn-${selectedBusiness.id}" class="md:col-span-2 space-y-6">
                <div id="managementActionsContainer-${selectedBusiness.id}"></div>
                
                <div>
                    <h4 class="font-bold mb-2">จัดการพนักงาน</h4>
                    <div class="p-3 border rounded-lg space-y-4">
                        <div>
                            <p class="text-sm text-gray-500 font-semibold mb-2">พนักงานปัจจุบัน (<span id="businessEmployeeCount-${selectedBusiness.id}">0</span> คน)</p>
                            <div id="businessEmployees-${selectedBusiness.id}" class="text-sm space-y-2 max-h-40 overflow-y-auto pr-2"></div>
                        </div>
                        <hr>
                        <div>
                            <p class="text-sm text-gray-500 font-semibold mb-2">จ้างพนักงานใหม่</p>
                            <div id="employeeActions-${selectedBusiness.id}" class="space-y-2"></div>
                        </div>
                    </div>
                </div>
                <div id="ipoContainer-${selectedBusiness.id}"></div>
                <div class="mt-6">
                    <h4 class="font-bold text-red-700 mb-2">เขตอันตราย</h4>
                    <div class="p-3 border border-red-300 rounded-lg bg-red-50">
                        <button onclick="initiateLiquidation(${selectedBusiness.id})" class="bg-red-600 text-white w-full py-2 rounded hover:bg-red-700">
                            ปิดกิจการ (Liquidate)
                        </button>
                         <p class="text-xs text-red-600 mt-2 text-center">การดำเนินการนี้จะขายสินทรัพย์ทั้งหมดและปิดบริษัทอย่างถาวร ไม่สามารถย้อนกลับได้</p>
                    </div>
                </div>
            </div>
        </div>`;
        
        // วาง HTML ลงในหน้าเว็บ "ก่อน" ที่จะพยายามแก้ไขมัน
        businessTabEl.innerHTML = managementHTML;

        // [!! โค้ดแก้ไขปัญหา Error จะถูกย้ายมาไว้ตรงนี้ !!]
        // ตรวจสอบว่าเป็นธนาคารหรือไม่ เพื่อปรับการแสดงผลข้อมูลการเงิน
        if (selectedBusiness.typeId === 'bank') {
            const financialSummaryEl = document.getElementById(`financial-summary-${selectedBusiness.id}`);
            if (financialSummaryEl) { // ตรวจสอบเพื่อให้แน่ใจว่า element มีอยู่จริง
                financialSummaryEl.innerHTML = `
                    <p class="text-sm text-gray-500">เงินทุนหมุนเวียนทั้งหมด</p>
                    <p class="text-lg font-bold ${selectedBusiness.cash < 0 ? 'text-red-600' : 'text-green-600'}">$${Math.floor(selectedBusiness.cash).toLocaleString()}</p>
                    <hr class="my-2">
                    <div class="text-xs space-y-1">
                        <p>ส่วนของผู้ถือหุ้น (Equity): <span class="font-semibold text-blue-600">$${Math.floor(selectedBusiness.equity || 0).toLocaleString()}</span></p>
                        <p>เงินฝากลูกค้า (Deposits): <span class="font-semibold text-gray-700">$${Math.floor(selectedBusiness.deposits || 0).toLocaleString()}</span></p>
                    </div>
                `;
            }
        }
        
        // --- โค้ดส่วนที่เหลือของฟังก์ชัน ---
        const managementActionsContainerEl = document.getElementById(`managementActionsContainer-${selectedBusiness.id}`);
        const infoContainerEl = document.getElementById(`infoContainer-${selectedBusiness.id}`);
        const employeeCountEl = document.getElementById(`businessEmployeeCount-${selectedBusiness.id}`);
        const employeesEl = document.getElementById(`businessEmployees-${selectedBusiness.id}`);
        const dailyReportEl = document.getElementById(`businessDailyReport-${selectedBusiness.id}`);
        const employeeActionsEl = document.getElementById(`employeeActions-${selectedBusiness.id}`);
        const playerOwnsBank = state.businesses.some(b => b.typeId === 'bank');
        const loanOptionEl = document.getElementById(`business-loan-option-${selectedBusiness.id}`);
        
        if (loanOptionEl && selectedBusiness.typeId !== 'bank') {
            loanOptionEl.innerHTML = `<button onclick="requestBusinessLoan(${selectedBusiness.id})" class="bg-yellow-600 text-white w-full py-2 rounded hover:bg-yellow-700 text-sm disabled:bg-gray-400" ${!playerOwnsBank ? 'disabled' : ''}>${playerOwnsBank ? 'ขอสินเชื่อจากธนาคารของคุณ' : 'คุณไม่มีธุรกิจธนาคาร'}</button>`;
        }
        
        // --- จัดลำดับการตรวจสอบ UI ---
        if (selectedBusiness.typeId === 'private_jet_charter') {
            renderPrivateJetCharterUI(selectedBusiness, businessType, infoContainerEl, managementActionsContainerEl);
        } else if (selectedBusiness.typeId === 'watchmaker') {
            renderWatchmakerUI(selectedBusiness, businessType, infoContainerEl, managementActionsContainerEl);
        } else if (selectedBusiness.typeId === 'bank') {
            renderBankUI(selectedBusiness, infoContainerEl, managementActionsContainerEl); // แก้ไขให้เรียก renderBankUI
        } else if (selectedBusiness.typeId === 'game_dev_studio') {
            renderGameDevStudioUI(selectedBusiness, infoContainerEl, managementActionsContainerEl);
        } else if (selectedBusiness.typeId === 'airline') {
            renderAirlineUI(selectedBusiness, businessType, infoContainerEl, managementActionsContainerEl, employeeActionsEl);
        } else if (selectedBusiness.typeId === 'tv_station') {
            renderTvStationUI(selectedBusiness, businessType, infoContainerEl, managementActionsContainerEl);
        } else if (selectedBusiness.typeId === 'university') {
            renderUniversityUI(selectedBusiness, businessType, infoContainerEl, managementActionsContainerEl);
        } else if (selectedBusiness.typeId === 'logistics') {
            renderLogisticsUI(selectedBusiness, businessType, infoContainerEl, managementActionsContainerEl);
        } else if (selectedBusiness.typeId === 'consulting_firm') {
            renderConsultingFirmUI(selectedBusiness, businessType, infoContainerEl, managementActionsContainerEl);
        } else if (selectedBusiness.typeId === 'hotel_chain') {
            renderHotelChainUI(selectedBusiness, businessType, infoContainerEl, managementActionsContainerEl);
        } else if (selectedBusiness.typeId === 'mining') {
            renderMiningUI(selectedBusiness, businessType, infoContainerEl, managementActionsContainerEl);
        } else if (selectedBusiness.typeId === 'entertainment_group') {
            renderEntertainmentGroupUI(selectedBusiness, businessType, infoContainerEl, managementActionsContainerEl);
        } else if (selectedBusiness.typeId === 'venture_capital') {
            renderVentureCapitalUI(selectedBusiness, businessType, infoContainerEl, managementActionsContainerEl);
        } else if (selectedBusiness.typeId === 'brewery') {
            renderBreweryUI(selectedBusiness, businessType, infoContainerEl, managementActionsContainerEl);
        } else if (selectedBusiness.typeId === 'fashion_house') {
            renderFashionHouseUI(selectedBusiness, businessType, infoContainerEl, managementActionsContainerEl);
        } else if (selectedBusiness.typeId === 'film_studio') {
            renderFilmStudioUI(selectedBusiness, businessType, infoContainerEl, managementActionsContainerEl);
        } else if (selectedBusiness.typeId === 'data_center') {
            renderDataCenterUI(selectedBusiness, businessType, infoContainerEl, managementActionsContainerEl);
        } else if (selectedBusiness.typeId === 'space_company') {
            renderSpaceCompanyUI(selectedBusiness, businessType, infoContainerEl, managementActionsContainerEl);
        } else if (selectedBusiness.typeId === 'real_estate_dev') {
            renderRealEstateDevelopmentUI(selectedBusiness, businessType, infoContainerEl, managementActionsContainerEl);
        } else if (selectedBusiness.typeId === 'entertainment_conglomerate') {
            renderEntertainmentConglomerateUI(selectedBusiness, businessType, infoContainerEl, managementActionsContainerEl, employeeActionsEl);
        } else if (selectedBusiness.typeId === 'sports_club') {
            renderSportsClubUI(selectedBusiness, businessType, infoContainerEl, managementActionsContainerEl);
        } else if (selectedBusiness.typeId === 'waste_management') {
            renderWasteManagementUI(selectedBusiness, businessType, infoContainerEl, managementActionsContainerEl);
        } else if (selectedBusiness.typeId === 'security_firm') {
            renderSecurityFirmUI(selectedBusiness, businessType, infoContainerEl, managementActionsContainerEl);
        } else if (selectedBusiness.typeId === 'supermarket_chain') {
            renderSupermarketChainUI(selectedBusiness, businessType, infoContainerEl, managementActionsContainerEl);
        } else if (selectedBusiness.typeId === 'pharmaceutical') {
            renderPharmaceuticalUI(selectedBusiness, businessType, infoContainerEl, managementActionsContainerEl);
        } else if (selectedBusiness.typeId === 'hospital') {
             renderHospitalUI(selectedBusiness, businessType, infoContainerEl, managementActionsContainerEl);
        }
        else if (businessType.isFinancial || businessType.isInsurance) {
            renderFinancialBusinessUI(selectedBusiness, businessType, infoContainerEl, managementActionsContainerEl);
        } else if (businessType.isConstruction) {
            renderConstructionBusinessUI(selectedBusiness, businessType, infoContainerEl, managementActionsContainerEl);
        } else if (businessType.isProducer || businessType.products || businessType.materials) {
            renderProducerBusinessUI(selectedBusiness, businessType, infoContainerEl, managementActionsContainerEl);
        } else if (businessType.isRealEstateFirm) {
            renderRealEstateBusinessUI(selectedBusiness, businessType, infoContainerEl, managementActionsContainerEl);
        } else {
            infoContainerEl.style.display = 'none';
            managementActionsContainerEl.style.display = 'none';
        }

        // --- ส่วนแสดงผลข้อมูลทั่วไป (General Info Rendering) ---
        updateBusinessEmployeesUI(selectedBusiness, true);
        if(selectedBusiness.employees.length === 0){ employeesEl.innerHTML = '<p class="text-gray-500">ยังไม่มีพนักงาน</p>'; } else { employeesEl.innerHTML = ''; selectedBusiness.employees.forEach(emp => { const empData = EMPLOYEES[emp.type]; employeesEl.innerHTML += `<div class="flex justify-between items-center"><span>- ${empData.name}</span><button class="bg-red-500 text-white px-2 py-0.5 text-xs rounded hover:bg-red-600" onclick="fireEmployee(${selectedBusiness.id}, ${emp.id})">ไล่ออก</button></div>`; }); }
        if (selectedBusiness.lastDayReport) { const report = selectedBusiness.lastDayReport; const profitColor = report.profit >= 0 ? 'text-green-600' : 'text-red-600'; let reportHTML = `รายได้รวม: $${Math.floor(report.revenue).toLocaleString()}<br>ค่าใช้จ่ายทั้งหมด: ($${Math.floor(report.costs).toLocaleString()})<br>`; reportHTML += `กำไร/ขาดทุน: <span class="${profitColor}">$${Math.floor(report.profit).toLocaleString()}</span>`; dailyReportEl.innerHTML = reportHTML; }
        if (selectedBusiness.typeId !== 'airline' && selectedBusiness.typeId !== 'entertainment_conglomerate') { employeeActionsEl.innerHTML = ''; businessType.employeeTypes.forEach(empType => { const empData = EMPLOYEES[empType]; let isHireDisabled = (['purchasing_manager', 'general_manager', 'property_manager'].includes(empType) && selectedBusiness.employees.some(e => e.type === empType)); let buttonText = `จ้าง${empData.name}`; if(isHireDisabled) buttonText = `มี${empData.name}แล้ว`; employeeActionsEl.innerHTML += `<div class="flex items-center gap-2"><button class="bg-indigo-600 text-white px-3 py-1 text-sm rounded hover:bg-indigo-700 disabled:bg-gray-400" onclick="hireEmployee(${selectedBusiness.id}, '${empType}')" ${isHireDisabled ? 'disabled' : ''}>${buttonText}</button><p class="text-xs text-gray-500">ค่าจ้าง: $${empData.hireCost} | เงินเดือน: $${empData.salary}/วัน</p></div>`; }); }
        
        const ipoContainer = document.getElementById(`ipoContainer-${selectedBusiness.id}`);
        if (selectedBusiness.isPublic) {
            // Determine majority
            const playerShares = selectedBusiness.sharesOwned || 0;
            const totalShares = selectedBusiness.totalShares || 1;
            const isMajority = playerShares / totalShares > 0.51;
            const cooldownDays = selectedBusiness.governanceCooldownDays || 0;
            const canGovern = isMajority && cooldownDays === 0;
            ipoContainer.innerHTML = `
                <h4 class="font-bold mb-2">สถานะบริษัทมหาชน</h4>
                <div class="p-3 border rounded-lg bg-blue-50 space-y-2">
                    <div class="flex justify-between text-sm"><span>ราคาหุ้น:</span> <span class="font-bold text-blue-700">$${selectedBusiness.sharePrice.toFixed(2)}</span></div>
                    <div class="flex justify-between text-sm"><span>จำนวนหุ้นของคุณ:</span> <span class="font-bold">${playerShares.toLocaleString()}</span></div>
                    <div class="flex justify-between text-sm items-center">
                        <label for="dividend-${selectedBusiness.id}" class="whitespace-nowrap">ปันผล (%/ไตรมาส):</label>
                        <div class="flex items-center gap-2">
                            <input type="range" min="0" max="10" step="0.5" value="${(selectedBusiness.dividendYield || 0) * 100}" class="w-24" id="dividend-${selectedBusiness.id}" oninput="updateDividendLabel(${selectedBusiness.id}, this.value)">
                            <span id="dividend-label-${selectedBusiness.id}" class="text-sm font-bold w-12 text-right">${((selectedBusiness.dividendYield || 0) * 100).toFixed(1)}%</span>
                            <button class="bg-blue-600 text-white px-2 py-0.5 text-xs rounded" onclick="setDividend(${selectedBusiness.id})" ${canGovern ? '' : 'disabled'}>ตั้งค่า</button>
                        </div>
                    </div>
                    <div class="flex justify-between text-sm items-center">
                        <label for="ceoSalary-${selectedBusiness.id}" class="whitespace-nowrap">เงินเดือน CEO:</label>
                        <div class="flex items-center gap-2">
                            <input type="number" value="${selectedBusiness.ceoSalary || 0}" class="w-28 border rounded px-1 py-0.5 text-sm" id="ceoSalary-${selectedBusiness.id}">
                            <button class="bg-green-600 text-white px-2 py-0.5 text-xs rounded" onclick="setCeoSalary(${selectedBusiness.id})" ${canGovern ? '' : 'disabled'}>ตั้งค่า</button>
                        </div>
                    </div>
                    ${cooldownDays > 0 ? `<p class="text-xs text-red-600">คูลดาวน์การบริหาร: เหลือ ${cooldownDays} วัน</p>` : ''}
                ` +
            (isMajority ? ` <div class="p-3 bg-white border rounded mt-2"> <p class="font-semibold">คุณเป็นผู้ถือหุ้นใหญ่ (สัดส่วน ${(playerShares/totalShares*100).toFixed(1)}%)</p> <div class="mt-2"> <input type="text" id="appoint-ceo-name-${selectedBusiness.id}" placeholder="ชื่อ CEO ใหม่" class="w-full border rounded px-2 py-1 text-sm mb-2"> <button class="w-full bg-purple-600 text-white px-3 py-1 rounded" onclick="appointCeo(${selectedBusiness.id})">แต่งตั้ง CEO</button> </div> </div>` : '') +
            `</div>`;
        } else {
            const ipoCheck = canGoPublic(selectedBusiness);
            let ipoContent = '';
            if (ipoCheck.status) {
                ipoContent = `<div class="text-center text-sm mb-2"> <p>มูลค่าประเมิน: <span id="ipo-valuation-${selectedBusiness.id}" class="font-bold text-green-600">$0</span></p> <p>คุณจะได้รับเงิน: <span id="ipo-cash-gain-${selectedBusiness.id}" class="font-bold text-blue-600">$0</span></p> </div> <label class="text-sm">ขายหุ้น: <span id="ipo-percent-label-${selectedBusiness.id}">30%</span></label> <input type="range" min="10" max="70" value="30" class="w-full" id="ipo-slider-${selectedBusiness.id}" oninput="updateIpoDetails(${selectedBusiness.id})"> <button class="w-full bg-green-600 text-white py-2 rounded mt-2 hover:bg-green-700" onclick="goPublic(${selectedBusiness.id})">ยืนยันการทำ IPO</button>`;
            } else {
                ipoContent = `<p class="text-sm text-center text-red-500 p-3 bg-red-50 rounded-lg">${ipoCheck.reason}</p>`;
            }
            ipoContainer.innerHTML = `<h4 class="font-bold mb-2">นำบริษัทเข้าตลาดหลักทรัพย์ (IPO)</h4><div class="p-3 border rounded-lg">${ipoContent}</div>`;
            if (ipoCheck.status) {
                setTimeout(() => updateIpoDetails(selectedBusiness.id), 0);
            }
        }

    } else {
        // ======================================================
        // START: LIST VIEW (หน้ารายชื่อธุรกิจ)
        // ======================================================
        let listHTML = `<h2 class="text-2xl font-bold mb-4">อาณาจักรธุรกิจของคุณ</h2>`;
        if (state.businesses.length === 0) {
            listHTML += `<p class="text-gray-500 mb-4">คุณยังไม่มีธุรกิจเป็นของตัวเอง เริ่มต้นเส้นทางสู่การเป็นเจ้าสัวได้เลย!</p>`;
        } else {
            listHTML += `<div class="space-y-4 mb-6">`;
            state.businesses.forEach(biz => {
                const cashColor = biz.cash < 0 ? 'text-red-600' : 'text-green-600';
                listHTML += `<div class="border p-4 rounded-lg flex justify-between items-center"><div> <p class="font-bold text-lg">${biz.name} ${biz.isPublic ? '<span class="text-xs bg-blue-500 text-white px-2 py-0.5 rounded-full">มหาชน</span>' : ''}</p> <p class="text-sm">เงินทุน: <span class="font-semibold ${cashColor}">$${Math.floor(biz.cash).toLocaleString()}</span></p> <p class="text-sm">พนักงาน: ${biz.employees.length} คน</p> </div> <button class="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700" onclick="selectBusiness(${biz.id})">บริหาร</button> </div>`;
            });
            listHTML += `</div>`;
        }
        
        listHTML += `<hr class="my-6"><h3 class="text-xl font-bold mb-4">ก่อตั้งธุรกิจใหม่</h3>`;
        listHTML += `<div id="startBusinessOptions" class="grid grid-cols-1 md:grid-cols-2 gap-4"></div>`;
        businessTabEl.innerHTML = listHTML;
        
        const startBusinessOptionsEl = document.getElementById('startBusinessOptions');
        Object.entries(BUSINESS_TYPES)
            .sort(([, a], [, b]) => a.startCost - b.startCost)
            .forEach(([typeId, type]) => {
                const div = document.createElement('div');
                div.className = 'flex flex-col p-3 border rounded-lg';
                div.innerHTML = `
                    <h4 class="font-semibold">${type.name}</h4>
                    <p class="text-xs text-gray-500 flex-grow mb-2">${type.description}</p>
                    <button class="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:bg-gray-400 mt-auto" onclick="startBusiness('${typeId}')" ${state.cash < type.startCost ? 'disabled' : ''}>
                        ก่อตั้ง ($${type.startCost.toLocaleString()})
                    </button>
                `;
                startBusinessOptionsEl.appendChild(div);
            });
    }
}

function renderBank() {
    let html = `<h2 class="text-2xl font-bold mb-4">ธนาคารกลางแห่ง Capital</h2>
        <div class="grid md:grid-cols-2 gap-8">
            <div>
                <h3 class="font-bold text-lg mb-2">สินเชื่อส่วนบุคคล</h3>
                <div class="border p-4 rounded-lg bg-blue-50">
                    <div class="mt-4">
                        <label for="loanAmountInput" class="text-sm font-semibold">ระบุจำนวนเงินที่ต้องการกู้:</label>
                        <input type="number" id="loanAmountInput" class="w-full border rounded px-2 py-1 mt-1" placeholder="เช่น 5000">
                        <button class="w-full mt-2 bg-blue-600 text-white py-2 rounded hover:bg-blue-700" onclick="requestPersonalLoan()">
                            ยื่นเรื่องขอกู้
                        </button>
                        <p class="text-xs text-gray-500 mt-2 text-center">
                            อัตราดอกเบี้ยปัจจุบัน: ${(state.economy.personalLoanRate * 100).toFixed(0)}% (ระยะเวลาผ่อนชำระ 365 วัน)
                        </p>
                    </div>
                </div>
                <div id="currentLoans" class="mt-6 space-y-3"></div>
            </div>
            <div>
                <h3 class="font-bold text-lg mb-2">บัญชีเงินฝากออมทรัพย์</h3>
                <div class="border p-4 rounded-lg bg-green-50">
                    <p>ยอดเงินฝากปัจจุบัน:</p>
                    <p class="text-2xl font-bold text-green-700">$<span id="savingsBalance">${Math.floor(state.savingsBalance).toLocaleString()}</span></p>
                    <p class="text-xs text-gray-600 mt-1">อัตราดอกเบี้ย: ${(SAVINGS_INTEREST_RATE * 100).toFixed(2)}% ต่อวัน</p>
                    <div class="mt-4">
                        <input type="number" id="savingsAmount" class="w-full border rounded px-2 py-1 mb-2" placeholder="จำนวนเงิน">
                        <div class="flex gap-2">
                            <button class="w-full bg-green-600 text-white py-1 rounded hover:bg-green-700" onclick="depositSavings()">ฝากเงิน</button>
                            <button class="w-full bg-yellow-500 text-white py-1 rounded hover:bg-yellow-600" onclick="withdrawSavings()">ถอนเงิน</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>`;
    
    bankTabEl.innerHTML = html;
    
    const currentLoansEl = document.getElementById('currentLoans');
    if (state.loans.length === 0) {
        currentLoansEl.innerHTML = `<p class="text-gray-500 text-center py-2">คุณไม่มีหนี้สิน ยินดีด้วย!</p>`;
    } else {
        const title = document.createElement('h4');
        title.className = 'font-semibold text-lg mb-2';
        title.textContent = 'หนี้สินปัจจุบัน';
        currentLoansEl.appendChild(title);

        state.loans.forEach(loan => {
            const div = document.createElement('div');
            div.className = 'border p-3 rounded-lg bg-red-50';
            div.innerHTML = `
                <p class="font-semibold">${loan.name}</p>
                <p class="text-sm">ยอดหนี้คงเหลือ: <span class="font-semibold">$${Math.floor(loan.principal).toLocaleString()}</span></p>
                <p class="text-sm">เหลือเวลาผ่อนชำระ: ${loan.daysRemaining} วัน</p>
                <p class="text-xs text-red-600">จ่าย $${loan.dailyPayment.toFixed(2)}/วัน</p>
            `;
            currentLoansEl.appendChild(div);
        });
    }
}

        function addLogEntry(message, type = 'info') {
             const placeholder = notificationLogEl.querySelector('p');
            if (placeholder) placeholder.remove();
            const eventDiv = document.createElement('div');
            eventDiv.className = 'text-sm p-2 bg-white rounded shadow-sm border-l-4';
            if (type === 'success') eventDiv.classList.add('border-green-500');
            else if (type === 'error') eventDiv.classList.add('border-red-500');
            else eventDiv.classList.add('border-blue-500');
            eventDiv.innerHTML = `<p class="text-gray-800">${message}</p>`;
            notificationLogEl.prepend(eventDiv);
        }

        // main.js

/**
 * ฟังก์ชันผู้ช่วย: ตรวจสอบว่าผู้เล่นมีคุณสมบัติตรงตามเงื่อนไขของ level ที่กำหนดหรือไม่
 * @param {object} level - Object ข้อมูลของตำแหน่งงานที่ต้องการตรวจสอบ
 * @returns {boolean} - คืนค่า true ถ้าผ่านเงื่อนไขทั้งหมด, มิฉะนั้นคืนค่า false
 */
function checkPromotionRequirements(level) {
    // 1. ตรวจสอบประสบการณ์ (EXP)
    if (level.exp && state.career.daysInLevel < level.exp) {
        return false;
    }

    // 2. ตรวจสอบเงื่อนไขอื่นๆ ใน req object
    if (level.req) {
        for (const reqKey in level.req) {
            const reqValue = level.req[reqKey];
            
            if (reqKey === 'education' && !hasDegree(reqValue)) {
                return false; // เช็ค Education
            } else if (reqKey === 'cash' && state.cash < reqValue) {
                return false; // เช็คเงินสด
            } else if (reqKey === 'duty') { // เช็คการทำหน้าที่พิเศษ
                const currentCount = state.dutyCounters[reqValue.id] || 0;
                if (currentCount < reqValue.count) return false;
            }
            // เช็คทักษะ (Skill)
            else if (reqKey !== 'education' && reqKey !== 'cash' && reqKey !== 'duty' && (state.skills[reqKey] || 0) < reqValue) {
                return false;
            }
        }
    }
    
    // 3. ถ้าผ่านทุกเงื่อนไข
    return true;
}

// main.js

        // main.js
    

function checkForPromotion() {
    if (!state.career.id || state.career.id === 'retired_judge') {
        return;
    }

    const career = CAREERS[state.career.id];

    // ฟังก์ชันสำหรับจัดการการเลื่อนตำแหน่ง
    const promote = (newLevelId, newLevelData) => {
        const oldLevelName = career.isComplex ? career.levels[state.career.level].name : career.levels[state.career.level].name;
        
        state.career.level = newLevelId;
        state.career.daysInLevel = 0;
        
        const promotionMessage = `คุณได้เลื่อนตำแหน่งจาก ${oldLevelName} เป็น ${newLevelData.name}! เงินเดือนเพิ่มเป็น $${newLevelData.salary.toLocaleString()}/วัน`;
        
        showPromotionModal(promotionMessage);
        addLogEntry(promotionMessage, 'success');
        state.happiness = Math.min(100, state.happiness + 15);

        // --- [!! เพิ่มโค้ดส่วนนี้เข้าไป !!] ---
        // ตรวจสอบเพื่อแสดง Log บัฟการศึกษา
        const powerfulPositions = ['รัฐมนตรีช่วยว่าการกระทรวง', 'รัฐมนตรีว่าการกระทรวง', 'รองนายกรัฐมนตรี', 'นายกรัฐมนตรี'];
        if (powerfulPositions.includes(newLevelData.name) && hasDegree('Doctorate')) {
            addLogEntry('วุฒิการศึกษาปริญญาเอกของคุณช่วยเพิ่มความน่าเชื่อถือทางการเมือง! (Public Opinion +0.1/วัน, โอกาสสำเร็จของนโยบาย +10%)', 'success');
        }
        // --- [!! สิ้นสุดส่วนที่เพิ่ม !!] ---

        // --- [!! START: ส่วนที่เพิ่มเข้ามาสำหรับวุฒิการบิน !!] ---
        
        // --- [!! START: ส่วนที่เพิ่มเข้ามาสำหรับวุฒิการบิน !!] ---
        if (state.career.id === 'pilot') {
            const aviationBachelors = 'bachelors_aviation';
            const aviationMasters = 'masters_aviation';
            const aviationPhd = 'phd_aviation';

            if (oldLevelName === 'นักเรียนการบิน' && !state.degrees.includes(aviationBachelors)) {
                state.degrees.push(aviationBachelors);
                addLogEntry('คุณสำเร็จหลักสูตรนักเรียนการบิน ได้รับวุฒิ ป.ตรี การบิน!', 'success');
            } else if (oldLevelName === 'นักบินฝึกหัด' && !state.degrees.includes(aviationMasters)) {
                state.degrees.push(aviationMasters);
                addLogEntry('คุณผ่านการฝึกเป็นนักบินฝึกหัด ได้รับวุฒิ ป.โท การบิน!', 'success');
            } else if (oldLevelName === 'กัปตัน' && !state.degrees.includes(aviationPhd)) {
                state.degrees.push(aviationPhd);
                addLogEntry('ด้วยประสบการณ์กัปตันที่โชกโชน คุณได้รับการยอมรับเทียบเท่า ป.เอก การบิน!', 'success');
            }
        }
        // --- [!! END: ส่วนที่เพิ่มเข้ามา !!] ---

        updateUI();
    };

    // --- สำหรับสายอาชีพที่ซับซ้อน (isComplex: true) ---
    if (career.isComplex) {
        const currentLevelData = career.levels[state.career.level];
        if (!currentLevelData || !currentLevelData.next || currentLevelData.next.length === 0) {
            return; 
        }

        const metPromotions = currentLevelData.next
            .map(nextLevelId => career.levels[nextLevelId] ? { ...career.levels[nextLevelId], id: nextLevelId } : null)
            .filter(Boolean)
            .filter(level => checkPromotionRequirements(level));

        if (metPromotions.length === 0) {
            return;
        } else if (metPromotions.length === 1) {
            promote(metPromotions[0].id, metPromotions[0]);
        } else if (metPromotions.length > 1) {
            const choices = metPromotions.map(p => ({
                id: p.id,
                text: `${p.name} ($${p.salary}/วัน)`
            }));
            showChoiceModal(
                'เลือกเส้นทางอาชีพ',
                'คุณมีคุณสมบัติพร้อมสำหรับหลายตำแหน่ง เลือกเส้นทางที่คุณต้องการไปต่อ:',
                choices,
                (chosenLevelId) => {
                    const chosenLevelData = metPromotions.find(p => p.id === chosenLevelId);
                    if (chosenLevelData) {
                        promote(chosenLevelId, chosenLevelData);
                    }
                }
            );
        }
    // --- สำหรับสายอาชีพแบบเส้นตรง (isComplex: false) ---
    } else {
        const nextLevelIndex = state.career.level + 1;
        if (nextLevelIndex >= career.levels.length) {
            return;
        }
        const nextLevel = career.levels[nextLevelIndex];
        
        if (checkPromotionRequirements(nextLevel)) {
            const oldLevelName = career.levels[state.career.level].name;
            const nextLevelDataWithId = { ...nextLevel, id: nextLevelIndex };
            promote(nextLevelIndex, nextLevelDataWithId);
        }
    }
}


// Start the game
init();

// --- [!! โค้ดใหม่ทั้งหมด วางในโซน UI Rendering Functions !!] ---

/**
 * [ฟังก์ชันใหม่] สร้าง UI สำหรับจัดการคณะรัฐมนตรี
 */
function renderCabinetManagement() {
    const container = document.getElementById('cabinetManagementContainer');
    if (!container) return;

    // ตรวจสอบเงื่อนไข: ต้องเป็นนายกรัฐมนตรีเท่านั้น
    const isPrimeMinister = state.career.id === 'politician' && CAREERS.politician.levels[state.career.level].name === 'นายกรัฐมนตรี';

    if (!isPrimeMinister) {
        container.innerHTML = '';
        container.classList.add('hidden');
        return;
    }

    container.classList.remove('hidden');

    let html = `<hr class="my-6 border-dashed"><h2 class="text-2xl font-bold mb-4">คณะรัฐมนตรี</h2>`;
    html += `<div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">`;

    for (const ministryId in MINISTRIES) {
        const ministry = MINISTRIES[ministryId];
        const appointedMinisterId = state.government.cabinet[ministryId];

        html += `<div class="p-4 border rounded-lg bg-gray-50">`;
        html += `<h3 class="font-bold text-lg border-b pb-2 mb-3">${ministry.name}</h3>`;

        if (appointedMinisterId) {
            // กรณีมีรัฐมนตรีแล้ว
            const minister = MINISTER_CANDIDATES[appointedMinisterId];
            html += `
                <div class="text-center">
                    <p class="font-semibold">${minister.name}</p>
                    <p class="text-xs text-gray-600 italic mt-1 mb-3">"${minister.description}"</p>
                    <button class="w-full bg-red-600 text-white text-sm py-1 rounded hover:bg-red-700" onclick="dismissMinister('${ministryId}')">
                        ปลดออกจากตำแหน่ง
                    </button>
                </div>
            `;
        } else {
            // กรณีตำแหน่งว่าง
            html += `<p class="text-sm font-semibold text-center text-gray-500 mb-3">ตำแหน่งว่าง</p>`;
            const candidates = state.government.dailyMinisterCandidates[ministryId] || [];
            if (candidates.length > 0) {
                html += `<div class="space-y-2">`;
                candidates.forEach(candidate => {
                    html += `
                        <div class="p-2 border rounded bg-white">
                            <p class="font-semibold text-sm">${candidate.name}</p>
                            <p class="text-xs text-gray-500 mb-1">"${candidate.description}"</p>
                            <button class="w-full bg-green-600 text-white text-xs py-1 rounded hover:bg-green-700" onclick="appointMinister('${ministryId}', '${candidate.id}')">
                                แต่งตั้ง
                            </button>
                        </div>
                    `;
                });
                html += `</div>`;
            } else {
                html += `<p class="text-xs text-center text-gray-400">ไม่มีแคนดิเดตสำหรับวันนี้</p>`;
            }
        }

        html += `</div>`; // ปิด card ของกระทรวง
    }

    html += `</div>`; // ปิด grid
    container.innerHTML = html;
}

// --- [!! โค้ดใหม่ทั้งหมด วางในโซน Logic Functions !!] ---

/**
 * [ฟังก์ชันใหม่] สุ่มแคนดิเดตรัฐมนตรีสำหรับแต่ละกระทรวงในแต่ละวัน
 */
function generateDailyMinisterCandidates() {
    state.government.dailyMinisterCandidates = {};
    for (const ministryId in MINISTRIES) {
        const allCandidatesForMinistry = Object.values(MINISTER_CANDIDATES).filter(c => c.ministry === ministryId);
        
        // สลับตำแหน่ง Array แบบสุ่ม
        for (let i = allCandidatesForMinistry.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [allCandidatesForMinistry[i], allCandidatesForMinistry[j]] = [allCandidatesForMinistry[j], allCandidatesForMinistry[i]];
        }
        
        // เลือกมา 2-3 คน
        state.government.dailyMinisterCandidates[ministryId] = allCandidatesForMinistry.slice(0, 3);
    }
}

/**
 * [ฟังก์ชันใหม่] รีเซ็ตบัฟทั้งหมดที่มาจากรัฐมนตรี
 */
// [!! วางทับฟังก์ชัน resetMinisterBuffs เดิมทั้งหมด !!]

function resetMinisterBuffs() {
    // รีเซ็ตบัฟจาก "ตัวกระทรวง" ที่มีรัฐมนตรี
    for (const ministryId in state.government.cabinet) {
        const ministry = MINISTRIES[ministryId];
        if (ministry && ministry.effect) {
            if (ministry.effect.publicOpinionModifier) state.government.publicOpinion -= ministry.effect.publicOpinionModifier;
            // ... (เพิ่ม effect อื่นๆ ที่ต้องรีเซ็ต)
        }
    }

    // รีเซ็ตบัฟจาก "ตัวรัฐมนตรี"
    for (const ministryId in state.government.cabinet) {
        const ministerId = state.government.cabinet[ministryId];
        const minister = MINISTER_CANDIDATES[ministerId];
        if (minister && minister.effect) {
            if (minister.effect.gdpGrowthModifier) state.government.gdpGrowthModifier -= minister.effect.gdpGrowthModifier;
            // ... (เพิ่ม effect อื่นๆ ที่ต้องรีเซ็ต)
        }
    }

    // [!! ส่วนที่แก้ไข !!]
    // รีเซ็ตบัฟจาก "รองนายกรัฐมนตรี"
    state.government.deputyPms.forEach(dpmSlot => {
        if (dpmSlot) {
            // 1. ดึง ID ที่ถูกต้องจาก dpmSlot.dpmId
            const dpm = DEPUTY_PM_CANDIDATES[dpmSlot.dpmId]; 
            
            // 2. ตรวจสอบ dpm ที่หาเจอ
            if (dpm && dpm.effect) {
                if (dpm.effect.gdpGrowthModifier) state.government.gdpGrowthModifier -= dpm.effect.gdpGrowthModifier;
                if (dpm.effect.publicOpinionModifier) state.government.publicOpinion -= dpm.effect.publicOpinionModifier;
                if (dpm.effect.happinessModifier) state.happiness -= dpm.effect.happinessModifier;
                if (dpm.effect.tempModifier) state.economy.tempModifier -= dpm.effect.tempModifier;
                // ... (เพิ่ม effect อื่นๆ ที่ต้องรีเซ็ต)
            }
            state.activeBuffs.forEach(buff => {
        if (buff.id === 'royal_project') {
            state.government.gdpGrowthModifier -= 0.00015;
            state.government.publicOpinion -= 1;
            state.happiness -= 0.5;
                }
            });
        }
    
    });
}


/**
 * [ฟังก์ชันใหม่] นำบัฟของรัฐมนตรีในคณะรัฐมนตรีปัจจุบันมาใช้งาน
 */
   /**
 * [ฟังก์ชันที่แก้ไข] นำบัฟของกระทรวง, รัฐมนตรี, และรองนายกฯ มาใช้งาน
 */
/**
 * [ฟังก์ชันที่แก้ไข] นำบัฟของกระทรวง, รัฐมนตรี, และรองนายกฯ มาใช้งาน
 */
function applyMinisterBuffs() {
    // รีเซ็ตตัวคูณเริ่มต้นก่อนคำนวณใหม่ทุกครั้ง
    state.government.currentUpkeepModifier = 1.0;
    state.government.currentDebtPaymentModifier = 1.0;

    // 1. วนลูปสำหรับ "กระทรวง" และ "รัฐมนตรี"
    for (const ministryId in state.government.cabinet) {
        const ministerId = state.government.cabinet[ministryId];
        const ministry = MINISTRIES[ministryId];
        const minister = MINISTER_CANDIDATES[ministerId];

        if (ministry && ministry.effect) {
            if (ministry.effect.gdpGrowthModifier) state.government.gdpGrowthModifier += ministry.effect.gdpGrowthModifier;
            // ... (เพิ่ม effect อื่นๆ ตามต้องการ)
        }
        if (minister && minister.effect) {
            if (minister.effect.gdpGrowthModifier) state.government.gdpGrowthModifier += minister.effect.gdpGrowthModifier;
            // ... (เพิ่ม effect อื่นๆ ตามต้องการ)
        }
    }
    
    // 2. วนลูปสำหรับ "รองนายกรัฐมนตรี"
    state.government.deputyPms.forEach(dpmSlot => {
        if (dpmSlot) {
           const dpm = DEPUTY_PM_CANDIDATES[dpmSlot.dpmId]; // <<-- [!! จุดแก้ไข !!] เปิด Comment บรรทัดนี้
            if (dpm && dpm.effect) {
                if (dpm.effect.gdpGrowthModifier) state.government.gdpGrowthModifier += dpm.effect.gdpGrowthModifier;
                // ... (เพิ่ม effect อื่นๆ ตามต้องการ)
            }
        }
    });
    
    state.government.publicOpinion = Math.max(0, Math.min(100, state.government.publicOpinion));
    state.happiness = Math.max(0, Math.min(100, state.happiness));
}


// --- [!! โค้ดใหม่ทั้งหมด วางในโซน Player Actions !!] ---

// main.js -> Player Actions

// main.js -> Player Actions

// วางทับของเดิม
window.startRocketPartResearch = (businessId, partId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business || business.state.researching || business.state.blueprints.includes(partId)) return;
    const partData = ROCKET_PARTS[partId];
    business.state.researching = { partId: partId, powerRemaining: partData.researchTime };
    addLogEntry(`"${business.name}" เริ่มวิจัย "${partData.name}"`, 'info');
    renderBusiness();
};

// เพิ่มฟังก์ชันใหม่
// main.js -> Player Actions

window.startRocketPartProduction = (businessId, partId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    const partData = ROCKET_PARTS[partId];
    if (business.cash < partData.productionCost) {
        showEvent({ title: 'เงินทุนไม่พอ!', description: 'ไม่มีเงินทุนเพียงพอที่จะเริ่มผลิตชิ้นส่วนนี้' });
        return;
    }
    business.cash -= partData.productionCost;
    business.state.manufacturing.push({
        id: Date.now() + Math.random(),
        partId: partId,
        // --- [!! จุดแก้ไข !!] ---
        powerRemaining: partData.productionTime // ใช้เวลาผลิตแทนราคา
    });
    addLogEntry(`เริ่มผลิต "${partData.name}" 1 ชิ้น`, 'info');
    renderBusiness();
};

// เพิ่มฟังก์ชันใหม่
window.prepareSpaceMission = (businessId, missionId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business || business.state.missionControl) return;
    const missionData = MISSIONS[missionId];
    if (business.cash < missionData.launchCost) {
        showEvent({ title: 'เงินทุนไม่พอ!', description: 'ไม่มีเงินทุนเพียงพอสำหรับค่าใช้จ่ายในการปล่อยจรวด' });
        return;
    }

    for (const partId of missionData.requiredParts) {
        if ((business.state.partsInventory[partId] || 0) < 1) {
            showEvent({ title: 'ชิ้นส่วนไม่ครบ!', description: `ขาดแคลนชิ้นส่วน: ${ROCKET_PARTS[partId].name}` });
            return;
        }
    }
    
    business.cash -= missionData.launchCost;
    missionData.requiredParts.forEach(partId => {
        business.state.partsInventory[partId]--;
    });

    business.state.missionControl = { 
        missionId: missionId, 
        daysUntilLaunch: 15, // เพิ่มเวลานับถอยหลัง
        successChanceBonus: 0 // โบนัสที่ได้จากการเตรียมการ
    };
    addLogEntry(`"${business.name}" เริ่มการเตรียมปล่อยจรวดสำหรับภารกิจ "${missionData.name}"!`, 'info');
    renderBusiness();
};

window.installServerRack = (businessId) => {
    const business = state.businesses.find(b => b.id === businessId);
    const cost = 100000;
    if (!business || business.cash < cost) return;
    
    const maxCapacity = business.state.powerGridLevel * 50;
    if (business.state.serverRacks >= maxCapacity) {
        showEvent({ title: 'ขยายไม่ได้', description: 'ความจุของโครงข่ายไฟฟ้าเต็มแล้ว กรุณาอัปเกรดโครงข่ายไฟฟ้าก่อน' });
        return;
    }

    business.cash -= cost;
    business.state.serverRacks++;
    addLogEntry(`"${business.name}" ติดตั้ง Server Rack ใหม่ 1 ชั้น`, 'success');
    renderBusiness();
};

window.upgradeDataCenterInfra = (businessId, type) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;

    let cost = 0;
    if (type === 'power') {
        cost = business.state.powerGridLevel * 2000000;
        if (business.cash < cost) return;
        business.cash -= cost;
        business.state.powerGridLevel++;
        addLogEntry(`โครงข่ายไฟฟ้าของ "${business.name}" ถูกอัปเกรดเป็น Level ${business.state.powerGridLevel}!`, 'success');
    } else if (type === 'cooling') {
        cost = business.state.coolingSystemLevel * 1500000;
        if (business.cash < cost) return;
        business.cash -= cost;
        business.state.coolingSystemLevel++;
        addLogEntry(`ระบบหล่อเย็นของ "${business.name}" ถูกอัปเกรดเป็น Level ${business.state.coolingSystemLevel}!`, 'success');
    }
    renderBusiness();
};

window.setDataCenterService = (businessId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    
    const serviceId = document.getElementById(`service-select-${business.id}`).value;
    business.state.offeredService = serviceId;
    addLogEntry(`"${business.name}" เปลี่ยนบริการหลักเป็น "${CLOUD_SERVICES[serviceId].name}"`, 'info');
    renderBusiness();
};

window.launchFilm = (businessId, campaignId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business || !business.state.postProduction) return;

    const campaign = MARKETING_CAMPAIGNS[campaignId];
    if (business.cash < campaign.cost) return;

    business.cash -= campaign.cost;
    const filmData = business.state.postProduction;
    const projectData = FILM_PROJECTS[filmData.projectId];
    
    // คำนวณ "กระแส" เริ่มต้น
    const marketingPower = getEmployeeEfficiency(business, ['film_marketing_specialist', 'general_manager']);
    const initialBuzz = projectData.boxOfficePotential * campaign.buzzMultiplier * (1 + (marketingPower / 100)) * (1 + (business.state.reputation / 100));

    business.state.releasingFilm = {
        projectId: filmData.projectId,
        name: projectData.name, // เก็บชื่อไว้เลย
        quality: filmData.quality,
        initialBuzz: initialBuzz,
        daysInTheaters: 0,
        totalBoxOffice: 0
    };

    business.state.postProduction = null;
    addLogEntry(`ภาพยนตร์ "${projectData.name}" เริ่มเข้าฉายด้วยแคมเปญ "${campaign.name}"!`, 'success');
    renderBusiness();
};

window.establishFaculty = (businessId, facultyId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    const faculty = FACULTIES[facultyId];
    if (business.cash < faculty.establishmentCost || business.state.faculties.includes(facultyId)) return;

    business.cash -= faculty.establishmentCost;
    business.state.faculties.push(facultyId);
    addLogEntry(`มหาวิทยาลัย "${business.name}" จัดตั้ง "${faculty.name}" สำเร็จ!`, 'success');
    renderBusiness();
};

window.approveCourse = (businessId, courseId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business || business.state.offered_courses.includes(courseId)) return;

    business.state.offered_courses.push(courseId);
    addLogEntry(`มหาวิทยาลัย "${business.name}" เปิดหลักสูตร "${EDUCATION[courseId].name}" ใหม่!`, 'success');
    renderBusiness();
};

// main.js -> วางไว้โซน Player Actions ใกล้ๆ กับ openRoute
window.cancelRoute = (businessId, routeId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;

    const routeIndex = business.routes.findIndex(r => r.id === routeId);
    if (routeIndex > -1) {
        const routeInfo = business.routes[routeIndex];
        const routeData = AIRLINE_ROUTES[routeInfo.routeId];
        
        business.routes.splice(routeIndex, 1);
        
        addLogEntry(`ยกเลิกเส้นทางบิน "${routeData.name}" สำเร็จ! เครื่องบินที่ใช้ในเส้นทางนี้กลับมาว่างแล้ว`, 'success');
        renderBusiness(); // อัปเดตหน้าจอธุรกิจทันที
    }
};
// [!! วางทับฟังก์ชัน renderDeputyPmManagement เดิมทั้งหมด !!]
function renderDeputyPmManagement() {
    const container = document.getElementById('deputyPmManagementContainer');
    if (!container) return;

    const isPrimeMinister = state.career.id === 'politician' && CAREERS.politician.levels[state.career.level].name === 'นายกรัฐมนตรี';

    if (!isPrimeMinister) {
        container.innerHTML = '';
        container.classList.add('hidden');
        return;
    }

    container.classList.remove('hidden');

    // 1. หารายชื่อกระทรวงทั้งหมดที่ "ยังไม่ได้" ถูกมอบหมายให้ใคร
    const allOverseenMinistries = state.government.deputyPms
        .filter(Boolean) // กรอง slot ที่เป็น null ออก
        .flatMap(dpm => dpm.oversees); // รวม array 'oversees' ทั้งหมดเป็น array เดียว

    const unassignedMinistries = Object.keys(MINISTRIES)
        .filter(id => !allOverseenMinistries.includes(id));

    // 2. สร้าง HTML หลัก
    let html = `<hr class="my-6 border-dashed"><h2 class="text-2xl font-bold mb-4">ทีมรองนายกรัฐมนตรี (4 ตำแหน่ง)</h2>`;
    html += `<div class="grid md:grid-cols-2 lg:grid-cols-2 gap-6">`; // แก้เป็น 2 columns เพื่อพื้นที่ที่กว้างขึ้น

    const appointedDpmIds = new Set(state.government.deputyPms.filter(Boolean).map(d => d.dpmId));
    const availableCandidates = state.government.dailyDeputyPmCandidates.filter(c => !appointedDpmIds.has(c.id));

    // 3. วนลูปสร้าง Card สำหรับรองนายกฯ 4 คน
    for (let i = 0; i < 4; i++) {
        const dpmSlot = state.government.deputyPms[i];

        html += `<div class="p-4 border rounded-lg bg-gray-50 flex flex-col">`;
        html += `<h3 class="font-bold text-lg border-b pb-2 mb-3">รองนายกฯ คนที่ ${i + 1}</h3>`;

        if (dpmSlot) {
           const dpm = DEPUTY_PM_CANDIDATES[dpmSlot.dpmId];
            html += `
                <div class="text-center mb-4">
                    <p class="font-semibold">${dpm.name}</p>
                    <p class="text-xs text-gray-600 italic mt-1">"${dpm.description}"</p>
                </div>
                
                <div class="mb-4">
                    <h4 class="font-semibold text-sm mb-2">กระทรวงในกำกับดูแล:</h4>
                    <div class="space-y-2 text-sm">
                        ${dpmSlot.oversees.length > 0 ? dpmSlot.oversees.map(mId => `
                            <div class="flex justify-between items-center bg-white p-2 rounded">
                                <span>${MINISTRIES[mId].name}</span>
                                <button class="text-red-500 hover:text-red-700 text-xs" onclick="removeMinistryFromDpm(${i}, '${mId}')">ถอดถอน</button>
                            </div>
                        `).join('') : '<p class="text-xs text-gray-400">ยังไม่มีกระทรวงในกำกับ</p>'}
                    </div>
                </div>

                <div class="mt-auto pt-4 border-t">
                    <h4 class="font-semibold text-sm mb-2">มอบหมายกระทรวง:</h4>
                    <div class="flex gap-2">
                        <select id="assign-ministry-select-${i}" class="w-full border rounded px-2 py-1 text-sm bg-white">
                            <option value="">-- เลือกกระทรวง --</option>
                            ${unassignedMinistries.map(mId => `<option value="${mId}">${MINISTRIES[mId].name}</option>`).join('')}
                        </select>
                        <button class="bg-blue-600 text-white px-3 py-1 rounded text-sm" onclick="assignMinistryToDpm(${i})">มอบหมาย</button>
                    </div>
                </div>

                <button class="w-full bg-red-600 text-white text-sm py-1 rounded hover:bg-red-700 mt-4" onclick="dismissDeputyPm(${i})">
                    ปลดจากตำแหน่ง
                </button>
            `;
        } else {
            // ส่วนแสดงเมื่อตำแหน่งว่าง
            html += `<p class="text-sm font-semibold text-center text-gray-500 mb-3 flex-grow">ตำแหน่งว่าง</p>`;
            if (availableCandidates.length > 0) {
                html += `<div class="space-y-2 max-h-60 overflow-y-auto pr-2 mt-auto">`;
                availableCandidates.forEach(candidate => {
                    html += `
                        <div class="p-2 border rounded bg-white text-center">
                            <p class="font-semibold text-sm">${candidate.name}</p>
                            <p class="text-xs text-gray-500 mb-1">"${candidate.description}"</p>
                            <button class="w-full bg-green-600 text-white text-xs py-1 rounded hover:bg-green-700" onclick="appointDeputyPm(${i}, '${candidate.id}')">
                                แต่งตั้ง
                            </button>
                        </div>
                    `;
                });
                html += `</div>`;
            } else {
                html += `<p class="text-xs text-center text-gray-400 mt-auto">ไม่มีแคนดิเดตเหลือสำหรับวันนี้</p>`;
            }
        }
        html += `</div>`;
    }

    html += `</div>`;
    
    // ต่อท้าย HTML ของ Cabinet เดิม
    container.innerHTML = html;
}

/**
 * [ฟังก์ชันใหม่] สุ่มแคนดิเดตรองนายกรัฐมนตรีสำหรับแต่ละวัน
 */


/**
 * [ฟังก์ชันใหม่] ปลดรองนายกรัฐมนตรี
 */
window.dismissDeputyPm = (slotIndex) => {
    if (slotIndex < 0 || slotIndex > 3) return;

    const dismissedDpmId = state.government.deputyPms[slotIndex];
    if (dismissedDpmId) {
        const dpm = DEPUTY_PM_CANDIDATES ? DEPUTY_PM_CANDIDATES[dismissedDpmId] : null;
        state.government.deputyPms[slotIndex] = null; // ทำให้ตำแหน่งว่าง
        addLogEntry(`คุณได้ปลด "${dpm ? dpm.name : 'รองนายกฯ'}" ออกจากตำแหน่งรองนายกรัฐมนตรี`, 'warning');
        updateUI();
    }
};
window.appointMinister = (ministryId, candidateId) => {
    const minister = MINISTER_CANDIDATES[candidateId];
    if (!minister) return;

    // ลบรัฐมนตรีคนเก่า (ถ้ามี) ก่อนแต่งตั้งคนใหม่
    if (state.government.cabinet[ministryId]) {
        delete state.government.cabinet[ministryId];
    }

    state.government.cabinet[ministryId] = candidateId;
    addLogEntry(`คุณได้แต่งตั้ง "${minister.name}" เป็นรัฐมนตรีว่าการ${MINISTRIES[ministryId].name}`, 'success');
    updateUI();
};

/**
 * [ฟังก์ชันใหม่] ปลดรัฐมนตรีออกจากตำแหน่ง
 */
window.dismissMinister = (ministryId) => {
    const dismissedMinisterId = state.government.cabinet[ministryId];
    if (!dismissedMinisterId) return;

    const minister = MINISTER_CANDIDATES[dismissedMinisterId];
    delete state.government.cabinet[ministryId];
    
    addLogEntry(`คุณได้ปลด "${minister.name}" ออกจากตำแหน่งรัฐมนตรีว่าการ${MINISTRIES[ministryId].name}`, 'warning');
    updateUI();
};

// --- 🖥️ ฟังก์ชันการแสดงผล UI เฉพาะส่วน (UI Rendering Functions) ---



// --- 🖱️ ฟังก์ชันจัดการการกระทำของผู้เล่น (Player Actions) ---
// main.js -> Player Actions

window.buyLuxuryGood = (itemId) => {
    const itemIndex = state.luxuryMarket.findIndex(i => i.id === itemId);
    if (itemIndex === -1) return;

    const item = state.luxuryMarket[itemIndex];
    if (state.cash < item.currentPrice) return;

    state.cash -= item.currentPrice;

    if (!state.assets.luxuryGoods) state.assets.luxuryGoods = [];
    state.assets.luxuryGoods.push({
        id: item.id,
        templateId: item.templateId || null,
        name: item.name,
        category: item.category,
        purchasePrice: item.currentPrice,
        currentValue: item.currentPrice
    });

    state.luxuryMarket.splice(itemIndex, 1);
    addLogEntry(`คุณได้ซื้อ ${item.name} เข้ามาเป็นของสะสม!`, 'success');
    updateUI();
};

window.sellLuxuryGood = (itemId) => {
    const itemIndex = state.assets.luxuryGoods.findIndex(i => i.id === itemId);
    if (itemIndex === -1) return;

    const item = state.assets.luxuryGoods[itemIndex];
    state.cash += item.currentValue;

    const profit = item.currentValue - item.purchasePrice;
    
    state.assets.luxuryGoods.splice(itemIndex, 1);
    addLogEntry(`คุณขาย ${item.name} ได้เงิน $${Math.floor(item.currentValue).toLocaleString()} (กำไร ${Math.floor(profit).toLocaleString()})`, 'success');
    updateUI();
};

window.bidWasteContract = (businessId) => {
    const business = state.businesses.find(b => b.id === businessId);
    const cost = 5000000;
    if (!business || business.cash < cost) return;

    business.cash -= cost;
    const managerPower = getEmployeeEfficiency(business, ['recycling_manager', 'general_manager']);
    const successChance = 0.5 + (managerPower / 200);

    if (Math.random() < successChance) {
        business.state.collectionContracts++;
        addLogEntry(`🎉 บริษัท "${business.name}" ชนะการประมูล! ได้รับสัญญาเก็บขยะใหม่ 1 สัญญา`, 'success');
    } else {
        addLogEntry(`บริษัท "${business.name}" แพ้การประมูลสัญญาเก็บขยะ`, 'error');
    }
    renderBusiness();
};

window.buyWasteTruck = (businessId) => {
    const business = state.businesses.find(b => b.id === businessId);
    const cost = 1500000;
    if (!business || business.cash < cost) return;
    business.cash -= cost;
    business.state.trucks++;
    addLogEntry(`"${business.name}" ซื้อรถเก็บขยะใหม่ 1 คัน`, 'success');
    renderBusiness();
};

window.upgradeRecyclingCenter = (businessId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business || business.state.recyclingCenterLevel >= RECYCLING_UPGRADES.length) return;
    const nextUpgrade = RECYCLING_UPGRADES[business.state.recyclingCenterLevel];
    if (business.cash < nextUpgrade.cost) return;

    business.cash -= nextUpgrade.cost;
    business.state.recyclingCenterLevel++;
    addLogEntry(`"${business.name}" อัปเกรดศูนย์คัดแยกเป็น "${nextUpgrade.name}" สำเร็จ!`, 'success');
    renderBusiness();
};

// main.js -> Player Actions

// main.js -> Player Actions

// main.js -> Player Actions

window.scoutNewPlayers = (businessId) => {
    const business = state.businesses.find(b => b.id === businessId);
    const cost = 500000;
    if (!business || business.cash < cost) return;

    business.cash -= cost;
    business.state.scoutedPlayers = [];
    const scoutPower = getEmployeeEfficiency(business, ['scout']);
    const numToFind = 2 + Math.floor(scoutPower / 20);

    for (let i = 0; i < numToFind; i++) {
        const age = Math.floor(Math.random() * 12) + 18;
        const skill = (Math.random() * 30) + (10 * (4 - business.state.league.division)) + (scoutPower / 5);
        const salary = Math.floor(skill * 150 + age * 100);
        const signingBonus = salary * 50 * (Math.random() + 0.5);
        
        // --- [!! จุดแก้ไขที่สำคัญ !!] ---
        // เพิ่ม morale และ contractYears เข้าไปให้ครบ
        business.state.scoutedPlayers.push({
            id: Date.now() + i, name: PLAYER_NAMES[Math.floor(Math.random() * PLAYER_NAMES.length)],
            age, skill, salary, signingBonus, 
            contractYears: Math.floor(Math.random() * 3) + 1, 
            morale: 50
        });
        // --- [!! สิ้นสุดจุดแก้ไข !!] ---
    }
    renderBusiness();
};

window.signPlayer = (businessId, playerId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    const playerIndex = business.state.scoutedPlayers.findIndex(p => p.id === playerId);
    if (playerIndex === -1) return;

    const player = business.state.scoutedPlayers[playerIndex];
    if (business.cash < player.signingBonus) {
        showEvent({ title: 'เงินไม่พอ!', description: 'ไม่มีเงินพอจ่ายค่าเซ็นสัญญา' });
        return;
    }
    business.cash -= player.signingBonus;
    business.state.roster.push({ ...player, status: 'Active' });
    business.state.scoutedPlayers.splice(playerIndex, 1);
    addLogEntry(`สโมสร "${business.name}" เซ็นสัญญาคว้าตัว "${player.name}" สำเร็จ!`, 'success');
    renderBusiness();
};

window.releasePlayer = (businessId, playerId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    business.state.roster = business.state.roster.filter(p => p.id !== playerId);
    addLogEntry(`สโมสรได้ปล่อยตัวนักเตะออกจากทีม`, 'warning');
    renderBusiness();
};

window.upgradeStadium = (businessId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business || business.state.stadiumLevel >= STADIUM_UPGRADES.length) return;
    const nextStadium = STADIUM_UPGRADES[business.state.stadiumLevel];
    if (business.cash < nextStadium.cost) return;

    business.cash -= nextStadium.cost;
    business.state.stadiumLevel++;
    addLogEntry(`สโมสร "${business.name}" ได้อัปเกรดสนามเป็น "${nextStadium.name}"!`, 'success');
    renderBusiness();
};


window.setMarketingBudget = (businessId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;

    const budgetInput = document.getElementById(`mkt-budget-${business.id}`);
    const budget = parseInt(budgetInput.value);
    if (isNaN(budget) || budget < 0) return;

    business.state.themePark.marketingBudget = budget;
    addLogEntry(`ตั้งงบการตลาดรายวันสำหรับสวนสนุกเป็น $${budget.toLocaleString()}`, 'success');
    renderBusiness();
};
window.buildThemeParkAttraction = (businessId, attractionId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    const attractionData = THEME_PARK_ATTRACTIONS[attractionId];
    if (business.cash < attractionData.buildCost || business.state.themePark.attractions.includes(attractionId)) return;

    business.cash -= attractionData.buildCost;
    business.state.themePark.attractions.push(attractionId);
    addLogEntry(`สวนสนุกของ "${business.name}" ได้สร้างเครื่องเล่นใหม่: ${attractionData.name}!`, 'success');
    renderBusiness();
};

window.buildThemeParkExpansion = (businessId, expansionId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    const expansionData = THEME_PARK_EXPANSIONS[expansionId];
    if (business.cash < expansionData.cost || business.state.themePark.expansions.includes(expansionId)) return;

    business.cash -= expansionData.cost;
    business.state.themePark.expansions.push(expansionId);
    addLogEntry(`สวนสนุกของ "${business.name}" ได้ขยายโซน "${expansionData.name}" สำเร็จ!`, 'success');
    renderBusiness();
};

window.setThemeParkTicketPrice = (businessId, price) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    business.state.themePark.ticketPrice = parseInt(price);
    renderBusiness(); // อัปเดต UI เพื่อแสดงราคาใหม่
};

window.startFashionCollection = (businessId, collectionId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business || business.state.activeCollection) return;
    const collectionData = FASHION_COLLECTIONS[collectionId];
    if (business.cash < collectionData.devCost) return;

    business.cash -= collectionData.devCost;
    business.state.activeCollection = {
        collectionId: collectionId,
        powerRemaining: collectionData.devTime
    };
    addLogEntry(`แบรนด์ "${business.name}" เริ่มออกแบบคอลเลคชั่น "${collectionData.name}"!`, 'info');
    renderBusiness();
};

window.runFashionShow = (businessId) => {
    const business = state.businesses.find(b => b.id === businessId);
    const cost = 2000000;
    if (!business || business.cash < cost) return;

    business.cash -= cost;
    const reputationGain = 10 + (Math.random() * 15);
    business.state.reputation = Math.min(100, business.state.reputation + reputationGain);
    
    addLogEntry(`แบรนด์ "${business.name}" จัดงานแฟชั่นโชว์สุดอลังการ! ชื่อเสียงเพิ่มขึ้น ${reputationGain.toFixed(1)} คะแนน`, 'success');
    renderBusiness();
};
window.buyDevelopmentLand = (businessId, landType) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    const landData = LAND_TYPES[landType];
    if (business.cash < landData.basePrice) return;

    business.cash -= landData.basePrice;
    business.state.landBank.push({
        id: Date.now(),
        type: landType,
        purchasePrice: landData.basePrice
    });
    addLogEntry(`"${business.name}" ซื้อ${landData.name} สำเร็จ!`, 'success');
    renderBusiness();
};

window.startDevelopmentProject = (businessId, projectId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business || business.state.activeProject) return;

    const projectData = DEVELOPMENT_PROJECTS[projectId];
    const landIndex = business.state.landBank.findIndex(l => l.type === projectData.landType);
    
    if (landIndex === -1 || business.cash < projectData.devCost) {
        showEvent({ title: 'ไม่สามารถเริ่มได้', description: 'มีเงินทุนหรือที่ดินไม่เพียงพอสำหรับโครงการนี้' });
        return;
    }

    const landToUse = business.state.landBank[landIndex];
    business.cash -= projectData.devCost;

    business.state.activeProject = {
        projectId: projectId,
        landId: landToUse.id,
        powerRemaining: projectData.devTime
    };

    addLogEntry(`บริษัท "${business.name}" เริ่มโครงการ "${projectData.name}"!`, 'info');
    renderBusiness();
};
window.acceptSecurityContract = (businessId, contractId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    const contractIndex = business.state.availableContracts.findIndex(c => c.id === contractId);
    if (contractIndex === -1) return;

    const contractData = business.state.availableContracts[contractIndex];
    
    // ตรวจสอบว่ามีพนักงานสำหรับสัญญานั้นๆ หรือไม่
    const hasPhysicalTeam = business.employees.some(e => e.type === 'security_guard');
    const hasCyberTeam = business.employees.some(e => e.type === 'cybersecurity_specialist');

    if ((contractData.type === 'Physical' && !hasPhysicalTeam) || (contractData.type === 'Cyber' && !hasCyberTeam)) {
        showEvent({ title: 'บุคลากรไม่พร้อม!', description: `คุณต้องมีพนักงาน ${contractData.type === 'Physical' ? 'รักษาความปลอดภัย' : 'Cybersecurity'} ก่อนรับสัญญานี้` });
        return;
    }

    business.state.activeContracts.push({
        id: Date.now(),
        contractId: contractData.id,
        powerRemaining: contractData.requiredPower,
        daysRemaining: contractData.duration
    });
    business.state.availableContracts.splice(contractIndex, 1);
    addLogEntry(`บริษัท "${business.name}" ได้รับสัญญา "${contractData.name}"`, 'info');
    renderBusiness();
};

window.buySecurityEquipment = (businessId, equipmentId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    const eqData = SECURITY_EQUIPMENT[equipmentId];
    if (business.cash < eqData.cost || business.state.equipment.includes(equipmentId)) return;

    business.cash -= eqData.cost;
    business.state.equipment.push(equipmentId);
    addLogEntry(`"${business.name}" จัดซื้อ ${eqData.name} ใหม่`, 'success');
    renderBusiness();
};

window.buildBreweryFarm = (businessId) => {
    const business = state.businesses.find(b => b.id === businessId);
    const cost = 200000;
    if (!business || business.cash < cost) return;
    business.cash -= cost;
    business.state.farms++;
    addLogEntry(`"${business.name}" สร้างฟาร์มข้าวบาร์เลย์แห่งใหม่สำเร็จ!`, 'success');
    renderBusiness();
};

window.buyBreweryIngredients = (businessId, materialId) => {
    const business = state.businesses.find(b => b.id === businessId);
    const materialData = BUSINESS_TYPES.brewery.materials.find(m => m.id === materialId);
    const amount = parseInt(document.getElementById(`buy-barley-amount-${business.id}`).value);
    if (!business || !materialData || !amount || amount <= 0) return;
    const totalCost = amount * materialData.cogs;
    if (business.cash < totalCost) return;

    business.cash -= totalCost;
    business.inventory[materialId] = (business.inventory[materialId] || 0) + amount;
    addLogEntry(`สั่งซื้อ ${materialData.name} จำนวน ${amount} หน่วย`, 'info');
    renderBusiness();
};

window.startBreweryProduction = (businessId, beverageId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business || business.state.brewhouse) return;
    const beverage = BEVERAGE_TYPES[beverageId];
    const materialNeeded = beverage.materialCost.barley;
    const brewerPower = getEmployeeEfficiency(business, ['brewer', 'master_distiller']);
    const productionAmount = brewerPower * 10;
    
    if ((business.inventory['barley'] || 0) < materialNeeded * productionAmount) {
        showEvent({ title: 'วัตถุดิบไม่พอ!', description: `ต้องใช้ข้าวบาร์เลย์อย่างน้อย ${materialNeeded * productionAmount} หน่วย` });
        return;
    }

    business.inventory['barley'] -= materialNeeded * productionAmount;
    business.state.brewhouse = { beverageId: beverageId, daysRemaining: beverage.productionTime };
    addLogEntry(`เริ่มผลิต ${beverage.name} ล็อตใหม่`, 'info');
    renderBusiness();
};

window.buyBreweryBarrel = (businessId, barrelType) => {
    const business = state.businesses.find(b => b.id === businessId);
    const barrelData = BARREL_TYPES[barrelType];
    if (!business || business.cash < barrelData.cost) return;

    business.cash -= barrelData.cost;
    business.state.barrels.push({ id: Date.now(), type: barrelType, content: null });
    addLogEntry(`ซื้อ ${barrelData.name} ใหม่ 1 ถัง`, 'success');
    renderBusiness();
};

window.fillBarrel = (businessId, barrelId) => {
    const business = state.businesses.find(b => b.id === businessId);
    const barrel = business.state.barrels.find(b => b.id === barrelId);
    const barrelData = BARREL_TYPES[barrel.type];
    const rawWhiskeyStock = business.inventory['raw_whiskey'] || 0;
    if (!barrel || barrel.content || rawWhiskeyStock < barrelData.capacity) {
        showEvent({ title: 'ไม่สามารถเติมได้', description: `ถังไม่ว่างหรือมีวิสกี้ดิบไม่พอ (ต้องการ ${barrelData.capacity} หน่วย)` });
        return;
    }
    
    business.inventory['raw_whiskey'] -= barrelData.capacity;
    barrel.content = {
        beverageId: 'whiskey',
        units: barrelData.capacity,
        daysAged: 0,
        value: BEVERAGE_TYPES.whiskey.basePrice * barrelData.capacity
    };
    renderBusiness();
};

// main.js -> Player Actions

// main.js -> Player Actions

// main.js -> Player Actions

window.bottleAgedProduct = (businessId, rawMaterialId, barrelId = null) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;

    const bizState = business.state; 

    if (barrelId) {
        const barrel = bizState.barrels.find(b => b.id === barrelId);
        if (!barrel || !barrel.content) return;

        const content = barrel.content;
        bizState.lastWhiskeyValue = content.value / content.units;
        business.inventory['aged_whiskey'] = (business.inventory['aged_whiskey'] || 0) + content.units;
        barrel.content = null;
        addLogEntry(`บรรจุขวดวิสกี้อายุ ${content.daysAged} วัน จำนวน ${content.units} ขวด`, 'success');

    } else {
        const stock = business.inventory[rawMaterialId] || 0;
        if (stock <= 0) return;

        business.inventory['bottled_beer'] = (business.inventory['bottled_beer'] || 0) + stock;
        business.inventory[rawMaterialId] = 0;
        addLogEntry(`บรรจุขวดเบียร์จำนวน ${stock} ขวด`, 'success');
    }
    renderBusiness();
};

window.investInStartup = (businessId, dealId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    const dealIndex = business.state.dealFlow.findIndex(d => d.id === dealId);
    if (dealIndex === -1) return;

    const deal = business.state.dealFlow[dealIndex];
    if (business.cash < deal.investment) return;

    business.cash -= deal.investment;

    const newPortfolioCompany = {
        id: deal.id,
        name: deal.name,
        industry: deal.industry,
        valuation: deal.valuation,
        ownership: deal.investment / deal.valuation,
        daysInvested: 0,
        status: 'active',
        risk: deal.risk,
        initialInvestment: deal.investment
    };

    business.state.portfolio.push(newPortfolioCompany);
    business.state.dealFlow.splice(dealIndex, 1);

    addLogEntry(`VC "${business.name}" ได้ลงทุนใน "${deal.name}" เป็นจำนวนเงิน $${deal.investment.toLocaleString()}!`, 'success');
    renderBusiness();
};

window.scoutNewArtist = (businessId, artistType) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;

    const artistData = ARTIST_TYPES[artistType];
    if (business.cash < artistData.scoutCost) return;

    business.cash -= artistData.scoutCost;
    
    // สุ่มชื่อศิลปิน
    const firstNames = ["ลิซ่า", "เจนนี่", "จีซู", "โรเซ่", "แบมแบม", "แจ็คสัน", "มาร์ค", "จินยอง"];
    const lastNames = ["", "", "", "", "", "", "", ""];
    const randomName = `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`.trim();

    const newArtist = {
        id: Date.now(),
        name: randomName,
        type: artistType,
        popularity: artistData.basePopularity,
        isTraining: true,
        trainTimeRemaining: artistData.trainTime
    };

    business.state.artists.push(newArtist);
    addLogEntry(`A&R ของ "${business.name}" ค้นพบศิลปินใหม่ "${newArtist.name}" และเริ่มโปรแกรมฝึกทันที!`, 'success');
    renderBusiness();
};

window.openNewStore = (businessId, storeSize, cost) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business || business.cash < cost) return;

    business.cash -= cost;
    business.state.stores.push({
        id: Date.now(),
        size: storeSize,
        location: 'City Center' // สามารถเพิ่มระบบ Location ได้ในอนาคต
    });
    addLogEntry(`เครือข่าย "${business.name}" ได้เปิดสาขาใหม่ขนาด ${storeSize} สำเร็จ!`, 'success');
    renderBusiness();
};

window.buySupermarketStock = (businessId, productId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    const productData = BUSINESS_TYPES.supermarket_chain.products.find(p => p.id === productId);
    const amountInput = document.getElementById(`buy-amount-${business.id}-${productId}`);
    const amount = parseInt(amountInput.value);

    if (!productData || !amount || amount <= 0) return;

    const totalCost = amount * productData.cogs;
    if (business.cash < totalCost) {
        showEvent({ title: 'เงินทุนไม่พอ!', description: 'บริษัทไม่มีเงินทุนเพียงพอสำหรับสั่งซื้อสินค้า' });
        return;
    }

    business.cash -= totalCost;
    business.inventory[productId] = (business.inventory[productId] || 0) + amount;
    amountInput.value = '';
    addLogEntry(`สั่งซื้อ ${productData.name} จำนวน ${amount} หน่วยเข้าคลังกลาง`, 'info');
    renderBusiness();
};
window.buildNewHotel = (businessId, hotelType) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    const hotelData = HOTEL_TYPES[hotelType];
    if (business.cash < hotelData.buildCost) return;

    business.cash -= hotelData.buildCost;
    business.state.properties.push({
        id: Date.now(),
        type: hotelType,
        roomPriceTier: 2 // เริ่มต้นที่ราคา "ปานกลาง"
    });
    addLogEntry(`เครือโรงแรม "${business.name}" ได้สร้าง ${hotelData.name} แห่งใหม่สำเร็จ!`, 'success');
    renderBusiness();
};

window.setHotelRoomPrice = (businessId, propertyId, tier) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    const property = business.state.properties.find(p => p.id === propertyId);
    if (!property) return;
    
    property.roomPriceTier = parseInt(tier);
    // ไม่ต้องมี Log เพื่อไม่ให้รกเกินไป แต่สั่ง render ใหม่เพื่อให้ Label อัปเดต
    renderBusiness();
};
window.exploreNewSite = (businessId) => {
    const business = state.businesses.find(b => b.id === businessId);
    const cost = 250000;
    if (!business || business.cash < cost) return;

    const geologistPower = getEmployeeEfficiency(business, ['geologist']);
    business.cash -= cost;

    if (Math.random() < 0.1 + (geologistPower / 100)) { // โอกาสสำเร็จพื้นฐาน 10% + พลังนักธรณีวิทยา
        const richness = 10000 + Math.floor(Math.random() * 50000) * (1 + geologistPower / 50);
        const type = Math.random() < 0.7 ? 'iron_ore' : 'coal'; // 70% เจอแร่เหล็ก
        const newSite = {
            id: Date.now(),
            type: type,
            richness: richness,
            depletion: 0
        };
        business.state.sites.push(newSite);
        addLogEntry(`🎉 สำรวจสำเร็จ! ค้นพบแหล่ง${type === 'iron_ore' ? 'แร่เหล็ก' : 'ถ่านหิน'}ใหม่ มีความสมบูรณ์ ${Math.floor(richness).toLocaleString()} หน่วย`, 'success');
    } else {
        addLogEntry(`การสำรวจล้มเหลว... ไม่พบแหล่งแร่ใหม่ในบริเวณนี้`, 'error');
    }
    renderBusiness();
};

window.upgradeSmelter = (businessId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    const cost = (business.state.smelterLevel + 1) * 2000000;
    if (business.cash < cost) return;

    business.cash -= cost;
    business.state.smelterLevel++;
    addLogEntry(`โรงถลุงของ "${business.name}" ได้รับการอัปเกรดเป็น Level ${business.state.smelterLevel}!`, 'success');
    renderBusiness();
};

window.startPharmaResearch = (businessId, drugId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business || business.state.researching || business.state.inTrial) return;
    const drugData = PHARMA_DRUGS[drugId];
    if (!drugData || business.cash < drugData.researchCost) return;

    business.cash -= drugData.researchCost;
    business.state.researching = {
        drugId: drugId,
        timeRemaining: drugData.researchTime
    };
    addLogEntry(`บริษัท "${business.name}" เริ่มวิจัยยา "${drugData.name}"!`, 'info');
    renderBusiness();
};

window.setPharmaMarketing = (businessId, drugId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    const drug = business.state.patentedDrugs.find(d => d.drugId === drugId);
    if (!drug) return;

    const budgetInput = document.getElementById(`mkt-budget-${business.id}-${drugId}`);
    const budget = parseInt(budgetInput.value);
    if (isNaN(budget) || budget < 0) return;

    const costDifference = budget - drug.marketingBudget;
    if (business.cash < costDifference) {
        showEvent({ title: 'เงินทุนไม่พอ!', description: 'บริษัทไม่มีเงินทุนเพียงพอสำหรับงบการตลาดนี้' });
        budgetInput.value = drug.marketingBudget; // Reset to old value
        return;
    }

    business.cash -= costDifference;
    drug.marketingBudget = budget;
    addLogEntry(`ตั้งงบการตลาดสำหรับยา "${PHARMA_DRUGS[drugId].name}" เป็น $${budget.toLocaleString()}`, 'success');
    renderBusiness();
};

window.produceTvProgram = (businessId, programId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business || business.state.activeProduction) return;

    const programData = TV_PROGRAMS[programId];
    if (!programData || business.cash < programData.productionCost) return;

    business.cash -= programData.productionCost;
    business.state.activeProduction = {
        programId: programId,
        timeRemaining: programData.productionTime
    };
    addLogEntry(`สถานี "${business.name}" เริ่มผลิตรายการ "${programData.name}"!`, 'info');
    renderBusiness(); // อัปเดต UI ทันที
};

window.setTvSchedule = (businessId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;

    const offPeak = document.getElementById(`schedule-off-peak-${business.id}`).value;
    const primeTime = document.getElementById(`schedule-prime-time-${business.id}`).value;

    business.state.schedule.off_peak = offPeak || null;
    business.state.schedule.prime_time = primeTime || null;

    addLogEntry(`อัปเดตผังรายการสำหรับสถานี "${business.name}" เรียบร้อยแล้ว`, 'success');
    renderBusiness();
};

// --- ฟังก์ชันสำหรับแสดงผลปุ่มบริจาค ---
function renderPoliticalActions() {
    const container = document.getElementById('politicalActionsContainer');
    container.innerHTML = '';

    // จะแสดงผลก็ต่อเมื่อเป็นนักการเมืองเท่านั้น
    if (state.career.id === 'politician') {
        let html = `
            <h3 class="font-bold text-lg mb-2">การดำเนินการทางการเมือง</h3>
            <div class="p-4 border rounded-lg bg-gray-50 space-y-3">
                <div>
                    <p class="font-semibold text-sm">บริจาคเงินให้รัฐบาล</p>
                    <p class="text-xs text-gray-600 mb-2">ใช้เงินสดส่วนตัวของคุณเพื่อเพิ่มงบประมาณแผ่นดินและสร้างความนิยม</p>
                </div>
                <div class="flex items-center gap-2">
                    <input type="number" id="donationAmount" class="w-full border rounded px-2 py-1 text-sm" placeholder="จำนวนเงิน">
                    <button class="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700 text-sm whitespace-nowrap" onclick="donateToGovernment()">
                        บริจาค
                    </button>
                </div>
            </div>
        `;
        container.innerHTML = html;
    }
}

// --- ฟังก์ชันจัดการ Action การบริจาค ---
window.donateToGovernment = () => {
    const amountEl = document.getElementById('donationAmount');
    const amount = parseInt(amountEl.value);

    if (isNaN(amount) || amount <= 0) {
        showEvent({ title: "ผิดพลาด", description: "กรุณาใส่จำนวนเงินที่ถูกต้อง" });
        return;
    }
    if (state.cash < amount) {
        showEvent({ title: "เงินสดไม่เพียงพอ", description: "คุณมีเงินสดส่วนตัวไม่พอที่จะบริจาค" });
        return;
    }

    state.cash -= amount;
    state.government.budget += amount;

    // เพิ่มความนิยมตามจำนวนเงินที่บริจาค (ทุกๆ 1 ล้าน ได้ 1 คะแนน)
    const opinionGain = Math.floor(amount / 1000000);
    state.government.publicOpinion = Math.min(100, state.government.publicOpinion + opinionGain);

    addLogEntry(`คุณได้บริจาคเงินส่วนตัว $${amount.toLocaleString()} ให้กับรัฐบาล! ความนิยมเพิ่มขึ้น ${opinionGain} คะแนน`, 'success');
    amountEl.value = '';
    updateUI();
};
window.launchCreditCardProduct = (businessId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;

    const productData = BUSINESS_TYPES['bank'].availableProducts['credit_card'];
    if (business.cash >= productData.launchCost) {
        business.cash -= productData.launchCost;
        business.products.credit_card = {
            isActive: true,
            cardholders: 100 // เริ่มต้นที่ 100 คน
        };
        addLogEntry(`ธนาคาร "${business.name}" ได้เปิดแผนกบัตรเครดิตสำเร็จ!`, 'success');
        updateUI(); // สั่งให้ UI อัปเดตทันที
    }
};

// วางไว้ในส่วน 🖱️ ฟังก์ชันจัดการการกระทำของผู้เล่น (Player Actions)
// [!! เพิ่มฟังก์ชันใหม่นี้เข้าไปในโซน Player Actions !!]
window.buyFilmStudioUpgrade = (businessId, upgradeId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;

    const upgradeData = FILM_STUDIO_UPGRADES[upgradeId];
    if (!upgradeData) return;

    if (!business.state.upgrades) {
        business.state.upgrades = [];
    }

    if (business.cash >= upgradeData.cost && !business.state.upgrades.includes(upgradeId)) {
        business.cash -= upgradeData.cost;
        business.state.upgrades.push(upgradeId);
        addLogEntry(`สตูดิโอ "${business.name}" ได้ลงทุนอัปเกรด: ${upgradeData.name}!`, 'success');
        renderBusiness(); // อัปเดตหน้าจอทันที
    } else {
        showEvent({ title: 'ไม่สามารถอัปเกรดได้', description: 'มีเงินทุนไม่เพียงพอหรือคุณได้ติดตั้งอัปเกรดนี้ไปแล้ว' });
    }
};

window.greenlightFilmProject = (businessId, projectId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business || business.state.activeProject || business.state.releasingFilm) return;
    const projectData = FILM_PROJECTS[projectId];
    if (business.cash < projectData.productionCost) return;

    business.cash -= projectData.productionCost;
    business.state.activeProject = {
        projectId: projectId,
        powerRemaining: projectData.productionTime
    };
    addLogEntry(`สตูดิโอ "${business.name}" เปิดกล้องภาพยนตร์เรื่อง "${projectData.name}"!`, 'info');
    renderBusiness();
};

window.upgradeLogisticsHub = (businessId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business || business.state.hubLevel >= LOGISTICS_HUBS.length) return;
    const nextHub = LOGISTICS_HUBS[business.state.hubLevel];
    if (business.cash < nextHub.cost) return;

    business.cash -= nextHub.cost;
    business.state.hubLevel++;
    addLogEntry(`บริษัท "${business.name}" ได้อัปเกรดเป็น "${nextHub.name}"!`, 'success');
    renderBusiness();
};

window.buyLogisticsVehicle = (businessId, vehicleId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    const vehicleData = LOGISTICS_VEHICLES[vehicleId];
    if (business.cash < vehicleData.cost) return;

    business.cash -= vehicleData.cost;
    business.state.fleet.push({ id: Date.now(), type: vehicleId, condition: 100 });
    addLogEntry(`บริษัท "${business.name}" ซื้อ ${vehicleData.name} ใหม่ 1 คัน`, 'success');
    renderBusiness();
};

// main.js -> Player Actions

window.acceptLogisticsContract = (businessId, contractId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    const contractIndex = business.state.availableContracts.findIndex(c => c.id === contractId);
    if (contractIndex === -1) return;

    const availableContract = business.state.availableContracts[contractIndex];
    const totalFleetCapacity = business.state.fleet.reduce((sum, v) => sum + LOGISTICS_VEHICLES[v.type].capacity, 0);
    const usedCapacity = business.state.contracts.reduce((sum, c) => sum + c.cargoSize, 0);

    if ((usedCapacity + availableContract.cargoSize) > totalFleetCapacity || business.state.hubLevel === 0) {
        showEvent({ title: 'ไม่สามารถรับงานได้', description: 'ความสามารถในการขนส่งไม่เพียงพอ หรือยังไม่มีศูนย์กระจายสินค้า' });
        return;
    }

    // --- [!! จุดแก้ไขที่สำคัญ !!] ---
    // สร้าง object สัญญาใหม่โดยเปลี่ยนชื่อ 'duration' เป็น 'daysRemaining'
    const newActiveContract = {
        id: availableContract.id,
        name: availableContract.name,
        cargoSize: availableContract.cargoSize,
        revenue: availableContract.revenue,
        daysRemaining: availableContract.duration // <--- แก้ไขตรงนี้
    };
    
    business.state.contracts.push(newActiveContract);
    // --- [!! สิ้นสุดจุดแก้ไข !!] ---
    
    business.state.availableContracts.splice(contractIndex, 1);
    addLogEntry(`รับสัญญาขนส่ง "${availableContract.name}" เรียบร้อย`, 'info');
    renderBusiness();
};

window.requestBusinessLoan = (borrowerBusinessId) => {
    const borrowerBusiness = state.businesses.find(b => b.id === borrowerBusinessId);
    const bank = state.businesses.find(b => b.typeId === 'bank');

    if (!borrowerBusiness || !bank) {
        showEvent({ title: "ข้อผิดพลาด", description: "ไม่พบธุรกิจที่ร้องขอหรือธนาคารของคุณ" });
        return;
    }

    const amountStr = prompt(`ธุรกิจ "${borrowerBusiness.name}" ต้องการขอสินเชื่อจาก "${bank.name}" เป็นจำนวนเงิน:`, "100000");
    const amount = parseInt(amountStr);

    if (isNaN(amount) || amount <= 0) return;

    // สร้างคำขอสินเชื่อ
    const newLoan = {
        id: Date.now() + Math.random(),
        applicantName: `[ธุรกิจ] ${borrowerBusiness.name}`,
        amount: amount,
        term: 365, // กำหนดระยะเวลาเบื้องต้น
        riskProfile: 'ปานกลาง', // ธุรกิจมีความเสี่ยงปานกลาง
        
        // --- ข้อมูลใหม่สำหรับระบุว่าเป็นสินเชื่อธุรกิจ ---
        borrowerType: 'business',
        borrowerId: borrowerBusinessId
    };

    bank.pendingLoans.push(newLoan);
    showEvent({ title: "ส่งคำขอสำเร็จ!", description: `ส่งคำขอสินเชื่อจาก ${borrowerBusiness.name} ไปยัง ${bank.name} แล้ว กรุณาไปที่ธนาคารเพื่ออนุมัติ`});
    updateUI();
};

function renderBankUpgradesTab(business, actionsEl) {
    actionsEl.innerHTML = `<h4 class="font-bold mb-2">อัปเกรดเทคโนโลยีธนาคาร</h4><div class="space-y-3"></div>`;
    const upgradesContainer = actionsEl.querySelector('div');

    for (const upgradeId in BANK_UPGRADES) {
        const upgradeData = BANK_UPGRADES[upgradeId];
        const isPurchased = (business.upgrades || []).includes(upgradeId);
        let canPurchase = !isPurchased && business.cash >= upgradeData.cost;
        let purchaseReason = '';

        // ตรวจสอบเงื่อนไข (เหมือนของโรงพยาบาล)
        if (canPurchase && upgradeData.req.upgrades) {
            const missingUpgrades = upgradeData.req.upgrades.filter(id => !(business.upgrades || []).includes(id));
            if (missingUpgrades.length > 0) {
                canPurchase = false;
                purchaseReason = `(ต้องมี ${BANK_UPGRADES[missingUpgrades[0]].name} ก่อน)`;
            }
        }
        if (canPurchase && upgradeData.req.employees) {
            // (สามารถเพิ่มโค้ดตรวจสอบเงื่อนไขพนักงานได้ในอนาคต)
        }

        upgradesContainer.innerHTML += `
            <div class="flex justify-between items-center p-3 border rounded-lg bg-gray-50">
                <div>
                    <p class="font-semibold text-sm">${upgradeData.name}</p>
                    <p class="text-xs text-gray-600">${upgradeData.description}</p>
                </div>
                <button class="bg-purple-600 text-white text-sm px-3 py-1 rounded hover:bg-purple-700 disabled:bg-gray-400"
                        onclick="buyBankUpgrade(${business.id}, '${upgradeId}')" ${!canPurchase || isPurchased ? 'disabled' : ''}>
                    ${isPurchased ? 'ติดตั้งแล้ว' : `$${upgradeData.cost.toLocaleString()}`}
                    <span class="text-red-300 text-xs">${purchaseReason}</span>
                </button>
            </div>
        `;
    }
}

// เพิ่มฟังก์ชันนี้เข้าไปในส่วน Player Actions


function renderHospitalUI(business, type, infoEl, actionsEl) {
    // Info Container
    let totalUpgradeCost = (business.upgrades || []).reduce((sum, id) => sum + HOSPITAL_UPGRADES[id].cost, 0);
    infoEl.innerHTML = `
        <p class="text-sm text-gray-500">สถานะโรงพยาบาล</p>
        <p class="font-semibold mt-1">จำนวนผู้ป่วยที่รองรับ: ${business.employees.filter(e => e.type === 'doctor').length * 2 + business.employees.filter(e => e.type === 'nurse').length * 3 + 1}</p>
        <p class="text-sm mt-2">มูลค่าอุปกรณ์: <span class="text-blue-600">$${totalUpgradeCost.toLocaleString()}</span></p>
    `;

    // Actions Container
    actionsEl.innerHTML = `<h4 class="font-bold mb-2">อัปเกรดเครื่องมือแพทย์</h4><div class="space-y-3"></div>`;
    const upgradesContainer = actionsEl.querySelector('div');

    for (const upgradeId in HOSPITAL_UPGRADES) {
        const upgradeData = HOSPITAL_UPGRADES[upgradeId];
        const isPurchased = (business.upgrades || []).includes(upgradeId);
        let canPurchase = !isPurchased && business.cash >= upgradeData.cost;
        let purchaseReason = '';

        // ตรวจสอบเงื่อนไขพนักงาน
        if (upgradeData.req.employees) {
            for (const empType in upgradeData.req.employees) {
                const requiredCount = upgradeData.req.employees[empType];
                const currentCount = business.employees.filter(e => e.type === empType).length;
                if (currentCount < requiredCount) {
                    canPurchase = false;
                    purchaseReason = `(ต้องการพนักงาน ${EMPLOYEES[empType].name} อย่างน้อย ${requiredCount} คน)`;
                    break;
                }
            }
        }

        // ตรวจสอบเงื่อนไขอัปเกรดที่ซื้อไปแล้ว
        if (canPurchase && upgradeData.req.upgradedItems) {
            const missingUpgrades = upgradeData.req.upgradedItems.filter(id => !(business.upgrades || []).includes(id));
            if (missingUpgrades.length > 0) {
                canPurchase = false;
                const missingNames = missingUpgrades.map(id => HOSPITAL_UPGRADES[id].name).join(', ');
                purchaseReason = `(ต้องซื้อ ${missingNames} ก่อน)`;
            }
        }

        upgradesContainer.innerHTML += `
            <div class="flex justify-between items-center p-3 border rounded-lg bg-gray-50">
                <div>
                    <p class="font-semibold text-sm">${upgradeData.name}</p>
                    <p class="text-xs text-gray-600">${upgradeData.description}</p>
                </div>
                <button class="bg-purple-600 text-white text-sm px-3 py-1 rounded hover:bg-purple-700 disabled:bg-gray-400"
                        onclick="buyHospitalUpgrade(${business.id}, '${upgradeId}')" ${!canPurchase || isPurchased ? 'disabled' : ''}>
                    ${isPurchased ? 'ซื้อแล้ว' : `$${upgradeData.cost.toLocaleString()}`}
                    ${!canPurchase ? purchaseReason : ''}
                </button>
            </div>
        `;
    }
}
function renderConstructionBusinessUI(business, type, infoEl, actionsEl) {
    // --- ส่วนแสดงข้อมูลโครงการที่กำลังทำ (เหมือนเดิม) ---
    if (business.activeProject) {
        const projectData = type.products.find(p => p.id === business.activeProject.projectId);
        const progress = ((business.activeProject.totalTime - business.activeProject.timeRemaining) / business.activeProject.totalTime) * 100;

        infoEl.innerHTML = `
            <p class="text-sm text-gray-500">โครงการที่กำลังดำเนินการ</p>
            <p class="font-semibold">${projectData.name}</p>
            <div class="w-full bg-gray-200 rounded-full h-2.5 mt-1">
                <div class="bg-blue-600 h-2.5 rounded-full" style="width: ${progress.toFixed(2)}%"></div>
            </div>
            <p class="text-xs text-right mt-1">เหลือพลังงานก่อสร้างอีก: ${Math.ceil(business.activeProject.timeRemaining).toLocaleString()} หน่วย</p>
        `;
    } else {
        infoEl.innerHTML = `
            <p class="text-sm text-gray-500">สถานะโครงการ</p>
            <p class="font-semibold text-green-600">ไม่มีโครงการที่กำลังดำเนินการ</p>
        `;
    }

    // --- ส่วนปุ่มคำสั่ง (แก้ไขใหม่ทั้งหมด) ---
    actionsEl.innerHTML = ''; // เคลียร์ของเก่า

    // ส่วนที่ 1: เริ่มโครงการใหม่
    let startProjectHTML = `<h4 class="font-bold mb-2">เริ่มโครงการใหม่</h4>`;
    const projectsContainer = document.createElement('div');
    projectsContainer.className = 'p-3 border rounded-lg space-y-3';
    type.products.forEach(proj => {
        const canBuild = !business.activeProject && business.cash >= proj.constructionCost;
        projectsContainer.innerHTML += `
            <div class="flex justify-between items-center">
                <div>
                    <p class="font-semibold text-sm">${proj.name}</p>
                    <p class="text-xs text-red-500">ค่าก่อสร้าง: $${proj.constructionCost.toLocaleString()}</p>
                </div>
                <button class="bg-green-600 text-white text-sm px-3 py-1 rounded hover:bg-green-700 disabled:bg-gray-400" 
                        onclick="startConstructionProject(${business.id}, '${proj.id}')" ${!canBuild ? 'disabled' : ''}>
                    เริ่มก่อสร้าง
                </button>
            </div>
        `;
    });
    actionsEl.innerHTML += startProjectHTML;
    actionsEl.appendChild(projectsContainer);

    // ส่วนที่ 2: ขายสินทรัพย์ที่สร้างเสร็จ
    let sellAssetsHTML = `<h4 class="font-bold mt-4 mb-2">ขายสินทรัพย์ที่สร้างเสร็จ</h4>`;
    const assetsContainer = document.createElement('div');
    assetsContainer.className = 'p-3 border rounded-lg space-y-3';
    if (business.assets && business.assets.length > 0) {
        business.assets.forEach(prop => {
            const profit = prop.currentPrice - (BUSINESS_TYPES[business.typeId].products.find(p => p.output.name === prop.name)?.constructionCost || 0);
            const profitColor = profit >= 0 ? 'text-green-600' : 'text-red-600';
            assetsContainer.innerHTML += `
                <div class="flex justify-between items-center">
                    <div>
                        <p class="font-semibold text-sm">${prop.name}</p>
                        <p class="text-xs ${profitColor}">กำไรโดยประมาณ: $${profit.toLocaleString()}</p>
                    </div>
                    <button class="bg-blue-600 text-white text-sm px-3 py-1 rounded hover:bg-blue-700"
                            onclick="sellConstructedProperty(${business.id}, ${prop.id})">
                        ขาย ($${prop.currentPrice.toLocaleString()})
                    </button>
                </div>
            `;
        });
    } else {
        assetsContainer.innerHTML = '<p class="text-sm text-gray-500">ยังไม่มีสินทรัพย์ที่สร้างเสร็จพร้อมขาย</p>';
    }
    actionsEl.innerHTML += sellAssetsHTML;
    actionsEl.appendChild(assetsContainer);
}

// main.js

// main.js -> วางทับฟังก์ชัน renderAirlineUI ของเดิมทั้งหมด

function renderAirlineUI(business, type, infoEl, actionsEl, employeeActionsEl) {
    // --- ส่วนที่ 1: แสดงข้อมูลฝูงบินและเส้นทาง (Info Container) ---
    infoEl.innerHTML = `
        <p class="text-sm text-gray-500">ฝูงบิน (${business.aircraft.length} ลำ)</p>
        <div id="airline-aircraft-list" class="text-sm space-y-1 mt-1 max-h-24 overflow-y-auto pr-2"></div>
        <hr class="my-2">
        <p class="text-sm text-gray-500">เส้นทางที่ให้บริการ (${business.routes.length} เส้นทาง)</p>
        <div id="airline-route-list" class="text-sm space-y-1 mt-1 max-h-36 overflow-y-auto pr-2"></div>
    `;
    
    const aircraftListEl = infoEl.querySelector('#airline-aircraft-list');
    if(business.aircraft.length > 0) {
        aircraftListEl.innerHTML = business.aircraft.map(ac => {
            const isUsed = business.routes.some(r => r.aircraftId === ac.id);
            return `<p>- ${AIRCRAFT_TYPES[ac.type].name.split(' (')[0]} #${ac.id.toString().slice(-4)} <span class="text-xs ${isUsed ? 'text-blue-600' : 'text-green-600'}">(${isUsed ? 'ให้บริการ' : 'ว่าง'})</span></p>`;
        }).join('');
    } else {
        aircraftListEl.innerHTML = '<p class="text-center text-gray-400">ยังไม่มีเครื่องบินในฝูงบิน</p>';
    }

    const routeListEl = infoEl.querySelector('#airline-route-list');
    if(business.routes.length > 0) {
        routeListEl.innerHTML = business.routes.map(r => {
            const aircraft = business.aircraft.find(a => a.id === r.aircraftId);
            const aircraftName = aircraft ? AIRCRAFT_TYPES[aircraft.type].name.split(' (')[0] : 'N/A';
            return `<div class="p-2 border-b flex justify-between items-center">
                        <div>
                            <p class="font-semibold">${AIRLINE_ROUTES[r.routeId].name}</p>
                            <p class="text-xs">ตั๋ว $${r.ticketPrice.toLocaleString()} | ใช้: ${aircraftName}</p>
                        </div>
                        <button class="bg-red-500 text-white px-2 py-0.5 text-xs rounded hover:bg-red-600" onclick="cancelRoute(${business.id}, ${r.id})">
                            ยกเลิก
                        </button>
                    </div>`;
        }).join('');
    } else {
        routeListEl.innerHTML = '<p class="text-center text-gray-400">ยังไม่เปิดเส้นทางบิน</p>';
    }

    // --- ส่วนที่ 2: แสดงปุ่มบริหารจัดการ (Actions Container) ---
    // <<!! จุดแก้ไขหลักอยู่ตรงนี้ !!>>
    actionsEl.innerHTML = `
        <div class="space-y-4">
            <div>
                <h4 class="font-bold mb-2">จัดซื้อเครื่องบิน</h4>
                <div class="p-3 border rounded-lg space-y-2">
                    <select id="aircraft-type-select-${business.id}" class="w-full border rounded px-2 py-1 text-sm bg-white"></select>
                    <button class="w-full bg-blue-600 text-white py-2 rounded text-sm hover:bg-blue-700" onclick="buyAircraft(${business.id})">ยืนยันการซื้อ</button>
                </div>
            </div>
            <div>
                <h4 class="font-bold mb-2">เปิดเส้นทางบินใหม่</h4>
                <div class="p-3 border rounded-lg space-y-2">
                    <label class="text-sm font-semibold">เลือกเส้นทาง:</label>
                    <select id="route-id-select-${business.id}" class="w-full border rounded px-2 py-1 text-sm bg-white"></select>
                    
                    <label class="text-sm font-semibold">ใช้เครื่องบิน (เฉพาะลำที่ว่าง):</label>
                    <select id="route-aircraft-select-${business.id}" class="w-full border rounded px-2 py-1 text-sm bg-white"></select>
                    
                    <label class="text-sm font-semibold">กำหนดระดับราคาตั๋ว:</label>
                    <div class="flex items-center gap-2">
                        <input type="range" min="0" max="4" value="2" id="route-price-slider-${business.id}" class="w-full" oninput="updateAirlinePriceLabel(${business.id})">
                        <span id="price-label-${business.id}" class="text-sm font-bold w-28 text-center bg-gray-200 py-1 rounded">ปานกลาง</span>
                    </div>
                    <p class="text-center text-sm">ราคาโดยประมาณ: <span id="calculated-price-${business.id}" class="font-bold text-blue-600">$0</span></p>
                    
                    <button class="w-full bg-green-600 text-white py-2 rounded text-sm hover:bg-green-700 disabled:bg-gray-400" id="btn-open-route-${business.id}" onclick="openRoute(${business.id})">เปิดเส้นทาง</button>
                </div>
            </div>
        </div>
    `;

    // --- ส่วนที่ 3: แสดงปุ่มจ้างพนักงาน (Employee Actions) ---
    employeeActionsEl.innerHTML = '';
    type.employeeTypes.forEach(empType => {
        const empData = EMPLOYEES[empType];
        employeeActionsEl.innerHTML += `<div class="flex items-center gap-2">
            <button class="bg-indigo-600 text-white px-3 py-1 text-sm rounded hover:bg-indigo-700" onclick="hireEmployee(${business.id}, '${empType}')">จ้าง${empData.name}</button>
            <p class="text-xs text-gray-500">ค่าจ้าง: $${empData.hireCost} | เงินเดือน: $${empData.salary}/วัน</p>
        </div>`;
    });


    // --- ส่วนที่ 4: Populate select options และเพิ่ม Event Listener ---
    const aircraftSelect = actionsEl.querySelector(`#aircraft-type-select-${business.id}`);
    aircraftSelect.innerHTML = Object.keys(AIRCRAFT_TYPES).map(id => `<option value="${id}">${AIRCRAFT_TYPES[id].name} - $${AIRCRAFT_TYPES[id].cost.toLocaleString()}</option>`).join('');
    
    const routeSelect = actionsEl.querySelector(`#route-id-select-${business.id}`);
    routeSelect.innerHTML = Object.keys(AIRLINE_ROUTES).map(id => `<option value="${id}">${AIRLINE_ROUTES[id].name}</option>`).join('');
    // <<!! เพิ่ม Event Listener ให้ dropdown ของเส้นทาง !!>>
    routeSelect.onchange = () => updateAirlinePriceLabel(business.id);

    const routeAircraftSelect = actionsEl.querySelector(`#route-aircraft-select-${business.id}`);
    const availableAircraft = business.aircraft.filter(ac => !business.routes.some(r => r.aircraftId === ac.id));
    const openRouteBtn = actionsEl.querySelector(`#btn-open-route-${business.id}`);

    if (availableAircraft.length > 0) {
        routeAircraftSelect.innerHTML = availableAircraft.map(ac => `<option value="${ac.id}">${AIRCRAFT_TYPES[ac.type].name} #${ac.id.toString().slice(-4)}</option>`).join('');
        openRouteBtn.disabled = false;
    } else {
        routeAircraftSelect.innerHTML = '<option value="">-- ไม่มีเครื่องบินที่พร้อมใช้งาน --</option>';
        openRouteBtn.disabled = true;
    }

    // <<!! เรียกฟังก์ชันอัปเดตราคาครั้งแรกเพื่อให้แสดงผลถูกต้อง !!>>
    setTimeout(() => updateAirlinePriceLabel(business.id), 0);
}

function renderFinancialBusinessUI(business, type, infoEl, actionsEl) {
    // Info container shows portfolio
    infoEl.innerHTML = `<p class="text-sm text-gray-500">Portfolio</p><div id="businessPortfolio-${business.id}" class="text-sm space-y-1 mt-1 max-h-48 overflow-y-auto"></div>`;
    const portfolioEl = document.getElementById(`businessPortfolio-${business.id}`);
    let portfolioValue = 0;
    const portfolio = business.portfolio || {};
    if (Object.keys(portfolio).filter(s => portfolio[s] > 0).length === 0) {
        portfolioEl.innerHTML = '<p class="text-gray-500">ยังไม่มีการถือครองหุ้น</p>';
    } else {
        portfolioEl.innerHTML = '';
        for (const symbol in portfolio) {
            if (portfolio[symbol] > 0) {
                const stock = STOCKS[symbol];
                if (stock) {
                    const value = portfolio[symbol] * stock.price;
                    portfolioValue += value;
                    portfolioEl.innerHTML += `<p>${stock.name}: ${Math.floor(portfolio[symbol]).toLocaleString()} หุ้น (มูลค่า: $${Math.floor(value).toLocaleString()})</p>`;
                }
            }
        }
    }
    portfolioEl.innerHTML += `<p class="font-bold mt-2 pt-2 border-t">มูลค่ารวม: $${Math.floor(portfolioValue).toLocaleString()}</p>`;

    // Add display for banks
    if (type.canTakeDeposits) {
       const loanValue = (business.loanPortfolio || []).reduce((sum, loan) => sum + loan.principal, 0);
       let bankInfoHTML = `
           <div class="mt-2 pt-2 border-t">
               <p class="text-sm text-gray-500">ยอดเงินฝาก (หนี้สิน)</p>
               <p class="font-semibold">$${Math.floor(business.deposits || 0).toLocaleString()}</p>
           </div>
            <div class="mt-2 pt-2 border-t">
               <p class="text-sm text-gray-500">พอร์ตสินเชื่อ</p>
               <p class="font-semibold">$${Math.floor(loanValue).toLocaleString()}</p>
           </div>
       `;
       infoEl.innerHTML += bankInfoHTML;
    }


    // Actions container
    if (type.isFinancial) {
        const isManual = business.managementStyle === 'manual';
        actionsEl.innerHTML = `
            <h4 class="font-bold mb-2">รูปแบบการลงทุน</h4>
            <div class="p-3 border rounded-lg">
                <p class="text-sm mb-2">เลือกรูปแบบการบริหารพอร์ตการลงทุน</p>
                <button class="w-full py-2 rounded text-white ${isManual ? 'bg-gray-500' : 'bg-blue-600 hover:bg-blue-700'}" onclick="setManagementStyle(${business.id}, 'auto')" ${!isManual ? 'disabled' : ''}>
                    โหมดอัตโนมัติ (ให้พนักงานจัดการ)
                </button>
                <button class="w-full py-2 rounded text-white mt-2 ${!isManual ? 'bg-gray-500' : 'bg-purple-600 hover:bg-purple-700'}" onclick="setManagementStyle(${business.id}, 'manual')" ${isManual ? 'disabled' : ''}>
                    โหมดจัดการเอง (คุณตัดสินใจ)
                </button>
            </div>
            <div id="manual-trading-div-${business.id}" class="${isManual ? '' : 'hidden'}">
               <h4 class="font-bold my-2">โต๊ะเทรดของบริษัท</h4>
               <div class="p-3 border rounded-lg space-y-3">
                    <div class="grid grid-cols-3 gap-2 items-center">
                        <select id="manual-symbol-${business.id}" class="col-span-3 border rounded px-2 py-1 text-sm">
                           ${Object.keys(STOCKS).map(s => `<option value="${s}">${STOCKS[s].name}</option>`).join('')}
                        </select>
                       <input type="number" id="manual-amount-${business.id}" class="col-span-3 border rounded px-2 py-1 text-sm" placeholder="จำนวนหุ้น" min="1">
                        <button class="bg-green-600 text-white py-1 rounded hover:bg-green-700 text-sm" onclick="manualTrade(${business.id}, 'buy')">ซื้อ</button>
                       <button class="bg-red-600 text-white py-1 rounded hover:bg-red-700 text-sm" onclick="manualTrade(${business.id}, 'sell')">ขาย</button>
                       <button class="bg-gray-500 text-white py-1 rounded hover:bg-gray-600 text-sm" onclick="manualTrade(${business.id}, 'sell_all')">ขายทั้งหมด</button>
                    </div>
               </div>
            </div>`;
    } else {
        actionsEl.innerHTML = `<h4 class="font-bold mb-2">กลยุทธ์บริษัท</h4>
       <p class="text-sm p-3 bg-blue-50 border rounded-lg">การลงทุนของบริษัทประกันภัยจะดำเนินโดยอัตโนมัติจาก Trader ของคุณ โดยเน้นการลงทุนในสินทรัพย์ความเสี่ยงต่ำเพื่อความมั่นคง</p>
    `;
    }
}

// main.js -> วางทับฟังก์ชัน renderProducerBusinessUI เดิม

function renderProducerBusinessUI(business, type, infoEl, actionsEl) {
    // --- [!! เพิ่มโค้ดป้องกัน Error !!] ---
    if (!business.inventory) {
        business.inventory = {};
    }
    if (!business.automation) {
        business.automation = {};
    }
    // --- [!! สิ้นสุดส่วนที่เพิ่ม !!] ---

    const inventoryEl = document.createElement('div');
    let inventoryItems = [];
    if (type.materials) type.materials.forEach(mat => inventoryItems.push({ ...mat, isMaterial: true }));
    if (type.products) type.products.forEach(prod => inventoryItems.push({ ...prod, isMaterial: false }));
    inventoryEl.innerHTML = '';
    inventoryItems.forEach(item => {
        const stock = business.inventory[item.id] || 0;
        inventoryEl.innerHTML += `<p>${item.name}: ${stock.toLocaleString()} หน่วย</p>`;
    });
    if (inventoryEl.innerHTML === '') inventoryEl.innerHTML = '<p class="text-gray-500">ไม่มีสินค้า/วัตถุดิบ</p>';
    infoEl.innerHTML = `<p class="text-sm text-gray-500">สินค้า/วัตถุดิบในสต็อก</p>`;
    infoEl.appendChild(inventoryEl);

    actionsEl.innerHTML = `<h4 class="font-bold mb-2">จัดการสต็อก</h4>`;
    const inventoryActionsEl = document.createElement('div');
    inventoryActionsEl.className = 'space-y-2';
    const hasManager = business.employees.some(emp => emp.type === 'purchasing_manager');
    if (hasManager) {
        inventoryActionsEl.innerHTML = `<h5 class="font-semibold text-md">คำสั่งจัดซื้ออัตโนมัติ (ผู้จัดการ)</h5>`;
        const itemsToManage = type.materials || type.products.filter(p => p.cogs);
        itemsToManage.forEach(p => {
            const setting = business.automation[p.id] || { enabled: false, minStock: 10, reorderAmount: 20 };
            inventoryActionsEl.innerHTML += `
            <div class="p-2 border rounded-lg space-y-2">
                <p class="font-semibold text-sm">${p.name}</p>
                <div class="flex items-center gap-2">
                    <input type="checkbox" id="auto-enable-${business.id}-${p.id}" ${setting.enabled ? 'checked' : ''}>
                    <label for="auto-enable-${business.id}-${p.id}" class="text-sm">สั่งซื้ออัตโนมัติ</label>
                </div>
                <div class="flex items-center gap-2 text-sm">
                    <label>เมื่อเหลือน้อยกว่า:</label>
                    <input type="number" value="${setting.minStock}" id="auto-min-${business.id}-${p.id}" class="w-20 border rounded px-1 py-0.5">
                    <label>ให้สั่งเพิ่ม:</label>
                    <input type="number" value="${setting.reorderAmount}" id="auto-amount-${business.id}-${p.id}" class="w-20 border rounded px-1 py-0.5">
                </div>
            </div>`;
        });
        inventoryActionsEl.innerHTML += `<button class="mt-2 w-full bg-blue-600 text-white text-sm py-1 rounded" onclick="saveAutomationSettings(${business.id})">ยืนยันคำสั่ง</button>`;
    } else {
         inventoryActionsEl.innerHTML = '';
         const itemsToBuy = type.materials || type.products.filter(p => p.cogs);
         itemsToBuy.forEach(item => {
            const cost = item.cogs || item.productionCost;
            inventoryActionsEl.innerHTML += `<div class="flex items-center gap-2 p-2 border rounded-lg">
                <input type="number" id="buy-amount-${business.id}-${item.id}" class="w-20 text-sm border rounded px-2 py-1" placeholder="จำนวน">
                <button class="bg-blue-600 text-white px-3 py-1 text-sm rounded hover:bg-blue-700" onclick="buyInventory(${business.id}, '${item.id}')">ซื้อ${item.name}</button>
                <p class="text-xs text-gray-500">ราคา: $${cost}/หน่วย</p>
            </div>`;
        });
    }
    actionsEl.appendChild(inventoryActionsEl);
}

function renderRealEstateBusinessUI(business, type, infoEl, actionsEl) {
    infoEl.innerHTML = `<p class="text-sm text-gray-500">ทรัพย์สินในพอร์ต (${business.assets.length} แห่ง)</p><div id="businessAssets-${business.id}" class="text-sm space-y-1 mt-1 max-h-48 overflow-y-auto"></div>`;
    const assetsEl = document.getElementById(`businessAssets-${business.id}`);
    let totalValue = 0;
    if (business.assets.length === 0) {
        assetsEl.innerHTML = '<p class="text-gray-500">ยังไม่มีการถือครองอสังหาริมทรัพย์</p>';
    } else {
        assetsEl.innerHTML = '';
        business.assets.forEach(asset => {
           const prop = REAL_ESTATE.find(p => p.id === asset.propertyId);
           if(prop) {
               const value = prop.currentPrice;
               totalValue += value;
               const profit = value - asset.purchasePrice;
               const profitColor = profit >= 0 ? 'text-green-600' : 'text-red-600';
               assetsEl.innerHTML += `<p>- ${prop.name} (กำไร/ขาดทุน: <span class="${profitColor}">$${profit.toLocaleString()}</span>)</p>`;
           }
        });
    }
     assetsEl.innerHTML += `<p class="font-bold mt-2 pt-2 border-t">มูลค่ารวม: $${Math.floor(totalValue).toLocaleString()}</p>`;
    
    actionsEl.innerHTML = `<h4 class="font-bold mb-2">กลยุทธ์บริษัท</h4>
       <p class="text-sm p-3 bg-blue-50 border rounded-lg">การซื้อขายอสังหาริมทรัพย์จะดำเนินโดยอัตโนมัติจากผู้จัดการและนายหน้าของคุณ ยิ่งมีพนักงานคุณภาพสูง การตัดสินใจก็จะยิ่งดีขึ้น</p>
    `;
}

function switchBankTab(tabName, businessId) {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;

    document.querySelectorAll('.tab-button-bank').forEach(btn => btn.classList.remove('active'));
    document.querySelector(`.tab-button-bank[onclick="switchBankTab('${tabName}', ${business.id})"]`).classList.add('active');

    const contentEl = document.getElementById('bank-tab-content');
    
    if (tabName === 'lending') {
        let pendingLoansHTML = `<h4 class="font-bold mb-2">คำขอสินเชื่อที่รออนุมัติ (${business.pendingLoans.length})</h4><div class="space-y-3 max-h-60 overflow-y-auto pr-2">`;
        if (business.pendingLoans.length === 0) {
            pendingLoansHTML += `<p class="text-sm text-gray-500 text-center">ไม่มีคำขอสินเชื่อใหม่</p>`;
        } else {
            business.pendingLoans.forEach(loan => {
                pendingLoansHTML += `
                    <div class="p-3 border rounded-lg bg-yellow-50">
                        <p class="font-semibold">${loan.applicantName} (ความเสี่ยง: ${loan.riskProfile})</p>
                        <p class="text-sm">วงเงินขอ: <span class="font-bold text-blue-600">$${loan.amount.toLocaleString()}</span> | ระยะเวลา: ${loan.term} วัน</p>
                        <div class="flex items-center gap-2 mt-2">
                            <label class="text-xs">ดอกเบี้ย (%):</label>
                            <input type="number" id="interest-rate-${loan.id}" class="w-20 border rounded px-1 py-0.5 text-sm" value="${loan.recommendedRate.toFixed(2)}" step="0.1" min="1">
                            <button class="bg-green-600 text-white text-xs px-2 py-1 rounded hover:bg-green-700" onclick="approveLoan(${business.id}, ${loan.id})">อนุมัติ</button>
                            <button class="bg-red-600 text-white text-xs px-2 py-1 rounded hover:bg-red-700" onclick="denyLoan(${business.id}, ${loan.id})">ปฏิเสธ</button>
                        </div>
                    </div>
                `;
            });
        }
        pendingLoansHTML += `</div><hr class="my-4">`;

        let activeLoansHTML = `<h4 class="font-bold mb-2">สินเชื่อในพอร์ต (${business.loanPortfolio.length})</h4><div class="space-y-3 max-h-60 overflow-y-auto pr-2">`;
         if (business.loanPortfolio.length === 0) {
            activeLoansHTML += `<p class="text-sm text-gray-500 text-center">ยังไม่มีการปล่อยสินเชื่อ</p>`;
        } else {
             business.loanPortfolio.forEach(loan => {
                activeLoansHTML += `
                    <div class="p-3 border rounded-lg bg-gray-50">
                        <p class="font-semibold">${loan.applicantName} (ดอกเบี้ย: ${loan.interestRate.toFixed(2)}%)</p>
                        <p class="text-sm">ยอดหนี้คงเหลือ: <span class="font-bold">$${Math.floor(loan.principal).toLocaleString()}</span></p>
                        <p class="text-xs">ผ่อนชำระ: $${loan.dailyPayment.toFixed(2)}/วัน | เหลือ ${loan.daysRemaining} วัน</p>
                    </div>
                `;
            });
        }
        activeLoansHTML += `</div>`;
        contentEl.innerHTML = pendingLoansHTML + activeLoansHTML;

    } else if (tabName === 'investment') {
        const isManual = business.managementStyle === 'manual';
        let investmentHTML = `
             <div class="p-3 border rounded-lg mb-4">
                 <p class="text-sm mb-2 font-semibold">รูปแบบการบริหารพอร์ตลงทุน</p>
                 <p class="text-xs mb-2 text-gray-500">
                   โหมดอัตโนมัติจะให้ผู้จัดการการลงทุนตัดสินใจซื้อขายเองตามประสิทธิภาพ
                   ส่วนโหมดจัดการเอง คุณต้องเป็นคนสั่งซื้อขายสินทรัพย์ทั้งหมด
                 </p>
                 <button class="w-full py-2 rounded text-white ${isManual ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-500'}" onclick="setManagementStyle(${business.id}, 'manual')" ${isManual ? 'disabled' : ''}>
                     โหมดจัดการเอง (คุณตัดสินใจ)
                 </button>
                 <button class="w-full py-2 rounded text-white mt-2 ${!isManual ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-gray-500'}" onclick="setManagementStyle(${business.id}, 'auto')" ${!isManual ? 'disabled' : ''}>
                     โหมดอัตโนมัติ (ให้ผู้จัดการจัดการ)
                 </button>
             </div>
        `;
        if (isManual) {
            investmentHTML += `<div id="manual-trading-div-${business.id}">`;
            investmentHTML += `<h4 class="font-bold mb-2">จัดการพอร์ตลงทุนด้วยตนเอง</h4>`;
            investmentHTML += `
                <div class="p-3 border rounded-lg">
                    <h5 class="font-semibold text-sm mb-2">ซื้อ/ขาย หุ้น</h5>
                    <div class="grid grid-cols-3 gap-2 items-center">
                        <select id="bank-manual-symbol-${business.id}" class="col-span-3 border rounded px-2 py-1 text-sm">
                            ${Object.keys(STOCKS).map(s => `<option value="${s}">${STOCKS[s].name}</option>`).join('')}
                        </select>
                        <input type="number" id="bank-manual-amount-${business.id}" class="col-span-3 border rounded px-2 py-1 text-sm" placeholder="จำนวนหุ้น" min="1">
                        <button class="bg-green-600 text-white py-1 rounded hover:bg-green-700 text-sm" onclick="bankManualTrade(${business.id}, 'buy', 'stock')">ซื้อ</button>
                        <button class="bg-red-600 text-white py-1 rounded hover:bg-red-700 text-sm" onclick="bankManualTrade(${business.id}, 'sell', 'stock')">ขาย</button>
                        <button class="bg-gray-500 text-white py-1 rounded hover:bg-gray-600 text-sm" onclick="bankManualTrade(${business.id}, 'sell_all', 'stock')">ขายทั้งหมด</button>
                    </div>
                </div>
            `;
            const unownedRealEstate = REAL_ESTATE.filter(p => !state.assets.realEstate.includes(p.id) && !isPropertyOwnedByBusiness(p.id));
            investmentHTML += `
                <div class="p-3 border rounded-lg mt-4">
                    <h5 class="font-semibold text-sm mb-2">ซื้อ อสังหาริมทรัพย์</h5>
                     <select id="bank-re-buy-id-${business.id}" class="w-full border rounded px-2 py-1 text-sm mb-2">
                        ${unownedRealEstate.map(p => `<option value="${p.id}">${p.name} - $${p.currentPrice.toLocaleString()}</option>`).join('')}
                     </select>
                     <button class="w-full bg-green-600 text-white py-1 rounded hover:bg-green-700 text-sm" onclick="bankManualTrade(${business.id}, 'buy', 'real_estate')">ซื้อ</button>
                </div>`;

             investmentHTML += `<div class="p-3 border rounded-lg mt-4 max-h-48 overflow-y-auto">
                    <h5 class="font-semibold text-sm mb-2">ขาย อสังหาริมทรัพย์</h5>`;
             if(business.assets.length > 0) {
                 business.assets.forEach(asset => {
                    const prop = REAL_ESTATE.find(p => p.id === asset.propertyId);
                    if(prop) {
                         investmentHTML += `<div class="flex justify-between items-center text-sm mb-1"><p>${prop.name}</p><button class="bg-red-600 text-white text-xs px-2 py-0.5 rounded" onclick="bankManualTrade(${business.id}, 'sell', 'real_estate', ${prop.id})">ขาย ($${prop.currentPrice.toLocaleString()})</button></div>`;
                    }
                 });
             } else {
                 investmentHTML += `<p class="text-xs text-gray-500">ยังไม่มีอสังหาริมทรัพย์ในพอร์ต</p>`;
             }
             investmentHTML += `</div></div>`;
        } else {
             investmentHTML += `<p class="text-sm text-center text-gray-500 p-4 bg-gray-50 rounded-lg">ผู้จัดการการลงทุนกำลังบริหารพอร์ตให้คุณอยู่...</p>`;
        }
        contentEl.innerHTML = investmentHTML;
    }
}

// --- [!! เพิ่ม 2 ฟังก์ชันนี้เข้าไปในโซน Logic Functions !!] ---

/**
 * [ฟังก์ชันใหม่] คำนวณภาษีเงินได้บุคคลธรรมดาตามขั้นบันได
 * @param {number} income - รายได้ทั้งปี
 * @returns {number} - จำนวนภาษีที่ต้องจ่าย
 */
function calculatePersonalIncomeTax(income) {
    let tax = 0;
    let incomeRemaining = income;
    let previousThreshold = 0;

    for (const bracket of PERSONAL_INCOME_TAX_BRACKETS) {
        if (incomeRemaining <= 0) break;

        const taxableInBracket = Math.min(incomeRemaining, bracket.threshold - previousThreshold);
        tax += taxableInBracket * bracket.rate;
        
        incomeRemaining -= taxableInBracket;
        previousThreshold = bracket.threshold;
    }
    return tax;
}

/**
 * [ฟังก์ชันใหม่] จัดการการเก็บภาษีประจำปีทั้งหมด (บุคคล, นิติบุคคล)
 */
function handleAnnualTaxes() {
    // 1. ภาษีเงินได้บุคคลธรรมดา
    const personalTax = calculatePersonalIncomeTax(state.annualIncome);
    if (personalTax > 0) {
        state.cash -= personalTax;
        state.government.budget += personalTax;
        addLogEntry(`คุณได้ชำระภาษีเงินได้บุคคลธรรมดาประจำปี เป็นเงิน $${personalTax.toLocaleString()}`, 'error');
    }
    state.annualIncome = 0; // รีเซ็ตรายได้สำหรับปีถัดไป

    // 2. ภาษีเงินได้นิติบุคคล
    let totalCorporateTax = 0;
    state.businesses.forEach(business => {
        if (business.annualProfit > 0) {
            const corporateTax = business.annualProfit * TAX_RATES.CORPORATE_TAX_RATE;
            business.cash -= corporateTax;
            totalCorporateTax += corporateTax;
            addLogEntry(`ธุรกิจ "${business.name}" ชำระภาษีเงินได้นิติบุคคล $${corporateTax.toLocaleString()}`, 'warning');
        }
        business.annualProfit = 0; // รีเซ็ตกำไรสำหรับปีถัดไป
    });
    if (totalCorporateTax > 0) {
        state.government.budget += totalCorporateTax;
    }
}

// main.js -> วางทับฟังก์ชัน runInvestmentLogic เดิมทั้งหมด

function runInvestmentLogic(business) {
    let profitFromSales = 0;
    let costOfPurchases = 0;
    const BROKERAGE_FEE_RATE = 0.001;

    // --- [!! เพิ่มโค้ดป้องกัน Error ตรงนี้ !!] ---
    if (!business.state) {
        // ถ้าธุรกิจนี้ยังไม่มี state (เช่น บริษัทหลักทรัพย์ที่สร้างไว้นานแล้ว) ให้สร้างขึ้นมาใหม่
        business.state = { investmentStrategy: 'balanced' };
    }
    // --- [!! สิ้นสุดส่วนที่เพิ่ม !!] ---

    if (business.managementStyle === 'auto') {
        const managerPower = business.employees
            .filter(e => e.type === 'trader' || e.type === 'investment_manager')
            .reduce((sum, emp) => sum + EMPLOYEES[emp.type].efficiency, 0);

        if (managerPower > 0) {
            const TARGET_INVESTMENT_RATIO = 0.5;
            const portfolioValue = Object.keys(business.portfolio).reduce((sum, symbol) => {
                const stock = STOCKS[symbol];
                return sum + (business.portfolio[symbol] * (stock ? stock.price : 0));
            }, 0);
            
            const totalAssets = business.cash + portfolioValue;
            const currentInvestmentRatio = totalAssets > 0 ? portfolioValue / totalAssets : 0;
            
            if (currentInvestmentRatio < TARGET_INVESTMENT_RATIO) {
                // --- โหมดซื้อ ---
                const cashToInvest = (totalAssets * TARGET_INVESTMENT_RATIO) - portfolioValue;
                let cashToSpendToday = cashToInvest * (managerPower / 200);
                let cashSpent = 0;
                
                // --- เลือกหุ้นตามกลยุทธ์ ---
                const investStrategy = business.state.investmentStrategy || 'balanced';
                let stockPool = [];
                if (investStrategy === 'conservative') {
                    stockPool = ['GOV_BOND', 'GOV_BOND', 'GOV_BOND', 'GOV_BOND', 'GOV_BOND', 'GOV_BOND', 'GOV_BOND', 'GOV_BOND', 'GOV_BOND', 'JNJ', 'KO', 'PG'];
                } else if (investStrategy === 'aggressive') {
                    stockPool = Object.keys(STOCKS).filter(s => !s.includes('BOND') && STOCKS[s].maxPrice / STOCKS[s].minPrice > 1.8);
                } else { // balanced
                    stockPool = Object.keys(STOCKS).filter(s => s !== 'GOV_BOND');
                }
                if (business.typeId === 'insurance_company') {
                    stockPool.push('GOV_BOND', 'GOV_BOND', 'GOV_BOND');
                }

                while (cashSpent < cashToSpendToday && business.cash > 1000) {
                    const targetSymbol = stockPool[Math.floor(Math.random() * stockPool.length)];
                    const stockPrice = STOCKS[targetSymbol]?.price;
                    if (stockPrice && business.cash - costOfPurchases - cashSpent > stockPrice && stockPrice > 0) {
                        const sharesToBuy = Math.max(1, Math.floor((business.cash * 0.01) / stockPrice));
                        const purchaseCost = sharesToBuy * stockPrice;
                        if (business.cash - costOfPurchases - cashSpent < purchaseCost) break;

                        business.portfolio[targetSymbol] = (business.portfolio[targetSymbol] || 0) + sharesToBuy;
                        costOfPurchases += purchaseCost;
                        cashSpent += purchaseCost;
                    } else {
                        break; 
                    }
                }
            } else if (currentInvestmentRatio > TARGET_INVESTMENT_RATIO + 0.1) {
                // --- โหมดขาย (เหมือนเดิม) ---
                const valueToSell = portfolioValue - (totalAssets * TARGET_INVESTMENT_RATIO);
                let valueToSellToday = valueToSell * (managerPower / 200);
                let valueSold = 0;
                const portfolioSymbols = Object.keys(business.portfolio).filter(s => business.portfolio[s] > 0);
                
                while(valueSold < valueToSellToday && portfolioSymbols.length > 0) {
                    const randomSymbol = portfolioSymbols[Math.floor(Math.random() * portfolioSymbols.length)];
                    if (STOCKS[randomSymbol]) {
                        const sharesToSell = Math.min(business.portfolio[randomSymbol], Math.floor((valueToSellToday * 0.1) / STOCKS[randomSymbol].price));
                        if(sharesToSell > 0) {
                            const saleValue = sharesToSell * STOCKS[randomSymbol].price;
                            business.portfolio[randomSymbol] -= sharesToSell;
                            profitFromSales += saleValue;
                            valueSold += saleValue;
                        } else {
                            break;
                        }
                    } else {
                         delete business.portfolio[randomSymbol];
                         break;
                    }
                }
            }
        }
    }
    
    const brokerageFee = (profitFromSales + costOfPurchases) * BROKERAGE_FEE_RATE;
    business.cash += profitFromSales - costOfPurchases - brokerageFee;
    const investmentProfit = profitFromSales - costOfPurchases - brokerageFee;
    return { revenue: brokerageFee, investmentCost: costOfPurchases, investmentProfit: investmentProfit };
}
// main.js

    // ในไฟล์ main.js

// ในไฟล์ main.js

    // main.js

// main.js -> วางทับฟังก์ชัน runProducerLogic เดิม

function runProducerLogic(business, businessType, getEmployeeEfficiency) {
    let revenue = 0;
    let costs = 0;

    // --- [!! เพิ่มโค้ดป้องกัน Error !!] ---
    if (!business.inventory) {
        business.inventory = {};
    }
    if (!business.automation) {
        business.automation = {};
    }
    // --- [!! สิ้นสุดส่วนที่เพิ่ม !!] ---

    // --- LOGIC การสั่งซื้อวัตถุดิบอัตโนมัติ ---
    if (business.employees.some(emp => emp.type === 'purchasing_manager')) {
        const itemsToManage = businessType.materials || businessType.products.filter(p => p.cogs);
        if (itemsToManage) {
            itemsToManage.forEach(item => {
                const setting = business.automation[item.id] || { enabled: false };
                if (setting.enabled && (business.inventory[item.id] || 0) < setting.minStock) {
                    const costToBuy = setting.reorderAmount * item.cogs;
                    if (business.cash >= costToBuy) {
                        business.cash -= costToBuy;
                        costs += costToBuy;
                        business.inventory[item.id] = (business.inventory[item.id] || 0) + setting.reorderAmount;
                    }
                }
            });
        }
    }

    // --- LOGIC การผลิตสินค้า ---
    if (businessType.isProducer) {
        if (businessType.materials && businessType.materials.length > 0) {
            const material = businessType.materials[0];
            const productionEmployee = business.typeId === 'restaurant' ? 'chef' : 'factory_worker';
            let productionPower = getEmployeeEfficiency([productionEmployee]);

            for (const product of businessType.products) {
                if (productionPower <= 0) break;
                const materialNeeded = product.materialCost || 0;
                if (materialNeeded > 0) {
                    const maxProductionFromMaterials = Math.floor((business.inventory[material.id] || 0) / materialNeeded);
                    const actualProduction = Math.min(productionPower, maxProductionFromMaterials);
                    if (actualProduction > 0) {
                        business.inventory[material.id] -= actualProduction * materialNeeded;
                        business.inventory[product.id] = (business.inventory[product.id] || 0) + actualProduction;
                        productionPower -= actualProduction;
                    }
                }
            }
        } else {
            const productionPower = getEmployeeEfficiency(['engineer']);
            for (const product of businessType.products) {
                const maxProductionFromCash = Math.floor(business.cash / product.productionCost);
                const actualProduction = Math.min(productionPower, maxProductionFromCash);
                if (actualProduction > 0) {
                    const totalCost = actualProduction * product.productionCost;
                    business.cash -= totalCost;
                    costs += totalCost;
                    business.inventory[product.id] = (business.inventory[product.id] || 0) + actualProduction;
                }
            }
        }
    }

    // --- LOGIC การขายสินค้า ---
    const salesPower = getEmployeeEfficiency(['salesperson', 'cashier', 'waiter']);
    const effectiveSalesPower = salesPower * state.economy.marketDemand;
    let salesLeft = effectiveSalesPower;
    const productsByProfit = [...businessType.products].sort((a, b) => (b.price - (b.cogs || b.productionCost || 0)) - (a.price - (a.cogs || a.productionCost || 0)));

    for (const product of productsByProfit) {
        if (salesLeft <= 0) break;
        const stock = business.inventory[product.id] || 0;
        if (stock > 0) {
            const sales = Math.min(stock, salesLeft);
            business.inventory[product.id] -= sales;
            revenue += sales * product.price;
            salesLeft -= sales;
        }
    }

    return { revenue, costs };
}
// main.js -> ใกล้ๆ กับฟังก์ชัน run อื่นๆ

// main.js -> วางทับฟังก์ชัน runWatchmakerLogic เดิม

function runWatchmakerLogic(business, businessType, getEmployeeEfficiency) {
    // --- [!! เพิ่มโค้ดป้องกัน Error !!] ---
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.watchmaker.initialState));
    }
    if (!business.inventory) { // <--- เพิ่มบรรทัดนี้
        business.inventory = {};
    }
    // --- [!! สิ้นสุดส่วนที่เพิ่ม !!] ---

    const bizState = business.state;
    let revenue = 0;
    const costs = 0;

    // 1. จัดการการวิจัยกลไก (R&D)
    if (bizState.researching) {
        const researchPower = getEmployeeEfficiency(['master_watchmaker']);
        bizState.researching.powerRemaining -= researchPower;
        if (bizState.researching.powerRemaining <= 0) {
            const compId = bizState.researching.complicationId;
            bizState.blueprints.push(compId);
            addLogEntry(`แบรนด์ "${business.name}" วิจัยกลไก "${WATCH_COMPLICATIONS[compId].name}" สำเร็จ!`, 'success');
            bizState.researching = null;
        }
    }

    // 2. จัดการการผลิต (Production)
    const productionPower = getEmployeeEfficiency(['watchmaker']);
    if (productionPower > 0 && bizState.productionLine.length > 0) {
        const powerPerProject = productionPower / bizState.productionLine.length;
        const finishedWatches = [];
        bizState.productionLine.forEach(watch => {
            watch.powerRemaining -= powerPerProject;
            if (watch.powerRemaining <= 0) {
                business.inventory[watch.modelId] = (business.inventory[watch.modelId] || 0) + 1;
                addLogEntry(`ผลิตนาฬิกา "${WATCH_MODELS[watch.modelId].name}" สำเร็จ 1 เรือน`, 'success');
                finishedWatches.push(watch.id);
            }
        });
        bizState.productionLine = bizState.productionLine.filter(w => !finishedWatches.includes(w.id));
    }

    // 3. การขาย
    const salesPower = getEmployeeEfficiency(['brand_manager', 'general_manager']);
    let salesCapacity = salesPower * 0.1 * state.economy.marketDemand;

    for (const modelId in business.inventory) {
        if (salesCapacity < 1) break;
        const stock = business.inventory[modelId] || 0;
        if (stock > 0) {
            const unitsToSell = Math.min(stock, Math.floor(salesCapacity));
            const modelData = WATCH_MODELS[modelId];
            const salePrice = modelData.basePrice * (1 + (bizState.prestige / 100)); // ชื่อเสียง 100 ขายได้ 2 เท่า
            revenue += unitsToSell * salePrice;
            business.inventory[modelId] -= unitsToSell;
            salesCapacity -= unitsToSell;
            bizState.prestige = Math.min(100, bizState.prestige + (0.1 * unitsToSell)); // ขายได้ชื่อเสียงเพิ่ม
        }
    }
    
    bizState.prestige = Math.max(10, bizState.prestige * 0.999); // ชื่อเสียงลดลงช้าๆ

    return { revenue, costs };
}

// main.js -> UI Rendering Functions

// main.js -> วางทับฟังก์ชัน renderWatchmakerUI เดิม

function renderWatchmakerUI(business, type, infoEl, actionsEl) {
    // --- [!! เพิ่มโค้ดป้องกัน Error !!] ---
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.watchmaker.initialState));
    }
    if (!business.inventory) { // <--- เพิ่มบรรทัดนี้
        business.inventory = {};
    }
    // --- [!! สิ้นสุดส่วนที่เพิ่ม !!] ---

    const bizState = business.state;

    // --- Info Container ---
    infoEl.innerHTML = `
        <p class="text-sm text-gray-500">สถานะแบรนด์</p>
        <p class="font-semibold mt-1">ชื่อเสียง (Prestige): ${bizState.prestige.toFixed(1)} / 100</p>
        <hr class="my-2">
        <p class="text-sm text-gray-500">โครงการที่กำลังดำเนินงาน</p>
        <div id="watchmaker-project-status" class="text-xs space-y-2 mt-1 max-h-40 overflow-y-auto pr-2"></div>
        <hr class="my-2">
        <p class="text-sm text-gray-500">นาฬิกาพร้อมจำหน่าย</p>
        <div class="text-xs space-y-1 mt-1">
            ${Object.keys(WATCH_MODELS).map(id => 
                `<p>- ${WATCH_MODELS[id].name}: ${(business.inventory[id] || 0).toLocaleString()} เรือน</p>`
            ).join('')}
        </div>
    `;
    const statusEl = infoEl.querySelector('#watchmaker-project-status');
    statusEl.innerHTML = '';
    if (bizState.researching) {
        const comp = WATCH_COMPLICATIONS[bizState.researching.complicationId];
        const progress = ((comp.researchTime - bizState.researching.powerRemaining) / comp.researchTime) * 100;
        statusEl.innerHTML += `<div class="p-2 border rounded bg-blue-50"><p class="font-semibold text-blue-600">กำลังวิจัย: ${comp.name}</p><div class="w-full bg-gray-200 h-2 my-1"><div class="bg-blue-500 h-2 rounded-full" style="width:${progress}%"></div></div></div>`;
    }
    bizState.productionLine.forEach(proj => {
        const model = WATCH_MODELS[proj.modelId];
        const progress = ((model.productionTime - proj.powerRemaining) / model.productionTime) * 100;
        statusEl.innerHTML += `<div class="p-2 border rounded bg-green-50 mt-1"><p class="font-semibold text-green-600">กำลังผลิต: ${model.name}</p><div class="w-full bg-gray-200 h-2 my-1"><div class="bg-green-500 h-2 rounded-full" style="width:${progress}%"></div></div></div>`;
    });
    if (!bizState.researching && bizState.productionLine.length === 0) {
        statusEl.innerHTML = `<p class="font-semibold text-gray-600">โรงงานว่าง</p>`;
    }

    // --- Actions Container (โค้ดส่วนที่เหลือเหมือนเดิม) ---
    actionsEl.innerHTML = '';

    let researchHTML = `<h4 class="font-bold mb-2">วิจัยกลไก (R&D)</h4>`;
    researchHTML += `<div class="p-3 border rounded-lg space-y-2">`;
    for(const compId in WATCH_COMPLICATIONS){
        const comp = WATCH_COMPLICATIONS[compId];
        const hasBlueprint = bizState.blueprints.includes(compId);
        researchHTML += `
            <div class="flex justify-between items-center">
                <p class="font-semibold text-sm ${hasBlueprint ? 'text-gray-400' : ''}">${comp.name}</p>
                <button class="bg-blue-600 text-white text-sm px-3 py-1 rounded disabled:bg-gray-400" 
                        onclick="startWatchResearch(${business.id}, '${compId}')" 
                        ${hasBlueprint || bizState.researching ? 'disabled' : ''}>
                    ${hasBlueprint ? 'วิจัยแล้ว' : 'วิจัย'}
                </button>
            </div>`;
    }
    researchHTML += `</div>`;
    actionsEl.innerHTML += researchHTML;
    
    let manuHTML = `<h4 class="font-bold mt-4 mb-2">สายการผลิต</h4>`;
    manuHTML += `<div class="p-3 border rounded-lg space-y-2">`;
    for(const modelId in WATCH_MODELS){
        const model = WATCH_MODELS[modelId];
        const canProduce = bizState.blueprints.includes(model.requiredComplication);
        manuHTML += `
            <div class="flex justify-between items-center">
                <p class="font-semibold text-sm">${model.name}</p>
                <button class="bg-green-600 text-white text-sm px-3 py-1 rounded disabled:bg-gray-400" 
                        onclick="startWatchProduction(${business.id}, '${modelId}')" 
                        ${!canProduce}>
                    ผลิต
                </button>
            </div>`;
    }
    manuHTML += `</div>`;
    actionsEl.innerHTML += manuHTML;
}

function runPrivateJetCharterLogic(business, businessType, getEmployeeEfficiency) {
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.private_jet_charter.initialState));
    }
    const bizState = business.state;
    let revenue = 0;
    let costs = 0;

    // --- [!! ส่วนที่เพิ่มใหม่: ตรรกะการทำงานอัตโนมัติของผู้จัดการเที่ยวบิน !!] ---
    const hasManager = business.employees.some(e => e.type === 'flight_manager');
    if (hasManager && bizState.availableContracts.length > 0) {
        // เรียงลำดับสัญญาที่ว่างตามรายได้สูงสุด
        const sortedContracts = [...bizState.availableContracts].sort((a, b) => b.baseRevenue - a.baseRevenue);

        for (const contract of sortedContracts) {
            // หาเครื่องบินที่ว่างและตรงตามประเภทที่ต้องการ
            const idleJet = bizState.fleet.find(j => j.status === 'Idle' && j.type === contract.requiredJetType);

            // ถ้าเจอเครื่องบินที่เหมาะสม ให้รับภารกิจทันที
            if (idleJet) {
                idleJet.status = 'On Mission';
                const jetData = PRIVATE_JET_TYPES[idleJet.type];
                const flightTime = (contract.distance / jetData.speed) * 100;

                bizState.activeContracts.push({
                    id: Date.now() + Math.random(),
                    contractId: contract.id,
                    flightTimeRemaining: flightTime,
                    jetId: idleJet.id
                });

                // ลบสัญญาที่รับแล้วออกจากรายการ
                bizState.availableContracts = bizState.availableContracts.filter(c => c.id !== contract.id);

                addLogEntry(`ผู้จัดการเที่ยวบินของ "${business.name}" รับภารกิจ "${contract.name}" โดยอัตโนมัติ!`, 'info');
                break; // รับแค่วันละ 1 ภารกิจอัตโนมัติ
            }
        }
    }
    // --- [!! สิ้นสุดส่วนที่เพิ่มใหม่ !!] ---


    // 1. คำนวณต้นทุนบำรุงรักษา (เหมือนเดิม)
    bizState.fleet.forEach(jet => {
        costs += PRIVATE_JET_TYPES[jet.type].upkeep;
    });

    // 2. จัดการสัญญาที่กำลังบินอยู่ (เหมือนเดิม)
    const pilotPower = getEmployeeEfficiency(['charter_pilot']);
    const completedContracts = [];
    bizState.activeContracts.forEach(contract => {
        if (pilotPower > 0) {
            contract.flightTimeRemaining -= pilotPower;
        }

        if (contract.flightTimeRemaining <= 0) {
            const contractData = CHARTER_CONTRACTS[contract.contractId];
            revenue += contractData.baseRevenue;
            
            const jet = bizState.fleet.find(j => j.id === contract.jetId);
            if (jet) jet.status = 'Idle';
            
            completedContracts.push(contract.id);
            addLogEntry(`"${business.name}" เสร็จสิ้นภารกิจเช่าเหมาลำ "${contractData.name}"!`, 'success');
        }
    });
    bizState.activeContracts = bizState.activeContracts.filter(c => !completedContracts.includes(c.id));

    // 3. ฝ่ายขายหาสัญญาใหม่ (เหมือนเดิม)
    const salesPower = getEmployeeEfficiency(['charter_sales_exec']);
    if (salesPower > 0 && Math.random() < (salesPower / 200) && bizState.availableContracts.length < 5) {
        const contractIds = Object.keys(CHARTER_CONTRACTS);
        const randomId = contractIds[Math.floor(Math.random() * contractIds.length)];
        if (!bizState.availableContracts.some(c => c.id === randomId)) {
            bizState.availableContracts.push({ id: randomId, ...CHARTER_CONTRACTS[randomId] });
        }
    }
    
    return { revenue, costs };
}
// main.js -> UI Rendering Functions

function renderPrivateJetCharterUI(business, type, infoEl, actionsEl) {
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.private_jet_charter.initialState));
    }
    const bizState = business.state;

    // --- Info Container ---
    infoEl.innerHTML = `
        <p class="text-sm text-gray-500">ภาพรวมฝูงบิน</p>
        <p class="font-semibold mt-1">จำนวนเครื่องบินเจ็ต: ${bizState.fleet.length} ลำ</p>
        <hr class="my-2">
        <p class="text-sm text-gray-500">สถานะเครื่องบิน</p>
        <div class="text-xs space-y-1 mt-1 max-h-40 overflow-y-auto pr-2">
            ${bizState.fleet.length > 0 ? bizState.fleet.map(jet => {
                const jetData = PRIVATE_JET_TYPES[jet.type];
                const statusColor = jet.status === 'Idle' ? 'text-green-600' : 'text-yellow-600';
                return `<p>- ${jetData.name} #${jet.id.toString().slice(-4)} | สถานะ: <span class="${statusColor}">${jet.status}</span></p>`;
            }).join('') : '<p class="text-gray-400">ยังไม่มีเครื่องบิน</p>'}
        </div>
    `;

    // --- Actions Container ---
    actionsEl.innerHTML = '';

    // 1. ส่วนจัดซื้อเครื่องบิน
    let fleetHTML = `<h4 class="font-bold mb-2">จัดซื้อเครื่องบิน</h4>`;
    fleetHTML += `<div class="p-3 border rounded-lg space-y-3">`;
    for(const jetId in PRIVATE_JET_TYPES){
        const jet = PRIVATE_JET_TYPES[jetId];
        fleetHTML += `
            <div class="flex justify-between items-center">
                <div>
                    <p class="font-semibold text-sm">${jet.name}</p>
                    <p class="text-xs text-red-500">ราคา: $${jet.cost.toLocaleString()}</p>
                </div>
                <button class="bg-blue-600 text-white text-sm px-3 py-1 rounded" onclick="buyPrivateJet(${business.id}, '${jetId}')">ซื้อ</button>
            </div>`;
    }
    fleetHTML += `</div>`;
    actionsEl.innerHTML += fleetHTML;
    
    // 2. ส่วนรับสัญญาเช่าเหมาลำ
    let contractHTML = `<h4 class="font-bold mt-4 mb-2">สัญญาเช่าเหมาลำ (Charter Contracts)</h4>`;
    contractHTML += `<div class="p-3 border rounded-lg space-y-3 max-h-60 overflow-y-auto pr-2">`;
    if (bizState.availableContracts.length > 0) {
        bizState.availableContracts.forEach(contract => {
            const idleJet = bizState.fleet.find(j => j.status === 'Idle' && j.type === contract.requiredJetType);
            contractHTML += `
                <div class="flex justify-between items-center p-2 rounded bg-white shadow-sm">
                    <div>
                        <p class="font-semibold text-sm">${contract.name}</p>
                        <p class="text-xs text-gray-600">รายได้: $${contract.baseRevenue.toLocaleString()} | ต้องการ: ${PRIVATE_JET_TYPES[contract.requiredJetType].name}</p>
                    </div>
                    <button class="bg-green-600 text-white text-sm px-3 py-1 rounded disabled:bg-gray-400" 
                            onclick="acceptCharterContract(${business.id}, '${contract.id}')" ${!idleJet ? 'disabled' : ''}>
                        รับภารกิจ
                    </button>
                </div>`;
        });
    } else {
        contractHTML += `<p class="text-sm text-gray-500 text-center">ยังไม่มีสัญญาใหม่ (ต้องจ้างฝ่ายขาย)</p>`;
    }
    contractHTML += `</div>`;
    actionsEl.innerHTML += contractHTML;
}
    // ใน main.js, ค้นหาฟังก์ชันนี้แล้ววางทับของเก่าทั้งหมด

function runRealEstateFirmLogic(business, businessType, getEmployeeEfficiency){
    let revenue = 0;
    let costs = 0;

    const monthlyRent = business.assets.reduce((sum, asset) => {
        const prop = REAL_ESTATE.find(p => p.id === asset.propertyId);
        // [!! แก้ไขบรรทัดนี้ !!] เปลี่ยนจากการใช้ prop.rent ที่ไม่มีอยู่แล้ว
        // มาเป็นการคำนวณจากราคาปัจจุบัน (0.5% ของราคาต่อเดือน)
        return sum + (prop ? (prop.currentPrice * 0.005) : 0);
    }, 0);
    
    // รายรับจากค่าเช่ารายวัน
    revenue += monthlyRent / 30;
    
    const managerPower = getEmployeeEfficiency(['property_manager']);
    const agentPower = getEmployeeEfficiency(['real_estate_agent_employee']);

    const propertyToSellIndex = business.assets.findIndex(asset => {
        const prop = REAL_ESTATE.find(p => p.id === asset.propertyId);
        const priceThreshold = asset.purchasePrice * (1.5 - (managerPower * 0.02));
        return prop && prop.currentPrice > priceThreshold && Math.random() < (0.01 * agentPower);
    });

    if (propertyToSellIndex > -1) {
        const assetToSell = business.assets[propertyToSellIndex];
        const prop = REAL_ESTATE.find(p => p.id === assetToSell.propertyId);
        revenue += prop.currentPrice;
        business.assets.splice(propertyToSellIndex, 1);
        addLogEntry(`บริษัท "${business.name}" ขาย ${prop.name} ทำกำไร $${(prop.currentPrice - assetToSell.purchasePrice).toLocaleString()}`, 'success');
    }

    const cashToInvest = business.cash * (0.1 * managerPower);
    if (cashToInvest > 20000 && Math.random() < (0.02 * agentPower)) {
         const ownedPropertyIds = new Set([...state.assets.realEstate, ...business.assets.map(a => a.propertyId)]);
         state.businesses.forEach(b => {
            if (b.typeId === 'real_estate_firm') b.assets.forEach(a => ownedPropertyIds.add(a.propertyId));
         });

         const availableProperties = REAL_ESTATE.filter(p => !ownedPropertyIds.has(p.id) && p.currentPrice <= cashToInvest)
                                              .sort((a,b) => (b.currentPrice * 0.005) - (a.currentPrice * 0.005));
        
        if (availableProperties.length > 0) {
            const propToBuy = availableProperties[0];
            costs += propToBuy.currentPrice;
            business.assets.push({ propertyId: propToBuy.id, purchasePrice: propToBuy.currentPrice });
             addLogEntry(`บริษัท "${business.name}" ซื้อ ${propToBuy.name} ในราคา $${propToBuy.currentPrice.toLocaleString()}`, 'info');
        }
    }
    
    return { revenue, costs };
}

function runInsuranceLogic(business) {
    let revenue = 0;
    let costs = 0;
    
    // 1. Calculate Revenue from Insurance Sales (รายได้จากเบี้ยประกัน)
    const salesPower = business.employees
        .filter(e => e.type === 'insurance_salesperson')
        .reduce((sum, emp) => sum + EMPLOYEES[emp.type].efficiency, 0);

    // Actuaries help optimize the premium rate, increasing the base profit margin.
    const actuaryPower = business.employees
        .filter(e => e.type === 'actuary')
        .length; // จำนวน Actuary

    // Base daily premium income per sales power unit.
    const BASE_PREMIUM_PER_SALE = 30;
    const TOTAL_SALES_POWER = salesPower + (actuaryPower * 5); // Actuaries boost sales power indirectly

    if (TOTAL_SALES_POWER > 0) {
        // Daily Premium Revenue
        const dailyPremium = TOTAL_SALES_POWER * BASE_PREMIUM_PER_SALE;
        revenue += dailyPremium;
    }

    // 2. Adjust Investment based on Claims Adjuster/Actuary (การจัดการเงินลงทุน)
    // Insurance company investment logic is already handled by runInvestmentLogic (Traders)
    
    // 3. Risk Management & Claims Control (การจัดการความเสี่ยง)
    const claimsAdjusterPower = business.employees
        .filter(e => e.type === 'claims_adjuster')
        .length; // จำนวน Claims Adjuster

    // Adjust the business's risk exposure based on their presence.
    // Higher power reduces the chance of default/big losses from *random* claims.
    const RISK_REDUCTION = claimsAdjusterPower * 0.0005; // 0.05% reduction per adjuster

    // Simulate small daily claims cost (พื้นฐาน)
    const baseClaimsCost = revenue * (0.05 - RISK_REDUCTION); // 5% of premium income is reserved for claims
    costs += Math.max(0, baseClaimsCost); 

    // This revenue and cost are *in addition* to investment profit/loss calculated in runInvestmentLogic.
    
    // Return base revenue (premiums) and costs (basic claims/risk reserve)
    return { revenue, costs }; 
}

// main.js -> 🔴 วางทับฟังก์ชัน runGameDevLogic เดิมทั้งหมด

// main.js -> 🔴 วางทับฟังก์ชัน runGameDevLogic เดิมทั้งหมด

function runGameDevLogic(business, businessType, getEmployeeEfficiency) {
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.game_dev_studio.initialState));
    }
    const bizState = business.state;
    let totalRevenue = 0;
    const costs = 0;

    // --- คำนวณโบนัสจากการอัปเกรด ---
    let qualityBonus = 0;
    let marketingBoost = 1.0;
    let qualityFloor = 0;
    (bizState.upgrades || []).forEach(upgradeId => {
        const upgrade = businessType.upgrades[upgradeId];
        if (upgrade && upgrade.effects) {
            if (upgrade.effects.qualityBonus) qualityBonus += upgrade.effects.qualityBonus;
            if (upgrade.effects.marketingBoost) marketingBoost += upgrade.effects.marketingBoost;
            if (upgrade.effects.qualityFloor) qualityFloor = Math.max(qualityFloor, upgrade.effects.qualityFloor);
        }
    });

    // --- [!! ส่วนที่เพิ่มใหม่: ตรรกะการทำงานอัตโนมัติของผู้จัดการโครงการ !!] ---
    const hasProjectManager = getEmployeeEfficiency(['project_manager']) > 0;
    const managerCount = business.employees.filter(e => e.type === 'project_manager').length;
    const projectLimit = Math.max(1, managerCount);

    // ตรวจสอบว่า: 1.มีผู้จัดการ 2.ยังไม่มีโปรเจกต์กำลังพัฒนา (หรือยังมีโควต้าว่าง)
    if (hasProjectManager && bizState.developing.length < projectLimit) {
        
        // ค้นหาโปรเจกต์ที่แพงที่สุดที่บริษัทสามารถจ่ายได้
        const affordableProjects = businessType.products
            .filter(proj => business.cash >= proj.devCost) // กรองเฉพาะที่เงินพอ
            .sort((a, b) => b.devCost - a.devCost);      // เรียงจากแพงสุดไปถูกสุด

        // ถ้ามีโปรเจกต์ที่สามารถสร้างได้
        if (affordableProjects.length > 0) {
            const projectToStart = affordableProjects[0]; // เลือกโปรเจกต์ที่แพงที่สุด

            // เริ่มโปรเจกต์โดยอัตโนมัติ
            business.cash -= projectToStart.devCost;
            bizState.developing.push({
                projectId: projectToStart.id,
                devTimeRemaining: projectToStart.devTime
            });

            // แจ้งเตือนผู้เล่น
            addLogEntry(`ผู้จัดการโครงการของ "${business.name}" ได้เริ่มโปรเจกต์ใหม่ "${projectToStart.name}" โดยอัตโนมัติ!`, 'info');
        }
    }
    // --- [!! สิ้นสุดส่วนที่เพิ่มใหม่ !!] ---


    // --- 1. ตรรกะการพัฒนาเกม (Development) ---
    if (bizState.developing.length > 0) {
        const devPower = getEmployeeEfficiency(['programmer', 'artist', 'game_designer']);
        const powerPerProject = devPower / bizState.developing.length;
        const finishedProjects = [];

        bizState.developing.forEach(project => {
            project.devTimeRemaining -= powerPerProject;
            if (project.devTimeRemaining <= 0) {
                const projectData = businessType.products.find(p => p.id === project.projectId);
                
                const programmerPower = getEmployeeEfficiency(['programmer']);
                const artistPower = getEmployeeEfficiency(['artist']);
                const designerPower = getEmployeeEfficiency(['game_designer']);
                
                let finalQuality = (programmerPower * 0.4) + (artistPower * 0.3) + (designerPower * 0.3);
                finalQuality += qualityBonus;
                finalQuality = Math.max(qualityFloor, finalQuality);
                finalQuality = Math.min(120, finalQuality);

                bizState.releasing.push({
                    projectId: project.projectId,
                    quality: finalQuality,
                    daysOnMarket: 90
                });
                
                addLogEntry(`🎉 เกม "${projectData.name}" พัฒนาเสร็จสิ้น! (คุณภาพ: ${finalQuality.toFixed(0)}/100)`, 'success');
                finishedProjects.push(project.projectId);
            }
        });
        bizState.developing = bizState.developing.filter(p => !finishedProjects.includes(p.projectId));
    }
    
    // --- 2. ตรรกะการขาย (Releasing) ---
    if (bizState.releasing.length > 0) {
        const marketingPower = getEmployeeEfficiency(['salesperson']) * marketingBoost;
        const finishedReleases = [];

        bizState.releasing.forEach(game => {
            const gameData = businessType.products.find(p => p.id === game.projectId);
            const decayFactor = Math.max(0.1, game.daysOnMarket / 90);
            
            const dailyRevenue = (gameData.baseMarketValue / 60) * (game.quality / 100) * (1 + (marketingPower / 100)) * state.economy.marketDemand * decayFactor;
            totalRevenue += dailyRevenue;

            game.daysOnMarket--;
            if (game.daysOnMarket <= 0) {
                addLogEntry(`เกม "${gameData.name}" สิ้นสุดช่วงวางขายหลักแล้ว`, 'info');
                bizState.backCatalog.push(game.projectId);
                finishedReleases.push(game.projectId);
            }
        });
        bizState.releasing = bizState.releasing.filter(g => !finishedReleases.includes(g.projectId));
    }

    // --- 3. รายได้จากเกมเก่า (Back Catalog) ---
    (bizState.backCatalog || []).forEach(gameId => {
        const gameData = businessType.products.find(p => p.id === gameId);
        if(gameData) {
           totalRevenue += (gameData.baseMarketValue / 365) * 0.1;
        }
    });

    return { revenue: totalRevenue, costs };
}

function runHotelChainLogic(business, businessType, getEmployeeEfficiency) {
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.hotel_chain.initialState));
    }
    const bizState = business.state;
    let revenue = 0;
    let costs = 0;

    // คำนวณประสิทธิภาพของพนักงาน
    const managerPower = getEmployeeEfficiency(['hotel_manager']);
    const servicePower = getEmployeeEfficiency(['receptionist', 'housekeeping']);

    // คำนวณรายรับจากโรงแรมแต่ละแห่ง
    bizState.properties.forEach(hotel => {
        const hotelData = HOTEL_TYPES[hotel.type];

        // 1. คำนวณราคาห้องพักตาม Tier ที่ตั้งไว้
        const priceTiers = [0.6, 0.8, 1.0, 1.3, 1.7]; // ถูกมาก, ถูก, ปานกลาง, แพง, แพงมาก
        const actualPrice = hotelData.basePricePerRoom * priceTiers[hotel.roomPriceTier];

        // 2. คำนวณอัตราการเข้าพัก (Occupancy)
        let baseOccupancy = 0.70; // 70%
        if (state.economy.cycle === 'boom') baseOccupancy = 0.95;
        if (state.economy.cycle === 'recession') baseOccupancy = 0.40;

        // ราคาที่สูงกว่า "ปานกลาง" จะลด Occupancy, ราคาต่ำกว่าจะเพิ่ม
        const priceEffect = 1 - ((hotel.roomPriceTier - 2) * 0.15);
        // พนักงานบริการดี จะเพิ่ม Occupancy
        const serviceEffect = 1 + (servicePower / 500);
        
        const finalOccupancy = Math.min(1.0, baseOccupancy * priceEffect * serviceEffect);
        const occupiedRooms = Math.floor(hotelData.rooms * finalOccupancy);

        // 3. คำนวณรายรับและต้นทุน
        revenue += occupiedRooms * actualPrice;
        costs += hotelData.rooms * 20; // ต้นทุนแฝงต่อห้อง (ค่าน้ำค่าไฟ)
    });

    return { revenue, costs };
}

// main.js

// main.js

    const BUSINESS_LOGIC_MAP = {
        // ธุรกิจที่ใช้ Logic เฉพาะตัว
        'hospital': runHospitalLogic,
        'law_firm': runLawFirmLogic,
        'game_dev_studio': runGameDevLogic,
        'construction_firm': runConstructionLogic,
        'real_estate_firm': runRealEstateFirmLogic,
        'media_company': runMediaLogic, // <<-- เพิ่มบรรทัดนี้
        'tv_station': runTvStationLogic,
        'university': runUniversityLogic,
        'pharmaceutical': runPharmaceuticalLogic,
        'logistics': runLogisticsLogic,
        'consulting_firm': runConsultingFirmLogic,
        'mining': runMiningLogic,
        'hotel_chain': runHotelChainLogic,
        'supermarket_chain': runSupermarketChainLogic,
        'entertainment_group': runEntertainmentGroupLogic,
        'venture_capital': runVentureCapitalLogic,
        'brewery': runBreweryLogic,
        'security_firm': runSecurityFirmLogic,
        'real_estate_dev': runRealEstateDevelopmentLogic,
        'fashion_house': runFashionHouseLogic, // <<-- เพิ่มบรรทัดนี้
        'film_studio': runFilmStudioLogic,
        'data_center': runDataCenterLogic,
        'entertainment_conglomerate': runEntertainmentConglomerateLogic,
        'sports_club': runSportsClubLogic,
        'waste_management': runWasteManagementLogic,
        'private_jet_charter': runPrivateJetCharterLogic,
        'watchmaker': runWatchmakerLogic, // <<-- เพิ่มบรรทัดนี้
        'bank': runBankLogic,
        
        // ธุรกิจที่ใช้ Logic ร่วมกัน (runProducerLogic)
        'retail': runProducerLogic,
        'restaurant': runProducerLogic,
        'airline': runAirlineLogic, //
        'tech_startup': runProducerLogic,
        'factory': runProducerLogic,
        'space_company': runSpaceCompanyLogic,
    };

// --- 🖥️ ฟังก์ชันการแสดงผล UI เฉพาะส่วน (UI Rendering Functions) ---

/**
 * [ฟังก์ชันที่อัปเดตใหม่ทั้งหมด] สร้าง UI สำหรับธุรกิจพัฒนาเกม
 */
/**
 * [ฟังก์ชันที่อัปเดตและแก้ไขแล้ว] สร้าง UI สำหรับธุรกิจพัฒนาเกม
 */
/**
 * [ฟังก์ชันที่อัปเดตและแก้ไขแล้ว] สร้าง UI สำหรับธุรกิจพัฒนาเกม
 */
// main.js -> วางในโซน UI Rendering Functions

/**
 * [ฟังก์ชันที่อัปเดตใหม่ทั้งหมด] สร้าง UI สำหรับธุรกิจพัฒนาเกม
 */
// main.js -> วางทับฟังก์ชัน renderGameDevStudioUI เดิมทั้งหมด

function renderGameDevStudioUI(business, infoEl, actionsEl) {
    if (!business.state) {
        business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.game_dev_studio.initialState));
    }
    const bizState = business.state;
    const businessType = BUSINESS_TYPES[business.typeId];

    // --- Info Container ---
    infoEl.innerHTML = `
        <div class="space-y-4">
            <div>
                <p class="text-sm text-gray-500 font-semibold">กำลังพัฒนา (${(bizState.developing || []).length} โครงการ)</p>
                <div id="dev-list" class="text-xs space-y-2 mt-1 max-h-24 overflow-y-auto pr-2"></div>
            </div>
            <div>
                <p class="text-sm text-gray-500 font-semibold">กำลังวางจำหน่าย (${(bizState.releasing || []).length} เกม)</p>
                <div id="release-list" class="text-xs space-y-2 mt-1 max-h-24 overflow-y-auto pr-2"></div>
            </div>
            <div>
                <p class="text-sm text-gray-500 font-semibold">เกมเก่าในคลัง (${(bizState.backCatalog || []).length} เกม)</p>
            </div>
        </div>`;

    const devListEl = infoEl.querySelector('#dev-list');
    if (bizState.developing && bizState.developing.length > 0) {
        devListEl.innerHTML = bizState.developing.map(proj => {
            const projData = businessType.products.find(p => p.id === proj.projectId);
            if (!projData) return ''; 
            
            const progress = ((projData.devTime - proj.devTimeRemaining) / projData.devTime) * 100;
            
            // --- นี่คือส่วนที่แก้ไขให้สมบูรณ์ครับ ---
            return `<div class="p-2 border rounded bg-yellow-50">
                        <p class="font-semibold">${projData.name}</p>
                        <div class="w-full bg-gray-200 rounded-full h-2 my-1">
                            <div class="bg-yellow-500 h-2 rounded-full" style="width:${progress.toFixed(1)}%"></div>
                        </div>
                        <p class="text-xs text-right mt-1">เหลือพลังงานพัฒนาอีก: ${Math.ceil(proj.devTimeRemaining).toLocaleString()} หน่วย</p>
                    </div>`;
            // --- สิ้นสุดส่วนที่แก้ไข ---
        }).join('');
    } else {
        devListEl.innerHTML = '<p class="text-gray-400">ไม่มีโครงการกำลังพัฒนา</p>';
    }

    const releaseListEl = infoEl.querySelector('#release-list');
    if (bizState.releasing && bizState.releasing.length > 0) {
        releaseListEl.innerHTML = bizState.releasing.map(game => {
            const gameData = businessType.products.find(p => p.id === game.projectId);
            return `<div class="p-2 border rounded bg-green-50"><p class="font-semibold">${gameData.name}</p><p>คุณภาพ: ${game.quality.toFixed(0)} | เหลือเวลาขาย: ${game.daysOnMarket} วัน</p></div>`;
        }).join('');
    } else {
        releaseListEl.innerHTML = '<p class="text-gray-400">ไม่มีเกมกำลังวางจำหน่าย</p>';
    }
    
    // --- Actions Container (ส่วนนี้ถูกต้องอยู่แล้วครับ) ---
    actionsEl.innerHTML = '';
    const managerCount = business.employees.filter(e => e.type === 'project_manager').length;
    const projectLimit = Math.max(1, managerCount);

    let projectsHTML = `<h4 class="font-bold mb-2">เริ่มโปรเจกต์ใหม่ (โควต้า: ${projectLimit})</h4>`;
    projectsHTML += `<div class="p-3 border rounded-lg space-y-3">`;
    businessType.products.forEach(proj => {
        const canStart = (bizState.developing || []).length < projectLimit && business.cash >= proj.devCost;
        projectsHTML += `<div class="flex justify-between items-center"><div><p class="font-semibold text-sm">${proj.name}</p><p class="text-xs text-red-500">ต้นทุน: $${proj.devCost.toLocaleString()}</p></div><button class="bg-green-600 text-white text-sm px-3 py-1 rounded disabled:bg-gray-400" onclick="startGameProject(${business.id}, '${proj.id}')" ${!canStart ? 'disabled' : ''}>เริ่มพัฒนา</button></div>`;
    });
    projectsHTML += `</div>`;
    actionsEl.innerHTML += projectsHTML;

    let upgradesHTML = `<h4 class="font-bold mt-4 mb-2">อัปเกรดสตูดิโอ</h4>`;
    upgradesHTML += `<div class="p-3 border rounded-lg space-y-3">`;
    for (const upgradeId in businessType.upgrades) {
        const upgrade = businessType.upgrades[upgradeId];
        const isPurchased = (bizState.upgrades || []).includes(upgradeId);
        const canAfford = business.cash >= upgrade.cost;
        upgradesHTML += `<div class="flex justify-between items-center"><div><p class="font-semibold text-sm">${upgrade.name}</p><p class="text-xs text-gray-500">${upgrade.description}</p></div><button class="bg-indigo-600 text-white text-sm px-3 py-1 rounded disabled:bg-gray-400" onclick="buyGameDevUpgrade(${business.id}, '${upgradeId}')" ${isPurchased || !canAfford ? 'disabled' : ''}>${isPurchased ? 'ซื้อแล้ว' : `ซื้อ ($${upgrade.cost.toLocaleString()})`}</button></div>`;
    }
    upgradesHTML += `</div>`;
    actionsEl.innerHTML += upgradesHTML;
}
/**
 * [ฟังก์ชันที่อัปเดตใหม่ทั้งหมด] เริ่มโปรเจกต์พัฒนาเกม
 */
window.startGameProject = (businessId, projectId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;

    const managerCount = business.employees.filter(e => e.type === 'project_manager').length;
    const projectLimit = Math.max(1, managerCount);

    if (business.state.developing.length >= projectLimit) {
        showEvent({ title: 'โควต้าเต็ม!', description: `ไม่สามารถเริ่มโปรเจกต์ใหม่ได้ ต้องจ้างผู้จัดการโครงการเพิ่ม` });
        return;
    }

    const projectData = BUSINESS_TYPES[business.typeId].products.find(p => p.id === projectId);
    if (!projectData || business.cash < projectData.devCost) return;

    business.cash -= projectData.devCost;
    business.state.developing.push({
        projectId: projectId,
        devTimeRemaining: projectData.devTime,
    });
    addLogEntry(`บริษัท "${business.name}" เริ่มพัฒนาเกมใหม่: "${projectData.name}"!`, 'info');
    renderBusiness(); // อัปเดต UI ทันที
};

/**
 * [ฟังก์ชันใหม่] จัดการการซื้ออัปเกรดสตูดิโอ
 */
window.buyGameDevUpgrade = (businessId, upgradeId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    const upgradeData = BUSINESS_TYPES[business.typeId].upgrades[upgradeId];
    if (!upgradeData || business.cash < upgradeData.cost || (business.state.upgrades || []).includes(upgradeId)) return;

    business.cash -= upgradeData.cost;
    if (!business.state.upgrades) business.state.upgrades = [];
    business.state.upgrades.push(upgradeId);
    
    addLogEntry(`สตูดิโอ "${business.name}" ได้อัปเกรด "${upgradeData.name}" สำเร็จ!`, 'success');
    renderBusiness();
};


// 2. แก้ไขฟังก์ชัน window.startGameProject ทั้งหมด
/**
 * [ฟังก์ชันที่แก้ไข] เริ่มโปรเจกต์พัฒนาเกม
 */
window.startGameProject = (businessId, projectId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;

    // ตรวจสอบว่า state และ developing มีอยู่จริง
    if (!business.state) business.state = JSON.parse(JSON.stringify(BUSINESS_TYPES.game_dev_studio.initialState));
    if (!business.state.developing) business.state.developing = [];

    const managerCount = business.employees.filter(e => e.type === 'project_manager').length;
    const projectLimit = Math.max(1, managerCount);

    if (business.state.developing.length >= projectLimit) {
        showEvent({ title: 'โควต้าเต็ม!', description: `ไม่สามารถเริ่มโปรเจกต์ใหม่ได้ ต้องจ้างผู้จัดการโครงการเพิ่ม` });
        return;
    }

    const projectData = BUSINESS_TYPES[business.typeId].products.find(p => p.id === projectId);
    if (!projectData || business.cash < projectData.devCost) return;

    business.cash -= projectData.devCost;
    
    // --- [!! จุดแก้ไขหลัก !!] ---
    // เปลี่ยนจาก business.projects.push เป็น business.state.developing.push
    business.state.developing.push({
        projectId: projectId,
        devTimeRemaining: projectData.devTime,
    });
    // --- [!! สิ้นสุดจุดแก้ไข !!] ---

    addLogEntry(`บริษัท "${business.name}" เริ่มพัฒนาเกมใหม่: "${projectData.name}"!`, 'info');
    renderBusiness(); // อัปเดต UI ทันที
};

// ในไฟล์ main.js - เพิ่มฟังก์ชันนี้
// ไฟล์: main.js
// วางทับฟังก์ชันเดิมทั้งหมด

// [!! วางทับฟังก์ชันนี้ทั้งหมด !!]
window.cancelPolicy = (policyId) => {
    const allPolicies = getAllPolicies(); // <--- ใช้ฟังก์ชันใหม่
    const policyIndex = state.government.policies.findIndex(p => p.id === policyId);
    
    if (policyIndex > -1) {
        const policyData = allPolicies.find(c => c.id === policyId);
        
        if (policyData) {
            if (policyData.gdpGrowthModifier) {
                state.government.gdpGrowthModifier -= policyData.gdpGrowthModifier;
            }

            state.government.policies.splice(policyIndex, 1);
            
            addLogEntry(`คุณได้ยกเลิกนโยบาย <strong>${policyData.text || policyData.name}</strong> แล้ว`, 'info');
            updateUI();
        } else {
            console.error(`ไม่สามารถหาข้อมูลของนโยบาย ID: ${policyId} เพื่อยกเลิกได้`);
            addLogEntry(`เกิดข้อผิดพลาด: ไม่สามารถยกเลิกนโยบายที่ไม่รู้จักได้`, 'error');
        }
    }
};

// main.js -> Player Actions

// main.js -> Player Actions

// main.js -> Player Actions

// main.js -> 🔴 วางทับฟังก์ชัน startBusiness เดิมทั้งหมด

window.startBusiness = (typeId) => {
    const type = BUSINESS_TYPES[typeId];
    if (state.cash >= type.startCost) {
        const businessName = prompt("กรุณาตั้งชื่อธุรกิจของคุณ:", type.name);
        if (!businessName || businessName.trim() === '') return;

        state.cash -= type.startCost;

        const newBusiness = {
            id: Date.now(),
            name: businessName,
            typeId: typeId,
            cash: type.initialCash,
            employees: [],
            profitHistory: [],
            annualProfit: 0,
            businessLoans: [],
            lastDayReport: null,
            daysInDebt: 0,
            isPublic: false,
            ceoSalary: 0
        };
        
        if (type.initialState) {
            newBusiness.state = JSON.parse(JSON.stringify(type.initialState));
        }

        // --- ⬇️ จุดที่แก้ไข (เพิ่มโค้ดส่วนนี้เข้าไป) ⬇️ ---
        // ตรวจสอบว่าเป็นธุรกิจประเภทผู้ผลิตหรือไม่ ถ้าใช่ ให้สร้าง inventory ให้เลย
        if (type.isProducer) {
            newBusiness.inventory = {};
        }
        // --- ⬆️ จุดที่แก้ไข ⬆️ ---
        
        if (type.isFinancial || type.isInsurance) {
            newBusiness.portfolio = {};
            newBusiness.managementStyle = 'auto';
        }
        if (type.isRealEstateFirm) {
            newBusiness.assets = [];
        }
        if (type.canTakeDeposits) {
            newBusiness.deposits = 500000;
            newBusiness.equity = type.initialCash;
            newBusiness.cash = newBusiness.deposits + newBusiness.equity;
            newBusiness.loanPortfolio = [];
            newBusiness.pendingLoans = [];
            newBusiness.depositRateMargin = 0.01;
            newBusiness.loanInterestMargin = 0.02;
            newBusiness.products = {};
        }
        if (type.isConstruction) {
            newBusiness.activeProject = null;
            newBusiness.assets = [];
        }

        state.businesses.push(newBusiness);
        updateUI();
    }
};


// main.js -> Player Actions

window.updateAirlinePriceLabel = (businessId) => {
    const slider = document.getElementById(`route-price-slider-${businessId}`);
    const routeId = document.getElementById(`route-id-select-${businessId}`).value;
    const priceLabelEl = document.getElementById(`price-label-${businessId}`);
    const calculatedPriceEl = document.getElementById(`calculated-price-${businessId}`);
    
    if (!slider || !routeId || !priceLabelEl || !calculatedPriceEl) return;

    const routeData = AIRLINE_ROUTES[routeId];
    if (!routeData) return;

    // ใช้ระยะทางเป็นตัวกำหนดราคาพื้นฐาน (ราคาปานกลาง)
    const basePrice = routeData.distance * 0.5;
    const sliderValue = parseInt(slider.value);

    const priceTiers = [
        { label: 'ถูกมาก', multiplier: 0.6 },
        { label: 'ถูก', multiplier: 0.8 },
        { label: 'ปานกลาง', multiplier: 1.0 },
        { label: 'แพง', multiplier: 1.4 },
        { label: 'แพงมาก', multiplier: 1.8 }
    ];

    const selectedTier = priceTiers[sliderValue];
    const finalPrice = Math.floor(basePrice * selectedTier.multiplier);

    priceLabelEl.textContent = selectedTier.label;
    calculatedPriceEl.textContent = `$${finalPrice.toLocaleString()}`;
};

window.buyAircraft = (businessId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    const typeId = document.getElementById(`aircraft-type-select-${business.id}`).value;
    const aircraftData = AIRCRAFT_TYPES[typeId];
    if (business.cash >= aircraftData.cost) {
        business.cash -= aircraftData.cost;
        business.aircraft.push({ id: Date.now(), type: typeId, condition: 100 });
        addLogEntry(`"${business.name}" ได้สั่งซื้อเครื่องบิน ${aircraftData.name} เข้าประจำการ`, 'success');
        renderBusiness();
    } else {
        showEvent({ title: 'เงินทุนไม่พอ!', description: 'บริษัทไม่มีเงินทุนเพียงพอสำหรับซื้อเครื่องบินลำนี้' });
    }
};

// main.js -> Player Actions

window.openRoute = (businessId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    
    const routeId = document.getElementById(`route-id-select-${business.id}`).value;
    const aircraftId = parseInt(document.getElementById(`route-aircraft-select-${business.id}`).value);
    
    // <<!! ส่วนที่แก้ไข: คำนวณราคาจาก Slider !!>>
    const slider = document.getElementById(`route-price-slider-${business.id}`);
    const sliderValue = parseInt(slider.value);
    const routeDataForPrice = AIRLINE_ROUTES[routeId];
    const basePrice = routeDataForPrice.distance * 0.5;
    const priceTiers = [
        { multiplier: 0.6 }, { multiplier: 0.8 }, { multiplier: 1.0 }, { multiplier: 1.4 }, { multiplier: 1.8 }
    ];
    const ticketPrice = Math.floor(basePrice * priceTiers[sliderValue].multiplier);
    // <<!! สิ้นสุดส่วนที่แก้ไข !!>>

    if (!routeId || !aircraftId || isNaN(ticketPrice) || ticketPrice <= 0) {
        showEvent({ title: 'ข้อมูลไม่ครบถ้วน', description: 'กรุณากรอกข้อมูลการเปิดเส้นทางให้ครบถ้วน' });
        return;
    }

    const aircraft = business.aircraft.find(ac => ac.id === aircraftId);
    const aircraftData = AIRCRAFT_TYPES[aircraft.type];
    const routeData = AIRLINE_ROUTES[routeId];

    if (aircraftData.range < routeData.distance) {
        showEvent({ title: 'พิสัยการบินไม่พอ!', description: `เครื่องบิน ${aircraftData.name} ไม่สามารถบินในเส้นทางนี้ได้` });
        return;
    }

    business.routes.push({ id: Date.now(), routeId, aircraftId, ticketPrice });
    addLogEntry(`"${business.name}" เปิดเส้นทางบินใหม่ ${routeData.name} สำเร็จ! (ราคาตั๋ว $${ticketPrice.toLocaleString()})`, 'success');
    renderBusiness();
};

// --- ฟังก์ชันสำหรับแสดงผล UI ส่วนการไถ่โทษ ---
function renderRedemptionArc() {
    const container = document.getElementById('redemptionContainer');
    container.innerHTML = '';

    if (!state.corruption.bannedFromPolitics) return; // ถ้าไม่ถูกแบน ไม่ต้องแสดงอะไร

    let html = `<hr class="my-6 border-dashed"><h2 class="text-2xl font-bold mb-4 text-red-700">เส้นทางสู่การกลับคืนวงการเมือง</h2>`;

    if (state.corruption.atonementDaysLeft > 0) {
        html += `<div class="p-4 bg-gray-100 rounded-lg text-center">
                    <p class="font-semibold">ช่วงเวลาชดใช้ความผิด</p>
                    <p class="text-sm">เหลือเวลาอีก ${state.corruption.atonementDaysLeft.toLocaleString()} วัน</p>
                 </div>`;
    } else {
        const progress = Math.min(100, state.corruption.reputationPoints);
        html += `<div class="p-4 bg-blue-50 border border-blue-200 rounded-lg space-y-4">
                    <div>
                        <p class="font-semibold">คะแนนชื่อเสียง: ${progress.toFixed(1)} / 100</p>
                        <div class="w-full bg-gray-200 rounded-full h-2.5 mt-1">
                            <div class="bg-blue-600 h-2.5 rounded-full" style="width: ${progress}%"></div>
                        </div>
                    </div>
                    <div class="grid md:grid-cols-2 gap-4">
                        <div>
                            <h4 class="font-bold">ทำงานเพื่อสังคม</h4>
                            <p class="text-xs text-gray-600 mb-2">ใช้เงินและแรงกายเพื่อช่วยเหลือสังคม สร้างชื่อเสียงกลับคืนมาทีละน้อย</p>
                            <button class="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 disabled:bg-gray-400" 
                                    onclick="performPublicService()" 
                                    ${state.cash < 50000 || state.happiness < 10 ? 'disabled' : ''}>
                                บริจาค ($50,000)
                            </button>
                            <p class="text-xs text-center mt-1 text-red-500">${state.cash < 50000 ? 'เงินไม่พอ' : (state.happiness < 10 ? 'ความสุขไม่พอ' : '')}</p>
                        </div>
                        <div>
                            <h4 class="font-bold">ก่อตั้งมูลนิธิ</h4>
                            <p class="text-xs text-gray-600 mb-2">ลงทุนครั้งใหญ่เพื่อสร้างองค์กรการกุศล จะช่วยเพิ่มชื่อเสียงได้รวดเร็วและต่อเนื่อง</p>
                            <button class="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 disabled:bg-gray-400" 
                                    onclick="foundCharity()" 
                                    ${state.cash < 5000000 || state.corruption.hasFoundedCharity ? 'disabled' : ''}>
                                ${state.corruption.hasFoundedCharity ? 'ก่อตั้งแล้ว' : 'ลงทุน ($5,000,000)'}
                            </button>
                        </div>
                    </div>
                    ${progress >= 100 ? `
                    <div class="pt-4 border-t border-dashed">
                         <h4 class="font-bold text-yellow-600">ยื่นเรื่องขออภัยโทษทางการเมือง</h4>
                         <p class="text-xs text-gray-600 mb-2">เมื่อชื่อเสียงของคุณเป็นที่ยอมรับ ถึงเวลายื่นคำร้องเพื่อขอกลับสู่วงการเมืองอีกครั้ง</p>
                         <button class="w-full bg-yellow-500 text-black py-2 rounded hover:bg-yellow-600 disabled:bg-gray-400"
                                 onclick="petitionForPardon()"
                                 ${state.cash < 10000000 ? 'disabled' : ''}>
                            ยื่นคำร้อง ($10,000,000)
                         </button>
                    </div>
                    ` : ''}
                 </div>`;
    }
    container.innerHTML = html;
}

// --- ฟังก์ชัน Action ใหม่ 3 ฟังก์ชัน ---
window.performPublicService = () => {
    const cost = 50000;
    const happinessCost = 10;
    if (state.cash < cost || state.happiness < happinessCost) return;

    state.cash -= cost;
    state.happiness -= happinessCost;
    state.corruption.reputationPoints += 1; // ได้ 1 คะแนน
    addLogEntry('คุณทำงานเพื่อสังคมและบริจาคเงิน ชื่อเสียงของคุณดีขึ้นเล็กน้อย', 'success');
    updateUI();
};

window.foundCharity = () => {
    const cost = 5000000;
    if (state.cash < cost || state.corruption.hasFoundedCharity) return;

    state.cash -= cost;
    state.corruption.hasFoundedCharity = true;
    state.corruption.reputationPoints += 20; // ได้โบนัส 20 คะแนนทันที
    addLogEntry('คุณได้ก่อตั้งมูลนิธิเพื่อการกุศล! การกระทำนี้ช่วยฟื้นฟูชื่อเสียงของคุณอย่างมาก', 'success');
    updateUI();
};

window.petitionForPardon = () => {
    const cost = 10000000;
    if (state.cash < cost || state.corruption.reputationPoints < 100) return;
    
    const skillCheck = (state.skills.charisma + state.skills.negotiation);
    if (skillCheck < 80) {
        showEvent({ title: "ยื่นคำร้องไม่สำเร็จ!", description: "ทักษะด้านการเจรจาและบารมีของคุณยังไม่สูงพอที่จะโน้มน้าวคณะกรรมการได้" });
        state.cash -= cost / 2; // เสียเงินครึ่งหนึ่ง
        return;
    }

    state.cash -= cost;
    state.corruption.bannedFromPolitics = false;
    state.corruption.reputationPoints = 0;
    state.corruption.hasFoundedCharity = false;
    state.corruption.atonementDaysLeft = 0;
    state.corruption.riskLevel = 1; // มีตราบาปติดตัวเล็กน้อย
    
    showEvent({ title: "ได้รับการอภัยโทษ!", description: "คำร้องของคุณได้รับการยอมรับ! คุณสามารถกลับเข้าสู่วงการเมืองได้อีกครั้ง" });
    addLogEntry('คุณได้รับการล้างมลทินและกลับสู่เส้นทางการเมือง', 'success');
    updateUI();
};
/**
 * [ฟังก์ชันที่อัปเดตใหม่ทั้งหมด] ตรรกะสำหรับธุรกิจพัฒนาเกม
 */

/**
 * [ฟังก์ชันใหม่] คำนวณรายรับ-รายจ่ายของธุรกิจบริหารความมั่งคั่ง
 */
function runWealthManagementLogic(business) {
    if (!business.products.wealth_management?.isActive) return { revenue: 0, costs: 0 };

    const productState = business.products.wealth_management;
    let revenue = 0;
    const costs = 0;

    // 1. หาพนักงาน Investment Manager เพื่อเพิ่มลูกค้าและ AUM
    const managerPower = getEmployeeEfficiency(business, ['investment_manager']);
    const newClients = Math.floor(managerPower * 0.1);
    productState.clients += newClients;
    // ลูกค้าใหม่แต่ละคนจะนำเงินมาลงทุนเริ่มต้น (สมมติ)
    const newAUM = newClients * 500000 * state.economy.marketDemand;
    productState.aum += newAUM;
    
    // 2. AUM ที่มีอยู่จะเติบโตขึ้นเล็กน้อยทุกวัน
    productState.aum *= 1.0002;

    // 3. คำนวณรายได้จากค่าธรรมเนียมการบริหาร (เช่น 0.001% ต่อวัน)
    const managementFeeRate = 0.0001;
    revenue += productState.aum * managementFeeRate;

    return { revenue, costs };
}

/**
 * [ฟังก์ชันใหม่] คำนวณรายรับ-รายจ่ายของธุรกิจประกัน
 */
function runBancassuranceLogic(business) {
    if (!business.products.bancassurance?.isActive) return { revenue: 0, costs: 0 };

    const productState = business.products.bancassurance;
    let revenue = 0;
    let costs = 0;

    // 1. หาพนักงาน (Loan Officer ทำหน้าที่ขายประกันด้วย) เพื่อเพิ่มกรมธรรม์ใหม่
    const salesPower = getEmployeeEfficiency(business, ['loan_officer']);
    const newPolicies = Math.floor(salesPower * 0.8);
    productState.activePolicies += newPolicies;

    // 2. คำนวณรายได้จากเบี้ยประกันรายวัน
    const dailyPremiumPerPolicy = 1.2;
    revenue += productState.activePolicies * dailyPremiumPerPolicy;

    // 3. คำนวณค่าใช้จ่ายจากการจ่ายค่าสินไหม (Claim)
    let dailyClaimRate = 0.0001; // 0.01%
    if (state.economy.cycle === 'recession') dailyClaimRate *= 1.5; // เศรษฐกิจแย่ คนเครียด ป่วยง่ายขึ้น
    
    const avgClaimPayout = 150000;
    const claimsToday = Math.floor(productState.activePolicies * dailyClaimRate);
    if (claimsToday > 0) {
        costs += claimsToday * avgClaimPayout;
    }

    return { revenue, costs };
}

/**
 * [ฟังก์ชันใหม่] คำนวณรายรับ-รายจ่ายของธุรกิจสินเชื่อรถยนต์และบ้าน
 * @param {object} business - ธุรกิจธนาคาร
 * @param {string} productKey - 'auto_loan' หรือ 'mortgage'
 */
function runSpecificLoanLogic(business, productKey) {
    if (!business.products[productKey]?.isActive) return { revenue: 0, costs: 0 };
    
    const productState = business.products[productKey];
    const isMortgage = productKey === 'mortgage';

    let revenue = 0;
    let costs = 0;

    // 1. หาพนักงาน Loan Officer เพื่อปล่อยสินเชื่อใหม่
    const officerPower = getEmployeeEfficiency(business, ['loan_officer']);
    // สินเชื่อบ้านปล่อยยากกว่า แต่มีขนาดใหญ่กว่า
    const newLoanMultiplier = isMortgage ? 50000 : 20000;
    const newLoanVolume = officerPower * newLoanMultiplier * state.economy.marketDemand;
    
    if (business.cash > newLoanVolume) {
        business.cash -= newLoanVolume; // เงินสดของธนาคารลดลงเพื่อไปปล่อยกู้
        productState[isMortgage ? 'mortgagePortfolioValue' : 'loanVolume'] += newLoanVolume;
    }

    // 2. คำนวณรายได้จากส่วนต่างดอกเบี้ย
    const interestSpread = isMortgage ? 0.00005 : 0.0001; // สินเชื่อบ้านกำไรน้อยกว่า
    const portfolioValue = productState[isMortgage ? 'mortgagePortfolioValue' : 'loanVolume'];
    revenue += portfolioValue * interestSpread;

    // 3. คำนวณค่าใช้จ่ายจากหนี้เสีย (Default)
    let defaultRate = isMortgage ? 0.00001 : 0.0001; // หนี้บ้านเสี่ยงต่ำกว่า
    if (state.economy.cycle === 'recession') defaultRate *= 3; // หนี้เสียพุ่ง 3 เท่าตอนเศรษฐกิจถดถอย
    if (state.economy.cycle === 'boom') defaultRate *= 0.7;
    
    const defaultAmount = portfolioValue * defaultRate;
    costs += defaultAmount;
    productState[isMortgage ? 'mortgagePortfolioValue' : 'loanVolume'] -= defaultAmount; // ลดมูลค่าพอร์ตจากหนี้เสีย

    return { revenue, costs };
}
/**
 * [ฟังก์ชันที่อัปเดต] คำนวณรายรับ-รายจ่ายของธุรกิจบัตรเครดิต
 * โดยพิจารณาผลกระทบจากสภาวะเศรษฐกิจ
 * @param {object} business - Object ของธุรกิจธนาคาร
 * @returns {{revenue: number, costs: number}}
 */
function runCreditCardLogic(business) {
    if (!business.products.credit_card || !business.products.credit_card.isActive) {
        return { revenue: 0, costs: 0 };
    }

    const productData = BUSINESS_TYPES['bank'].availableProducts['credit_card'];
    let portfolio = business.products.credit_card;
    let revenue = 0;
    let costs = 0;

    // --- [!! ส่วนที่เพิ่มเข้ามา: ตัวคูณตามสภาวะเศรษฐกิจ !!] ---
    let spendingMultiplier = 1.0; // ตัวคูณการใช้จ่าย
    let defaultMultiplier = 1.0;  // ตัวคูณหนี้เสีย

    if (state.economy.cycle === 'boom') {
        // เศรษฐกิจดี คนใช้จ่ายเยอะขึ้น แต่หนี้เสียน้อยลง
        spendingMultiplier = 1.5;
        defaultMultiplier = 0.5;
    } else if (state.economy.cycle === 'recession') {
        // เศรษฐกิจแย่ คนใช้จ่ายน้อยลง แต่หนี้เสียเพิ่มขึ้น
        spendingMultiplier = 0.6;
        defaultMultiplier = 2.5;
    }
    // --- [!! สิ้นสุดส่วนที่เพิ่ม !!] ---

    // 1. หาพนักงานเพื่อเพิ่มลูกค้าใหม่ (เหมือนเดิม)
    const getEmployeeEfficiency = (types) => business.employees
        .filter(e => types.includes(e.type))
        .reduce((sum, emp) => sum + EMPLOYEES[emp.type].efficiency, 0);
    
    const marketingPower = getEmployeeEfficiency(['loan_officer']);
    const newCardholders = Math.floor(marketingPower * 0.5 * (Math.random() + 0.5));
    portfolio.cardholders += newCardholders;

    // 2. คำนวณรายได้จากค่าธรรมเนียม (ใช้ spendingMultiplier)
    const effectiveFee = productData.dailyFeePerCardholder * spendingMultiplier;
    revenue += portfolio.cardholders * effectiveFee;

    // 3. คำนวณค่าใช้จ่ายจากหนี้เสีย (ใช้ defaultMultiplier)
    const effectiveDefaultRate = productData.dailyDefaultRate * defaultMultiplier;
    const numberOfDefaults = Math.floor(portfolio.cardholders * effectiveDefaultRate);
    if (numberOfDefaults > 0) {
        costs += numberOfDefaults * productData.avgDebtPerDefault;
        portfolio.cardholders -= numberOfDefaults;
    }

    return { revenue, costs };
}

   /**
 * [ฟังก์ชันใหม่] รวบยอดตรรกะทั้งหมดสำหรับธุรกิจธนาคาร
 */
/**
 * [ฟังก์ชันที่อัปเดต] รวบยอดตรรกะทั้งหมดสำหรับธุรกิจธนาคาร
 */
function runBankLogic(business, businessType, getEmployeeEfficiency) {
    // เรียกใช้ Logic ของแต่ละส่วนธุรกิจ
    const depositLogic = runDepositAndLoanLogic(business);
    const creditCardLogic = runCreditCardLogic(business);
    const wealthLogic = runWealthManagementLogic(business);
    const bancassuranceLogic = runBancassuranceLogic(business);
    const autoLoanLogic = runSpecificLoanLogic(business, 'auto_loan');
    const mortgageLogic = runSpecificLoanLogic(business, 'mortgage');
    const investmentLogic = runInvestmentLogic(business);

    // รวมรายรับทั้งหมด
    let totalRevenue = depositLogic.revenue + creditCardLogic.revenue + 
                       wealthLogic.revenue + bancassuranceLogic.revenue + 
                       autoLoanLogic.revenue + mortgageLogic.revenue + 
                       investmentLogic.revenue;

    // รวมค่าใช้จ่ายทั้งหมด
    let totalCosts = depositLogic.costs + creditCardLogic.costs + 
                     wealthLogic.costs + bancassuranceLogic.costs + 
                     autoLoanLogic.costs + mortgageLogic.costs + 
                     investmentLogic.investmentCost;

    // Logic การจ่ายเบี้ยประกัน (เหมือนเดิม)
    if (business.state && business.state.insurancePolicyId) {
        const policy = DEPOSIT_INSURANCE_POLICIES[business.state.insurancePolicyId];
        if (policy) {
            const dailyPremium = (business.deposits * policy.premiumRate) / 365;
            totalCosts += dailyPremium;

            if (policy.provider === 'government') {
                state.government.budget += dailyPremium;
            } else if (policy.provider === 'player_insurance') {
                const insuranceCo = state.businesses.find(b => b.typeId === 'insurance_company');
                if (insuranceCo) {
                    insuranceCo.cash += dailyPremium;
                }
            }
        }
    }

    return { revenue: totalRevenue, costs: totalCosts };
}

// main.js -> วางทับฟังก์ชัน runDepositAndLoanLogic เดิมทั้งหมด

/**
 * [ฟังก์ชันที่แก้ไข] คำนวณรายรับ-รายจ่ายของธุรกิจเงินฝากและสินเชื่อ (แต่ไม่แก้ไข business.cash)
 */
function runDepositAndLoanLogic(business) {
    let revenue = 0;
    let costs = 0;
    const purchasedUpgrades = business.upgrades || [];
    const getEmployeeEfficiency = (types) => business.employees
            .filter(e => types.includes(e.type))
            .reduce((sum, emp) => sum + EMPLOYEES[emp.type].efficiency, 0);

    // 1. คำนวณต้นทุนดอกเบี้ยจ่าย และการเปลี่ยนแปลงของเงินฝาก
    const depositRate = (business.state && business.state.depositRate !== undefined) ? business.state.depositRate : 0.01;
    const interestPaidOnDeposits = business.deposits * depositRate / 365;
    costs += interestPaidOnDeposits;

    let depositMultiplier = 0.001;
    if (state.economy.cycle === 'boom') depositMultiplier = 0.003;
    if (state.economy.cycle === 'recession') depositMultiplier = -0.004;

    const rateAttractionFactor = (depositRate - state.economy.policyRate) * 0.1;
    depositMultiplier += rateAttractionFactor;
    
    if (purchasedUpgrades.includes('mobile_banking_app')) depositMultiplier += BANK_UPGRADES['mobile_banking_app'].effects.depositGrowth;
    if (purchasedUpgrades.includes('atm_network')) depositMultiplier += BANK_UPGRADES['atm_network'].effects.depositGrowth;
    const tellerPower = getEmployeeEfficiency(['bank_teller']);
    depositMultiplier += (tellerPower / 2000);

    const depositChange = business.deposits * depositMultiplier;
    business.deposits += depositChange;
    // ** จุดสำคัญ: เราจะคืนค่า depositChange กลับไปให้ฟังก์ชันหลักจัดการ **
    
    // 2. คำนวณการปล่อยสินเชื่อใหม่ และรายรับจากดอกเบี้ย (เหมือนเดิม)
    const officerPower = getEmployeeEfficiency(['loan_officer']);
    if (officerPower > 0) {
        const loanableFunds = business.deposits * 0.80;
        const currentLoanPrincipal = (business.loanPortfolio || []).reduce((sum, loan) => sum + loan.principal, 0);
        const availableToLend = loanableFunds - currentLoanPrincipal;

        if (availableToLend > 0) {
            let dailyLendingTarget = availableToLend * (officerPower / 1500);
            let lentToday = 0;

            while (lentToday < dailyLendingTarget && (business.cash - costs) > 100000) {
                const loanAmount = Math.min((business.cash - costs) / 5, availableToLend, Math.pow(10, Math.random() * 5 + 4));
                if (loanAmount < 10000) break;
                
                // ... (ส่วน logic การสร้าง loan เหมือนเดิม) ...
                const loanPolicy = (business.state && business.state.loanPolicy) ? business.state.loanPolicy : 'balanced';
                let riskProfiles = [];
                if (loanPolicy === 'conservative') riskProfiles = ['ต่ำ'];
                else if (loanPolicy === 'aggressive') riskProfiles = ['สูง', 'สูง', 'ปานกลาง'];
                else riskProfiles = ['ต่ำ', 'ปานกลาง', 'สูง'];
                const risk = riskProfiles[Math.floor(Math.random() * riskProfiles.length)];
                
                let interestRate = state.economy.policyRate + business.loanInterestMargin;
                if (risk === 'ปานกลาง') interestRate += 0.07;
                if (risk === 'สูง') interestRate += 0.14;

                const newLoan = {
                    id: Date.now() + Math.random(), applicantName: `ลูกค้าสินเชื่อ #${Math.floor(Math.random() * 1000)}`,
                    amount: Math.floor(loanAmount), term: 365 + Math.floor(Math.random() * 365 * 4),
                    riskProfile: risk, interestRate: interestRate, principal: Math.floor(loanAmount),
                };
                newLoan.daysRemaining = newLoan.term;
                newLoan.dailyPayment = (newLoan.amount * (1 + (newLoan.interestRate * (newLoan.term/365)))) / newLoan.term;
                
                // ** จุดสำคัญ: การปล่อยกู้คือ "ต้นทุน" ที่ต้องหักออกจาก cash **
                costs += newLoan.amount;
                business.loanPortfolio.push(newLoan);
                lentToday += newLoan.amount;
            }
        }
    }

    // 3. คำนวณรายรับดอกเบี้ยและการชำระคืน (ที่ควรจะเกิดขึ้น)
    (business.loanPortfolio || []).forEach(loan => {
        revenue += loan.dailyPayment; // ** ธนาคารได้รับเงินผ่อนชำระทั้งหมด (ทั้งต้นและดอก) **
        loan.principal -= (loan.dailyPayment - (loan.principal * (loan.interestRate / 365)));
        loan.daysRemaining--;
    });

    // 4. คำนวณหนี้เสีย (เหมือนเดิม)
    business.loanPortfolio = (business.loanPortfolio || []).filter(loan => {
        let defaultChance = 0.0001;
        if (loan.riskProfile === 'ปานกลาง') defaultChance = 0.0005;
        if (loan.riskProfile === 'สูง') defaultChance = 0.002;
        if (purchasedUpgrades.includes('ai_credit_scoring')) {
            defaultChance *= (1 - BANK_UPGRADES['ai_credit_scoring'].effects.defaultRiskModifier);
        }
        if (Math.random() < defaultChance) {
            costs += loan.principal;
            addLogEntry(`สินเชื่อของ ${loan.applicantName} กลายเป็นหนี้เสีย! ธนาคารสูญเงิน $${Math.floor(loan.principal).toLocaleString()}`, 'error');
            return false;
        }
        return loan.daysRemaining > 0 && loan.principal > 0;
    });

    // ** จุดสำคัญ: คืนค่าการเปลี่ยนแปลงของเงินฝากไปด้วย **
    return { revenue, costs, netDepositFlow: depositChange };
}

function calculateValuation(business) {
    if (!business || business.profitHistory.length === 0) return 0;
    const avgProfit = business.profitHistory.reduce((a,b)=>a+b,0) / business.profitHistory.length;
    return Math.max(0, avgProfit * 365 * 15);
}

function canGoPublic(business) {
   const IPO_REQ = { minCash: 500000, minProfitDays: 30, minAvgProfit: 1000 };
   const avgProfit = business.profitHistory.length > 0 ? business.profitHistory.reduce((a,b)=>a+b,0) / business.profitHistory.length : 0;
   if (business.cash < IPO_REQ.minCash) return { status: false, reason: `เงินทุนต้องมีอย่างน้อย $${IPO_REQ.minCash.toLocaleString()}`};
   if (business.profitHistory.length < IPO_REQ.minProfitDays) return { status: false, reason: `ต้องมีประวัติกำไรอย่างน้อย ${IPO_REQ.minProfitDays} วัน`};
   if (avgProfit < IPO_REQ.minAvgProfit) return { status: false, reason: `กำไรเฉลี่ยต้องมากกว่า $${IPO_REQ.minAvgProfit.toLocaleString()}/วัน`};
   return { status: true, reason: 'บริษัทของคุณพร้อมแล้ว!'};
}

// main.js -> วางทับฟังก์ชัน liquidateBusiness เดิมทั้งหมด

// main.js -> วางในโซน 🖱️ ฟังก์ชันจัดการการกระทำของผู้เล่น (Player Actions)

function liquidateBusiness(businessId) {
    const businessIndex = state.businesses.findIndex(b => b.id === businessId);
    if (businessIndex === -1) return;

    const business = state.businesses[businessIndex];
    const businessType = BUSINESS_TYPES[business.typeId];
    let liquidationValue = business.cash;
    // โค้ดตัวอย่างที่สามารถเพิ่มเข้าไปในฟังก์ชัน liquidateBusiness
    if (business.typeId === 'airline' && business.aircraft) {
        business.aircraft.forEach(plane => {
            const planeData = AIRCRAFT_TYPES[plane.type];
            if (planeData) {
                // สมมติว่าขายคืนได้ 80% ของราคาซื้อ และคิดตามสภาพเครื่องบิน
                liquidationValue += planeData.cost * 0.8 * (plane.condition / 100);
            }
        });
    }

    if (business.portfolio) {
        for (const symbol in business.portfolio) {
            if (business.portfolio[symbol] > 0 && STOCKS[symbol]) {
                liquidationValue += business.portfolio[symbol] * STOCKS[symbol].price;
            }
        }
    }
    if (business.assets) { 
        business.assets.forEach(asset => {
            const prop = REAL_ESTATE.find(p => p.id === asset.propertyId);
            if (prop) liquidationValue += prop.currentPrice;
        });
    }
    if (business.inventory) {
        let inventoryValue = 0;
        const allItems = [...(businessType.products || []), ...(businessType.materials || [])];
        for (const itemId in business.inventory) {
            if (business.inventory[itemId] > 0) {
                const itemData = allItems.find(i => i.id === itemId);
                if (itemData) {
                    const itemCost = itemData.cogs || itemData.productionCost || 0;
                    inventoryValue += business.inventory[itemId] * itemCost;
                }
            }
        }
        liquidationValue += inventoryValue * 0.5;
    }

    if (business.upgrades) {
    liquidationValue += business.upgrades.reduce((sum, id) => sum + (HOSPITAL_UPGRADES[id]?.cost || 0), 0);
    }

    let payout = business.isPublic ? liquidationValue * (business.sharesOwned / business.totalShares) : liquidationValue;
    if (payout < 0) payout = 0;

    state.cash += payout;
    state.businesses.splice(businessIndex, 1);

    state.ui.selectedBusinessId = null;
    addLogEntry(`คุณได้ปิดกิจการ "${business.name}" และได้รับเงินสดจำนวน $${Math.floor(payout).toLocaleString()}`, 'success');
    updateUI();
}

function renderFreelanceJobs() {
    const freelanceMarketEl = document.getElementById('freelanceMarket');
    freelanceMarketEl.innerHTML = ''; 

    for (const id in FREELANCE_JOBS) {
        const job = FREELANCE_JOBS[id];
        let requirementsMet = true;
        let titleText = [];

        for (const skill in job.req) {
            if ((state.skills[skill] || 0) < job.req[skill]) {
                requirementsMet = false;
                titleText.push(`ต้องการ ${skill}: ${job.req[skill]}`);
            }
        }

        const btn = document.createElement('button');
        btn.className = 'bg-yellow-500 text-white p-2 rounded hover:bg-yellow-600 text-sm disabled:bg-gray-400 w-full text-left flex flex-col h-full';
        
        const potentialIncome = job.income(state.skills);
        
        btn.innerHTML = `
            <span class="font-semibold">${job.name}</span>
            <span class="text-xs text-yellow-200">~ $${potentialIncome.toFixed(0)}/ครั้ง</span>
            <span class="text-xs mt-1 flex-grow">${job.description}</span>
        `;
        
        if (state.isEducating || !requirementsMet || state.happiness <= 0) {
            btn.disabled = true;
            let reason = '';
            if (state.happiness <= 0) {
                reason = 'ความสุขไม่เพียงพอ';
            } else if (state.isEducating) {
                reason = 'ไม่สามารถทำงานขณะเรียนได้';
            } else {
                reason = titleText.join(', ');
            }
            btn.title = reason;
        }

        btn.onclick = () => doFreelanceJob(id);
        freelanceMarketEl.appendChild(btn);
    }
}


// main.js -> 

/**
 * [ฟังก์ชันใหม่] จัดการการลงทุนเพื่อเปิดตัวผลิตภัณฑ์ใหม่ของธนาคาร
 * @param {number} businessId - ID ของธุรกิจธนาคาร
 * @param {string} productId - ID ของผลิตภัณฑ์ที่ต้องการเปิดตัว
 */
window.launchBankProduct = (businessId, productId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;

    const productData = BUSINESS_TYPES['bank'].availableProducts[productId];
    if (!productData) return;

    if (business.cash >= productData.launchCost) {
        business.cash -= productData.launchCost;
        if (!business.products) business.products = {};
        
        // สร้าง state เริ่มต้นสำหรับผลิตภัณฑ์
        business.products[productId] = JSON.parse(JSON.stringify(productData.initialState));
        business.products[productId].isActive = true;

        addLogEntry(`ธนาคาร "${business.name}" ได้เปิดแผนก "${productData.name}" สำเร็จ!`, 'success');
        switchBankManagementTab(businessId, 'products'); // รีเฟรช Tab เดิม
    } else {
        showEvent({ title: 'เงินทุนไม่พอ!', description: 'ธนาคารไม่มีเงินทุนเพียงพอสำหรับเปิดตัวผลิตภัณฑ์นี้' });
    }
};

window.dissolveFaculty = (businessId, facultyId) => {
    const business = state.businesses.find(b => b.id === businessId);
    const faculty = FACULTIES[facultyId];
    if (!business || !faculty) return;

    const refundAmount = Math.floor(faculty.establishmentCost * 0.5);

    showConfirmModal(
        `คุณแน่ใจหรือไม่ว่าต้องการยุบคณะ "${faculty.name}"? การดำเนินการนี้จะปิดหลักสูตรทั้งหมดที่สังกัดคณะนี้ และคุณจะได้รับเงินทุนคืน $${refundAmount.toLocaleString()} (50% ของค่าจัดตั้ง)`,
        () => {
            // 1. คืนเงิน
            business.cash += refundAmount;
            
            // 2. ลบคณะออกจากมหาวิทยาลัย
            business.state.faculties = business.state.faculties.filter(id => id !== facultyId);

            // 3. ลบหลักสูตรทั้งหมดที่อยู่ในคณะนี้ออก
            business.state.offered_courses = business.state.offered_courses.filter(courseId => !faculty.courseIds.includes(courseId));

            addLogEntry(`ยุบคณะ "${faculty.name}" สำเร็จ และได้รับเงินทุนคืน`, 'warning');
            renderBusiness();
        }
    );
};

window.startConstructionProject = (businessId, projectId) => {

    const business = state.businesses.find(b => b.id === businessId);
    // ป้องกันการทำงานซ้ำซ้อนถ้ามีโครงการทำอยู่แล้ว
    if (!business || business.activeProject) return;

    // หาข้อมูลโครงการจาก gameData.js
    const projectData = BUSINESS_TYPES[business.typeId].products.find(p => p.id === projectId);
    if (!projectData) return;

    // ตรวจสอบเงินและเริ่มโครงการ
    if (business.cash >= projectData.constructionCost) {
        business.cash -= projectData.constructionCost;
        business.activeProject = {
            projectId: projectId,
            timeRemaining: projectData.constructionTime,
            totalTime: projectData.constructionTime // เก็บค่าตั้งต้นไว้เพื่อคำนวณ Progress Bar
        };
        addLogEntry(`บริษัท "${business.name}" ได้เริ่มโครงการก่อสร้าง "${projectData.name}"!`, 'info');
        updateUI(); // สั่งให้ UI อัปเดตทันที
    } else {
        showEvent({ title: 'เงินทุนไม่พอ!', description: 'บริษัทของคุณไม่มีเงินทุนเพียงพอที่จะเริ่มโครงการนี้' });
    }
};

// --- [!! ฟังก์ชันใหม่ที่ต้องเพิ่มเข้าไป !!] ---
// ไฟล์: main.js

window.sellConstructedProperty = (businessId, propertyId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business || !business.assets) return;

    const propertyIndex = business.assets.findIndex(p => p.id === propertyId);
    if (propertyIndex === -1) return;

    // ดึงข้อมูลสินทรัพย์และลบออกจากบริษัท
    const propertyToSell = business.assets.splice(propertyIndex, 1)[0];

    // บริษัทได้รับเงินจากการขาย
    business.cash += propertyToSell.currentPrice;

    // เพิ่มสินทรัพย์เข้าสู่ตลาดกลางเพื่อให้คนอื่นซื้อได้
    REAL_ESTATE.push(propertyToSell);
    
    // --- [!! ส่วนที่แก้ไข !!] ---
    // แก้จาก addLogEntry เป็น addLogEntry
    addLogEntry(`บริษัท "${business.name}" ขาย "${propertyToSell.name}" สำเร็จ ได้รับเงิน $${propertyToSell.currentPrice.toLocaleString()}!`, 'success');
    
    updateUI();
};

function doFreelanceJob(jobId) {
    if (state.happiness <= 0) {
        showEvent({ title: "เหนื่อยเกินไป!", description: "ความสุขของคุณหมดแล้ว ไม่สามารถทำงานได้ในตอนนี้" });
        return;
    }

    const job = FREELANCE_JOBS[jobId];
    if (!job || state.isEducating) return;

    const income = job.income(state.skills);
    
    state.cash += income;
    state.annualIncome += income;
    state.happiness = Math.max(0, state.happiness - 2);

    addLogEntry(`คุณทำงานฟรีแลนซ์ '${job.name}' และได้รับเงิน $${income.toFixed(2)}`, 'success');
    
    updateUI();
};

// สามารถวางฟังก์ชันนี้ไว้ใกล้ๆ กับฟังก์ชัน run อื่นๆ เช่น runProducerLogic
// แก้ไขฟังก์ชัน runConstructionLogic ทั้งฟังก์ชัน
function runConstructionLogic(business) {
    // --- ส่วนที่ 1: Logic การก่อสร้าง (เหมือนเดิม) ---
    // ตรวจสอบและดำเนินการกับโครงการที่กำลังก่อสร้างอยู่
    if (business.activeProject) {
        const constructionPower = business.employees
            .filter(e => e.type === 'engineer' || e.type === 'factory_worker')
            .reduce((sum, emp) => sum + EMPLOYEES[emp.type].efficiency, 0);
        
        business.activeProject.timeRemaining -= constructionPower;

        if (business.activeProject.timeRemaining <= 0) {
            const projectData = BUSINESS_TYPES[business.typeId].products.find(p => p.id === business.activeProject.projectId);
            const newPropertyId = Date.now() + Math.random();
            const newProperty = {
                id: newPropertyId,
                name: projectData.output.name,
                basePrice: projectData.output.basePrice,
                currentPrice: projectData.output.basePrice,
                rent: Math.floor(projectData.output.basePrice * projectData.output.rentFactor),
                volatility: projectData.output.volatility
            };

            business.assets.push(newProperty);
            addLogEntry(`บริษัท "${business.name}" สร้าง "${newProperty.name}" สำเร็จ! และกลายเป็นสินทรัพย์ของบริษัท`, 'success');
            business.activeProject = null;
        }
    }

    // --- ส่วนที่ 2: Logic การทำงานอัตโนมัติของ "ผู้จัดการโครงการ" (เพิ่มใหม่) ---
    const projectManager = business.employees.find(e => e.type === 'project_manager');
    // ถ้ามีผู้จัดการ และ ไม่มีโครงการที่กำลังทำอยู่
    if (projectManager && !business.activeProject) {
        const businessTypeData = BUSINESS_TYPES[business.typeId];
        // หาโครงการทั้งหมดที่บริษัทมีเงินพอที่จะสร้าง
        const affordableProjects = businessTypeData.products.filter(p => business.cash >= p.constructionCost);

        if (affordableProjects.length > 0) {
            // Logic การตัดสินใจ: เลือกโครงการที่แพงที่สุดที่สามารถสร้างได้
            const projectToBuild = affordableProjects.sort((a, b) => b.constructionCost - a.constructionCost)[0];
            
            // เริ่มโครงการโดยอัตโนมัติ
            business.cash -= projectToBuild.constructionCost;
            business.activeProject = {
                projectId: projectToBuild.id,
                timeRemaining: projectToBuild.constructionTime,
                totalTime: projectToBuild.constructionTime
            };
            addLogEntry(`ผู้จัดการโครงการของ "${business.name}" ได้เริ่มโครงการก่อสร้าง "${projectToBuild.name}" โดยอัตโนมัติ`, 'info');
        }
    }

    // --- ส่วนที่ 3: Logic การทำงานอัตโนมัติของ "นายหน้า" (เพิ่มใหม่) ---
    const salesAgent = business.employees.find(e => e.type === 'construction_sales_agent');
    // ถ้ามีนายหน้า, มีสินทรัพย์พร้อมขาย, และสุ่มโอกาสสำเร็จ (ตามค่า efficiency ของนายหน้า)
    if (salesAgent && business.assets.length > 0 && Math.random() < (EMPLOYEES.construction_sales_agent.efficiency / 100)) {
        // Logic การขาย: ขายสินทรัพย์ชิ้นที่เก่าที่สุดออกไป 1 ชิ้น
        const propertyToSell = business.assets.shift(); // .shift() คือการดึง item ตัวแรกออกจาก array
        
        // บริษัทได้รับเงิน
        business.cash += propertyToSell.currentPrice;
        
        // สินทรัพย์ถูกนำไปวางขายในตลาดกลาง
        REAL_ESTATE.push(propertyToSell);
        addLogEntry(`นายหน้าของ "${business.name}" ขาย "${propertyToSell.name}" ได้สำเร็จ! รับเงิน $${propertyToSell.currentPrice.toLocaleString()}`, 'success');
    }

    // ฟังก์ชันนี้ไม่สร้างรายรับ/รายจ่ายโดยตรงในแต่ละวัน
    return { revenue: 0, costs: 0 };
}


// --- 팝업창 ฟังก์ชันจัดการ Modal และ Event ---
let confirmCallback = null;
function showConfirmModal(message, callback) {
    confirmMessageEl.textContent = message;
    confirmCallback = callback;
    confirmModalEl.classList.remove('opacity-0', 'pointer-events-none');
}

let choiceCallback = null;

/**
 * สร้างข้อความ HTML สำหรับแสดงใน Tooltip จากข้อมูล choice
 * @param {object} choice - Object ของ choice จาก gameData.js
 * @returns {string} - ข้อความ HTML ที่จะแสดงใน tooltip
 */
function generateTooltipText(choice) {
    if (!choice) return '';

    let html = `<strong>${choice.text}</strong><hr class="my-1 border-gray-500">`;

    if (choice.description) {
        html += `<p class="mb-2">${choice.description}</p>`;
    }

    let effects = [];
    if (choice.cost) {
        effects.push(`- ใช้งบประมาณ: <span class="text-red-400">$${choice.cost.toLocaleString()}</span>`);
    }
    if (choice.upkeepCost) {
        effects.push(`- ค่าใช้จ่ายต่อเนื่อง: <span class="text-red-400">$${choice.upkeepCost.toLocaleString()}/วัน</span>`);
    }

    if (effects.length > 0) {
        html += `<ul class="list-none p-0">${effects.map(e => `<li>${e}</li>`).join('')}</ul>`;
    } else {
        html += `<p class="text-gray-400">ไม่มีผลกระทบด้านค่าใช้จ่ายโดยตรง</p>`;
    }

    return html;
}
// REPLACE THE OLD FUNCTION WITH THIS NEW ONE
function showChoiceModal(title, description, choices, callback) {
    choiceTitleEl.textContent = title;
    choiceDescriptionEl.textContent = description;
    choiceButtonsEl.innerHTML = ''; 

    choices.forEach(choice => {
        // --- [!! ส่วนที่แก้ไข: สร้าง Element ด้วย JS !!] ---
        const container = document.createElement('div');
        container.className = 'tooltip-container';

        const button = document.createElement('button');
        button.className = 'main-button w-full bg-blue-600 hover:bg-blue-700';
        button.textContent = choice.text;
        button.onclick = () => {
            hideChoiceModal();
            if (callback) callback(choice.id);
        };

        const tooltip = document.createElement('span');
        tooltip.className = 'tooltip-text';
        tooltip.innerHTML = generateTooltipText(choice);

        container.appendChild(button);
        container.appendChild(tooltip);
        choiceButtonsEl.appendChild(container);
        // --- [!! สิ้นสุดส่วนที่แก้ไข !!] ---
    });

    choiceCallback = callback;
    choiceModalEl.classList.remove('opacity-0', 'pointer-events-none');
}

function showPromotionModal(description) {
    promotionDescriptionEl.textContent = description;
    promotionModalEl.classList.remove('opacity-0', 'pointer-events-none');
}

function showGameOverModal(title, description) {
    gameOverTitleEl.textContent = title;
    gameOverDescriptionEl.textContent = description;
    gameOverModalEl.classList.remove('opacity-0', 'pointer-events-none');
}

function handleGovernmentDefault(defaultedDebt) {
    addLogEntry(`รัฐบาลผิดนัดชำระหนี้! ไม่สามารถจ่ายคืนต้นเงินพันธบัตร "${defaultedDebt.description}" จำนวน $${defaultedDebt.principal.toLocaleString()} ได้`, 'error');

    // ทำให้เศรษฐกิจพังทลาย
    state.economy.cycle = 'recession';
    state.government.gdpGrowthModifier -= 0.005; // ลดการเติบโต GDP อย่างถาวรและรุนแรง
    state.government.publicOpinion = 0;

    // ทำให้พันธบัตรรัฐบาลทั้งหมดไร้มูลค่า
    for (const symbol in STOCKS) {
        if (symbol.startsWith('GOV_BOND') || symbol.startsWith('GOV-BOND-')) {
            STOCKS[symbol].price = 1.00; // กลายเป็นแทบจะไร้ค่า
            STOCKS[symbol].minPrice = 0.01;
            STOCKS[symbol].maxPrice = 5.00;
        }
    }

    // เรียก Game Over
    showGameOverModal('ประเทศล้มละลาย!', 'รัฐบาลไม่สามารถชำระหนี้สาธารณะได้ ทำให้เกิดวิกฤตเศรษฐกิจรุนแรงจนประเทศล่มสลาย');
    nextDayBtn.disabled = true;
}

function showEvent(event) {
    addLogEntry(`<strong>${event.title}</strong><br>${event.description}`);
    if(event.effect) event.effect();
}

// --- 🖱️ ฟังก์ชันจัดการการกระทำของผู้เล่น (Player Actions) ---
// main.js -> Player Actions

window.startWatchResearch = (businessId, complicationId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business || business.state.researching || business.state.blueprints.includes(complicationId)) return;
    
    business.state.researching = {
        complicationId: complicationId,
        powerRemaining: WATCH_COMPLICATIONS[complicationId].researchTime
    };
    addLogEntry(`"${business.name}" เริ่มวิจัยกลไก "${WATCH_COMPLICATIONS[complicationId].name}"`, 'info');
    renderBusiness();
};

window.startWatchProduction = (businessId, modelId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    const modelData = WATCH_MODELS[modelId];
    // หมายเหตุ: ในเกมจริงควรมีการตรวจสอบวัตถุดิบ (เหล็ก, ทอง) ที่นี่
    
    business.state.productionLine.push({
        id: Date.now() + Math.random(),
        modelId: modelId,
        powerRemaining: modelData.productionTime
    });
    addLogEntry(`เริ่มผลิตนาฬิกา "${modelData.name}" 1 เรือน`, 'info');
    renderBusiness();
};

window.buyPrivateJet = (businessId, jetType) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    const jetData = PRIVATE_JET_TYPES[jetType];
    if (business.cash < jetData.cost) return;

    business.cash -= jetData.cost;
    business.state.fleet.push({
        id: Date.now(),
        type: jetType,
        status: 'Idle'
    });
    addLogEntry(`"${business.name}" ได้จัดซื้อ ${jetData.name} เข้าประจำการ!`, 'success');
    renderBusiness();
};

window.acceptCharterContract = (businessId, contractId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    const contractIndex = business.state.availableContracts.findIndex(c => c.id === contractId);
    if (contractIndex === -1) return;
    
    const contractData = business.state.availableContracts[contractIndex];
    const jet = business.state.fleet.find(j => j.status === 'Idle' && j.type === contractData.requiredJetType);
    if (!jet) {
        showEvent({ title: 'ไม่มีเครื่องบินที่พร้อม!', description: 'ไม่มีเครื่องบินเจ็ตประเภทที่ต้องการและพร้อมสำหรับภารกิจนี้' });
        return;
    }

    jet.status = 'On Mission';
    const jetData = PRIVATE_JET_TYPES[jet.type];
    const flightTime = (contractData.distance / jetData.speed) * 100; // คำนวณเวลาที่ต้องใช้

    business.state.activeContracts.push({
        id: Date.now(),
        contractId: contractData.id,
        flightTimeRemaining: flightTime,
        jetId: jet.id
    });
    business.state.availableContracts.splice(contractIndex, 1);
    addLogEntry(`"${business.name}" รับภารกิจเช่าเหมาลำ "${contractData.name}"!`, 'info');
    renderBusiness();
};

window.startConsultingProject = (businessId, projectId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business || business.state.activeProject) return;

    const projectData = CONSULTING_PROJECTS[projectId];
    if (!projectData) return;

    business.state.activeProject = {
        projectId: projectId,
        powerRemaining: projectData.requiredPower
    };

    // ลบโปรเจกต์ออกจากรายการที่รอเลือก
    business.state.availableProjects = business.state.availableProjects.filter(p => p.id !== projectId);

    addLogEntry(`บริษัท "${business.name}" เริ่มโปรเจกต์ "${projectData.name}"!`, 'info');
    renderBusiness();
};

window.buyHospitalUpgrade = (businessId, upgradeId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;

    const upgradeData = HOSPITAL_UPGRADES[upgradeId];
    if (!upgradeData) return;

    if (business.cash >= upgradeData.cost) {
        business.cash -= upgradeData.cost; // <--- บรรทัดหักเงิน
        if (!business.upgrades) {
            business.upgrades = [];
        }
        business.upgrades.push(upgradeId);
        addLogEntry(`ธุรกิจ "${business.name}" ซื้อการอัปเกรด: ${upgradeData.name}`, 'success');
        updateUI();
    } else {
        showEvent({ title: 'เงินทุนบริษัทไม่พอ!', description: 'เงินทุนหมุนเวียนของบริษัทไม่เพียงพอสำหรับซื้อการอัปเกรดนี้' });
    }
};
            // Safely compute totalExtraction — use typeof checks to avoid ReferenceError
            let totalExtraction = Math.floor((typeof minerPower !== 'undefined' ? minerPower : 0) * (typeof engineerBonus !== 'undefined' ? engineerBonus : 1)); // ปรับให้เป็นจำนวนเต็ม

window.hireEmployee = (businessId, employeeType) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    const isManagerType = ['purchasing_manager', 'general_manager', 'property_manager'].includes(employeeType);
    if (isManagerType && business.employees.some(e => e.type === employeeType)) return;

    const employeeData = EMPLOYEES[employeeType];
    if (business.cash >= employeeData.hireCost) {
        business.cash -= employeeData.hireCost;
        business.employees.push({ id: Date.now(), type: employeeType });
        updateBusinessEmployeesUI(business, true);
        updateUI();
    } else {
        showEvent({ title: 'เงินทุนบริษัทไม่พอ!', description: 'เงินทุนหมุนเวียนของบริษัทไม่เพียงพอสำหรับค่าจ้างพนักงาน' });
    }
};

window.fireEmployee = (businessId, employeeId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    const index = business.employees.findIndex(e => e.id === employeeId);
    if (index > -1) {
        business.employees.splice(index, 1);
        state.happiness = Math.max(0, state.happiness - 2);
        updateBusinessEmployeesUI(business, true);
        updateUI();
    }
};

window.depositCash = (businessId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    const amountEl = document.getElementById(`depositAmount-${businessId}`);
    const amount = parseInt(amountEl.value);
    if (!amount || amount <= 0) return;

    if (state.cash >= amount) {
        state.cash -= amount;
        business.cash += amount;
        // <<-- [!! เพิ่มบรรทัดนี้ !!] -->>
        if (business.typeId === 'bank') {
            business.equity += amount;
        }
        // <<-- [!! สิ้นสุดส่วนที่เพิ่ม !!] -->>
        amountEl.value = '';
        updateUI();
    } else {
         showEvent({ title: 'เงินสดไม่เพียงพอ!', description: 'คุณมีเงินสดส่วนตัวไม่พอที่จะโอนเข้าบริษัท' });
    }
};

window.withdrawCash = (businessId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    const amountEl = document.getElementById(`withdrawAmount-${businessId}`);
    const amount = parseInt(amountEl.value);
    if (!amount || amount <= 0) return;

    // <<-- [!! แก้ไขเงื่อนไขทั้งหมด !!] -->>
    if (business.typeId === 'bank') {
        // สำหรับธนาคาร, ตรวจสอบว่าเงินที่จะถอนต้องไม่เกินส่วนของผู้ถือหุ้น และไม่เกินเงินสดที่มี
        if (amount > business.equity) {
            showEvent({ title: 'ถอนเงินไม่ได้!', description: `ไม่สามารถถอนเงินเกินส่วนของผู้ถือหุ้นได้ (สูงสุด: $${business.equity.toLocaleString()})` });
            return;
        }
    }

    if (business.cash >= amount) {
        business.cash -= amount;
        state.cash += amount;
        if (business.typeId === 'bank') {
            business.equity -= amount;
        }
        amountEl.value = '';
        updateUI();
    } else {
         showEvent({ title: 'เงินทุนบริษัทไม่พอ!', description: 'ไม่สามารถถอนเงินเกินกว่าที่บริษัทมีได้' });
    }
    // <<-- [!! สิ้นสุดส่วนที่แก้ไข !!] -->>
};

window.buyInventory = (businessId, itemId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    const businessType = BUSINESS_TYPES[business.typeId];
    const item = (businessType.products?.find(p => p.id === itemId)) || (businessType.materials?.find(m => m.id === itemId));
    if (!item) return;

    const amountEl = document.getElementById(`buy-amount-${businessId}-${item.id}`);
    const quantity = parseInt(amountEl.value);
    if (!quantity || quantity <= 0) return;
    const totalCost = quantity * item.cogs;
    if (business.cash >= totalCost) {
        business.cash -= totalCost;
        business.inventory[itemId] = (business.inventory[itemId] || 0) + quantity;
        amountEl.value = '';
        updateUI();
    } else {
        showEvent({ title: 'เงินทุนบริษัทไม่พอ!', description: 'เงินทุนหมุนเวียนของบริษัทไม่เพียงพอสำหรับซื้อสินค้า/วัตถุดิบ' });
    }
};

window.goPublic = (businessId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business || !canGoPublic(business).status) return;
    
    const slider = document.getElementById(`ipo-slider-${businessId}`);
    const sellPercentage = parseFloat(slider.value) / 100;
    const valuation = calculateValuation(business);
    
    business.isPublic = true;
    business.totalShares = 10000000; // default to 10 million shares
    const sharesToSell = Math.floor(business.totalShares * sellPercentage);
    business.sharesOwned = business.totalShares - sharesToSell;
    business.availablePublicShares = sharesToSell; // shares available on market
    // no per-investor cap set by default (allow purchases up to availablePublicShares)
    business.maxSharesPerInvestor = null;
    business.sharePrice = valuation / business.totalShares;
    business.dividendYield = 0;
    business.priceHistory = Array(30).fill(business.sharePrice);

    const cashGained = sharesToSell * business.sharePrice;
    state.cash += cashGained;

    showEvent({
        title: 'IPO สำเร็จ!',
        description: `${business.name} เข้าสู่ตลาดหลักทรัพย์แล้ว! บริษัทมีมูลค่า $${valuation.toLocaleString()} และคุณได้รับเงินสด $${cashGained.toLocaleString()} จากการขายหุ้น ${slider.value}%`,
    });
    // Rebuild the stocks UI so the new BIZ- listing appears immediately
    try {
        if (typeof setupStocksUI === 'function') setupStocksUI();
        if (typeof updateStocksUI === 'function') updateStocksUI();
    } catch (e) {
        console.error('Error updating stocks UI after IPO:', e);
    }
    updateUI();
};

window.setDividend = (bizId) => {
    const business = state.businesses.find(b=>b.id === bizId);
    if(!business) return;
    // Ensure governance audit structure exists
    if (!state.governanceAudit) state.governanceAudit = [];
    const playerShares = business.sharesOwned || 0;
    const totalShares = business.totalShares || 1;
    const isMajority = (playerShares / totalShares) > 0.5;
    // cooldown handling
    business.governanceCooldownDays = business.governanceCooldownDays || 0;
    if (!isMajority) { showEvent({ title: 'สิทธิ์ถูกปฏิเสธ', description: 'เฉพาะผู้ถือหุ้นใหญ่อย่างเดียวที่สามารถตั้งปันผลได้' }); return; }
    if (business.governanceCooldownDays > 0) { showEvent({ title: 'รอคูลดาวน์', description: `ยังเหลือคูลดาวน์ ${business.governanceCooldownDays} วันก่อนจะเปลี่ยนการตั้งค่าครั้งถัดไป`}); return; }
    const newYield = parseFloat(document.getElementById(`dividend-${bizId}`).value) / 100;
    const oldYield = business.dividendYield || 0;
    business.dividendYield = newYield;
    // set a cooldown (e.g., 7 days) after changing governance
    business.governanceCooldownDays = 7;
    state.governanceAudit.push({ time: Date.now(), bizId: bizId, action: 'setDividend', by: 'player', from: oldYield, to: newYield });
    showEvent({ title: 'ปรับปันผลสำเร็จ', description: `ตั้งอัตราปันผลของ ${business.name} เป็น ${(newYield*100).toFixed(2)}% ต่อไตรมาส` });
    updateUI();
};

window.setCeoSalary = (businessId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    const salaryEl = document.getElementById(`ceoSalary-${businessId}`);
    const newSalary = parseInt(salaryEl.value);
    const maxSalary = business.lastDayReport?.profit > 0 ? Math.floor(business.lastDayReport.profit) : 0;
    if (isNaN(newSalary) || newSalary < 0) { showEvent({ title: "ข้อผิดพลาด", description: "กรุณาใส่จำนวนเงินเดือนที่ถูกต้อง" }); return; }
    if (newSalary > maxSalary) {
        showEvent({ title: "ตั้งเงินเดือนไม่ได้", description: `เงินเดือน CEO ไม่สามารถเกินกำไรของวันล่าสุดได้ ($${maxSalary.toLocaleString()})` });
        salaryEl.value = business.ceoSalary; return;
    }
    // Ensure audit array
    if (!state.governanceAudit) state.governanceAudit = [];
    const playerShares = business.sharesOwned || 0;
    const totalShares = business.totalShares || 1;
    const isMajority = (playerShares / totalShares) > 0.5;
    business.governanceCooldownDays = business.governanceCooldownDays || 0;
    if (!isMajority) { showEvent({ title: 'สิทธิ์ถูกปฏิเสธ', description: 'เฉพาะผู้ถือหุ้นใหญ่อย่างเดียวที่สามารถตั้งเงินเดือน CEO ได้' }); return; }
    if (business.governanceCooldownDays > 0) { showEvent({ title: 'รอคูลดาวน์', description: `ยังเหลือคูลดาวน์ ${business.governanceCooldownDays} วันก่อนจะเปลี่ยนการตั้งค่าครั้งถัดไป`}); return; }
    const oldSalary = business.ceoSalary || 0;
    business.ceoSalary = newSalary;
    business.governanceCooldownDays = 7;
    state.governanceAudit.push({ time: Date.now(), bizId: businessId, action: 'setCeoSalary', by: 'player', from: oldSalary, to: newSalary });
    showEvent({ title: "ตั้งเงินเดือนสำเร็จ", description: `ตั้งเงินเดือน CEO ของ ${business.name} เป็น $${newSalary.toLocaleString()}/วัน` });
    updateUI();
};

window.appointCeo = (businessId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    const input = document.getElementById(`appoint-ceo-name-${businessId}`);
    if (!input || !input.value) return;
    business.ceoName = input.value;
    // mark player as CEO owner for payout mechanics
    business.ceoOwner = 'player';
    addLogEntry(`คุณได้แต่งตั้ง ${business.ceoName} เป็น CEO ของ ${business.name}`, 'success');
    updateUI();
};

window.manualTrade = (businessId, type) => {
    const business = state.businesses.find(b => b.id === businessId);
    if(!business) return;
    const symbol = document.getElementById(`manual-symbol-${businessId}`).value;
    const amountEl = document.getElementById(`manual-amount-${businessId}`);
    const amount = parseInt(amountEl.value);
    const stock = STOCKS[symbol];
    const BROKERAGE_FEE_RATE = 0.001;

    if (type === 'buy') {
        if(!amount || amount <= 0) { showEvent({title: "ผิดพลาด", description: "กรุณาใส่จำนวนหุ้นที่ต้องการซื้อ"}); return; }
        const cost = amount * stock.price;
        const fee = cost * BROKERAGE_FEE_RATE;
        const totalCost = cost + fee;
        if(business.cash >= totalCost) {
            business.cash -= totalCost;
            business.portfolio[symbol] = (business.portfolio[symbol] || 0) + amount;
            addLogEntry(`บริษัท ${business.name} ซื้อหุ้น ${symbol} ${amount} หุ้น`, 'info');
        } else { showEvent({title: "เงินทุนไม่พอ", description: "บริษัทของคุณไม่มีเงินทุนเพียงพอที่จะซื้อหุ้น"}); }
    } else if (type === 'sell' || type === 'sell_all') {
        const owned = business.portfolio[symbol] || 0;
        const sharesToSell = type === 'sell_all' ? owned : amount;
        if(!sharesToSell || sharesToSell <= 0 || sharesToSell > owned) { showEvent({title: "ผิดพลาด", description: "คุณมีหุ้นไม่พอที่จะขาย หรือใส่จำนวนไม่ถูกต้อง"}); return; }
        const revenue = sharesToSell * stock.price;
        const fee = revenue * BROKERAGE_FEE_RATE;
        const netRevenue = revenue - fee;
        business.cash += netRevenue;
        business.portfolio[symbol] -= sharesToSell;
        addLogEntry(`บริษัท ${business.name} ขายหุ้น ${symbol} ${sharesToSell} หุ้น`, 'info');
    }
    amountEl.value = '';
    renderBusiness();
};

window.bankManualTrade = (businessId, type, assetType, assetId = null) => {
    const business = state.businesses.find(b => b.id === businessId);
    if(!business) return;
    if(assetType === 'stock') {
        const symbol = document.getElementById(`bank-manual-symbol-${business.id}`).value;
        const amountEl = document.getElementById(`bank-manual-amount-${business.id}`);
        const amount = parseInt(amountEl.value);
        const stock = STOCKS[symbol];
         if (type === 'buy') {
            if(!amount || amount <= 0) { showEvent({title: "ผิดพลาด", description: "กรุณาใส่จำนวนหุ้น"}); return; }
            const cost = amount * stock.price;
            if(business.cash >= cost) {
                business.cash -= cost;
                business.portfolio[symbol] = (business.portfolio[symbol] || 0) + amount;
            } else { showEvent({title: "เงินทุนไม่พอ", description: "ธนาคารไม่มีเงินทุนเพียงพอ"}); }
        } else if (type === 'sell' || type === 'sell_all') {
            const owned = business.portfolio[symbol] || 0;
            const sharesToSell = type === 'sell_all' ? owned : amount;
            if(sharesToSell > owned || sharesToSell <= 0) { showEvent({title: "ผิดพลาด", description: "มีหุ้นไม่พอที่จะขาย"}); return; }
            business.cash += sharesToSell * stock.price;
            business.portfolio[symbol] -= sharesToSell;
        }
         amountEl.value = '';
    } else if (assetType === 'real_estate') {
         if (type === 'buy') {
            const propId = parseInt(document.getElementById(`bank-re-buy-id-${business.id}`).value);
            const prop = REAL_ESTATE.find(p => p.id === propId);
            if (prop && business.cash >= prop.currentPrice) {
                business.cash -= prop.currentPrice;
                business.assets.push({ propertyId: prop.id, purchasePrice: prop.currentPrice });
            } else { showEvent({title: "เงินทุนไม่พอ", description: "ธนาคารไม่มีเงินทุนเพียงพอ"}); }
         } else if (type === 'sell') {
            const assetIndex = business.assets.findIndex(a => a.propertyId === assetId);
            const prop = REAL_ESTATE.find(p => p.id === assetId);
            if(assetIndex !== -1 && prop) {
                business.cash += prop.currentPrice;
                business.assets.splice(assetIndex, 1);
            }
         }
    }
    renderBusiness();
};


window.denyLoan = (businessId, loanId) => {
     const business = state.businesses.find(b => b.id === businessId);
     if (!business) return;
     const loanIndex = business.pendingLoans.findIndex(l => l.id === loanId);
     if (loanIndex !== -1) {
         const loan = business.pendingLoans[loanIndex];
         business.pendingLoans.splice(loanIndex, 1);
         addLogEntry(`ปฏิเสธสินเชื่อของ ${loan.applicantName}`, 'info');
         renderBusiness();
     }
};

window.initiateLiquidation = (businessId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    showConfirmModal(
        `คุณแน่ใจหรือไม่ว่าต้องการปิดกิจการ "${business.name}"? สินทรัพย์ทั้งหมดจะถูกขาย และคุณจะได้รับเงินสดตามสัดส่วนหุ้นที่คุณถืออยู่ การกระทำนี้ไม่สามารถย้อนกลับได้`,
        () => liquidateBusiness(businessId)
    );
};


function buyStock(symbol) {
    const isBizStock = symbol.startsWith('BIZ-');
    const el = document.getElementById(`amount-${symbol}`);
    const quantity = parseInt(el.value);
    if (!quantity || quantity <= 0) return;
    if (isBizStock) {
        const id = parseInt(symbol.split('-')[1]);
        const biz = state.businesses.find(b => b.id === id);
        if (!biz) return;
        // Check available shares and per-investor cap
        const available = typeof biz.availablePublicShares === 'number' ? biz.availablePublicShares : Math.max(0, (biz.totalShares || 0) - (biz.sharesOwned || 0));
    const playerHolding = biz.sharesOwned || 0;
    if (quantity > available) { showEvent({ title: 'ซื้อหุ้นไม่ได้', description: 'ไม่มีหุ้นเหลือในตลาดมากพอ' }); return; }
        const cost = biz.sharePrice * quantity;
        if (state.cash >= cost) {
            state.cash -= cost;
            biz.sharesOwned += quantity;
            biz.availablePublicShares = Math.max(0, available - quantity);
            el.value = '';
            updateUI();
        }
    } else {
        const stock = STOCKS[symbol];
        if (!stock) return;
        // enforce market caps if present
        const holding = state.assets.stocks[symbol] || { shares: 0, avgCost: 0 };
    // no per-investor cap enforced by default
        const cost = stock.price * quantity;
        if (state.cash >= cost) {
            state.cash -= cost;
            const totalCost = (holding.shares * holding.avgCost) + cost;
            const totalShares = holding.shares + quantity;
            const newAvgCost = totalCost / totalShares;
            state.assets.stocks[symbol] = { shares: totalShares, avgCost: newAvgCost };
            el.value = '';
            updateUI();
        }
    }
};

function sellStock(symbol) {
    const isBizStock = symbol.startsWith('BIZ-');
    const el = document.getElementById(`amount-${symbol}`);
    const quantity = parseInt(el.value);
    if (!quantity || quantity <= 0) return;

    if (isBizStock) {
        const id = parseInt(symbol.split('-')[1]);
        const biz = state.businesses.find(b => b.id === id);
        if (!biz || quantity > biz.sharesOwned) return;
        state.cash += biz.sharePrice * quantity;
        biz.sharesOwned -= quantity;
        // When selling back to market, increase availablePublicShares
        biz.availablePublicShares = (typeof biz.availablePublicShares === 'number' ? biz.availablePublicShares : 0) + quantity;
        el.value = '';
        updateUI();
    } else {
        const stock = STOCKS[symbol];
        const holding = state.assets.stocks[symbol];
        if (!stock || !holding || quantity > holding.shares) return;

        const revenue = stock.price * quantity;
        const profit = (stock.price - holding.avgCost) * quantity;
        let tax = 0;

        if (profit > 0) {
            tax = profit * TAX_RATES.CAPITAL_GAINS_TAX_RATE;
            state.government.budget += tax;
        }
        
        const netRevenue = revenue - tax;
        state.cash += netRevenue;

        if (tax > 0) {
            addLogEntry(`ขายหุ้น ${symbol} ได้กำไร $${profit.toLocaleString()}, หักภาษี $${tax.toLocaleString()}`, 'success');
        } else {
            addLogEntry(`ขายหุ้น ${symbol} ได้รับเงิน $${netRevenue.toLocaleString()}`, 'info');
        }

        holding.shares -= quantity;
        if (holding.shares === 0) {
            delete state.assets.stocks[symbol];
        }
        el.value = '';
        updateUI();
    }
};



window.buyRealEstate = (id) => {
    const property = REAL_ESTATE.find(p => p.id === id);
    const isOwned = state.assets.realEstate.includes(id);
    if (property && state.cash >= property.currentPrice && !isOwned) {
        state.cash -= property.currentPrice;
        state.assets.realEstate.push(id);
        updateUI();
    }
};

window.buyLifestyleItem = (id) => {
    const item = LIFESTYLE_ITEMS.find(it => it.id === id);
    if (!item) return;

    const vat = item.cost * TAX_RATES.VAT_RATE;
    const totalCost = item.cost + vat;

    if (state.cash >= totalCost) {
        state.cash -= totalCost;
        state.government.budget += vat; // เงินภาษีเข้าหลวง
        state.happiness = Math.min(100, state.happiness + item.happiness);
        if (item.oneTime) {
            state.assets.purchasedLifestyle.push(id);
        }
        showEvent({ title: "ซื้อความสุข!", description: `คุณใช้จ่ายกับ '${item.name}' (รวม VAT ${vat.toLocaleString()})` });
        updateUI();
    }
};

window.setLifestyle = (id) => {
    if (LIFESTYLE_LEVELS[id]) {
        state.currentLifestyleId = id;
        updateUI();
    }
};

window.depositSavings = () => {
    const el = document.getElementById('savingsAmount');
    const amount = parseInt(el.value);
    if (!amount || amount <= 0 || amount > state.cash) return;
    state.cash -= amount;
    state.savingsBalance += amount;
    el.value = '';
    updateUI();
};

window.withdrawSavings = () => {
    const el = document.getElementById('savingsAmount');
    const amount = parseInt(el.value);
    if (!amount || amount <= 0 || amount > state.savingsBalance) return;
    state.savingsBalance -= amount;
    state.cash += amount;
    el.value = '';
    updateUI();
};

window.saveAutomationSettings = (businessId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;

    const businessType = BUSINESS_TYPES[business.typeId];
    const itemsToManage = businessType.materials || businessType.products.filter(p => p.cogs);

    itemsToManage.forEach(p => {
        const isEnabled = document.getElementById(`auto-enable-${business.id}-${p.id}`).checked;
        const minStock = parseInt(document.getElementById(`auto-min-${business.id}-${p.id}`).value) || 10;
        const reorderAmount = parseInt(document.getElementById(`auto-amount-${business.id}-${p.id}`).value) || 20;
        business.automation[p.id] = { enabled: isEnabled, minStock: minStock, reorderAmount: reorderAmount };
    });

    showEvent({ title: "บันทึกคำสั่ง", description: "ผู้จัดการรับทราบและจะปฏิบัติตามคำสั่งใหม่ของคุณ" });
    updateUI();
};

window.updateIpoDetails = (businessId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;

    const valuation = calculateValuation(business);
    const slider = document.getElementById(`ipo-slider-${businessId}`);
    const percent = parseFloat(slider.value);
    const cashGain = valuation * (percent / 100);

    document.getElementById(`ipo-percent-label-${businessId}`).textContent = `${percent}%`;
    document.getElementById(`ipo-valuation-${businessId}`).textContent = `${Math.floor(valuation).toLocaleString()}`;
    document.getElementById(`ipo-cash-gain-${businessId}`).textContent = `${Math.floor(cashGain).toLocaleString()}`;
};

window.selectBusiness = (id) => {
    state.ui.selectedBusinessId = id;
    renderBusiness();
};

window.updateDividendLabel = (bizId, value) => {
    document.getElementById(`dividend-label-${bizId}`).textContent = `${parseFloat(value).toFixed(1)}%`;
};

window.setManagementStyle = (businessId, style) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (business) {
        business.managementStyle = style;
        renderBusiness();
    }
};

window.setLoanMargin = (businessId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    const marginValue = parseFloat(document.getElementById(`loan-margin-${business.id}`).value);
    business.loanInterestMargin = marginValue / 100;
    updateUI();
};

// --- END: โค้ดฟังก์ชันที่ขาดไป ---

//----------------------------------------------

window.takeLoan = (id) => {
            const loanOffer = LOAN_OFFERS[id];
            if (!loanOffer) return;
            let dailySalary = 0;
            if (state.career.id) dailySalary = CAREERS[state.career.id].levels[state.career.level].salary;
            const maxLoanAmount = dailySalary * 30 * 100;
             if((loanOffer.req.netWorth && state.netWorth < loanOffer.req.netWorth) || loanOffer.amount > maxLoanAmount) return;
            state.cash += loanOffer.amount;
            const dailyPayment = (loanOffer.amount * (1 + loanOffer.interestRate)) / loanOffer.term;
            state.loans.push({ id: Date.now(), name: loanOffer.name, principal: loanOffer.amount, interestRate: loanOffer.interestRate, dailyPayment: dailyPayment, daysRemaining: loanOffer.term });
            showEvent({ title: "อนุมัติสินเชื่อ!", description: `คุณได้รับเงินกู้ ${loanOffer.name} จำนวน $${loanOffer.amount.toLocaleString()}`});
            updateUI();
        };


window.takeJob = (id) => {
    const careerData = CAREERS[id];
    
    if (careerData.isComplex) {
        const choices = careerData.entryLevels.map(levelId => {
            const levelData = careerData.levels[levelId];
            return {
                id: levelId,
                text: `${levelData.name} ($${levelData.salary}/วัน)`
            };
        });
        showChoiceModal(
            'เลือกตำแหน่งเริ่มต้น',
            'บริษัทนี้มีตำแหน่งเริ่มต้นหลายตำแหน่งให้คุณเลือก:',
            choices,
            (chosenLevelId) => {
                state.career.id = id;
                state.career.level = chosenLevelId;
                state.career.daysInLevel = 0;
                updateUI();
            }
        );
    } else {
        // --- ส่วนที่แก้ไข ---
        // ตรรกะสำหรับสายอาชีพปกติ
        
        // เพิ่มเงื่อนไขพิเศษสำหรับอาชีพนักบิน
        // ตรวจสอบทั้งวุฒิ ป.ตรี และ ป.โท การบิน
        if (id === 'pilot' && (state.degrees.includes('bachelors_aviation') || state.degrees.includes('masters_aviation'))) {
            // ถ้ามีวุฒิใดวุฒิหนึ่ง, ให้เริ่มที่ตำแหน่ง นักบินฝึกหัด (index 1)
            state.career.id = id;
            state.career.level = 1; 
            state.career.daysInLevel = 0;
            showEvent({ title: "ใช้คุณวุฒิ!", description: "คุณใช้วุฒิการบินเพื่อเริ่มต้นในตำแหน่งนักบินฝึกหัดทันที!"});
        } else {
            // สำหรับอาชีพอื่น ๆ หรือนักบินที่ไม่มีวุฒิ, ให้เริ่มที่ตำแหน่งแรก (index 0)
            state.career.id = id;
            state.career.level = 0;
            state.career.daysInLevel = 0;
        }
        // --- สิ้นสุดส่วนที่แก้ไข ---
        
        updateUI();
    }
};

// --- 🖥️ ฟังก์ชันการแสดงผล UI เฉพาะส่วน (UI Rendering Functions) ---

// main.js -> วางในโซน UI Rendering Functions

/**
 * [ฟังก์ชันใหม่] สร้างโครงสร้าง UI ของตลาดอสังหาริมทรัพย์ (ทำงานแค่ครั้งเดียว)
 */
function setupRealEstateUI() {
    realEstateMarketEl.innerHTML = ''; // เคลียร์ของเก่าทิ้งแค่ครั้งเดียว

    REAL_ESTATE.forEach(prop => {
        const div = document.createElement('div');
        div.className = 'border p-3 rounded-lg flex flex-col';
        div.id = `prop-card-${prop.id}`; // เพิ่ม id ให้ card หลัก

        // สร้างโครงสร้าง HTML พร้อม id สำหรับส่วนที่จะอัปเดต
        div.innerHTML = `
            <div>
                <p class="font-semibold">${prop.name}</p>
                <p class="text-lg font-bold text-blue-700">
                    $<span id="prop-price-${prop.id}">${Math.floor(prop.currentPrice).toLocaleString()}</span>
                    <span id="prop-price-change-${prop.id}" class="text-xs"></span>
                </p>
                <p class="text-sm text-gray-600">ค่าเช่า: $<span id="prop-rent-${prop.id}">${Math.floor(prop.currentPrice * 0.005).toLocaleString()}</span>/เดือน</p>
            </div>
             <div class="mt-auto pt-2">
                <p id="prop-owner-${prop.id}" class="text-xs font-bold text-center mt-auto pt-2"></p>
                <button id="prop-buy-btn-${prop.id}" class="w-full bg-blue-500 text-white px-2 py-1 text-sm rounded hover:bg-blue-600 disabled:bg-gray-400 mt-1" onclick="buyRealEstate(${prop.id})">
                    ซื้อ
                </button>
            </div>
        `;
        realEstateMarketEl.appendChild(div);
    });
}

/**
 * [ฟังก์ชันใหม่] อัปเดตข้อมูลในตลาดอสังหาริมทรัพย์ (ทำงานทุกวัน)
 */
function updateRealEstateUI() {
    REAL_ESTATE.forEach(prop => {
        // หา Element ด้วย id ที่เราสร้างไว้
        const priceEl = document.getElementById(`prop-price-${prop.id}`);
        const priceChangeEl = document.getElementById(`prop-price-change-${prop.id}`);
        const rentEl = document.getElementById(`prop-rent-${prop.id}`);
        const ownerEl = document.getElementById(`prop-owner-${prop.id}`);
        const buyBtnEl = document.getElementById(`prop-buy-btn-${prop.id}`);

        if (!priceEl) return; // ถ้ายังไม่ถูกสร้าง ก็ข้ามไปก่อน

        // อัปเดตเฉพาะ Text Content ซึ่งเร็วกว่า innerHTML มาก
        priceEl.textContent = Math.floor(prop.currentPrice).toLocaleString();
        rentEl.textContent = Math.floor(prop.currentPrice * 0.005).toLocaleString();

        let priceChange = prop.currentPrice - prop.basePrice;
        if (priceChange !== 0) {
            priceChangeEl.textContent = `${priceChange > 0 ? '▲' : '▼'} $${Math.abs(Math.floor(priceChange)).toLocaleString()}`;
            priceChangeEl.className = `text-xs ${priceChange > 0 ? 'price-up' : 'price-down'}`;
        } else {
            priceChangeEl.textContent = '';
        }

        const isOwnedByPlayer = state.assets.realEstate.includes(prop.id);
        const businessOwnerName = isPropertyOwnedByBusiness(prop.id);
        const isOwned = isOwnedByPlayer || businessOwnerName;

        if (isOwnedByPlayer) {
            ownerEl.textContent = 'เป็นเจ้าของโดยคุณ';
            ownerEl.className = 'text-xs font-bold text-green-600 text-center mt-auto pt-2';
        } else if (businessOwnerName) {
            ownerEl.textContent = `เป็นเจ้าของโดย ${businessOwnerName}`;
            ownerEl.className = 'text-xs font-bold text-purple-600 text-center mt-auto pt-2';
        } else {
            ownerEl.textContent = '';
        }

        buyBtnEl.disabled = isOwned || state.cash < prop.currentPrice;
        buyBtnEl.textContent = isOwned ? 'มีเจ้าของแล้ว' : 'ซื้อ';
    });
}

/**
 * [ฟังก์ชันใหม่] สร้าง UI สำหรับ Tab บริหารสินเชื่อของธนาคาร
 * @param {object} business - Object ของธุรกิจธนาคาร
 * @param {HTMLElement} contentEl - Element ที่จะใส่เนื้อหา HTML เข้าไป
 * 
 
 */

// --- [!! โค้ดใหม่ทั้งหมด !!] ---

// --- 🖥️ ฟังก์ชันการแสดงผล UI เฉพาะส่วน (UI Rendering Functions) ---

/**
 * [ฟังก์ชันใหม่] สลับ Tab ในหน้าบริหารจัดการธนาคาร
 * @param {number} businessId - ID ของธุรกิจธนาคาร
 * @param {string} tabName - ชื่อ Tab ที่จะเปิด (lending, products, upgrades)
 */
function switchBankManagementTab(businessId, tabName) {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;

    document.querySelectorAll(`#bank-tabs-${businessId} .tab-button-bank`).forEach(btn => btn.classList.remove('active'));
    document.querySelector(`#bank-tabs-${businessId} .tab-button-bank[data-tab="${tabName}"]`).classList.add('active');

    const contentEl = document.getElementById(`bank-management-content-container-${businessId}`);
    contentEl.innerHTML = ''; 

    if (tabName === 'lending') {
        renderBankLendingTab(business, contentEl);
    } else if (tabName === 'products') {
        renderBankProductsTab(business, contentEl);
    } else if (tabName === 'upgrades') {
        renderBankUpgradesTab(business, contentEl);
    } else if (tabName === 'policy') { // <<-- เพิ่มเงื่อนไขนี้
        renderBankPolicyTab(business, contentEl);
    }else if (tabName === 'insurance') { // <<-- เพิ่ม else if นี้
    renderBankInsuranceTab(business, contentEl);
}
}

/**
 * [ฟังก์ชันใหม่] สร้าง UI สำหรับ Tab ประกันของธนาคาร
 */
function renderBankInsuranceTab(business, actionsEl) {
    const bizState = business.state;
    const currentPolicyId = bizState.insurancePolicyId;
    const playerOwnsInsuranceCo = state.businesses.some(b => b.typeId === 'insurance_company');

    let html = `<h4 class="font-bold mb-2">ประกันคุ้มครองเงินฝาก</h4>`;

    if (currentPolicyId) {
        const policy = DEPOSIT_INSURANCE_POLICIES[currentPolicyId];
        const dailyPremium = (business.deposits * policy.premiumRate) / 365;
        html += `<div class="p-4 border rounded-lg bg-green-50">
                    <p class="font-semibold text-green-700">สถานะ: มีผลคุ้มครอง</p>
                    <p class="text-sm">กรมธรรม์: <strong>${policy.name}</strong></p>
                    <p class="text-sm">คุ้มครอง: <strong>${policy.coveragePercent * 100}%</strong> ของเงินฝากทั้งหมด</p>
                    <p class="text-sm">ค่าเบี้ยประกันรายวัน (โดยประมาณ): <strong class="text-red-600">$${Math.floor(dailyPremium).toLocaleString()}</strong></p>
                 </div>`;
    } else {
        html += `<div class="p-4 border rounded-lg bg-red-50">
                    <p class="font-semibold text-red-600">สถานะ: ไม่มีความคุ้มครอง</p>
                    <p class="text-sm text-red-700">คำเตือน: หากธนาคารล้มละลาย เงินฝากของลูกค้าทั้งหมดจะสูญหาย ซึ่งจะส่งผลกระทบอย่างรุนแรงต่อความสุขและความน่าเชื่อถือของคุณ</p>
                 </div>`;
    }

    html += `<h4 class="font-bold mt-6 mb-2">เลือกซื้อกรมธรรม์</h4>`;
    html += `<div class="space-y-3">`;

    for (const policyId in DEPOSIT_INSURANCE_POLICIES) {
        const policy = DEPOSIT_INSURANCE_POLICIES[policyId];
        let canBuy = true;
        let reason = '';

        if (policy.provider === 'player_insurance' && !playerOwnsInsuranceCo) {
            canBuy = false;
            reason = '(ต้องมีบริษัทประกันภัยของตัวเองก่อน)';
        }
        if (currentPolicyId === policyId) {
            canBuy = false;
            reason = '(มีผลคุ้มครองอยู่แล้ว)';
        }
        if (business.cash < policy.cost) {
            canBuy = false;
            reason = '(เงินทุนธนาคารไม่พอ)';
        }

        html += `
            <div class="flex justify-between items-center p-3 border rounded-lg bg-white shadow-sm">
                <div>
                    <p class="font-semibold text-sm">${policy.name}</p>
                    <p class="text-xs text-gray-600">${policy.description}</p>
                    <p class="text-xs">คุ้มครอง: <span class="font-bold">${policy.coveragePercent * 100}%</span> | เบี้ยประกัน: <span class="font-bold">${policy.premiumRate * 100}%/ปี</span></p>
                </div>
                <button class="bg-blue-600 text-white text-sm px-3 py-1 rounded disabled:bg-gray-400"
                        onclick="buyDepositInsurance(${business.id}, '${policyId}')" ${!canBuy ? 'disabled' : ''}>
                    ${canBuy ? `ซื้อ ($${policy.cost.toLocaleString()})` : reason}
                </button>
            </div>
        `;
    }
    html += `</div>`;
    actionsEl.innerHTML = html;
}

/**
 * [ฟังก์ชันใหม่] จัดการการซื้อกรมธรรม์
 */
window.buyDepositInsurance = (businessId, policyId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;

    const policy = DEPOSIT_INSURANCE_POLICIES[policyId];
    if (!policy || business.cash < policy.cost) return;

    business.cash -= policy.cost;
    business.state.insurancePolicyId = policyId;

    addLogEntry(`ธนาคาร "${business.name}" ได้ซื้อกรมธรรม์คุ้มครองเงินฝาก "${policy.name}" สำเร็จ!`, 'success');
    renderBusiness(); // วาดหน้าจอธุรกิจใหม่
};

// main.js -> วางทับฟังก์ชัน renderBankPolicyTab เดิมทั้งหมด

// main.js -> วางทับฟังก์ชัน renderBankPolicyTab เดิมทั้งหมด

function renderBankPolicyTab(business, actionsEl) {
    if (!business.state) {
        business.state = { ...BUSINESS_TYPES.bank.initialState };
    }
    
    const currentLoanPolicy = business.state.loanPolicy || 'balanced';
    const currentInvestStrategy = business.state.investmentStrategy || 'balanced';
    const currentDepositRate = (business.state.depositRate || 0.01) * 100; // แปลงเป็น %

    actionsEl.innerHTML = `
        <div class="space-y-6">
            <div class="p-4 border rounded-lg">
                <h4 class="font-bold mb-2">นโยบายอัตราดอกเบี้ยเงินฝาก</h4>
                <p class="text-sm text-gray-600 mb-3">กำหนดอัตราดอกเบี้ยเงินฝากโดยตรง (เทียบกับดอกเบี้ยนโยบายปัจจุบันที่ ${(state.economy.policyRate * 100).toFixed(2)}%) ดอกเบี้ยสูงจะดึงดูดเงินฝาก, ดอกเบี้ยต่ำหรือติดลบจะทำให้คนถอนเงิน</p>
                <div class="flex items-center gap-4">
                    <input type="range" id="deposit-rate-slider-${business.id}" min="-5.0" max="5.0" step="0.1" value="${currentDepositRate.toFixed(1)}" class="w-full" oninput="updateDirectDepositRateLabel(${business.id})">
                    <span id="deposit-rate-label-${business.id}" class="text-lg font-bold w-32 text-center bg-gray-200 py-1 rounded"></span>
                </div>
            </div>

            {/* */}
            <div class="p-4 border rounded-lg">
                <h4 class="font-bold mb-2">นโยบายความเสี่ยงด้านสินเชื่อ</h4>
                <select id="loan-policy-select-${business.id}" class="w-full border rounded px-2 py-1 text-sm bg-white">
                    <option value="conservative" ${currentLoanPolicy === 'conservative' ? 'selected' : ''}>ระมัดระวัง (Conservative)</option>
                    <option value="balanced" ${currentLoanPolicy === 'balanced' ? 'selected' : ''}>สมดุล (Balanced)</option>
                    <option value="aggressive" ${currentLoanPolicy === 'aggressive' ? 'selected' : ''}>เชิงรุก (Aggressive)</option>
                </select>
            </div>
            <div class="p-4 border rounded-lg">
                <h4 class="font-bold mb-2">กลยุทธ์การลงทุน</h4>
                <select id="invest-strategy-select-${business.id}" class="w-full border rounded px-2 py-1 text-sm bg-white">
                    <option value="conservative" ${currentInvestStrategy === 'conservative' ? 'selected' : ''}>ปลอดภัย (Conservative)</option>
                    <option value="balanced" ${currentInvestStrategy === 'balanced' ? 'selected' : ''}>สมดุล (Balanced)</option>
                    <option value="aggressive" ${currentInvestStrategy === 'aggressive' ? 'selected' : ''}>เติบโตสูง (Aggressive)</option>
                </select>
            </div>
            
            <button class="w-full bg-green-600 text-white py-2 rounded text-sm hover:bg-green-700" onclick="setBankPolicy(${business.id})">
                บันทึกนโยบาย
            </button>
        </div>
    `;

    updateDirectDepositRateLabel(business.id);
}

/**
 * [ฟังก์ชันใหม่] บันทึกการตั้งค่านโยบายของธนาคาร
 */
// main.js -> เพิ่มฟังก์ชันใหม่นี้ และวางทับ setBankPolicy เดิม

/**
 * [ฟังก์ชันใหม่] อัปเดต Label ที่แสดงผลอัตราดอกเบี้ยเงินฝาก
 */
// main.js -> ลบ updateDepositRateLabel ของเก่าทิ้ง แล้วเพิ่ม/แก้ไข 2 ฟังก์ชันนี้

/**
 * [ฟังก์ชันใหม่] อัปเดต Label ที่แสดงผลอัตราดอกเบี้ยเงินฝาก (แบบตั้งค่าโดยตรง)
 */
window.updateDirectDepositRateLabel = (businessId) => {
    const slider = document.getElementById(`deposit-rate-slider-${businessId}`);
    const label = document.getElementById(`deposit-rate-label-${businessId}`);
    if (!slider || !label) return;

    const ratePercent = parseFloat(slider.value);
    label.textContent = `${ratePercent.toFixed(1)}%`;
    
    if (ratePercent > state.economy.policyRate * 100) {
        label.classList.add('text-green-600');
        label.classList.remove('text-red-600');
    } else {
        label.classList.add('text-red-600');
        label.classList.remove('text-green-600');
    }
};

/**
 * [ฟังก์ชันอัปเดต] บันทึกการตั้งค่านโยบายทั้งหมดของธนาคาร
 */
window.setBankPolicy = (businessId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;

    const loanPolicy = document.getElementById(`loan-policy-select-${business.id}`).value;
    const investStrategy = document.getElementById(`invest-strategy-select-${business.id}`).value;
    const depositRate = parseFloat(document.getElementById(`deposit-rate-slider-${business.id}`).value);

    if (!business.state) {
        business.state = { ...BUSINESS_TYPES.bank.initialState };
    }
    
    business.state.loanPolicy = loanPolicy;
    business.state.investmentStrategy = investStrategy;
    business.state.depositRate = depositRate / 100; // แปลง % กลับเป็นทศนิยม

    addLogEntry(`ธนาคาร "${business.name}" ได้ปรับเปลี่ยนนโยบายการดำเนินงานใหม่`, 'success');
    showEvent({ title: "ปรับนโยบายสำเร็จ!", description: "AI ของพนักงานจะเริ่มทำงานตามนโยบายใหม่ของคุณในวันถัดไป" });
};
/**
 * [ฟังก์ชันใหม่] สร้าง UI สำหรับ Tab ผลิตภัณฑ์ของธนาคาร (เช่น บัตรเครดิต)
 */
/**
 * [ฟังก์ชันที่อัปเดต] สร้าง UI สำหรับ Tab ผลิตภัณฑ์ของธนาคาร (เช่น บัตรเครดิต)
 */
function renderBankProductsTab(business, actionsEl) {
    actionsEl.innerHTML = `<h4 class="font-bold mb-2">ผลิตภัณฑ์และบริการ</h4><div class="space-y-3"></div>`;
    const productsContainer = actionsEl.querySelector('div');
    const bankData = BUSINESS_TYPES['bank'];

    for (const productId in bankData.availableProducts) {
        const productData = bankData.availableProducts[productId];
        const isLaunched = business.products && business.products[productId]?.isActive;
        const canLaunch = !isLaunched && business.cash >= productData.launchCost;

        let productStatusHTML = '';
        if (isLaunched) {
            switch (productId) {
                case 'credit_card':
                    productStatusHTML = `<p class="text-xs text-green-600 mt-1">มีผู้ถือบัตร: ${business.products.credit_card.cardholders.toLocaleString()} คน</p>`;
                    break;
                case 'wealth_management':
                    productStatusHTML = `<p class="text-xs text-green-600 mt-1">สินทรัพย์ภายใต้การจัดการ (AUM): $${Math.floor(business.products.wealth_management.aum).toLocaleString()}</p>`;
                    break;
                case 'bancassurance':
                    productStatusHTML = `<p class="text-xs text-green-600 mt-1">มีกรมธรรม์ในระบบ: ${business.products.bancassurance.activePolicies.toLocaleString()} ฉบับ</p>`;
                    break;
                case 'auto_loan':
                    productStatusHTML = `<p class="text-xs text-green-600 mt-1">พอร์ตสินเชื่อรถยนต์: $${Math.floor(business.products.auto_loan.loanVolume).toLocaleString()}</p>`;
                    break;
                case 'mortgage':
                    productStatusHTML = `<p class="text-xs text-green-600 mt-1">พอร์ตสินเชื่อบ้าน: $${Math.floor(business.products.mortgage.mortgagePortfolioValue).toLocaleString()}</p>`;
                    break;
            }
        }

        productsContainer.innerHTML += `
            <div class="flex flex-col p-3 border rounded-lg bg-gray-50">
                <div>
                    <p class="font-semibold text-sm">${productData.name}</p>
                    <p class="text-xs text-gray-500">${productData.description}</p>
                    ${productStatusHTML}
                </div>
                <button class="bg-blue-600 text-white text-sm px-3 py-1 rounded hover:bg-blue-700 disabled:bg-gray-400 mt-2"
                        onclick="launchBankProduct(${business.id}, '${productId}')" ${!canLaunch || isLaunched ? 'disabled' : ''}>
                    ${isLaunched ? 'เปิดบริการแล้ว' : `ลงทุน $${productData.launchCost.toLocaleString()}`}
                </button>
            </div>
        `;
    }
}

/**
 * [ฟังก์ชันใหม่] สร้าง UI สำหรับ Tab อัปเกรดของธนาคาร
 */
function renderBankUpgradesTab(business, actionsEl) {
    actionsEl.innerHTML = `<h4 class="font-bold mb-2">อัปเกรดเทคโนโลยีธนาคาร</h4><div class="space-y-3"></div>`;
    const upgradesContainer = actionsEl.querySelector('div');

    for (const upgradeId in BANK_UPGRADES) {
        const upgradeData = BANK_UPGRADES[upgradeId];
        const isPurchased = (business.upgrades || []).includes(upgradeId);
        let canPurchase = !isPurchased && business.cash >= upgradeData.cost;
        let purchaseReason = '';

        if (canPurchase && upgradeData.req.upgrades) {
            const missingUpgrades = upgradeData.req.upgrades.filter(id => !(business.upgrades || []).includes(id));
            if (missingUpgrades.length > 0) {
                canPurchase = false;
                purchaseReason = `(ต้องมี ${BANK_UPGRADES[missingUpgrades[0]].name} ก่อน)`;
            }
        }
        
        upgradesContainer.innerHTML += `
            <div class="flex justify-between items-center p-3 border rounded-lg bg-gray-50">
                <div>
                    <p class="font-semibold text-sm">${upgradeData.name}</p>
                    <p class="text-xs text-gray-600">${upgradeData.description}</p>
                </div>
                <button class="bg-purple-600 text-white text-sm px-3 py-1 rounded hover:bg-purple-700 disabled:bg-gray-400"
                        onclick="buyBankUpgrade(${business.id}, '${upgradeId}')" ${!canPurchase || isPurchased ? 'disabled' : ''}>
                    ${isPurchased ? 'ติดตั้งแล้ว' : `$${upgradeData.cost.toLocaleString()}`}
                    <span class="text-xs text-red-300">${purchaseReason}</span>
                </button>
            </div>
        `;
    }
}

// --- 🖱️ ฟังก์ชันจัดการการกระทำของผู้เล่น (Player Actions) ---

/**
 * [ฟังก์ชันใหม่] ลงทุนเปิดแผนกบัตรเครดิต
 */
window.launchCreditCardProduct = (businessId, productId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;

    const productData = BUSINESS_TYPES['bank'].availableProducts[productId];
    if (business.cash >= productData.launchCost) {
        business.cash -= productData.launchCost;
        if (!business.products) business.products = {};
        business.products[productId] = {
            isActive: true,
            cardholders: 100 // เริ่มต้นที่ 100 คน สำหรับบัตรเครดิต
        };
        addLogEntry(`ธนาคาร "${business.name}" ได้เปิดแผนก ${productData.name} สำเร็จ!`, 'success');
        switchBankManagementTab(businessId, 'products'); // รีเฟรช Tab เดิม
    }
};

/**
 * [ฟังก์ชันใหม่] ซื้ออัปเกรดให้ธนาคาร
 */
window.buyBankUpgrade = (businessId, upgradeId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    const upgradeData = BANK_UPGRADES[upgradeId];
    if (!upgradeData || business.cash < upgradeData.cost) return;

    business.cash -= upgradeData.cost;
    if (!business.upgrades) business.upgrades = [];
    business.upgrades.push(upgradeId);
    addLogEntry(`ธนาคาร "${business.name}" ลงทุนใน: ${upgradeData.name}`, 'success');
    switchBankManagementTab(businessId, 'upgrades'); // รีเฟรช Tab เดิม
};
/**
 * [ฟังก์ชันใหม่] สร้าง UI หลักสำหรับหน้าบริหารจัดการธนาคาร
 */
/**
 * [ฟังก์ชันอัปเดต] สร้าง UI หลักสำหรับหน้าบริหารจัดการธนาคาร (รวมการแสดงพอร์ตหุ้น)
 */
// main.js -> วางทับฟังก์ชัน renderBankUI เดิมทั้งหมด

/**
 * [ฟังก์ชันอัปเดต] สร้าง UI หลักสำหรับหน้าบริหารจัดการธนาคาร (รวมการแสดงพอร์ตหุ้นและแท็บนโยบาย)
 */
function renderBankUI(business, infoContainerEl, managementActionsContainerEl) {
    // ส่วนที่ 1: แสดงข้อมูลพอร์ตการลงทุน (เหมือนเดิม)
    let portfolioHTML = `<p class="text-sm text-gray-500 font-semibold">พอร์ตการลงทุนของธนาคาร</p>`;
    const portfolio = business.portfolio || {};
    const portfolioSymbols = Object.keys(portfolio).filter(s => portfolio[s] > 0);
    let totalPortfolioValue = 0;

    if (portfolioSymbols.length === 0) {
        portfolioHTML += '<p class="text-xs text-gray-400 mt-1">ยังไม่มีการลงทุนในหุ้น</p>';
    } else {
        portfolioHTML += '<div class="text-xs space-y-1 mt-1 max-h-48 overflow-y-auto pr-2">';
        portfolioSymbols.forEach(symbol => {
            const stock = STOCKS[symbol];
            if (stock) {
                const shares = portfolio[symbol];
                const value = shares * stock.price;
                totalPortfolioValue += value;
                portfolioHTML += `<p>- ${stock.name}: ${Math.floor(shares).toLocaleString()} หุ้น (มูลค่า $${Math.floor(value).toLocaleString()})</p>`;
            }
        });
        portfolioHTML += '</div>';
    }
    portfolioHTML += `<hr class="my-2"><p class="font-semibold text-sm">มูลค่าพอร์ตรวม: <span class="text-blue-600">$${Math.floor(totalPortfolioValue).toLocaleString()}</span></p>`;
    infoContainerEl.innerHTML = portfolioHTML;

    // --- [!! ส่วนที่แก้ไข: เพิ่ม Tab "นโยบาย" !!] ---
    managementActionsContainerEl.innerHTML = `
        <div class="border-b border-gray-200 mb-4" id="bank-tabs-${business.id}">
            <nav class="-mb-px flex gap-6" aria-label="Tabs">
                <button class="tab-button-bank active" data-tab="lending" onclick="switchBankManagementTab(${business.id}, 'lending')">
                    สินเชื่อ
                </button>
                <button class="tab-button-bank" data-tab="products" onclick="switchBankManagementTab(${business.id}, 'products')">
                    ผลิตภัณฑ์
                </button>
                <button class="tab-button-bank" data-tab="upgrades" onclick="switchBankManagementTab(${business.id}, 'upgrades')">
                    อัปเกรด
                </button>
                <button class="tab-button-bank" data-tab="policy" onclick="switchBankManagementTab(${business.id}, 'policy')">
                    นโยบาย
                </button>
                <button class="tab-button-bank" data-tab="insurance" onclick="switchBankManagementTab(${business.id}, 'insurance')">ประกัน </button> 
            </nav>
        </div>
        <div id="bank-management-content-container-${business.id}"></div>
    `;

    // ส่วนที่ 3: เรียกแสดงเนื้อหาของ Tab แรก (เหมือนเดิม)
    const contentContainer = document.getElementById(`bank-management-content-container-${business.id}`);
    renderBankLendingTab(business, contentContainer);
}

function renderBankLendingTab(business, contentEl) {
    // ส่วนที่ 1: แสดงรายการคำขอสินเชื่อที่รออนุมัติ
    let pendingLoansHTML = `
        <h4 class="font-bold mb-2">คำขอสินเชื่อที่รออนุมัติ (${business.pendingLoans.length})</h4>
        <div class="space-y-3 max-h-60 overflow-y-auto pr-2">
    `;

    if (business.pendingLoans.length === 0) {
        pendingLoansHTML += `<p class="text-sm text-gray-500 text-center p-4 bg-gray-50 rounded-lg">ไม่มีคำขอสินเชื่อใหม่</p>`;
    } else {
        business.pendingLoans.forEach(loan => {
            // คำนวณดอกเบี้ยที่แนะนำตามความเสี่ยง
            let recommendedRate = (state.economy.policyRate + 0.05); // ดอกเบี้ยพื้นฐาน
            if (loan.riskProfile === 'ปานกลาง') recommendedRate += 0.07;
            if (loan.riskProfile === 'สูง') recommendedRate += 0.14;

            pendingLoansHTML += `
                <div class="p-3 border rounded-lg bg-yellow-50">
                    <p class="font-semibold">${loan.applicantName} (ความเสี่ยง: ${loan.riskProfile})</p>
                    <p class="text-sm">วงเงินขอ: <span class="font-bold text-blue-600">$${loan.amount.toLocaleString()}</span> | ระยะเวลา: ${loan.term} วัน</p>
                    <div class="flex items-center gap-2 mt-2">
                        <label class="text-xs whitespace-nowrap">เสนออัตราดอกเบี้ย (%):</label>
                        <input type="number" id="interest-rate-${loan.id}" class="w-24 border rounded px-2 py-1 text-sm" value="${(recommendedRate * 100).toFixed(2)}" step="0.1" min="1">
                        <button class="bg-green-600 text-white text-xs px-3 py-1 rounded hover:bg-green-700" onclick="approveLoan(${business.id}, ${loan.id})">อนุมัติ</button>
                        <button class="bg-red-600 text-white text-xs px-3 py-1 rounded hover:bg-red-700" onclick="denyLoan(${business.id}, ${loan.id})">ปฏิเสธ</button>
                    </div>
                </div>
            `;
        });
    }
    pendingLoansHTML += `</div><hr class="my-4">`;

    // ส่วนที่ 2: แสดงรายการสินเชื่อที่อนุมัติไปแล้ว
    let activeLoansHTML = `
        <h4 class="font-bold mb-2">สินเชื่อในพอร์ต (${business.loanPortfolio.length})</h4>
        <div class="space-y-3 max-h-60 overflow-y-auto pr-2">
    `;
     if (business.loanPortfolio.length === 0) {
        activeLoansHTML += `<p class="text-sm text-gray-500 text-center p-4 bg-gray-50 rounded-lg">ยังไม่มีการปล่อยสินเชื่อ</p>`;
    } else {
         business.loanPortfolio.forEach(loan => {
            activeLoansHTML += `
                <div class="p-3 border rounded-lg bg-gray-50">
                    <p class="font-semibold">${loan.applicantName} (ดอกเบี้ย: ${(loan.interestRate * 100).toFixed(2)}%)</p>
                    <p class="text-sm">ยอดหนี้คงเหลือ: <span class="font-bold">$${Math.floor(loan.principal).toLocaleString()}</span></p>
                    <p class="text-xs text-red-500">ผ่อนชำระ: $${loan.dailyPayment.toFixed(2)}/วัน | เหลือ ${loan.daysRemaining} วัน</p>
                </div>
            `;
        });
    }
    activeLoansHTML += `</div>`;

    // รวม HTML ทั้งสองส่วนแล้วแสดงผล
    contentEl.innerHTML = pendingLoansHTML + activeLoansHTML;
}


// --- 🖱️ ฟังก์ชันจัดการการกระทำของผู้เล่น (Player Actions) ---

// --- [!! ให้ลบส่วนนี้ทิ้งทั้งหมด !!] ---

/**
 * [ฟังก์ชันใหม่] อนุมัติสินเชื่อ
 * @param {number} businessId - ID ของธุรกิจธนาคาร
 * @param {number} loanId - ID ของสินเชื่อที่ต้องการอนุมัติ
 */
window.approveLoan = (businessId, loanId) => {
    const business = state.businesses.find(b => b.id === businessId);
    if (!business) return;
    const loanIndex = business.pendingLoans.findIndex(l => l.id === loanId);
    if (loanIndex === -1) return;
    const loan = business.pendingLoans[loanIndex];
    const interestRate = parseFloat(document.getElementById(`interest-rate-${loan.id}`).value);
    if (isNaN(interestRate) || interestRate <= 0) { showEvent({title: "ผิดพลาด", description: "กรุณาใส่ดอกเบี้ยที่ถูกต้อง"}); return; }
    if (business.cash < loan.amount) { showEvent({title: "เงินสดไม่พอ", description: "ธนาคารของคุณไม่มีเงินสดเพียงพอที่จะปล่อยสินเชื่อนี้"}); return; }
    business.cash -= loan.amount;
    loan.interestRate = interestRate / 100;
    loan.principal = loan.amount;
    loan.dailyPayment = (loan.amount * (1 + (loan.interestRate * (loan.term/365)))) / loan.term;
    loan.daysRemaining = loan.term;
    business.loanPortfolio.push(loan);
    business.pendingLoans.splice(loanIndex, 1);

    // --- ส่วนสำคัญที่ทำให้ธุรกิจอื่นได้รับเงิน ---
    // ตรวจสอบว่าเป็นสินเชื่อธุรกิจหรือไม่
    if (loan.borrowerType === 'business') {
        const borrowerBusiness = state.businesses.find(b => b.id === loan.borrowerId);
        if (borrowerBusiness) {
            // โอนเงินเข้าธุรกิจที่กู้
            borrowerBusiness.cash += loan.amount;
            
            // สร้างภาระหนี้สินให้ธุรกิจนั้น
            borrowerBusiness.businessLoans.push({
                lenderBankName: business.name,
                principal: loan.principal,
                dailyPayment: loan.dailyPayment,
                daysRemaining: loan.daysRemaining,
                interestRate: loan.interestRate
            });
        }
    }
    // --- สิ้นสุดส่วนสำคัญ ---
    addLogEntry(`อนุมัติสินเชื่อให้ ${loan.applicantName} วงเงิน $${loan.amount.toLocaleString()} สำเร็จ`, 'success');
    renderBusiness();
};

/**
 * [ฟังก์ชันใหม่] ปฏิเสธสินเชื่อ
 * @param {number} businessId - ID ของธุรกิจธนาคาร
 * @param {number} loanId - ID ของสินเชื่อที่ต้องการปฏิเสธ
 */
window.denyLoan = (businessId, loanId) => {
     const business = state.businesses.find(b => b.id === businessId);
     if (!business) return;

     const loanIndex = business.pendingLoans.findIndex(l => l.id === loanId);
     if (loanIndex !== -1) {
         const loan = business.pendingLoans[loanIndex];
         business.pendingLoans.splice(loanIndex, 1);
         addLogEntry(`ปฏิเสธสินเชื่อของ ${loan.applicantName}`, 'info');
         renderBusiness();
     }
};

// --- DEV MODE FUNCTIONS ---

// วางต่อจากฟังก์ชัน dev อื่นๆ ที่มีอยู่
window.devMaxAllSkills = () => {
    // วนลูปผ่านสกิลทั้งหมดที่มีใน SKILL_CAPS จาก gameData.js
    for (const skillId in SKILL_CAPS) {
        // ตั้งค่าสกิลนั้นๆ ให้เท่ากับค่าสูงสุด
        state.skills[skillId] = SKILL_CAPS[skillId];
    }
    
    addLogEntry('[DEV] อัปเกรดทักษะทั้งหมดเป็นระดับสูงสุดแล้ว!', 'success');
    updateUI(); // สั่งให้หน้าจออัปเดตทันที
};
window.toggleDevMode = () => {
    document.getElementById('devPanel').classList.toggle('hidden');
};

window.devAddCash = () => {
    const amount = parseInt(document.getElementById('devCashAmount').value);
    if (!isNaN(amount) && amount > 0) {
        state.cash += amount;
        updateUI();
    }
};

window.devAddDays = () => {
    const days = parseInt(document.getElementById('devDaysAmount').value);
    if (!isNaN(days) && days > 0) {
        nextDayBtn.disabled = true;
        for (let i = 0; i < days; i++) {
            nextDay();
        }
        nextDayBtn.disabled = false;
    }
};

window.devAddSkill = () => {
    const skillId = document.getElementById('devSkillSelect').value;
    const amount = parseInt(document.getElementById('devSkillAmount').value);
    if (skillId && !isNaN(amount)) {
        state.skills[skillId] = Math.min(SKILL_CAPS[skillId], (state.skills[skillId] || 0) + amount);
        updateUI();
    }
};

window.devGrantEducation = () => {
    const degreeId = document.getElementById('devEducationSelect').value;
    if (degreeId && !state.degrees.includes(degreeId)) {
        state.degrees.push(degreeId);
        updateUI();
    }
};

window.devForcePromotion = () => {
    if (!state.career.id) return;
    const career = CAREERS[state.career.id];

    if (career.isComplex) {
        const currentLevelData = career.levels[state.career.level];
        if (currentLevelData && currentLevelData.next && currentLevelData.next.length > 0) {
            state.career.level = currentLevelData.next[0]; // Promote to the first available path
            state.career.daysInLevel = 0;
        }
    } else {
        if (state.career.level < career.levels.length - 1) {
            state.career.level++;
            state.career.daysInLevel = 0;
        }
    }
    updateUI();
};
window.devSetEconomy = () => {
    const economyCycle = document.getElementById('devEconomySelect').value;
    if (economyCycle) {
        state.economy.cycle = economyCycle;
        addLogEntry(`[DEV] เปลี่ยนสถานะเศรษฐกิจเป็น: ${economyCycle}`, 'info');
        updateUI(); // สั่งให้หน้าจออัปเดตทันที
    }
};
// main.js -> ในโซน DEV MODE FUNCTIONS

window.toggleDevMode = () => {
    document.getElementById('devPanel').classList.toggle('hidden');
};

window.devAddCash = () => {
    const amount = parseInt(document.getElementById('devCashAmount').value);
    if (!isNaN(amount) && amount > 0) {
        state.cash += amount;
        updateUI();
    }
};

// --- [!! START: เพิ่มฟังก์ชันใหม่ตรงนี้ !!] ---
window.devAddBudget = () => {
    const amount = parseInt(document.getElementById('devBudgetAmount').value);
    if (!isNaN(amount) && amount > 0) {
        state.government.budget += amount;
        addLogEntry(`[DEV] เพิ่มงบประมาณแผ่นดินจำนวน $${amount.toLocaleString()}`, 'success');
        updateUI();
    }
};
// --- [!! END: เพิ่มฟังก์ชันใหม่ตรงนี้ !!] ---

// --- Dev helper: Set exact cash amount ---
window.devSetCashAmount = () => {
    const el = document.getElementById('devSetCashAmount');
    if (!el) return;
    const amount = parseFloat(el.value);
    if (isNaN(amount)) return;
    const old = state.cash;
    state.cash = amount;
    addLogEntry(`[DEV] กำหนดเงินสดจาก $${Math.floor(old).toLocaleString()} เป็น $${Math.floor(amount).toLocaleString()}`, 'success');
    updateUI();
};


window.devAddDays = () => {
    const days = parseInt(document.getElementById('devDaysAmount').value);
    if (!isNaN(days) && days > 0) {
        // ปิดปุ่ม Next วันไว้ชั่วคราวระหว่างการข้ามวันเพื่อลดการเรียก UI ซ้ำ
        nextDayBtn.disabled = true;
        for (let i = 0; i < days; i++) {
            nextDay();
        }
        nextDayBtn.disabled = false;
    }
};


// Start the game
init();