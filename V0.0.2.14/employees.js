const EDUCATION = {
    // --- Bachelor's Degrees (ปริญญาตรี) ---
    'ba_science': { name: 'ป.ตรี (วิทยาศาสตร์)', cost: 65000, duration: 365, grants: 'Bachelors', skillGains: { science: 5, research: 3, logic: 2 } },
    'ba_it': { name: 'ป.ตรี (IT)', cost: 70000, duration: 365, grants: 'Bachelors', skillGains: { programming: 5, logic: 3, research: 2 } },
    'ba_fisheries': { name: 'ป.ตรี (ประมง)', cost: 55000, duration: 365, grants: 'Bachelors', skillGains: { science: 4, research: 2 } },
    'ba_forestry': { name: 'ป.ตรี (วนศาสตร์)', cost: 55000, duration: 365, grants: 'Bachelors', skillGains: { science: 4, mechanics: 2 } },
    'ba_agriculture': { name: 'ป.ตรี (เกษตรศาสตร์)', cost: 60000, duration: 365, grants: 'Bachelors', skillGains: { science: 3, finance: 2 } },
    'ba_architecture': { name: 'ป.ตรี (สถาปัตยกรรมศาสตร์)', cost: 80000, duration: 365, grants: 'Bachelors', skillGains: { art: 5, logic: 3, creativity: 2 } },
    'ba_decorative_arts': { name: 'ป.ตรี (มัณฑนศิลป์)', cost: 68000, duration: 365, grants: 'Bachelors', skillGains: { art: 6, creativity: 4 } },
    'ba_fine_arts': { name: 'ป.ตรี (ศิลปกรรมศาสตร์)', cost: 65000, duration: 365, grants: 'Bachelors', skillGains: { art: 7, creativity: 3 } },
    'ba_engineering': { name: 'ป.ตรี (วิศวกรรมศาสตร์)', cost: 75000, duration: 365, grants: 'Bachelors', skillGains: { mechanics: 5, logic: 3, programming: 2 } },
    'ba_law': { name: 'ป.ตรี (นิติศาสตร์)', cost: 60000, duration: 365, grants: 'Bachelors', skillGains: { negotiation: 5, research: 3, logic: 2 } },
    'ba_pol_sci': { name: 'ป.ตรี (รัฐศาสตร์)', cost: 58000, duration: 365, grants: 'Bachelors', skillGains: { leadership: 4, negotiation: 3, charisma: 3 } },
    'ba_economics': { name: 'ป.ตรี (เศรษฐศาสตร์)', cost: 62000, duration: 365, grants: 'Bachelors', skillGains: { finance: 5, logic: 3, research: 2 } },
    'ba_comm_arts': { name: 'ป.ตรี (นิเทศศาสตร์)', cost: 63000, duration: 365, grants: 'Bachelors', skillGains: { marketing: 4, writing: 3, charisma: 3 } },
    'ba_arts': { name: 'ป.ตรี (อักษรศาสตร์/ศิลปศาสตร์)', cost: 55000, duration: 365, grants: 'Bachelors', skillGains: { writing: 5, research: 3, charisma: 2 } },
    'ba_business': { name: 'ป.ตรี (บริหารธุรกิจ)', cost: 72000, duration: 365, grants: 'Bachelors', skillGains: { finance: 3, marketing: 3, leadership: 2 } },
    'ba_logistics': { name: 'ป.ตรี (โลจิสติกส์)', cost: 68000, duration: 365, grants: 'Bachelors', skillGains: { logic: 4, finance: 3, negotiation: 3 } },
    'ba_education': { name: 'ป.ตรี (ครุศาสตร์)', cost: 50000, duration: 365, grants: 'Bachelors', skillGains: { charisma: 5, leadership: 3, writing: 2 } },
    'ba_sports_sci': { name: 'ป.ตรี (วิทยาศาสตร์การกีฬา)', cost: 66000, duration: 365, grants: 'Bachelors', skillGains: { science: 4, charisma: 2 } },
    'bachelors_aviation': { name: 'ป.ตรี (การบิน)', cost: 120000, duration: 365, grants: 'Bachelors', skillGains: { mechanics: 5, logic: 5 } },
    //'bachelors_aviation': { name: 'ป.ตรี (การบิน)', cost: 120000, duration: 365, grants: 'Bachelors', skillGains: { mechanics: 5, logic: 5 } },
    'ba_medicine': {
        name: 'แพทยศาสตรบัณฑิต (ป.ตรี)',
        cost: 3000000,
        duration: 2190, // Represents a 6-year program
        grants: 'Bachelors',
        skillGains: { science: 25, research: 15, logic: 20 }
    },
    'ba_agriculture': { name: 'ป.ตรี (เกษตรศาสตร์)', cost: 60000, duration: 365, grants: 'Bachelors', skillGains: { science: 4, finance: 2 } },
    'ba_comm_arts': { name: 'ป.ตรี (นิเทศศาสตร์)', cost: 63000, duration: 365, grants: 'Bachelors', skillGains: { marketing: 4, writing: 3, charisma: 3 } },
    'ba_fine_arts': { name: 'ป.ตรี (ศิลปกรรมศาสตร์)', cost: 65000, duration: 365, grants: 'Bachelors', skillGains: { art: 7, creativity: 3 } },
    'ba_education': { name: 'ป.ตรี (ครุศาสตร์)', cost: 50000, duration: 365, grants: 'Bachelors', skillGains: { charisma: 5, leadership: 3, writing: 2 } },
    'ba_architecture': { name: 'ป.ตรี (สถาปัตยกรรมศาสตร์)', cost: 80000, duration: 365, grants: 'Bachelors', skillGains: { art: 5, logic: 3, creativity: 2 } },
    'ba_pol_sci_faculty': { name: 'ป.ตรี (รัฐศาสตร์)', cost: 58000, duration: 365, grants: 'Bachelors', skillGains: { leadership: 4, negotiation: 3, charisma: 3 } },
    'ba_ict': { name: 'ป.ตรี (ICT)', cost: 72000, duration: 365, grants: 'Bachelors', skillGains: { programming: 5, marketing: 3, logic: 2 } },
    'ba_sports_sci': { name: 'ป.ตรี (วิทยาศาสตร์การกีฬา)', cost: 66000, duration: 365, grants: 'Bachelors', skillGains: { science: 4, charisma: 2 } },
    'ba_logistics': { name: 'ป.ตรี (โลจิสติกส์)', cost: 68000, duration: 365, grants: 'Bachelors', skillGains: { logic: 4, finance: 3, negotiation: 3 } },
    'ba_forestry': { name: 'ป.ตรี (วนศาสตร์)', cost: 55000, duration: 365, grants: 'Bachelors', skillGains: { science: 4, mechanics: 2 } },
    
   
   

    // --- Master's Degrees (ปริญญาโท) ---
    // Require a specific Bachelor's (or equivalent) field instead of any generic Bachelors
    'ms_science': { name: 'ป.โท (วิทยาศาสตร์)', cost: 110000, duration: 180, grants: 'Masters', requires: ['ba_science','ba_medicine','ba_agriculture','ba_forestry'], skillGains: { science: 7, research: 5 } },
    'ms_it': { name: 'ป.โท (IT)', cost: 120000, duration: 180, grants: 'Masters', requires: ['ba_it','ba_ict','ba_engineering'], skillGains: { programming: 7, logic: 5 } },
    'ms_fisheries': { name: 'ป.โท (ประมง)', cost: 95000, duration: 180, grants: 'Masters', requires: 'Bachelors', skillGains: { science: 6, research: 4 } },
    'ms_forestry': { name: 'ป.โท (วนศาสตร์)', cost: 95000, duration: 180, grants: 'Masters', requires: 'Bachelors', skillGains: { science: 6, mechanics: 4 } },
    'ms_agriculture': { name: 'ป.โท (เกษตรศาสตร์)', cost: 100000, duration: 180, grants: 'Masters', requires: 'Bachelors', skillGains: { science: 5, finance: 4 } },
    'ms_architecture': { name: 'ป.โท (สถาปัตยกรรมศาสตร์)', cost: 130000, duration: 180, grants: 'Masters', requires: 'Bachelors', skillGains: { art: 7, logic: 5 } },
    'ms_decorative_arts': { name: 'ป.โท (มัณฑนศิลป์)', cost: 115000, duration: 180, grants: 'Masters', requires: 'Bachelors', skillGains: { art: 8, creativity: 5 } },
    'ms_fine_arts': { name: 'ป.โท (ศิลปกรรมศาสตร์)', cost: 110000, duration: 180, grants: 'Masters', requires: 'Bachelors', skillGains: { art: 9, creativity: 4 } },
    'ms_engineering': { name: 'ป.โท (วิศวกรรมศาสตร์)', cost: 125000, duration: 180, grants: 'Masters', requires: 'Bachelors', skillGains: { mechanics: 7, logic: 5 } },
    'ms_law': { name: 'ป.โท (นิติศาสตร์)', cost: 105000, duration: 180, grants: 'Masters', requires: 'Bachelors', skillGains: { negotiation: 7, research: 5 } },
    'ms_pol_sci': { name: 'ป.โท (รัฐศาสตร์)', cost: 100000, duration: 180, grants: 'Masters', requires: 'Bachelors', skillGains: { leadership: 6, negotiation: 5 } },
    'ms_economics': { name: 'ป.โท (เศรษฐศาสตร์)', cost: 110000, duration: 180, grants: 'Masters', requires: 'Bachelors', skillGains: { finance: 7, logic: 5 } },
    'ms_comm_arts': { name: 'ป.โท (นิเทศศาสตร์)', cost: 112000, duration: 180, grants: 'Masters', requires: 'Bachelors', skillGains: { marketing: 6, writing: 5 } },
    'ms_arts': { name: 'ป.โท (อักษรศาสตร์/ศิลปศาสตร์)', cost: 98000, duration: 180, grants: 'Masters', requires: 'Bachelors', skillGains: { writing: 7, research: 5 } },
    'ms_business': { name: 'ป.โท (บริหารธุรกิจ - MBA)', cost: 150000, duration: 180, grants: 'Masters', requires: 'Bachelors', skillGains: { finance: 5, marketing: 5, leadership: 5, negotiation: 3 } },
    'ms_logistics': { name: 'ป.โท (โลจิสติกส์)', cost: 115000, duration: 180, grants: 'Masters', requires: 'Bachelors', skillGains: { logic: 6, finance: 5 } },
    'ms_education': { name: 'ป.โท (ครุศาสตร์)', cost: 90000, duration: 180, grants: 'Masters', requires: 'Bachelors', skillGains: { charisma: 7, leadership: 5 } },
    'ms_sports_sci': { name: 'ป.โท (วิทยาศาสตร์การกีฬา)', cost: 110000, duration: 180, grants: 'Masters', requires: 'Bachelors', skillGains: { science: 6, research: 3 } },
    'masters_aviation': { name: 'ป.โท (การบิน)', cost: 150000, duration: 180, grants: 'Masters', requires: ['bachelors_aviation','ba_engineering'], skillGains: { mechanics: 7, leadership: 5 } },
    'masters_aviation': { name: 'ป.โท (การบิน)', cost: 150000, duration: 180, grants: 'Masters', requires: 'Bachelors', skillGains: { mechanics: 7, leadership: 5 } },
    'ms_medicine': {
        name: 'วิทยาศาสตรมหาบัณฑิต (การแพทย์)',
        cost: 800000,
        duration: 730, // Represents a 2-year program
        grants: 'Masters',
        // Only students with medical or closely related bachelors may take this
        requires: ['ba_medicine','ba_science'],
        skillGains: { science: 15, research: 20 }
    },
    'ms_agriculture': { name: 'ป.โท (เกษตรศาสตร์)', cost: 100000, duration: 180, grants: 'Masters', requires: 'Bachelors', skillGains: { science: 6, finance: 4 } },
    'ms_comm_arts': { name: 'ป.โท (นิเทศศาสตร์)', cost: 112000, duration: 180, grants: 'Masters', requires: 'Bachelors', skillGains: { marketing: 6, writing: 5, leadership: 2 } },
    'ms_fine_arts': { name: 'ป.โท (ศิลปกรรมศาสตร์)', cost: 110000, duration: 180, grants: 'Masters', requires: 'Bachelors', skillGains: { art: 9, creativity: 5 } },
    'ms_architecture': { name: 'ป.โท (สถาปัตยกรรมศาสตร์)', cost: 130000, duration: 180, grants: 'Masters', requires: 'Bachelors', skillGains: { art: 7, logic: 5, leadership: 2 } },
    'ms_education': { name: 'ป.โท (ครุศาสตร์)', cost: 90000, duration: 180, grants: 'Masters', requires: 'Bachelors', skillGains: { charisma: 7, leadership: 5, research: 3 } },
    'ms_pol_sci_faculty': { name: 'ป.โท (รัฐศาสตร์)', cost: 100000, duration: 180, grants: 'Masters', requires: 'Bachelors', skillGains: { leadership: 6, negotiation: 5, research: 3 } },
    'ms_ict': { name: 'ป.โท (ICT)', cost: 125000, duration: 180, grants: 'Masters', requires: 'Bachelors', skillGains: { programming: 7, marketing: 5, leadership: 2 } },
    'ms_logistics': { name: 'ป.โท (โลจิสติกส์)', cost: 115000, duration: 180, grants: 'Masters', requires: 'Bachelors', skillGains: { logic: 6, finance: 5, leadership: 3 } },
    'ms_sports_sci': { name: 'ป.โท (วิทยาศาสตร์การกีฬา)', cost: 110000, duration: 180, grants: 'Masters', requires: 'Bachelors', skillGains: { science: 6, research: 4, charisma: 3 } },
    'ms_forestry': { name: 'ป.โท (วนศาสตร์)', cost: 95000, duration: 180, grants: 'Masters', requires: 'Bachelors', skillGains: { science: 6, research: 4 } },
    

    // --- Doctorate Degrees (ปริญญาเอก) ---
    'phd_science': { name: 'ป.เอก (วิทยาศาสตร์)', cost: 220000, duration: 400, grants: 'Doctorate', requires: ['ms_science'], skillGains: { science: 10, research: 8 } },
    'phd_it': { name: 'ป.เอก (IT)', cost: 240000, duration: 400, grants: 'Doctorate', requires: ['ms_it'], skillGains: { programming: 10, leadership: 5 } },
    'phd_fisheries': { name: 'ป.เอก (ประมง)', cost: 190000, duration: 400, grants: 'Doctorate', requires: ['ms_fisheries'], skillGains: { science: 8, research: 6 } },
    'phd_forestry': { name: 'ป.เอก (วนศาสตร์)', cost: 190000, duration: 400, grants: 'Doctorate', requires: ['ms_forestry'], skillGains: { science: 8, leadership: 5 } },
    'phd_agriculture': { name: 'ป.เอก (เกษตรศาสตร์)', cost: 200000, duration: 400, grants: 'Doctorate', requires: ['ms_agriculture'], skillGains: { science: 7, finance: 6 } },
    'phd_architecture': { name: 'ป.เอก (สถาปัตยกรรมศาสตร์)', cost: 250000, duration: 400, grants: 'Doctorate', requires: ['ms_architecture'], skillGains: { art: 10, leadership: 5 } },
    'phd_decorative_arts': { name: 'ป.เอก (มัณฑนศิลป์)', cost: 230000, duration: 400, grants: 'Doctorate', requires: ['ms_decorative_arts'], skillGains: { art: 12, research: 4 } },
    'phd_fine_arts': { name: 'ป.เอก (ศิลปกรรมศาสตร์)', cost: 220000, duration: 400, grants: 'Doctorate', requires: ['ms_fine_arts'], skillGains: { art: 13, charisma: 3 } },
    'phd_engineering': { name: 'ป.เอก (วิศวกรรมศาสตร์)', cost: 250000, duration: 400, grants: 'Doctorate', requires: ['ms_engineering'], skillGains: { mechanics: 10, leadership: 5 } },
    'phd_law': { name: 'ป.เอก (นิติศาสตร์)', cost: 210000, duration: 400, grants: 'Doctorate', requires: ['ms_law'], skillGains: { negotiation: 10, leadership: 5 } },
    'phd_pol_sci': { name: 'ป.เอก (รัฐศาสตร์)', cost: 200000, duration: 400, grants: 'Doctorate', requires: ['ms_pol_sci'], skillGains: { leadership: 8, negotiation: 7 } },
    'phd_economics': { name: 'ป.เอก (เศรษฐศาสตร์)', cost: 220000, duration: 400, grants: 'Doctorate', requires: ['ms_economics'], skillGains: { finance: 10, research: 5 } },
    'phd_comm_arts': { name: 'ป.เอก (นิเทศศาสตร์)', cost: 225000, duration: 400, grants: 'Doctorate', requires: ['ms_comm_arts'], skillGains: { marketing: 8, leadership: 5 } },
    'phd_arts': { name: 'ป.เอก (อักษรศาสตร์/ศิลปศาสตร์)', cost: 195000, duration: 400, grants: 'Doctorate', requires: ['ms_arts'], skillGains: { writing: 10, research: 8 } },
    'phd_business': { name: 'ป.เอก (บริหารธุรกิจ)', cost: 280000, duration: 400, grants: 'Doctorate', requires: ['ms_business'], skillGains: { finance: 8, leadership: 8 } },
    'phd_logistics': { name: 'ป.เอก (โลจิสติกส์)', cost: 230000, duration: 400, grants: 'Doctorate', requires: ['ms_logistics'], skillGains: { logic: 8, leadership: 5 } },
    'phd_education': { name: 'ป.เอก (ครุศาสตร์)', cost: 180000, duration: 400, grants: 'Doctorate', requires: ['ms_education'], skillGains: { leadership: 8, research: 5 } },
    'phd_sports_sci': { name: 'ป.เอก (วิทยาศาสตร์การกีฬา)', cost: 220000, duration: 400, grants: 'Doctorate', requires: ['ms_sports_sci'], skillGains: { science: 8, leadership: 4 } },
    'phd_aviation': { name: 'ป.เอก (การบิน)', cost: 260000, duration: 400, grants: 'Doctorate', requires: ['masters_aviation'], skillGains: { mechanics: 10, leadership: 8 } },
    // gameData.js -> วางเพิ่มเข้าไปใน const EDUCATION

    // --- คณะเกษตรศาสตร์ ---
    
    'phd_agriculture': { name: 'ป.เอก (เกษตรศาสตร์)', cost: 200000, duration: 400, grants: 'Doctorate', requires: ['ms_agriculture'], skillGains: { science: 8, finance: 6, leadership: 3 } },

    // --- คณะนิเทศศาสตร์ ---
    'phd_comm_arts': { name: 'ป.เอก (นิเทศศาสตร์)', cost: 225000, duration: 400, grants: 'Doctorate', requires: ['ms_comm_arts'], skillGains: { marketing: 8, leadership: 6, research: 4 } },

    // --- คณะศิลปกรรมศาสตร์ ---
    'phd_fine_arts': { name: 'ป.เอก (ศิลปกรรมศาสตร์)', cost: 220000, duration: 400, grants: 'Doctorate', requires: ['ms_fine_arts'], skillGains: { art: 12, creativity: 7, charisma: 2 } },

    // --- คณะสถาปัตยกรรมศาสตร์ ---
    'phd_architecture': { name: 'ป.เอก (สถาปัตยกรรมศาสตร์)', cost: 250000, duration: 400, grants: 'Doctorate', requires: ['ms_architecture'], skillGains: { art: 10, logic: 7, leadership: 5 } },

    // --- คณะครุศาสตร์/ศึกษาศาสตร์ ---
    'phd_education': { name: 'ป.เอก (ครุศาสตร์)', cost: 180000, duration: 400, grants: 'Doctorate', requires: ['ms_education'], skillGains: { charisma: 9, leadership: 8, research: 6 } },
    
    // --- คณะรัฐศาสตร์ ---
    // (หมายเหตุ: มีซ้ำกับ humanities เดิม แต่เราจะแยกออกมาเพื่อให้ชัดเจน)
    'phd_pol_sci_faculty': { name: 'ป.เอก (รัฐศาสตร์)', cost: 200000, duration: 400, grants: 'Doctorate', requires: ['ms_pol_sci_faculty','ms_pol_sci'], skillGains: { leadership: 8, negotiation: 7, research: 5 } },

    // --- คณะเทคโนโลยีสารสนเทศและการสื่อสาร (ICT) ---
    'phd_ict': { name: 'ป.เอก (ICT)', cost: 245000, duration: 400, grants: 'Doctorate', requires: ['ms_ict','ms_it'], skillGains: { programming: 10, research: 7, leadership: 5 } },

    // --- คณะโลจิสติกส์และซัพพลายเชน ---
    'phd_logistics': { name: 'ป.เอก (โลจิสติกส์)', cost: 230000, duration: 400, grants: 'Doctorate', requires: ['ms_logistics'], skillGains: { logic: 8, leadership: 7, research: 5 } },

    // --- คณะวิทยาศาสตร์การกีฬา ---
    'phd_sports_sci': { name: 'ป.เอก (วิทยาศาสตร์การกีฬา)', cost: 220000, duration: 400, grants: 'Doctorate', requires: ['ms_sports_sci'], skillGains: { science: 8, research: 7, leadership: 4 } },

    // --- คณะวนศาสตร์ ---
    'phd_forestry': { name: 'ป.เอก (วนศาสตร์)', cost: 190000, duration: 400, grants: 'Doctorate', requires: ['ms_forestry'], skillGains: { science: 8, leadership: 5, research: 5 } },

    // gameData.js -> In the EDUCATION constant
    'phd_medicine': {
        name: 'ปรัชญาดุษฎีบัณฑิต (การแพทย์)',
        cost: 1500000,
        duration: 1460, // Represents a 4-year program
        grants: 'Doctorate',
        // Only holders of medical master's degrees (or closely related research masters) may enroll
        requires: ['ms_medicine','ms_science'],
        skillGains: { research: 25, leadership: 10, science: 15 }
    },
    
    
    
};

