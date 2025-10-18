const BUSINESS_TYPES = {
// gameData.js -> ใน const BUSINESS_TYPES

'watchmaker': {
    name: 'บริษัทผลิตนาฬิกาหรู',
    description: 'วิจัยและพัฒนากลไกนาฬิกาที่ซับซ้อน ผลิตนาฬิกาข้อมือที่มีความประณีตและสร้างชื่อเสียงให้แบรนด์เป็นที่ยอมรับในระดับโลก',
    startCost: 300000000, // 300 ล้าน
    initialCash: 100000000,
    isProducer: true,
    employeeTypes: ['watchmaker', 'master_watchmaker', 'brand_manager', 'general_manager'],
    initialState: {
        prestige: 30, // ชื่อเสียงแบรนด์ (0-100)
        blueprints: [], // พิมพ์เขียวกลไกที่วิจัยแล้ว
        researching: null, // { complicationId, powerRemaining }
        productionLine: [] // { modelId, powerRemaining }
    }
},

'private_jet_charter': {
    name: 'บริษัทให้เช่าเครื่องบินเจ็ตส่วนตัว',
    description: 'ให้บริการเช่าเหมาลำเครื่องบินเจ็ตส่วนตัวแก่ลูกค้าระดับ VVIP สร้างรายได้จากสัญญาเช่าที่มีมูลค่าสูง',
    startCost: 150000000,
    initialCash: 50000000,
    isServiceBased: true,
    // --- [!! แก้ไขบรรทัดนี้ !!] ---
    employeeTypes: ['charter_pilot', 'flight_attendant_vip', 'charter_sales_exec', 'flight_manager', 'general_manager'],
    initialState: {
        fleet: [],
        activeContracts: [],
        availableContracts: []
    }
},

'waste_management': {
    name: 'บริษัทจัดการขยะและรีไซเคิล',
    description: 'บริหารจัดการการเก็บ, คัดแยก, และรีไซเคิลขยะ สร้างรายได้จากสัญญาเก็บขยะและขายวัตถุดิบรีไซเคิล',
    startCost: 80000000, // 80 ล้าน
    initialCash: 20000000,
    isProducer: true,
    employeeTypes: ['waste_collector', 'sorting_technician', 'recycling_manager', 'general_manager'],
    materials: [
        { id: 'unsorted_waste', name: 'ขยะที่ยังไม่คัดแยก', cogs: 0 } // ได้มาฟรีจากสัญญา
    ],
    products: [
        { id: 'recycled_plastic', name: 'พลาสติกรีไซเคิล', price: 80 },
        { id: 'scrap_metal', name: 'เศษเหล็ก', price: 120 }
    ],
    initialState: {
        collectionContracts: 0, // จำนวนสัญญา
        trucks: 0, // จำนวนรถเก็บขยะ
        recyclingCenterLevel: 0
    }
},

'sports_club': {
    name: 'สโมสรกีฬาอาชีพ',
    description: 'สร้างและบริหารจัดการสโมสรกีฬา เซ็นสัญญานักเตะ สร้างสนาม และแข่งขันในลีกเพื่อเกียรติยศและผลกำไร',
    startCost: 1500000000,
    initialCash: 200000000,
    isServiceBased: true,
    employeeTypes: ['scout', 'head_coach', 'physiotherapist', 'general_manager'],
    initialState: {
        roster: [], // { id, name, age, skill, morale, contractYears, salary, status }
        fanBase: 10000,
        stadiumLevel: 0,
        league: {
            division: 3, // เริ่มต้นที่ดิวิชั่น 3
            points: 0,
            wins: 0,
            draws: 0,
            losses: 0,
            matchesPlayed: 0,
            nextMatchIn: 7 // แข่งขันทุก 7 วัน
        },
        scoutedPlayers: [],
        trainingGroundsLevel: 1 // เพิ่มศูนย์ฝึกซ้อม
    }
},

'entertainment_conglomerate': {
    name: 'บริษัทสื่อบันเทิงครบวงจร',
    description: 'บริหารอาณาจักรสื่อและบันเทิงครบวงจร ประกอบด้วยสวนสนุก, สตูดิโอภาพยนตร์, และสื่อต่างๆ เพื่อสร้างรายได้จากทุกช่องทาง',
    startCost: 2000000000,
    initialCash: 800000000,
    isServiceBased: true,
    employeeTypes: ['park_attendant', 'imagineer', 'park_manager', 'general_manager'],
    initialState: {
        themePark: {
            attractions: [],
            expansions: [],
            ticketPrice: 50,
            operationalStatus: 'Closed', // << เพิ่มใหม่
            dailyVisitors: 0,            // << เพิ่มใหม่
            marketingBudget: 0           // << เพิ่มใหม่
        },
        subsidiaries: []
    }
},
'space_company': {
    name: 'บริษัทสำรวจอวกาศ',
    description: 'วิจัย, ผลิต, และปล่อยจรวดเพื่อทำภารกิจในอวกาศ เป็นสุดยอดธุรกิจที่ต้องใช้เงินทุนและเทคโนโลยีขั้นสูงสุด',
    startCost: 1000000000,
    initialCash: 500000000,
    isServiceBased: true,
    employeeTypes: ['aerospace_engineer', 'scientist_space', 'astronaut', 'head_of_research_space', 'mission_director', 'general_manager'],
    initialState: {
        reputation: 60,
        blueprints: [], // <<-- เพิ่ม: พิมพ์เขียวที่วิจัยสำเร็จแล้ว
        researching: null, // { partId, powerRemaining }
        manufacturing: [], // <<-- เพิ่ม: รายการที่กำลังผลิต
        partsInventory: {},
        missionControl: null // <<-- แก้ไข: เปลี่ยน activeMission เป็น missionControl
    }
},

        'data_center': {
            name: 'ศูนย์ข้อมูลและบริการคลาวด์',
            description: 'สร้างและบริหารจัดการศูนย์ข้อมูล ให้บริการเช่าพื้นที่เซิร์ฟเวอร์และประมวลผลบนคลาวด์แก่ลูกค้าธุรกิจ สร้างรายได้แบบต่อเนื่อง',
            startCost: 40000000, // 40 ล้าน
            initialCash: 15000000,
            isServiceBased: true,
            employeeTypes: ['network_engineer', 'sysadmin', 'cloud_architect', 'general_manager'],
            initialState: {
                serverRacks: 0, // จำนวนชั้นวางเซิร์ฟเวอร์
                offeredService: 'shared_hosting', // บริการเริ่มต้น
                powerGridLevel: 1, // ระดับโครงข่ายไฟฟ้า
                coolingSystemLevel: 1 // ระดับระบบหล่อเย็น
            }
        },

        'film_studio': {
            name: 'สตูดิโอผลิตภาพยนตร์',
            description: 'ลงทุนสร้างสรรค์ผลงานภาพยนตร์ออกสู่สายตาประชาชน สร้างรายได้มหาศาลจาก Box Office และสร้างอิทธิพลทางวัฒนธรรม',
            startCost: 80000000, // 80 ล้าน
            initialCash: 30000000,
            isServiceBased: true,
            employeeTypes: ['director', 'screenwriter', 'film_crew', 'film_marketing_specialist', 'general_manager'], // <<-- แก้ไขบรรทัดนี้
            initialState: {
                reputation: 50, // ชื่อเสียงสตูดิโอ
                activeProject: null, // { projectId, powerRemaining }
                releasingFilm: null, // { projectId, quality, daysInTheaters, totalBoxOffice }
                postProduction: null,
                filmLibrary: [] // { name, totalBoxOffice }
            }
        },

        'fashion_house': {
            name: 'แบรนด์แฟชั่น',
            description: 'ออกแบบและผลิตคอลเลคชั่นเสื้อผ้าและเครื่องประดับ สร้างชื่อเสียงให้แบรนด์เพื่อเป็นผู้นำในโลกแฟชั่น',
            startCost: 5000000,
            initialCash: 1500000,
            isProducer: true,
            employeeTypes: ['fashion_designer', 'pattern_maker', 'brand_manager', 'general_manager'],
            initialState: {
                reputation: 40, // ชื่อเสียงเริ่มต้น (0-100)
                activeCollection: null, // { collectionId, powerRemaining }
                inventory: {} // { collectionId: units_in_stock }
            }
        },

        'real_estate_dev': {
            name: 'บริษัทพัฒนาอสังหาริมทรัพย์',
            description: 'ซื้อที่ดินเปล่าเพื่อพัฒนาเป็นโครงการขนาดใหญ่ เช่น หมู่บ้านจัดสรร หรืออาคารสำนักงาน แล้วขายทำกำไรมหาศาล',
            startCost: 30000000, // 30 ล้าน
            initialCash: 10000000,
            isServiceBased: true,
            employeeTypes: ['architect', 'civil_engineer', 'real_estate_marketer', 'general_manager'],
            initialState: {
                landBank: [], // { id, type, purchasePrice }
                activeProject: null // { projectId, landId, powerRemaining }
            }
        },

        'security_firm': {
            name: 'บริษัทรักษาความปลอดภัย',
            description: 'ให้บริการรักษาความปลอดภัยครบวงจร ตั้งแต่การอารักขาสถานที่ไปจนถึงการป้องกันภัยคุกคามทางไซเบอร์',
            startCost: 8000000,
            initialCash: 400000,
            isServiceBased: true,
            employeeTypes: ['security_guard', 'cybersecurity_specialist', 'security_manager', 'general_manager'],
            initialState: {
                equipment: [], // list of equipment IDs purchased
                activeContracts: [], // { contractId, powerRemaining, daysRemaining }
                availableContracts: []
            }
        },

        'brewery': {
            name: 'โรงเบียร์และโรงกลั่น',
            description: 'ผลิตเครื่องดื่มแอลกอฮอล์หลากหลายชนิด ตั้งแต่เบียร์ที่ผลิตเร็วขายเร็ว ไปจนถึงวิสกี้ที่ต้องใช้เวลาหมักบ่มเพื่อเพิ่มมูลค่า',
            startCost: 4000000,
            initialCash: 1000000,
            isProducer: true,
            employeeTypes: ['farmer', 'brewer', 'master_distiller', 'general_manager'],
            materials: [
                { id: 'barley', name: 'ข้าวบาร์เลย์', cogs: 10 }
            ],
            products: [
                { id: 'bottled_beer', name: 'เบียร์บรรจุขวด', price: 150 },
                { id: 'aged_whiskey', name: 'วิสกี้หมักบ่ม', price: 800 } // ราคาตั้งต้น
            ],
            initialState: {
                farms: 0, // จำนวนฟาร์มข้าวบาร์เลย์
                brewhouse: null, // { beverageId, daysRemaining }
                barrels: [] // { id, type, content: { beverageId, units, daysAged, value } }
            }
        },
        'venture_capital': {
            name: 'บริษัทร่วมลงทุน (Venture Capital)',
            description: 'ระดมทุนเพื่อลงทุนในบริษัท Startup ที่มีศักยภาพการเติบโตสูง สร้างผลตอบแทนมหาศาลจากการ Exit หรือนำบริษัทเข้าตลาดหลักทรัพย์ (IPO)',
            startCost: 20000000, // 20 ล้าน
            initialCash: 10000000,
            isFinancial: true,
            employeeTypes: ['vc_analyst', 'vc_associate', 'vc_partner', 'general_manager'],
            initialState: {
                portfolio: [], // { id, name, industry, valuation, ownership, daysInvested, status }
                dealFlow: []   // ดีลที่น่าสนใจที่สุ่มขึ้นมา
            }
        },

        'entertainment_group': {
            name: 'กลุ่มธุรกิจบันเทิงและสื่อ',
            description: 'บริหารอาณาจักรสื่อครบวงจร ประกอบด้วยค่ายเพลง, สถานีโทรทัศน์, และบริษัทสื่อ เพื่อสร้างรายได้และอิทธิพลในวงการบันเทิง',
            startCost: 50000000, // 50 ล้าน
            initialCash: 15000000,
            isServiceBased: true,
            employeeTypes: ['a&r_scout', 'music_producer', 'talent_manager', 'general_manager'],
            initialState: {
                subsidiaries: [], // { type: 'media_company' | 'tv_station', businessId: 123 }
                artists: [] // { id, name, type, popularity, isTraining, trainTimeRemaining }
            }
        },
        'supermarket_chain': {
            name: 'เครือข่ายซูเปอร์มาร์เก็ต',
            description: 'บริหารจัดการร้านซูเปอร์มาร์เก็ตหลายสาขา จัดซื้อสินค้าหลากหลายประเภทเพื่อมาวางจำหน่าย สร้างรายได้จากการค้าปลีกสู่ผู้บริโภคโดยตรง',
            startCost: 250000000,
            initialCash: 500000,
            isProducer: true, // จัดเป็น Producer เพราะมีการจัดการ Inventory
            employeeTypes: ['cashier', 'stocker', 'store_manager', 'general_manager'],
            // สินค้าที่สามารถสั่งซื้อมาขายได้
            products: [
                { id: 'fresh_food', name: 'สินค้าอุปโภคบริโภค', cogs: 8, price: 15 },
                { id: 'household_goods', name: 'ของใช้ในบ้าน', cogs: 20, price: 35 },
                // ในอนาคตสามารถเพิ่มยาจากบริษัทยาเข้ามาได้
                // { id: 'otc_drug', name: 'ยาสามัญประจำบ้าน', cogs: 50, price: 95 }
            ],
            initialState: {
                stores: [] // { id, size ('small', 'medium', 'large'), location }
            }
        },

        'hotel_chain': {
            name: 'เครือโรงแรม',
            description: 'สร้างและบริหารจัดการโรงแรมหลายแห่งเพื่อรองรับนักท่องเที่ยวและนักธุรกิจ รายได้หลักมาจากค่าห้องพัก ซึ่งผันผวนตามฤดูกาลและสภาวะเศรษฐกิจ',
            startCost: 300000000,
            initialCash: 1000000,
            isServiceBased: true,
            employeeTypes: ['receptionist', 'housekeeping', 'hotel_manager', 'general_manager'],
            initialState: {
                properties: [] // { id, type, roomPriceTier }
            }
        },

        'mining': {
            name: 'เหมืองแร่และโรงถลุง',
            description: 'สำรวจหาแหล่งแร่, สกัดทรัพยากรดิบ, และนำมาถลุงในโรงงานเพื่อแปรรูปเป็นโลหะมูลค่าสูงสำหรับภาคอุตสาหกรรม',
            startCost: 7500000,
            initialCash: 2000000,
            isProducer: true, // เป็นธุรกิจประเภทผู้ผลิต
            employeeTypes: ['geologist', 'mining_engineer', 'miner', 'smelter_operator', 'general_manager'],
            // วัตถุดิบ (สกัดได้)
            materials: [
                { id: 'iron_ore', name: 'แร่เหล็ก', cogs: 0 }, // cogs: 0 เพราะสกัดเอง
                { id: 'coal', name: 'ถ่านหิน', cogs: 0 }
            ],
            // สินค้าที่ผลิตได้
            products: [
                { id: 'iron_ingot', name: 'เหล็กแท่ง', price: 150, materialCost: { iron_ore: 2, coal: 1 } },
                { id: 'steel_beam', name: 'เหล็กกล้า', price: 400, materialCost: { iron_ingot: 2 } } // ผลิตจากเหล็กแท่งอีกที
            ],
            initialState: {
                sites: [], // { id, type, richness, depletion }
                smelterLevel: 0
            }
        },

        'consulting_firm': {
            name: 'บริษัทที่ปรึกษา',
            description: 'รับโปรเจกต์ให้คำปรึกษาทางธุรกิจ ใช้ความสามารถของทีมในการวิเคราะห์และวางกลยุทธ์เพื่อสร้างรายได้ก้อนโต',
            startCost: 50000000,
            initialCash: 150000,
            isServiceBased: true,
            employeeTypes: ['junior_consultant', 'senior_consultant', 'project_manager_consulting', 'general_manager'],
            initialState: {
                activeProject: null, // { projectId, powerRemaining }
                availableProjects: []
            }
        },

        'logistics': {
            name: 'บริษัทโลจิสติกส์',
            description: 'บริหารจัดการยานพาหนะและศูนย์กระจายสินค้าเพื่อรับสัญญาขนส่ง สร้างรายได้จากการเคลื่อนย้ายสินค้าให้ธุรกิจอื่น',
            startCost: 2500000,
            initialCash: 250000,
            isServiceBased: true,
            employeeTypes: ['driver', 'dispatcher', 'logistics_manager', 'general_manager'],
            initialState: {
                fleet: [], // { id, type, condition }
                contracts: [], // { id, name, cargoSize, revenue, daysRemaining }
                hubLevel: 0, // เริ่มต้นยังไม่มีศูนย์กระจายสินค้า
                availableContracts: [] // สัญญาที่สุ่มขึ้นมาให้เลือก
            }
        },

        'pharmaceutical': {
            name: 'บริษัทยา',
            description: 'ลงทุนวิจัยและพัฒนายาชนิดใหม่ ผ่านขั้นตอนการทดลองทางคลินิกที่เข้มงวดเพื่อนำออกสู่ตลาด สร้างรายได้มหาศาลภายใต้สิทธิบัตร',
            startCost: 10000000,
            initialCash: 3000000,
            isServiceBased: true,
            employeeTypes: ['research_scientist', 'lab_technician', 'pharma_sales_rep', 'head_of_research', 'general_manager'],
            initialState: {
                researching: null, // { drugId, timeRemaining }
                inTrial: null,     // { drugId, daysRemaining }
                patentedDrugs: []  // { drugId, daysLeft, marketingBudget }
            }
        },

    'university': {
        name: 'มหาวิทยาลัย',
        description: 'บริหารสถาบันอุดมศึกษาโดยการเปิดคณะและหลักสูตรต่างๆ เพื่อสร้างชื่อเสียงและดึงดูดนักศึกษา ค่าเล่าเรียนคือรายได้หลัก',
        startCost: 120000000,
        initialCash: 5000000,
        isServiceBased: true,
        employeeTypes: ['professor', 'dean'],
        initialState: {
            students: 100,
            reputation: 70,
            faculties: [], // เก็บ id ของคณะที่เปิดแล้ว
            offered_courses: [], // เก็บ id ของหลักสูตรที่เปิดสอน
        }
    },

    // วางต่อจาก Object ของ 'factory' หรือธุรกิจอื่นๆ ใน BUSINESS_TYPES
    'construction_firm': {
    name: 'บริษัทรับเหมาก่อสร้าง',
    description: 'รับงานสร้างอสังหาริมทรัพย์ประเภทต่างๆ ตั้งแต่คอนโดไปจนถึงบ้านเดี่ยว ยิ่งมีวิศวกรและคนงานมาก ยิ่งสร้างได้เร็วขึ้น',
    startCost: 12000000,
    initialCash: 500000,
    isConstruction: true,
    
    // รายชื่อพนักงานทั้งหมดที่สามารถจ้างได้
    employeeTypes: ['engineer', 'factory_worker', 'project_manager', 'construction_sales_agent', 'general_manager'],
    
    // 'products' ในที่นี้คือโครงการที่สามารถสร้างได้
    products: [
        { 
            id: 'build_condo', 
            name: 'โครงการคอนโด', 
            constructionCost: 40000, 
            constructionTime: 200, // ค่าพลังงานที่ต้องใช้ในการสร้างจนเสร็จ
            // output คือผลลัพธ์ที่จะถูกสร้างเป็นสินทรัพย์ของบริษัท
            output: { name: 'คอนโดใหม่', basePrice: 75000, rentFactor: 0.005, volatility: 0.0005 }
        },
        { 
            id: 'build_townhouse', 
            name: 'โครงการทาวน์เฮาส์', 
            constructionCost: 100000, 
            constructionTime: 450,
            output: { name: 'ทาวน์เฮาส์ใหม่', basePrice: 180000, rentFactor: 0.005, volatility: 0.0004 }
        },
        { 
            id: 'build_house', 
            name: 'โครงการบ้านเดี่ยว', 
            constructionCost: 2000000, 
            constructionTime: 1200,
            output: { name: 'บ้านเดี่ยวหลังใหม่', basePrice: 3500000, rentFactor: 0.0048, volatility: 0.0003 }
        }
    ]
},

    'game_dev_studio': {
    name: 'บริษัทพัฒนาเกม',
    description: 'สร้างทีมพัฒนาเพื่อสร้างเกมออกขายสู่ตลาด คุณภาพของเกมคือตัวตัดสินความสำเร็จ!',
    startCost: 2000000,
    initialCash: 350000,
    isProducer: true,
    employeeTypes: ['programmer', 'artist', 'game_designer', 'salesperson', 'general_manager', 'project_manager'],
    products: [
        { id: 'mobile_game', name: 'เกมมือถือ Casual', devCost: 15000, devTime: 1000, baseMarketValue: 50000 },
        { id: 'indie_game', name: 'เกมอินดี้ PC', devCost: 50000, devTime: 3000, baseMarketValue: 200000 },
        { id: 'aaa_game', name: 'เกมฟอร์มยักษ์ AAA', devCost: 500000, devTime: 10000, baseMarketValue: 1500000 }
    ],
    // --- [!! เพิ่มส่วนนี้เข้าไปใหม่ !!] ---
    upgrades: {
        'engine_v1': {
            name: 'สร้าง Game Engine ของตัวเอง V1',
            description: 'เพิ่มคุณภาพพื้นฐานให้กับเกมทุกประเภทที่ผลิต +10 คะแนน',
            cost: 250000,
            effects: { qualityBonus: 10 }
        },
        'marketing_dept': {
            name: 'จัดตั้งแผนกการตลาด',
            description: 'เพิ่มประสิทธิภาพของฝ่ายขาย (นักการตลาด) ในการโปรโมทเกม 25%',
            cost: 180000,
            effects: { marketingBoost: 0.25 }
        },
        'qa_team': {
            name: 'จัดตั้งทีมทดสอบเกม (QA)',
            description: 'ลดโอกาสที่เกมจะออกมามีบั๊ก เพิ่มคุณภาพขั้นต่ำของเกมให้ไม่ต่ำกว่า 20 คะแนน',
            cost: 120000,
            effects: { qualityFloor: 20 }
        }
    },
    initialState: {
        developing: [],      // เกมที่กำลังพัฒนา [{ projectId, devTimeRemaining }]
        releasing: [],       // เกมที่กำลังวางขาย [{ projectId, quality, daysOnMarket }]
        backCatalog: [],     // เกมเก่าที่ขายไปแล้ว
        upgrades: []         // อัปเกรดที่ซื้อแล้ว
    }
},
    // --- สิ้นสุดส่วนที่เพิ่ม ---

    'retail': {
        name: 'ร้านค้าปลีก',
        description: 'ธุรกิจพื้นฐาน ซื้อสินค้ามาในราคาถูกและขายในราคาสูง กำไรขึ้นอยู่กับความสามารถของพนักงานขาย',
        startCost: 6500000,
        initialCash: 100000,
        employeeTypes: ['cashier', 'purchasing_manager'],
        products: [
            { id: 'item_generic', name: 'สินค้าทั่วไป', cogs: 5, price: 10 },
            { id: 'item_luxury', name: 'สินค้าแบรนด์เนม', cogs: 50, price: 100 }
        ]
    },
   
        'bank': {
            name: 'ธนาคาร',
            description: 'ระดมเงินฝากจากมหาชนเพื่อนำไปปล่อยสินเชื่อและลงทุนในสินทรัพย์ต่างๆ...',
            startCost: 30000000,
            initialCash: 2500000,
            isFinancial: true, 
            canTakeDeposits: true, 
            employeeTypes: ['bank_teller', 'loan_officer', 'investment_manager', 'general_manager'],
            upgrades: [],
            // --- [!! แก้ไข initialState ทั้งหมด !!] ---
            initialState: {
                loanPolicy: 'balanced',
                investmentStrategy: 'balanced',
                depositRate: 0.01, // เริ่มต้นที่ 1.0%
                insurancePolicyId: null
            },
            availableProducts: {
                'credit_card': {
                    name: 'ธุรกิจบัตรเครดิต',
                    description: 'สร้างรายได้จากค่าธรรมเนียมรายวัน แต่มีความเสี่ยงหนี้เสียจากการใช้จ่ายของลูกค้า',
                    launchCost: 750000,
                    // --- [!! เพิ่มส่วนนี้ที่ขาดไป !!] ---
                    initialState: {
                        isActive: false,
                        cardholders: 0 // เริ่มต้นจำนวนผู้ถือบัตรเป็น 0
                    }
                    // --- [!! สิ้นสุดส่วนที่เพิ่ม !!] ---
                },
                'wealth_management': {
                    name: 'บริการบริหารความมั่งคั่ง (Wealth Management)',
                    description: 'บริหารพอร์ตการลงทุนให้แก่ลูกค้ารายใหญ่ สร้างรายได้จากค่าธรรมเนียมการบริหาร (Management Fee) จากสินทรัพย์ภายใต้การจัดการ (AUM)',
                    launchCost: 2500000,
                    initialState: {
                        isActive: false,
                        clients: 0, // จำนวนลูกค้า
                        aum: 0 // Assets Under Management (สินทรัพย์ภายใต้การจัดการ)
                    }
                },
                'bancassurance': {
                    name: 'ธุรกิจประกันชีวิต (Bancassurance)',
                    description: 'ขายผลิตภัณฑ์ประกันชีวิตผ่านช่องทางของธนาคาร สร้างรายได้จากเบี้ยประกัน แต่ก็มีค่าใช้จ่ายในการจ่ายค่าสินไหมทดแทน',
                    launchCost: 1500000,
                    initialState: {
                        isActive: false,
                        activePolicies: 0 // จำนวนกรมธรรม์ที่ยังคุ้มครอง
                    }
                },
                'auto_loan': {
                    name: 'ธุรกิจสินเชื่อเช่าซื้อรถยนต์',
                    description: 'ปล่อยสินเชื่อสำหรับซื้อรถยนต์ สร้างรายได้จากส่วนต่างดอกเบี้ย (Interest Spread) มีความเสี่ยงหนี้เสียสูงกว่าสินเชื่อบ้าน',
                    launchCost: 1000000,
                    initialState: {
                        isActive: false,
                        loanVolume: 0 // ยอดสินเชื่อคงค้างทั้งหมด
                    }
                },
                'mortgage': {
                    name: 'ธุรกิจสินเชื่อที่อยู่อาศัย',
                    description: 'ปล่อยสินเชื่อระยะยาวสำหรับซื้อบ้านและคอนโด เป็นธุรกิจหลักที่สร้างรายได้มั่นคงและมีความเสี่ยงหนี้เสียต่ำ',
                    launchCost: 5000000,
                    initialState: {
                        isActive: false,
                        mortgagePortfolioValue: 0 // มูลค่าพอร์ตสินเชื่อบ้านทั้งหมด
                    }
                }
            }
        },
    

    // ใน gameData.js (ส่วน BUSINESS_TYPES)

    'restaurant': {
        name: 'ร้านอาหาร',
        description: 'คล้ายร้านค้าปลีก แต่เน้นที่การบริการลูกค้า และต้องปรุงอาหารก่อนขาย', // เปลี่ยนคำอธิบาย
        startCost: 750000,
        initialCash: 100000,
        isProducer: true, // กำหนดเป็นผู้ผลิต
        employeeTypes: ['waiter', 'chef', 'purchasing_manager'],
        // >> [เพิ่มใหม่] วัตถุดิบ <<
        materials: [ 
            { id: 'raw_food', name: 'วัตถุดิบอาหาร', cogs: 5 }
        ],
        // >> [แก้ไข] สินค้า (ต้องใช้ Chef Power ในการ "ผลิต" จากวัตถุดิบ) <<
        products: [ 
            { id: 'food_appetizer', name: 'อาหารเรียกน้ำย่อย', price: 50, materialCost: 2 }, // ใช้ 2 วัตถุดิบในการทำ
            { id: 'food_main', name: 'อาหารจานหลัก', price: 100, materialCost: 5 } // ใช้ 5 วัตถุดิบในการทำ
        ]
    },
    'tech_startup': {
        name: 'บริษัทเทคโนโลยี',
        description: 'ธุรกิจแบบผู้ผลิต ต้องจ้างวิศกรเพื่อผลิตสินค้าไฮเทค จากนั้นจึงจ้างพนักงานขายเพื่อขายสินค้าที่ผลิตได้',
        startCost: 9500000,
        initialCash: 250000,
        isProducer: true, 
        employeeTypes: ['engineer', 'salesperson', 'general_manager'],
        products: [
            { id: 'tech_gadget', name: 'Gadget ไฮเทค', productionCost: 100, price: 250 }
        ]
    },
    'financial_firm': {
        name: 'บริษัทหลักทรัพย์',
        description: 'สร้างรายได้จากค่าธรรมเนียมการจัดการ, ค่านายหน้าซื้อขาย, และกำไรจากการลงทุนในตลาดทุน',
        startCost: 50000000,
        initialCash: 1500000,
        isFinancial: true,
        employeeTypes: ['trader', 'financial_advisor', 'general_manager']
    },
    'real_estate_firm': {
        name: 'บริษัทอสังหาริมทรัพย์',
        description: 'สร้างรายได้จากการซื้ออสังหาริมทรัพย์เพื่อปล่อยเช่า หรือขายทำกำไรเมื่อราคาปรับตัวสูงขึ้น',
        startCost: 10000000,
        initialCash: 1000000,
        isRealEstateFirm: true,
        employeeTypes: ['real_estate_agent_employee', 'property_manager', 'general_manager']
    },
    'insurance_company': {
        name: 'บริษัทประกันภัย',
        description: 'รับเบี้ยประกันเป็นรายได้หลัก และนำเงินไปลงทุนต่อ แต่มีความเสี่ยงจากการจ่ายค่าสินไหมทดแทน',
        startCost: 12000000,
        initialCash: 700000,
        isInsurance: true,
        employeeTypes: ['actuary', 'claims_adjuster', 'insurance_salesperson', 'trader', 'general_manager'],
        initialState: {
            policies: [], // { id, value, premium, daysActive }
            marketPenetration: 0, // 0-1
            totalInsuredValue: 0
        }
    },

    // gameData.js -> ใน const BUSINESS_TYPES
        'airline': {
            name: 'สายการบิน',
            description: 'ธุรกิจที่มีการแข่งขันและต้นทุนสูง บริหารจัดการฝูงบินและเส้นทางเพื่อสร้างกำไรจากฟากฟ้า',
            startCost: 50000000,
            initialCash: 10000000,
            isServiceBased: true,
            employeeTypes: ['pilot_employee', 'cabin_crew', 'ground_staff', 'aircraft_mechanic', 'airline_marketer', 'general_manager'],
            // state เริ่มต้นของธุรกิจ
            initialState: {
                aircraft: [], // { id: Date.now(), type: 'short_haul', condition: 100 }
                routes: []    // { id: Date.now(), routeId: 'bkk_cnx', aircraftId: 123, ticketPrice: 2000 }
            }
          },
    // ใน const BUSINESS_TYPES

    // gameData.js -> ใน const BUSINESS_TYPES

    'media_company': {
        name: 'บริษัทสื่อ',
        description: 'สร้างคอนเทนต์ (บทความ, วิดีโอ) เพื่อเพิ่มจำนวนผู้ติดตาม (Reach) ซึ่งจะแปรเปลี่ยนเป็นรายได้จากค่าโฆษณา คุณภาพและชื่อเสียงของสื่อคือหัวใจสำคัญ',
        startCost: 2300000,
        initialCash: 100000,
        isServiceBased: true, // เป็นธุรกิจบริการ
        // พนักงานที่สามารถจ้างได้
        employeeTypes: ['journalist', 'editor', 'marketer_media', 'sales_media', 'general_manager'],
        // state เริ่มต้นของธุรกิจ
        initialState: {
            reach: 1000,      // ผู้ติดตามเริ่มต้น
            reputation: 50,   // ชื่อเสียงเริ่มต้น (0-100)
        }
    },

    'law_firm': {
        name: 'สำนักงานกฎหมาย',
        description: 'รับว่าความคดีต่างๆ และให้คำปรึกษาทางกฎหมาย',
        startCost: 5430000,
        initialCash: 40000,
        isServiceBased: true, // ใช้ตัวแปรนี้แทน serviceBased
        employeeTypes: ['paralegal', 'lawyer', 'general_manager'],
        caseTypes: [
            { id: 'legal_advice', name: 'ให้คำปรึกษากฎหมายทั่วไป', baseRevenue: 200, risk: 0.05, duration: 2, skillReq: { lawyer: 1 } },
            { id: 'small_claims', name: 'คดีแพ่งเล็กน้อย', baseRevenue: 500, risk: 0.1, duration: 15, skillReq: { lawyer: 1, paralegal: 1 } },
            { id: 'contract_drafting', name: 'ร่างสัญญา', baseRevenue: 750, risk: 0.05, duration: 7, skillReq: { lawyer: 2, writing: 3 } },
            { id: 'debt_collection', name: 'เรียกเก็บหนี้', baseRevenue: 1000, risk: 0.2, duration: 20, skillReq: { lawyer: 2, negotiation: 5 } },
            { id: 'trademark_registration', name: 'จดทะเบียนเครื่องหมายการค้า', baseRevenue: 1200, risk: 0.1, duration: 10, skillReq: { lawyer: 3, research: 5 } },
            { id: 'divorce', name: 'คดีหย่าร้าง', baseRevenue: 2500, risk: 0.2, duration: 30, skillReq: { lawyer: 2, negotiation: 5 } },
            { id: 'real_estate_dispute', name: 'คดีพิพาทอสังหาริมทรัพย์', baseRevenue: 4000, risk: 0.25, duration: 45, skillReq: { lawyer: 4, research: 8, negotiation: 8 } },
            { id: 'labor_dispute', name: 'คดีแรงงาน', baseRevenue: 3500, risk: 0.25, duration: 40, skillReq: { lawyer: 4, leadership: 5 } },
            { id: 'criminal_defense_minor', name: 'คดีอาญา (เล็กน้อย)', baseRevenue: 5000, risk: 0.3, duration: 50, skillReq: { lawyer: 5, charisma: 10 } },
            { id: 'personal_injury', name: 'คดีบาดเจ็บส่วนบุคคล', baseRevenue: 7500, risk: 0.35, duration: 60, skillReq: { lawyer: 6, negotiation: 12 } },
            { id: 'corporate_merger_acquisition', name: 'การควบรวมกิจการ', baseRevenue: 25000, risk: 0.15, duration: 90, skillReq: { lawyer: 8, finance: 15, research: 20 } },
            { id: 'intellectual_property_litigation', name: 'คดีทรัพย์สินทางปัญญา', baseRevenue: 30000, risk: 0.4, duration: 100, skillReq: { lawyer: 8, research: 25, logic: 15 } },
            { id: 'bankruptcy_filing', name: 'คดียื่นล้มละลาย', baseRevenue: 15000, risk: 0.2, duration: 70, skillReq: { lawyer: 7, finance: 10, negotiation: 10 } },
            { id: 'tax_dispute', name: 'คดีพิพาททางภาษี', baseRevenue: 18000, risk: 0.3, duration: 80, skillReq: { lawyer: 7, finance: 15, logic: 15 } },
            { id: 'major_fraud_defense', name: 'คดีฉ้อโกง (ระดับสูง)', baseRevenue: 50000, risk: 0.5, duration: 150, skillReq: { lawyer: 10, logic: 20, charisma: 20 } },
            { id: 'environmental_lawsuit', name: 'คดีสิ่งแวดล้อม', baseRevenue: 45000, risk: 0.45, duration: 140, skillReq: { lawyer: 10, science: 25, research: 25 } },
            { id: 'corporate_lawsuit', name: 'คดีองค์กรขนาดใหญ่', baseRevenue: 60000, risk: 0.4, duration: 120, skillReq: { lawyer: 12, negotiation: 20, research: 20 } },
            { id: 'securities_litigation', name: 'คดีหลักทรัพย์', baseRevenue: 80000, risk: 0.55, duration: 180, skillReq: { lawyer: 15, finance: 30, logic: 30 } },
            { id: 'high_profile_criminal_defense', name: 'คดีอาญา (ระดับสูง)', baseRevenue: 100000, risk: 0.6, duration: 200, skillReq: { lawyer: 18, charisma: 35, leadership: 30 } },
            { id: 'class_action_lawsuit', name: 'คดีฟ้องร้องแบบกลุ่ม', baseRevenue: 250000, risk: 0.7, duration: 300, skillReq: { lawyer: 20, leadership: 40, negotiation: 40 } }
        ]
    },
    // gameData.js
        'hospital': {
            name: 'โรงพยาบาล',
            description: 'ธุรกิจบริการทางการแพทย์ที่มีค่าใช้จ่ายสูง แต่ก็สร้างรายได้อย่างมหาศาลจากผู้ป่วย',
            startCost: 50000000,
            initialCash: 200000,
            isServiceBased: true, // <-- แก้ไขให้ถูกต้อง
            employeeTypes: ['nurse', 'doctor', 'general_manager'],
            upgrades: [],
        },
    'factory': {
        name: 'โรงงานอุตสาหกรรม',
        description: 'ธุรกิจผู้ผลิตขั้นสูง ต้องซื้อวัตถุดิบมาแปรรูปเป็นสินค้าสำเร็จรูป แล้วจึงนำไปขาย',
        startCost: 3000000,
        initialCash: 500000,
        isProducer: true,
        employeeTypes: ['factory_worker', 'salesperson', 'purchasing_manager'],
        materials: [
            { id: 'raw_material', name: 'วัตถุดิบ', cogs: 20 }
        ],
        products: [
            { id: 'finished_good', name: 'สินค้าสำเร็จรูป', price: 150, materialCost: 2 } 
        ]
    },
    // gameData.js -> ใน const BUSINESS_TYPES

    'tv_station': {
        name: 'สถานีโทรทัศน์',
        description: 'ผลิตรายการโทรทัศน์และจัดผังรายการเพื่อเพิ่มจำนวนผู้ชม (Viewership) ซึ่งจะแปรเปลี่ยนเป็นรายได้จากค่าโฆษณา ยิ่งรายการมีคุณภาพและออกอากาศในช่วง Prime Time ยิ่งมีผู้ชมมาก',
        startCost: 15000000,
        initialCash: 300000,
        isServiceBased: true,
        employeeTypes: ['journalist', 'producer', 'scriptwriter', 'ad_sales_tv', 'general_manager'],
        initialState: {
            viewership: 5000,      // ผู้ชมเริ่มต้น
            reputation: 50,       // ชื่อเสียงเริ่มต้น (0-100)
            programs: [],         // รายการที่ผลิตเสร็จแล้ว { id, name, quality }
            schedule: {           // ผังรายการ
                off_peak: null,   // id ของรายการ
                prime_time: null
            },
            activeProduction: null // โปรเจกต์ที่กำลังผลิต { programId, timeRemaining }
        }
    },
};