const EMPLOYEES = {
    'cashier': { name: 'พนักงานขาย', salary: 40, efficiency: 5, hireCost: 200 },
    'waiter': { name: 'พนักงานเสิร์ฟ', salary: 50, efficiency: 5, hireCost: 250 },
    'chef': { name: 'เชฟ', salary: 100, efficiency: 10, hireCost: 1000 },

    'programmer': { name: 'โปรแกรมเมอร์', salary: 210, efficiency: 10, hireCost: 1200 },
    'purchasing_manager': { name: 'ผู้จัดการฝ่ายจัดซื้อ', salary: 150, efficiency: 0, hireCost: 1500, autoBuy: true },

    'lawyer': { name: 'ทนาย (พนักงาน)', salary: 200, efficiency: 25, hireCost: 2000 },
    'paralegal': { name: 'ผู้ช่วยทนาย', salary: 80, efficiency: 10, hireCost: 800 },
    'doctor': { name: 'แพทย์ (พนักงาน)', salary: 250, efficiency: 30, hireCost: 2500 },
    'nurse': { name: 'พยาบาล', salary: 90, efficiency: 12, hireCost: 900 },
    'game_designer': { name: 'นักออกแบบเกม', salary: 170, efficiency: 9, hireCost: 1100 }, // <-- จัดการตัวที่ซ้ำให้เหลือตัวเดียว
    'artist': { name: 'ศิลปิน (พนักงาน)', salary: 130, efficiency: 7, hireCost: 1000 },
    'engineer': { name: 'วิศวกร', salary: 150, efficiency: 5, hireCost: 1500 }, 
    'salesperson': { name: 'พนักงานขาย (เฉพาะทาง)', salary: 90, efficiency: 8, hireCost: 900 },
    'bank_teller': { name: 'พนักงานเคาน์เตอร์', salary: 75, efficiency: 10, hireCost: 800 },
    'loan_officer': { name: 'เจ้าหน้าที่สินเชื่อ', salary: 180, efficiency: 5, hireCost: 2000 },
    'investment_manager': { name: 'ผู้จัดการการลงทุน', salary: 400, efficiency: 50, hireCost: 8000 },
    'general_manager': { name: 'ผู้จัดการทั่วไป', salary: 300, efficiency: 10, hireCost: 5000 },
    'trader': { name: 'นักลงทุน/Trader', salary: 350, efficiency: 40, hireCost: 7000 },
    'financial_advisor': { name: 'ที่ปรึกษาการลงทุน', salary: 250, efficiency: 30, hireCost: 3000 },
    'actuary': { name: 'นักคณิตศาสตร์ประกันภัย', salary: 320, efficiency: 50, hireCost: 6500 },
    'claims_adjuster': { name: 'พนักงานคุมสินไหม', salary: 180, efficiency: 25, hireCost: 2500 },
    'insurance_salesperson': { name: 'ผู้ขายประกัน', salary: 150, efficiency: 15, hireCost: 1500 }, 
    'factory_worker': { name: 'คนงานโรงงาน', salary: 70, efficiency: 10, hireCost: 700 },
    'real_estate_agent_employee': { name: 'นายหน้า (พนักงาน)', salary: 120, efficiency: 10, hireCost: 1200 },
    'property_manager': { name: 'ผู้จัดการอสังหาฯ', salary: 200, efficiency: 5, hireCost: 3000 }, // <-- จัดการตัวที่ซ้ำให้เหลือตัวเดียว
    'project_manager': { name: 'ผู้จัดการโครงการ', salary: 250, efficiency: 20, hireCost: 3000 },
    'construction_sales_agent': { name: 'นายหน้า (ฝ่ายขายโครงการ)', salary: 180, efficiency: 15, hireCost: 2000 },
    // gameData.js -> ใน const EMPLOYEES
    'pilot_employee': { name: 'นักบิน (พนักงาน)', salary: 1000, efficiency: 30, hireCost: 100000 },
    'cabin_crew': { name: 'พนักงานต้อนรับบนเครื่องบิน', salary: 120, efficiency: 10, hireCost: 1200 },
    'ground_staff': { name: 'พนักงานภาคพื้น', salary: 90, efficiency: 15, hireCost: 900 },
    'aircraft_mechanic': { name: 'ช่างซ่อมบำรุงอากาศยาน', salary: 300, efficiency: 25, hireCost: 3000 },
    'airline_marketer': { name: 'นักการตลาดสายการบิน', salary: 150, efficiency: 20, hireCost: 1500 },
    // gameData.js -> ใน const EMPLOYEES

    'journalist': { name: 'นักข่าว', salary: 130, efficiency: 10, hireCost: 1300 },
    'editor': { name: 'บรรณาธิการ', salary: 200, efficiency: 15, hireCost: 2000 },
    'marketer_media': { name: 'ฝ่ายการตลาด (สื่อ)', salary: 150, efficiency: 12, hireCost: 1500 },
    'sales_media': { name: 'ฝ่ายขายโฆษณา', salary: 160, efficiency: 10, hireCost: 1600 },

    // gameData.js -> ใน const EMPLOYEES

    'journalist': { name: 'นักข่าว', salary: 130, efficiency: 10, hireCost: 1300 },
    'producer': { name: 'โปรดิวเซอร์รายการ', salary: 220, efficiency: 15, hireCost: 2200 },
    'scriptwriter': { name: 'นักเขียนบท', salary: 180, efficiency: 12, hireCost: 1800 },
    'ad_sales_tv': { name: 'ฝ่ายขายโฆษณา (TV)', salary: 170, efficiency: 15, hireCost: 1700 },

    // gameData.js -> ใน const EMPLOYEES

    'professor': { name: 'ศาสตราจารย์', salary: 400, efficiency: 20, hireCost: 4000 },
    'dean': { name: 'คณบดี', salary: 800, efficiency: 25, hireCost: 8000 },

    // gameData.js -> ใน const EMPLOYEES

    'research_scientist': { name: 'นักวิทยาศาสตร์วิจัย', salary: 350, efficiency: 25, hireCost: 3500 },
    'lab_technician': { name: 'เจ้าหน้าที่ห้องปฏิบัติการ', salary: 120, efficiency: 10, hireCost: 1200 },
    'head_of_research': { name: 'หัวหน้าทีมวิจัย', salary: 2000, efficiency: 0, hireCost: 200000 },
    'pharma_sales_rep': { name: 'ตัวแทนฝ่ายขายยา', salary: 180, efficiency: 15, hireCost: 1800 },

    // gameData.js -> ใน const EMPLOYEES

    'driver': { name: 'พนักงานขับรถ', salary: 90, efficiency: 10, hireCost: 900 },
    'dispatcher': { name: 'พนักงานจัดรถ', salary: 140, efficiency: 15, hireCost: 1400 },
    'logistics_manager': { name: 'ผู้จัดการโลจิสติกส์', salary: 280, efficiency: 20, hireCost: 2800 },

    // gameData.js -> ใน const EMPLOYEES

    'junior_consultant': { name: 'ที่ปรึกษาระดับต้น', salary: 250, efficiency: 20, hireCost: 2500 },
    'senior_consultant': { name: 'ที่ปรึกษาอาวุโส', salary: 500, efficiency: 50, hireCost: 5000 },
    'project_manager_consulting': { name: 'ผู้จัดการโครงการ (ที่ปรึกษา)', salary: 400, efficiency: 10, hireCost: 4000 },
    // gameData.js -> ใน const EMPLOYEES

    'geologist': { name: 'นักธรณีวิทยา', salary: 300, efficiency: 20, hireCost: 3000 },
    'mining_engineer': { name: 'วิศวกรเหมืองแร่', salary: 450, efficiency: 15, hireCost: 4500 },
    'miner': { name: 'คนงานเหมือง', salary: 100, efficiency: 10, hireCost: 1000 },
    'smelter_operator': { name: 'ผู้ควบคุมโรงถลุง', salary: 160, efficiency: 12, hireCost: 1600 },

    // gameData.js -> ใน const EMPLOYEES

    'receptionist': { name: 'พนักงานต้อนรับ', salary: 80, efficiency: 10, hireCost: 800 },
    'housekeeping': { name: 'แม่บ้าน', salary: 70, efficiency: 8, hireCost: 700 },
    'hotel_manager': { name: 'ผู้จัดการโรงแรม', salary: 320, efficiency: 15, hireCost: 3200 },

    // gameData.js -> ใน const EMPLOYEES

    'stocker': { name: 'พนักงานเติมของ', salary: 75, efficiency: 10, hireCost: 750 },
    'store_manager': { name: 'ผู้จัดการสาขา', salary: 200, efficiency: 15, hireCost: 2000 },
    // gameData.js -> ใน const EMPLOYEES

    'a&r_scout': { name: 'ฝ่ายจัดหาและพัฒนาศิลปิน (A&R)', salary: 280, efficiency: 20, hireCost: 2800 },
    'music_producer': { name: 'โปรดิวเซอร์เพลง', salary: 350, efficiency: 25, hireCost: 3500 },
    'talent_manager': { name: 'ผู้จัดการศิลปิน', salary: 220, efficiency: 15, hireCost: 2200 },
    
    // gameData.js -> ใน const EMPLOYEES

    'vc_analyst': { name: 'นักวิเคราะห์ (VC)', salary: 300, efficiency: 15, hireCost: 3000 },
    'vc_associate': { name: 'ผู้ช่วยนักลงทุน', salary: 500, efficiency: 25, hireCost: 5000 },
    'vc_partner': { name: 'หุ้นส่วนนักลงทุน', salary: 1000, efficiency: 40, hireCost: 10000 },

    // gameData.js -> ใน const EMPLOYEES

    'farmer': { name: 'เกษตรกร', salary: 80, efficiency: 12, hireCost: 800 },
    'brewer': { name: 'นักต้มเบียร์', salary: 180, efficiency: 15, hireCost: 1800 },
    'master_distiller': { name: 'ปรมาจารย์การกลั่น', salary: 450, efficiency: 25, hireCost: 4500 },

    // gameData.js -> ใน const EMPLOYEES

    'security_guard': { name: 'เจ้าหน้าที่รักษาความปลอดภัย', salary: 95, efficiency: 10, hireCost: 950 },
    'cybersecurity_specialist': { name: 'ผู้เชี่ยวชาญความปลอดภัยไซเบอร์', salary: 400, efficiency: 30, hireCost: 4000 },
    'security_manager': { name: 'ผู้จัดการฝ่ายรักษาความปลอดภัย', salary: 300, efficiency: 15, hireCost: 3000 },

        // gameData.js -> ใน const EMPLOYEES

    'architect': { name: 'สถาปนิก', salary: 380, efficiency: 25, hireCost: 3800 },
    'civil_engineer': { name: 'วิศวกรโยธา', salary: 420, efficiency: 30, hireCost: 4200 },
    'real_estate_marketer': { name: 'นักการตลาดอสังหาฯ', salary: 250, efficiency: 20, hireCost: 2500 },

    // gameData.js -> ใน const EMPLOYEES

        'fashion_designer': { name: 'นักออกแบบแฟชั่น', salary: 300, efficiency: 25, hireCost: 3000 },
        'pattern_maker': { name: 'ช่างทำแพทเทิร์น', salary: 150, efficiency: 15, hireCost: 1500 },
        'brand_manager': { name: 'ผู้จัดการแบรนด์', salary: 400, efficiency: 20, hireCost: 4000 },

        // gameData.js -> ใน const EMPLOYEES

    'director': { name: 'ผู้กำกับภาพยนตร์', salary: 800, efficiency: 40, hireCost: 8000 },
    'screenwriter': { name: 'นักเขียนบทภาพยนตร์', salary: 450, efficiency: 25, hireCost: 4500 },
    'film_crew': { name: 'ทีมงานกองถ่าย', salary: 120, efficiency: 10, hireCost: 1200 },
    'film_marketing_specialist': { name: 'นักการตลาดภาพยนตร์', salary: 280, efficiency: 20, hireCost: 2800 },

    // gameData.js -> ใน const EMPLOYEES

    'network_engineer': { name: 'วิศวกรเครือข่าย', salary: 350, efficiency: 20, hireCost: 3500 },
    'sysadmin': { name: 'ผู้ดูแลระบบ (SysAdmin)', salary: 320, efficiency: 25, hireCost: 3200 },
    'cloud_architect': { name: 'สถาปนิกคลาวด์', salary: 600, efficiency: 30, hireCost: 6000 },

    // gameData.js -> ใน const EMPLOYEES

    'aerospace_engineer': { name: 'วิศวกรการบินและอวกาศ', salary: 700, efficiency: 40, hireCost: 7000 },
    'scientist_space': { name: 'นักวิทยาศาสตร์อวกาศ', salary: 650, efficiency: 100, hireCost: 6500 },
    'astronaut': { name: 'นักบินอวกาศ', salary: 1200, efficiency: 50, hireCost: 12000 },
    'head_of_research_space': { name: 'หัวหน้าทีมวิจัย (อวกาศ)', salary: 1500, efficiency: 0, hireCost: 15000 },
    'mission_director': { name: 'ผู้อำนวยการภารกิจ', salary: 2000, efficiency: 0, hireCost: 20000 },

    // gameData.js -> ใน const EMPLOYEES

    'park_attendant': { name: 'พนักงานสวนสนุก', salary: 85, efficiency: 10, hireCost: 850 },
    'imagineer': { name: 'วิศวกรออกแบบเครื่องเล่น', salary: 550, efficiency: 30, hireCost: 5500 },
    'park_manager': { name: 'ผู้จัดการสวนสนุก', salary: 400, efficiency: 20, hireCost: 4000 },

    // gameData.js -> ใน const EMPLOYEES

    'scout': { name: 'แมวมอง', salary: 300, efficiency: 20, hireCost: 3000 },
    'head_coach': { name: 'หัวหน้าผู้ฝึกสอน', salary: 800, efficiency: 30, hireCost: 8000 },
    'physiotherapist': { name: 'นักกายภาพบำบัด', salary: 450, efficiency: 25, hireCost: 4500 },

    // gameData.js -> ใน const EMPLOYEES

    'waste_collector': { name: 'พนักงานเก็บขยะ', salary: 90, efficiency: 15, hireCost: 900 },
    'sorting_technician': { name: 'ช่างเทคนิคคัดแยก', salary: 130, efficiency: 10, hireCost: 1300 },
    'recycling_manager': { name: 'ผู้จัดการโรงรีไซเคิล', salary: 350, efficiency: 20, hireCost: 3500 },

    // gameData.js -> ใน const EMPLOYEES

'charter_pilot': { name: 'นักบินเครื่องบินเจ็ต', salary: 1500, efficiency: 50, hireCost: 15000 },
'flight_attendant_vip': { name: 'พนักงานต้อนรับ (VIP)', salary: 350, efficiency: 25, hireCost: 3500 },
'charter_sales_exec': { name: 'ฝ่ายขาย (ลูกค้าระดับสูง)', salary: 600, efficiency: 30, hireCost: 6000 },

// gameData.js -> ใน const EMPLOYEES

'watchmaker': { name: 'ช่างทำนาฬิกา', salary: 400, efficiency: 25, hireCost: 4000 },
'master_watchmaker': { name: 'ปรมาจารย์ช่างทำนาฬิกา', salary: 900, efficiency: 60, hireCost: 9000 },

// gameData.js -> ใน const EMPLOYEES

'flight_manager': { name: 'ผู้จัดการเที่ยวบิน', salary: 750, efficiency: 0, hireCost: 7500 },
};