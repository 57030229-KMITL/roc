
// เพิ่มไว้บนสุดของ gameData.js

// --- GAME DATA ---
const SAVINGS_INTEREST_RATE = 0.0001; // 0.01% per day
let SKILL_CAPS = { 
    finance: 50, marketing: 50, leadership: 50, programming: 50, negotiation: 50, research: 50,
    creativity: 50, logic: 50, mechanics: 50, charisma: 50,
    writing: 50, art: 50, science: 50, cooking: 50
};

// gameData.js -> วางไว้ใกล้ๆ กับข้อมูลอื่นๆ

// gameData.js -> วางทับ const LUXURY_GOODS_TEMPLATES เดิมทั้งหมด

const LUXURY_GOODS_TEMPLATES = {
    // === นาฬิกา (Watches) ===
    'watch_rolex_submariner': { name: 'นาฬิกา Rolex Submariner', category: 'Watches', basePrice: 450000, rarity: 0.7 },
    'watch_rolex_daytona': { name: 'นาฬิกา Rolex Daytona', category: 'Watches', basePrice: 950000, rarity: 0.5 },
    'watch_rolex_gmt': { name: 'นาฬิกา Rolex GMT-Master II "Pepsi"', category: 'Watches', basePrice: 750000, rarity: 0.6 },
    'watch_patek_nautilus': { name: 'นาฬิกา Patek Philippe Nautilus', category: 'Watches', basePrice: 2500000, rarity: 0.3 },
    'watch_patek_aquanaut': { name: 'นาฬิกา Patek Philippe Aquanaut', category: 'Watches', basePrice: 1800000, rarity: 0.4 },
    'watch_ap_royaloak': { name: 'นาฬิกา Audemars Piguet Royal Oak', category: 'Watches', basePrice: 1900000, rarity: 0.4 },
    'watch_ap_offshore': { name: 'นาฬิกา Audemars Piguet Royal Oak Offshore', category: 'Watches', basePrice: 1500000, rarity: 0.5 },
    'watch_richardmille_rm011': { name: 'นาฬิกา Richard Mille RM 011', category: 'Watches', basePrice: 8000000, rarity: 0.1 },
    'watch_omega_speedmaster': { name: 'นาฬิกา Omega Speedmaster "Moonwatch"', category: 'Watches', basePrice: 220000, rarity: 0.9 },
    'watch_cartier_tank': { name: 'นาฬิกา Cartier Tank', category: 'Watches', basePrice: 180000, rarity: 0.8 },
    'watch_jaeger_reverso': { name: 'นาฬิกา Jaeger-LeCoultre Reverso', category: 'Watches', basePrice: 320000, rarity: 0.6 },
    'watch_vacheron_overseas': { name: 'นาฬิกา Vacheron Constantin Overseas', category: 'Watches', basePrice: 1200000, rarity: 0.4 },
    'watch_tagheuer_carrera': { name: 'นาฬิกา TAG Heuer Carrera', category: 'Watches', basePrice: 150000, rarity: 0.9 },
    'watch_breitling_navitimer': { name: 'นาฬิกา Breitling Navitimer', category: 'Watches', basePrice: 280000, rarity: 0.7 },
    'watch_panerai_luminor': { name: 'นาฬิกา Panerai Luminor', category: 'Watches', basePrice: 250000, rarity: 0.7 },
    'watch_rolex_explorer': { name: 'นาฬิกา Rolex Explorer', category: 'Watches', basePrice: 380000, rarity: 0.8 },
    'watch_rolex_oyster': { name: 'นาฬิกา Rolex Oyster Perpetual', category: 'Watches', basePrice: 290000, rarity: 0.9 },
    'watch_rolex_skydweller': { name: 'นาฬิกา Rolex Sky-Dweller', category: 'Watches', basePrice: 1500000, rarity: 0.4 },
    'watch_patek_calatrava': { name: 'นาฬิกา Patek Philippe Calatrava', category: 'Watches', basePrice: 900000, rarity: 0.5 },
    'watch_patek_grandcomp': { name: 'นาฬิกา Patek Philippe Grand Complications', category: 'Watches', basePrice: 12000000, rarity: 0.05 },
    'watch_ap_concept': { name: 'นาฬิกา Audemars Piguet Royal Oak Concept', category: 'Watches', basePrice: 9500000, rarity: 0.1 },
    'watch_omega_seamaster': { name: 'นาฬิกา Omega Seamaster Diver 300M', category: 'Watches', basePrice: 210000, rarity: 0.9 },
    'watch_omega_constellation': { name: 'นาฬิกา Omega Constellation', category: 'Watches', basePrice: 280000, rarity: 0.8 },
    'watch_cartier_ballonbleu': { name: 'นาฬิกา Cartier Ballon Bleu', category: 'Watches', basePrice: 240000, rarity: 0.8 },
    'watch_iwc_portugieser': { name: 'นาฬิกา IWC Portugieser', category: 'Watches', basePrice: 450000, rarity: 0.6 },
    'watch_iwc_portofino': { name: 'นาฬิกา IWC Portofino', category: 'Watches', basePrice: 320000, rarity: 0.7 },
    'watch_hublot_bigbang': { name: 'นาฬิกา Hublot Big Bang', category: 'Watches', basePrice: 650000, rarity: 0.6 },
    'watch_hublot_classicfusion': { name: 'นาฬิกา Hublot Classic Fusion', category: 'Watches', basePrice: 480000, rarity: 0.7 },
    'watch_jaeger_master': { name: 'นาฬิกา Jaeger-LeCoultre Master Ultra Thin', category: 'Watches', basePrice: 420000, rarity: 0.6 },
    'watch_ulysse_nardin_freak': { name: 'นาฬิกา Ulysse Nardin Freak', category: 'Watches', basePrice: 4500000, rarity: 0.2 },
    'watch_chopard_alpine': { name: 'นาฬิกา Chopard Alpine Eagle', category: 'Watches', basePrice: 550000, rarity: 0.6 },
    'watch_piaget_altiplano': { name: 'นาฬิกา Piaget Altiplano Ultimate Concept', category: 'Watches', basePrice: 15000000, rarity: 0.08 },
    'watch_breguet_classique': { name: 'นาฬิกา Breguet Classique', category: 'Watches', basePrice: 880000, rarity: 0.4 },
    'watch_girard_perregaux_laureato': { name: 'นาฬิกา Girard-Perregaux Laureato', category: 'Watches', basePrice: 620000, rarity: 0.5 },
    'watch_tudor_blackbay': { name: 'นาฬิกา Tudor Black Bay 58', category: 'Watches', basePrice: 140000, rarity: 0.9 },
    'watch_longines_spirit': { name: 'นาฬิกา Longines Spirit Zulu Time', category: 'Watches', basePrice: 110000, rarity: 1.0 },
    'watch_seiko_prospex': { name: 'นาฬิกา Seiko Prospex "Tuna"', category: 'Watches', basePrice: 85000, rarity: 1.0 },
    'watch_grand_seiko_snowflake': { name: 'นาฬิกา Grand Seiko "Snowflake"', category: 'Watches', basePrice: 230000, rarity: 0.8 },
    'watch_nomos_tangente': { name: 'นาฬิกา Nomos Tangente', category: 'Watches', basePrice: 70000, rarity: 0.9 },
    'watch_a_lange_sohne_lange1': { name: 'นาฬิกา A. Lange & Söhne Lange 1', category: 'Watches', basePrice: 1800000, rarity: 0.3 },
    'watch_glashutte_panomatic': { name: 'นาฬิกา Glashütte Original PanoMaticLunar', category: 'Watches', basePrice: 520000, rarity: 0.6 },
    'watch_mb_f_legacy': { name: 'นาฬิกา MB&F Legacy Machine', category: 'Watches', basePrice: 6000000, rarity: 0.1 },
    'watch_greubel_forsey_gmt': { name: 'นาฬิกา Greubel Forsey GMT Earth', category: 'Watches', basePrice: 22000000, rarity: 0.03 },
    'watch_harry_winston_opus': { name: 'นาฬิกา Harry Winston Opus Series', category: 'Watches', basePrice: 11000000, rarity: 0.09 },
    'watch_roger_dubuis_excalibur': { name: 'นาฬิกา Roger Dubuis Excalibur Spider', category: 'Watches', basePrice: 7500000, rarity: 0.1 },
    'watch_jacob_co_astronomia': { name: 'นาฬิกา Jacob & Co. Astronomia Tourbillon', category: 'Watches', basePrice: 35000000, rarity: 0.02 },
    'watch_dewitt_academia': { name: 'นาฬิกา DeWitt Academia Mathematical', category: 'Watches', basePrice: 9000000, rarity: 0.1 },
    'watch_bovet_recital': { name: 'นาฬิกา Bovet Récital 22 Grand Récital', category: 'Watches', basePrice: 18000000, rarity: 0.06 },
    'watch_hermes_arceau': { name: 'นาฬิกา Hermès Arceau Le Temps Voyageur', category: 'Watches', basePrice: 980000, rarity: 0.4 },
    'watch_bulgari_octo': { name: 'นาฬิกา Bvlgari Octo Finissimo', category: 'Watches', basePrice: 720000, rarity: 0.5 },
    'watch_bell_ross_br03': { name: 'นาฬิกา Bell & Ross BR 03 Instrument', category: 'Watches', basePrice: 160000, rarity: 0.8 },
    'watch_oris_aquis': { name: 'นาฬิกา Oris Aquis Date', category: 'Watches', basePrice: 80000, rarity: 1.0 },
    'watch_tissot_prx': { name: 'นาฬิกา Tissot PRX Powermatic 80', category: 'Watches', basePrice: 25000, rarity: 1.0 },
    'watch_hamilton_khaki': { name: 'นาฬิกา Hamilton Khaki Field Mechanical', category: 'Watches', basePrice: 18000, rarity: 1.0 },
    'watch_sinn_u1': { name: 'นาฬิกา Sinn U1', category: 'Watches', basePrice: 95000, rarity: 0.8 },
    'watch_zenith_defy': { name: 'นาฬิกา Zenith Defy Skyline', category: 'Watches', basePrice: 450000, rarity: 0.6 },
    'watch_laurent_ferrier': { name: 'นาฬิกา Laurent Ferrier Classic Micro-Rotor', category: 'Watches', basePrice: 2200000, rarity: 0.2 },
    'watch_czapek_antarctique': { name: 'นาฬิกา Czapek & Cie Antarctique', category: 'Watches', basePrice: 1100000, rarity: 0.4 },
    'watch_moser_streamliner': { name: 'นาฬิกา H. Moser & Cie. Streamliner', category: 'Watches', basePrice: 1500000, rarity: 0.3 },
    'watch_parmigiani_tonda': { name: 'นาฬิกา Parmigiani Fleurier Tonda PF', category: 'Watches', basePrice: 900000, rarity: 0.5 },
    'watch_omega_x_swatch': { name: 'นาฬิกา Omega x Swatch MoonSwatch', category: 'Watches', basePrice: 9000, rarity: 1.0 },
    'watch_casio_gshock_gold': { name: 'นาฬิกา Casio G-Shock G-D5000-9JR (ทองคำแท้)', category: 'Watches', basePrice: 2300000, rarity: 0.3 },
    'watch_urwerk_ur105': { name: 'นาฬิกา Urwerk UR-105', category: 'Watches', basePrice: 2800000, rarity: 0.2 },
    'watch_ressence_type3': { name: 'นาฬิกา Ressence Type 3', category: 'Watches', basePrice: 1400000, rarity: 0.4 },
    'watch_jaquet_droz': { name: 'นาฬิกา Jaquet Droz Loving Butterfly Automaton', category: 'Watches', basePrice: 4800000, rarity: 0.1 },

    // === รถยนต์ (Cars) ===
    'car_porsche_911': { name: 'รถสปอร์ต Porsche 911 Carrera', category: 'Cars', basePrice: 8000000, rarity: 0.6 },
    'car_porsche_taycan': { name: 'รถสปอร์ตไฟฟ้า Porsche Taycan', category: 'Cars', basePrice: 7500000, rarity: 0.7 },
    'car_ferrari_f8': { name: 'ซูเปอร์คาร์ Ferrari F8 Tributo', category: 'Cars', basePrice: 25000000, rarity: 0.2 },
    'car_ferrari_sf90': { name: 'ไฮเปอร์คาร์ Ferrari SF90 Stradale', category: 'Cars', basePrice: 45000000, rarity: 0.1 },
    'car_lamborghini_huracan': { name: 'ซูเปอร์คาร์ Lamborghini Huracan', category: 'Cars', basePrice: 23000000, rarity: 0.3 },
    'car_lamborghini_urus': { name: 'ซูเปอร์ SUV Lamborghini Urus', category: 'Cars', basePrice: 24000000, rarity: 0.4 },
    'car_rollsroyce_phantom': { name: 'รถยนต์หรู Rolls-Royce Phantom', category: 'Cars', basePrice: 50000000, rarity: 0.1 },
    'car_rollsroyce_cullinan': { name: 'อัลตร้าลักชัวรี SUV Rolls-Royce Cullinan', category: 'Cars', basePrice: 38000000, rarity: 0.2 },
    'car_bentley_continental': { name: 'แกรนด์ทัวเรอร์ Bentley Continental GT', category: 'Cars', basePrice: 22000000, rarity: 0.4 },
    'car_mercedes_gclass': { name: 'Mercedes-Benz G-Class', category: 'Cars', basePrice: 11000000, rarity: 0.6 },
    'car_mclaren_720s': { name: 'ซูเปอร์คาร์ McLaren 720S', category: 'Cars', basePrice: 28000000, rarity: 0.2 },
    'car_bugatti_chiron': { name: 'ไฮเปอร์คาร์ Bugatti Chiron', category: 'Cars', basePrice: 300000000, rarity: 0.05 },
    'car_koenigsegg_jesko': { name: 'เมกะคาร์ Koenigsegg Jesko', category: 'Cars', basePrice: 450000000, rarity: 0.02 },
    'car_pagani_huayra': { name: 'ไฮเปอร์คาร์ Pagani Huayra', category: 'Cars', basePrice: 200000000, rarity: 0.08 },
    'car_astonmartin_db11': { name: 'รถสปอร์ต Aston Martin DB11', category: 'Cars', basePrice: 19000000, rarity: 0.5 },
    'car_classic_mustang': { name: 'รถคลาสสิก Ford Mustang 1967', category: 'Cars', basePrice: 4500000, rarity: 0.6 },
    'car_classic_jaguar_etype': { name: 'รถคลาสสิก Jaguar E-Type', category: 'Cars', basePrice: 8000000, rarity: 0.4 },
    // === รถยนต์ (Cars) - เพิ่มเติม 50 รายการ ===
    'car_audi_r8': { name: 'ซูเปอร์คาร์ Audi R8', category: 'Cars', basePrice: 18000000, rarity: 0.4 },
    'car_bmw_i8': { name: 'รถสปอร์ตไฮบริด BMW i8', category: 'Cars', basePrice: 12000000, rarity: 0.5 },
    'car_lexus_lc500': { name: 'รถสปอร์ตคูเป้ Lexus LC500', category: 'Cars', basePrice: 17000000, rarity: 0.6 },
    'car_nissan_gtr': { name: 'รถสปอร์ต Nissan GT-R', category: 'Cars', basePrice: 10000000, rarity: 0.6 },
    'car_tesla_model_s_plaid': { name: 'รถยนต์ไฟฟ้า Tesla Model S Plaid', category: 'Cars', basePrice: 8500000, rarity: 0.7 },
    'car_corvette_c8': { name: 'รถสปอร์ต Chevrolet Corvette C8', category: 'Cars', basePrice: 9500000, rarity: 0.5 },
    'car_rimac_nevera': { name: 'ไฮเปอร์คาร์ไฟฟ้า Rimac Nevera', category: 'Cars', basePrice: 220000000, rarity: 0.06 },
    'car_lotus_evija': { name: 'ไฮเปอร์คาร์ไฟฟ้า Lotus Evija', category: 'Cars', basePrice: 250000000, rarity: 0.05 },
    'car_porsche_718_cayman': { name: 'รถสปอร์ต Porsche 718 Cayman', category: 'Cars', basePrice: 6500000, rarity: 0.8 },
    'car_alfa_romeo_giulia_qf': { name: 'รถสปอร์ตซีดาน Alfa Romeo Giulia Quadrifoglio', category: 'Cars', basePrice: 8200000, rarity: 0.7 },
    'car_maserati_mc20': { name: 'ซูเปอร์คาร์ Maserati MC20', category: 'Cars', basePrice: 22000000, rarity: 0.3 },
    'car_ford_gt': { name: 'ซูเปอร์คาร์ Ford GT', category: 'Cars', basePrice: 40000000, rarity: 0.1 },
    'car_hennessey_venom_f5': { name: 'ไฮเปอร์คาร์ Hennessey Venom F5', category: 'Cars', basePrice: 280000000, rarity: 0.04 },
    'car_acura_nsx': { name: 'รถสปอร์ต Acura NSX', category: 'Cars', basePrice: 15000000, rarity: 0.5 },
    'car_bmw_m8': { name: 'รถสปอร์ต BMW M8 Competition', category: 'Cars', basePrice: 14000000, rarity: 0.5 },
    'car_audi_rs_e-tron_gt': { name: 'รถยนต์ไฟฟ้า Audi RS e-tron GT', category: 'Cars', basePrice: 9800000, rarity: 0.6 },
    'car_jaguar_f-type': { name: 'รถสปอร์ต Jaguar F-Type', category: 'Cars', basePrice: 7000000, rarity: 0.7 },
    'car_polestar_1': { name: 'รถสปอร์ตไฮบริด Polestar 1', category: 'Cars', basePrice: 13000000, rarity: 0.4 },
    'car_lucid_air_sapphire': { name: 'รถยนต์ไฟฟ้า Lucid Air Sapphire', category: 'Cars', basePrice: 9000000, rarity: 0.5 },
    'car_singer_dls': { name: 'Singer DLS (Restomod Porsche)', category: 'Cars', basePrice: 70000000, rarity: 0.1 },

    // --- รถคลาสสิก (Classic Cars) ---
    'car_classic_ferrari_250gto': { name: 'รถคลาสสิก Ferrari 250 GTO', category: 'Cars', basePrice: 2000000000, rarity: 0.01 },
    'car_classic_mercedes_300sl': { name: 'รถคลาสสิก Mercedes-Benz 300SL Gullwing', category: 'Cars', basePrice: 50000000, rarity: 0.1 },
    'car_classic_porsche_356': { name: 'รถคลาสสิก Porsche 356 Speedster', category: 'Cars', basePrice: 12000000, rarity: 0.3 },
    'car_classic_shelby_cobra': { name: 'รถคลาสสิก Shelby Cobra 427', category: 'Cars', basePrice: 60000000, rarity: 0.1 },
    'car_classic_aston_db5': { name: 'รถคลาสสิก Aston Martin DB5', category: 'Cars', basePrice: 35000000, rarity: 0.2 },
    'car_classic_lambo_miura': { name: 'รถคลาสสิก Lamborghini Miura', category: 'Cars', basePrice: 80000000, rarity: 0.08 },
    'car_classic_lambo_countach': { name: 'รถคลาสสิก Lamborghini Countach', category: 'Cars', basePrice: 25000000, rarity: 0.2 },
    'car_classic_toyota_2000gt': { name: 'รถคลาสสิก Toyota 2000GT', category: 'Cars', basePrice: 30000000, rarity: 0.2 },
    'car_classic_bmw_m1': { name: 'รถคลาสสิก BMW M1', category: 'Cars', basePrice: 22000000, rarity: 0.3 },
    'car_classic_lancia_stratos': { name: 'รถแรลลี่คลาสสิก Lancia Stratos', category: 'Cars', basePrice: 18000000, rarity: 0.3 },

    // --- SUV และ Off-road หรู ---
    'car_range_rover_autobio': { name: 'Range Rover SV Autobiography', category: 'Cars', basePrice: 15000000, rarity: 0.5 },
    'car_porsche_cayenne_turbo': { name: 'Porsche Cayenne Turbo GT', category: 'Cars', basePrice: 18000000, rarity: 0.5 },
    'car_mercedes_amg_gle63': { name: 'Mercedes-AMG GLE 63 S', category: 'Cars', basePrice: 13000000, rarity: 0.6 },
    'car_bmw_x7_alpina': { name: 'BMW Alpina XB7', category: 'Cars', basePrice: 14500000, rarity: 0.5 },
    'car_aston_dbx': { name: 'SUV Aston Martin DBX', category: 'Cars', basePrice: 19000000, rarity: 0.4 },
    'car_ferrari_purosangue': { name: 'Ferrari Purosangue', category: 'Cars', basePrice: 35000000, rarity: 0.2 },
    'car_cadillac_escalade_v': { name: 'Cadillac Escalade-V', category: 'Cars', basePrice: 12000000, rarity: 0.6 },
    'car_ford_bronco_raptor': { name: 'Ford Bronco Raptor', category: 'Cars', basePrice: 5500000, rarity: 0.8 },
    'car_jeep_wrangler_392': { name: 'Jeep Wrangler Rubicon 392', category: 'Cars', basePrice: 6000000, rarity: 0.8 },
    'car_ineos_grenadier': { name: 'Ineos Grenadier', category: 'Cars', basePrice: 7000000, rarity: 0.7 },

    'car_mercedes_s_class_maybach': { name: 'Mercedes-Maybach S-Class', category: 'Cars', basePrice: 20000000, rarity: 0.4 },
    'car_bmw_7_series': { name: 'BMW 7 Series', category: 'Cars', basePrice: 9000000, rarity: 0.7 },
    'car_audi_a8_l': { name: 'Audi A8 L', category: 'Cars', basePrice: 8500000, rarity: 0.8 },
    'car_genesis_g90': { name: 'Genesis G90', category: 'Cars', basePrice: 7800000, rarity: 0.9 },
    'car_lexus_ls500': { name: 'Lexus LS 500h', category: 'Cars', basePrice: 11000000, rarity: 0.8 },
    'car_maserati_quattroporte': { name: 'Maserati Quattroporte', category: 'Cars', basePrice: 12500000, rarity: 0.6 },
    'car_alpina_b7': { name: 'Alpina B7', category: 'Cars', basePrice: 13000000, rarity: 0.5 },
    'car_porsche_panamera_turbo': { name: 'Porsche Panamera Turbo S', category: 'Cars', basePrice: 16000000, rarity: 0.5 },
    'car_bentley_flying_spur': { name: 'Bentley Flying Spur', category: 'Cars', basePrice: 25000000, rarity: 0.3 },

    // === กระเป๋าแบรนด์เนม (Handbags) ===
    'bag_hermes_birkin': { name: 'กระเป๋า Hermes Birkin', category: 'Handbags', basePrice: 800000, rarity: 0.5 },
    'bag_hermes_kelly': { name: 'กระเป๋า Hermes Kelly', category: 'Handbags', basePrice: 750000, rarity: 0.6 },
    'bag_chanel_classic': { name: 'กระเป๋า Chanel Classic Flap', category: 'Handbags', basePrice: 350000, rarity: 0.8 },
    'bag_chanel_255': { name: 'กระเป๋า Chanel 2.55', category: 'Handbags', basePrice: 320000, rarity: 0.9 },
    'bag_dior_lady': { name: 'กระเป๋า Dior Lady Dior', category: 'Handbags', basePrice: 200000, rarity: 0.9 },
    'bag_lv_speedy': { name: 'กระเป๋า Louis Vuitton Speedy', category: 'Handbags', basePrice: 60000, rarity: 1.0 },
    'bag_goyard_tote': { name: 'กระเป๋า Goyard St. Louis Tote', category: 'Handbags', basePrice: 85000, rarity: 0.8 },
    'bag_celine_luggage': { name: 'กระเป๋า Celine Luggage Tote', category: 'Handbags', basePrice: 120000, rarity: 0.9 },
    'bag_bottega_pouch': { name: 'กระเป๋า Bottega Veneta The Pouch', category: 'Handbags', basePrice: 110000, rarity: 0.8 },
    'bag_hermes_picotin': { name: 'กระเป๋า Hermes Picotin Lock', category: 'Handbags', basePrice: 150000, rarity: 0.8 },
    'bag_hermes_evelyne': { name: 'กระเป๋า Hermes Evelyne', category: 'Handbags', basePrice: 130000, rarity: 0.9 },
    'bag_chanel_boy': { name: 'กระเป๋า Chanel Boy Bag', category: 'Handbags', basePrice: 280000, rarity: 0.7 },
    'bag_chanel_woc': { name: 'กระเป๋า Chanel Wallet on Chain (WOC)', category: 'Handbags', basePrice: 120000, rarity: 0.9 },
    'bag_chanel_gabrielle': { name: 'กระเป๋า Chanel Gabrielle', category: 'Handbags', basePrice: 250000, rarity: 0.6 },
    'bag_lv_neverfull': { name: 'กระเป๋า Louis Vuitton Neverfull', category: 'Handbags', basePrice: 75000, rarity: 1.0 },
    'bag_lv_alma': { name: 'กระเป๋า Louis Vuitton Alma', category: 'Handbags', basePrice: 85000, rarity: 0.9 },
    'bag_lv_capucines': { name: 'กระเป๋า Louis Vuitton Capucines', category: 'Handbags', basePrice: 280000, rarity: 0.6 },
    'bag_lv_onthego': { name: 'กระเป๋า Louis Vuitton Onthego', category: 'Handbags', basePrice: 130000, rarity: 0.8 },
    'bag_dior_saddle': { name: 'กระเป๋า Dior Saddle Bag', category: 'Handbags', basePrice: 180000, rarity: 0.7 },
    'bag_dior_booktote': { name: 'กระเป๋า Dior Book Tote', category: 'Handbags', basePrice: 150000, rarity: 0.8 },
    'bag_prada_galleria': { name: 'กระเป๋า Prada Saffiano Galleria', category: 'Handbags', basePrice: 140000, rarity: 0.9 },
    'bag_prada_re-edition': { name: 'กระเป๋า Prada Re-Edition 2005', category: 'Handbags', basePrice: 65000, rarity: 1.0 },
    'bag_gucci_marmont': { name: 'กระเป๋า Gucci GG Marmont', category: 'Handbags', basePrice: 95000, rarity: 1.0 },
    'bag_gucci_dionysus': { name: 'กระเป๋า Gucci Dionysus', category: 'Handbags', basePrice: 130000, rarity: 0.8 },
    'bag_gucci_jackie': { name: 'กระเป๋า Gucci Jackie 1961', category: 'Handbags', basePrice: 110000, rarity: 0.9 },
    'bag_ysl_loulou': { name: 'กระเป๋า YSL Loulou', category: 'Handbags', basePrice: 125000, rarity: 0.9 },
    'bag_ysl_sunset': { name: 'กระเป๋า YSL Sunset', category: 'Handbags', basePrice: 115000, rarity: 0.9 },
    'bag_celine_triomphe': { name: 'กระเป๋า Celine Triomphe', category: 'Handbags', basePrice: 160000, rarity: 0.8 },
    'bag_celine_belt': { name: 'กระเป๋า Celine Belt Bag', category: 'Handbags', basePrice: 110000, rarity: 0.9 },
    'bag_loewe_puzzle': { name: 'กระเป๋า Loewe Puzzle', category: 'Handbags', basePrice: 140000, rarity: 0.7 },
    'bag_loewe_gate': { name: 'กระเป๋า Loewe Gate', category: 'Handbags', basePrice: 100000, rarity: 0.8 },
    'bag_bottega_jodie': { name: 'กระเป๋า Bottega Veneta Jodie', category: 'Handbags', basePrice: 150000, rarity: 0.7 },
    'bag_bottega_cassette': { name: 'กระเป๋า Bottega Veneta Cassette', category: 'Handbags', basePrice: 135000, rarity: 0.8 },
    'bag_chloe_marcie': { name: 'กระเป๋า Chloé Marcie', category: 'Handbags', basePrice: 70000, rarity: 1.0 },
    'bag_chloe_drew': { name: 'กระเป๋า Chloé Drew', category: 'Handbags', basePrice: 65000, rarity: 1.0 },
    'bag_givenchy_antigona': { name: 'กระเป๋า Givenchy Antigona', category: 'Handbags', basePrice: 90000, rarity: 0.9 },
    'bag_valentino_rockstud': { name: 'กระเป๋า Valentino Garavani Rockstud', category: 'Handbags', basePrice: 105000, rarity: 0.8 },
    'bag_mcm_stark': { name: 'กระเป๋าเป้ MCM Stark', category: 'Handbags', basePrice: 40000, rarity: 1.0 },
    'bag_longchamp_lepliage': { name: 'กระเป๋า Longchamp Le Pliage', category: 'Handbags', basePrice: 5000, rarity: 1.0 },
    'bag_delvaux_brillant': { name: 'กระเป๋า Delvaux Brillant', category: 'Handbags', basePrice: 280000, rarity: 0.5 },
    'bag_moynat_rejan': { name: 'กระเป๋า Moynat Réjane', category: 'Handbags', basePrice: 250000, rarity: 0.6 },
    'bag_fauré_le_page': { name: 'กระเป๋า Faure Le Page Daily Battle', category: 'Handbags', basePrice: 60000, rarity: 0.9 },
    'bag_jacquemus_chiquito': { name: 'กระเป๋า Jacquemus Le Chiquito', category: 'Handbags', basePrice: 25000, rarity: 0.9 },
    'bag_the_row_margaux': { name: 'กระเป๋า The Row Margaux', category: 'Handbags', basePrice: 220000, rarity: 0.5 },
    'bag_alaia_mina': { name: 'กระเป๋า Alaïa Mina', category: 'Handbags', basePrice: 110000, rarity: 0.7 },
    'bag_mulberry_alexa': { name: 'กระเป๋า Mulberry Alexa', category: 'Handbags', basePrice: 55000, rarity: 1.0 },
    'bag_proenza_schouler_ps1': { name: 'กระเป๋า Proenza Schouler PS1', category: 'Handbags', basePrice: 80000, rarity: 0.9 },
    'bag_tory_burch_tote': { name: 'กระเป๋า Tory Burch Ella Tote', category: 'Handbags', basePrice: 15000, rarity: 1.0 },
    'bag_kate_spade_tote': { name: 'กระเป๋า Kate Spade All Day Tote', category: 'Handbags', basePrice: 12000, rarity: 1.0 },
    'bag_coach_tabby': { name: 'กระเป๋า Coach Tabby', category: 'Handbags', basePrice: 22000, rarity: 1.0 },
    'bag_miu_miu_wander': { name: 'กระเป๋า Miu Miu Wander', category: 'Handbags', basePrice: 95000, rarity: 0.8 },
    'bag_burberry_lola': { name: 'กระเป๋า Burberry Lola', category: 'Handbags', basePrice: 88000, rarity: 0.9 },
    'bag_alexander_mcqueen_skull': { name: 'กระเป๋า Alexander McQueen Skull Four Ring', category: 'Handbags', basePrice: 92000, rarity: 0.7 },
    'bag_versace_la_medusa': { name: 'กระเป๋า Versace La Medusa', category: 'Handbags', basePrice: 100000, rarity: 0.7 },
    'bag_off_white_binder_clip': { name: 'กระเป๋า Off-White Binder Clip', category: 'Handbags', basePrice: 60000, rarity: 0.8 },
    'bag_by_far_rachel': { name: 'กระเป๋า BY FAR Rachel', category: 'Handbags', basePrice: 18000, rarity: 1.0 },
    'bag_staud_moon': { name: 'กระเป๋า Staud Moon Bag', category: 'Handbags', basePrice: 15000, rarity: 1.0 },
    'bag_coperni_swipe': { name: 'กระเป๋า Coperni Swipe Bag', category: 'Handbags', basePrice: 28000, rarity: 0.9 },
    'bag_judith_leiber_couture': { name: 'กระเป๋าคลัทช์ Judith Leiber Couture', category: 'Handbags', basePrice: 200000, rarity: 0.5 },



    // === งานศิลปะ (Art) ===
    'art_picasso_print': { name: 'ภาพพิมพ์ลิมิเต็ดโดย Picasso', category: 'Art', basePrice: 1500000, rarity: 0.5 },
    'art_warhol_print': { name: 'ภาพพิมพ์ซิลค์สกรีนโดย Andy Warhol', category: 'Art', basePrice: 3000000, rarity: 0.4 },
    'art_banksy_piece': { name: 'ผลงานศิลปะโดย Banksy', category: 'Art', basePrice: 12000000, rarity: 0.2 },
    'art_thai_master': { name: 'ภาพวาดโดยศิลปินชั้นครูของไทย', category: 'Art', basePrice: 2500000, rarity: 0.6 },
    'art_sculpture_modern': { name: 'ประติมากรรมสมัยใหม่', category: 'Art', basePrice: 2000000, rarity: 0.7 },
    'art_impressionist_painting': { name: 'ภาพวาดสไตล์ Impressionist', category: 'Art', basePrice: 8000000, rarity: 0.3 },
    'art_ancient_artifact': { name: 'โบราณวัตถุล้ำค่า', category: 'Art', basePrice: 15000000, rarity: 0.1 },
    'art_nft_cryptopunk': { name: 'NFT CryptoPunk', category: 'Art', basePrice: 5000000, rarity: 0.2 },
    'art_da_vinci_codex': { name: 'สมุดบันทึก Leonardo da Vinci (จำลอง)', category: 'Art', basePrice: 5000000, rarity: 0.2 },
    'art_michelangelo_david': { name: 'รูปปั้น David by Michelangelo (จำลอง)', category: 'Art', basePrice: 7500000, rarity: 0.1 },
    'art_rembrandt_nightwatch': { name: 'ภาพพิมพ์ The Night Watch by Rembrandt', category: 'Art', basePrice: 2200000, rarity: 0.4 },
    'art_van_gogh_starry': { name: 'ภาพพิมพ์ Starry Night by Van Gogh', category: 'Art', basePrice: 4000000, rarity: 0.3 },
    'art_monet_lilies': { name: 'ภาพพิมพ์ Water Lilies by Monet', category: 'Art', basePrice: 3500000, rarity: 0.4 },
    'art_dali_persistence': { name: 'ภาพพิมพ์ The Persistence of Memory by Dalí', category: 'Art', basePrice: 2800000, rarity: 0.4 },
    'art_klimt_kiss': { name: 'ภาพพิมพ์ The Kiss by Klimt', category: 'Art', basePrice: 3200000, rarity: 0.3 },
    'art_munch_scream': { name: 'ภาพพิมพ์ The Scream by Munch', category: 'Art', basePrice: 5500000, rarity: 0.2 },
    'art_basquiat_skull': { name: 'ผลงานกราฟฟิตี้โดย Jean-Michel Basquiat', category: 'Art', basePrice: 25000000, rarity: 0.1 },
    'art_rothko_colorfield': { name: 'ภาพวาด Color Field โดย Mark Rothko', category: 'Art', basePrice: 30000000, rarity: 0.1 },
    'art_pollock_drip': { name: 'ภาพวาด Drip Painting โดย Jackson Pollock', category: 'Art', basePrice: 45000000, rarity: 0.08 },
    'art_lichtenstein_pop': { name: 'ภาพวาด Pop Art โดย Roy Lichtenstein', category: 'Art', basePrice: 6000000, rarity: 0.3 },
    'art_haring_street': { name: 'ผลงาน Street Art โดย Keith Haring', category: 'Art', basePrice: 4800000, rarity: 0.4 },
    'art_gerhard_richter': { name: 'ภาพวาด Abstract โดย Gerhard Richter', category: 'Art', basePrice: 28000000, rarity: 0.1 },
    'art_chalermchai_kositpipat': { name: 'ภาพวาดโดย อ.เฉลิมชัย โฆษิตพิพัฒน์', category: 'Art', basePrice: 8000000, rarity: 0.2 },
    'art_thawan_duchanee': { name: 'ภาพวาดโดย อ.ถวัลย์ ดัชนี', category: 'Art', basePrice: 7500000, rarity: 0.2 },
    'art_photography_ansel': { name: 'ภาพถ่ายขาวดำโดย Ansel Adams', category: 'Art', basePrice: 900000, rarity: 0.5 },
    'art_photography_cindy': { name: 'ภาพถ่ายบุคคลโดย Cindy Sherman', category: 'Art', basePrice: 1200000, rarity: 0.4 },
    'art_sculpture_giacometti': { name: 'ประติมากรรมโดย Alberto Giacometti', category: 'Art', basePrice: 55000000, rarity: 0.05 },
    'art_sculpture_brancusi': { name: 'ประติมากรรมโดย Constantin Brâncuși', category: 'Art', basePrice: 65000000, rarity: 0.04 },
    'art_sculpture_henry_moore': { name: 'ประติมากรรมโดย Henry Moore', category: 'Art', basePrice: 15000000, rarity: 0.2 },
    'art_sculpture_auguste_rodin': { name: 'ประติมากรรม The Thinker by Rodin (จำลอง)', category: 'Art', basePrice: 4500000, rarity: 0.3 },
    'art_nft_beeple': { name: 'ผลงาน NFT โดย Beeple', category: 'Art', basePrice: 10000000, rarity: 0.1 },
    'art_nft_bayc': { name: 'NFT Bored Ape Yacht Club', category: 'Art', basePrice: 3500000, rarity: 0.3 },
    'art_chinese_porcelain': { name: 'เครื่องกระเบื้องลายครามสมัยราชวงศ์หมิง', category: 'Art', basePrice: 20000000, rarity: 0.1 },
    'art_japanese_woodblock': { name: 'ภาพพิมพ์แกะไม้ Ukiyo-e ญี่ปุ่น', category: 'Art', basePrice: 700000, rarity: 0.6 },
    'art_egyptian_sarcophagus': { name: 'โลงศพอียิปต์โบราณ (จำลอง)', category: 'Art', basePrice: 13000000, rarity: 0.2 },
    'art_roman_bust': { name: 'รูปปั้นครึ่งตัวจักรพรรดิโรมัน', category: 'Art', basePrice: 3800000, rarity: 0.4 },
    'art_viking_sword': { name: 'ดาบไวกิ้งโบราณ', category: 'Art', basePrice: 1200000, rarity: 0.5 },
    'art_samurai_armor': { name: 'ชุดเกราะซามูไรโบราณ', category: 'Art', basePrice: 2800000, rarity: 0.4 },
    'art_frida_kahlo': { name: 'ภาพวาด Self-portrait โดย Frida Kahlo', category: 'Art', basePrice: 22000000, rarity: 0.1 },
    'art_georgia_okeeffe': { name: 'ภาพวาดดอกไม้โดย Georgia O\'Keeffe', category: 'Art', basePrice: 17000000, rarity: 0.2 },
    'art_edward_hopper': { name: 'ภาพพิมพ์ Nighthawks by Edward Hopper', category: 'Art', basePrice: 7000000, rarity: 0.3 },
    'art_rene_magritte': { name: 'ภาพวาด Surrealist โดย René Magritte', category: 'Art', basePrice: 9000000, rarity: 0.2 },
    'art_joan_miro': { name: 'ภาพวาด Abstract โดย Joan Miró', category: 'Art', basePrice: 11000000, rarity: 0.2 },
    'art_wassily_kandinsky': { name: 'ภาพวาด Composition VIII by Kandinsky', category: 'Art', basePrice: 14000000, rarity: 0.2 },
    'art_piet_mondrian': { name: 'ภาพวาด Neo-Plasticism โดย Piet Mondrian', category: 'Art', basePrice: 16000000, rarity: 0.1 },
    'art_lucian_freud': { name: 'ภาพวาดบุคคลโดย Lucian Freud', category: 'Art', basePrice: 19000000, rarity: 0.1 },
    'art_francis_bacon': { name: 'ภาพวาด Triptych โดย Francis Bacon', category: 'Art', basePrice: 38000000, rarity: 0.08 },
    'art_david_hockney': { name: 'ภาพวาดสระว่ายน้ำโดย David Hockney', category: 'Art', basePrice: 21000000, rarity: 0.1 },
    'art_ai_weiwei': { name: 'ผลงานศิลปะจัดวางโดย Ai Weiwei', category: 'Art', basePrice: 8500000, rarity: 0.3 },
    'art_takashi_murakami': { name: 'ผลงาน Superflat โดย Takashi Murakami', category: 'Art', basePrice: 6000000, rarity: 0.4 },
    'art_cecily_brown': { name: 'ภาพวาด Abstract Expressionist โดย Cecily Brown', category: 'Art', basePrice: 7000000, rarity: 0.3 },
    'art_anselm_kiefer': { name: 'ผลงาน Mixed Media ขนาดใหญ่โดย Anselm Kiefer', category: 'Art', basePrice: 13000000, rarity: 0.2 },
    'art_zaha_hadid_furniture': { name: 'เฟอร์นิเจอร์ดีไซน์โดย Zaha Hadid', category: 'Art', basePrice: 3500000, rarity: 0.4 },
    'art_marc_newson_chair': { name: 'เก้าอี้ Lockheed Lounge โดย Marc Newson', category: 'Art', basePrice: 100000000, rarity: 0.03 },
    'art_manuscript_illuminated': { name: 'หนังสือโบราณเขียนมือ (Illuminated Manuscript)', category: 'Art', basePrice: 9500000, rarity: 0.2 },
    'art_tapestry_medieval': { name: 'พรมทอโบราณสมัยยุคกลาง', category: 'Art', basePrice: 4200000, rarity: 0.4 },
    'art_stained_glass': { name: 'หน้าต่างกระจกสีโบราณ (Stained Glass)', category: 'Art', basePrice: 2800000, rarity: 0.5 },
    'art_gothic_sculpture': { name: 'ประติมากรรมยุคโกธิค', category: 'Art', basePrice: 5800000, rarity: 0.3 },



    // === เครื่องประดับ (Jewelry) ===
    'jewelry_diamond_ring': { name: 'แหวนเพชร 5 กะรัต', category: 'Jewelry', basePrice: 3000000, rarity: 0.5 },
    'jewelry_cartier_love': { name: 'กำไล Cartier Love Bracelet', category: 'Jewelry', basePrice: 250000, rarity: 0.9 },
    'jewelry_tiffany_necklace': { name: 'สร้อยคอเพชร Tiffany & Co.', category: 'Jewelry', basePrice: 500000, rarity: 0.8 },
    'jewelry_ruby_earrings': { name: 'ต่างหูทับทิมสยาม', category: 'Jewelry', basePrice: 1200000, rarity: 0.4 },
    'jewelry_sapphire_brooch': { name: 'เข็มกลัดไพลินซีลอน', category: 'Jewelry', basePrice: 900000, rarity: 0.6 },
    'jewelry_pearl_set': { name: 'ชุดเครื่องประดับมุก South Sea', category: 'Jewelry', basePrice: 700000, rarity: 0.7 },
    // ตัวอย่าง (อ้างอิงจากต้นฉบับของคุณ)
  "jewelry_diamond_ring_5ct_F_VS1": { "name": "แหวนเพชร 5 กะรัต (น้ำ 98/VS1)", "category": "Jewelry", "basePrice": 3000000, "rarity": 0.5 },

  // 1. แหวนเพชร 5 กะรัต (5.00 - 5.99 ct) - เน้นคุณภาพสูง-กลาง
  "jewelry_diamond_ring_5ct_D_FL": { "name": "แหวนเพชร 5 กะรัต (น้ำ 100/ไร้ตำหนิ)", "category": "Jewelry", "basePrice": 8500000, "rarity": 0.98 },
  "jewelry_diamond_ring_5ct_D_VVS1": { "name": "แหวนเพชร 5 กะรัต (น้ำ 100/VVS1)", "category": "Jewelry", "basePrice": 7000000, "rarity": 0.95 },
  "jewelry_diamond_ring_5ct_E_VS2": { "name": "แหวนเพชร 5 กะรัต (น้ำ 99/VS2)", "category": "Jewelry", "basePrice": 4800000, "rarity": 0.88 },
  "jewelry_diamond_ring_5ct_G_SI1": { "name": "แหวนเพชร 5 กะรัต (น้ำ 97/SI1)", "category": "Jewelry", "basePrice": 2500000, "rarity": 0.45 },
  "jewelry_diamond_ring_5ct_H_I1": { "name": "แหวนเพชร 5 กะรัต (น้ำ 96/มีตำหนิ)", "category": "Jewelry", "basePrice": 1200000, "rarity": 0.25 },

  // 2. แหวนเพชร 3 กะรัต (3.00 - 3.99 ct) - คุณภาพหลากหลาย
  "jewelry_diamond_ring_3ct_D_IF": { "name": "แหวนเพชร 3 กะรัต (น้ำ 100/IF)", "category": "Jewelry", "basePrice": 3500000, "rarity": 0.90 },
  "jewelry_diamond_ring_3ct_E_VVS2": { "name": "แหวนเพชร 3 กะรัต (น้ำ 99/VVS2)", "category": "Jewelry", "basePrice": 2800000, "rarity": 0.85 },
  "jewelry_diamond_ring_3ct_G_VS1": { "name": "แหวนเพชร 3 กะรัต (น้ำ 97/VS1)", "category": "Jewelry", "basePrice": 1800000, "rarity": 0.75 },
  "jewelry_diamond_ring_3ct_I_SI2": { "name": "แหวนเพชร 3 กะรัต (น้ำ 95/SI2)", "category": "Jewelry", "basePrice": 850000, "rarity": 0.40 },
  "jewelry_diamond_ring_3ct_J_I2": { "name": "แหวนเพชร 3 กะรัต (น้ำ 94/มีตำหนิ)", "category": "Jewelry", "basePrice": 500000, "rarity": 0.20 },

  // 3. แหวนเพชร 2 กะรัต (2.00 - 2.99 ct) - เน้นคุณภาพที่เข้าถึงได้
  "jewelry_diamond_ring_2ct_D_VVS1": { "name": "แหวนเพชร 2 กะรัต (น้ำ 100/VVS1)", "category": "Jewelry", "basePrice": 1750000, "rarity": 0.80 },
  "jewelry_diamond_ring_2ct_F_VS2": { "name": "แหวนเพชร 2 กะรัต (น้ำ 98/VS2)", "category": "Jewelry", "basePrice": 950000, "rarity": 0.70 },
  "jewelry_diamond_ring_2ct_H_SI1": { "name": "แหวนเพชร 2 กะรัต (น้ำ 96/SI1)", "category": "Jewelry", "basePrice": 600000, "rarity": 0.60 },
  "jewelry_diamond_ring_2ct_J_SI2": { "name": "แหวนเพชร 2 กะรัต (น้ำ 94/SI2)", "category": "Jewelry", "basePrice": 350000, "rarity": 0.50 },
  "jewelry_diamond_ring_2ct_K_I1": { "name": "แหวนเพชร 2 กะรัต (น้ำ 93/มีตำหนิ)", "category": "Jewelry", "basePrice": 200000, "rarity": 0.35 },

  // 4. แหวนเพชร 1 กะรัต (1.00 - 1.99 ct) - มาตรฐานยอดนิยม
  "jewelry_diamond_ring_1ct_D_IF": { "name": "แหวนเพชร 1 กะรัต (น้ำ 100/IF)", "category": "Jewelry", "basePrice": 600000, "rarity": 0.78 },
  "jewelry_diamond_ring_1ct_E_VVS2": { "name": "แหวนเพชร 1 กะรัต (น้ำ 99/VVS2)", "category": "Jewelry", "basePrice": 420000, "rarity": 0.72 },
  "jewelry_diamond_ring_1ct_G_VS1": { "name": "แหวนเพชร 1 กะรัต (น้ำ 97/VS1)", "category": "Jewelry", "basePrice": 280000, "rarity": 0.65 },
  "jewelry_diamond_ring_1ct_H_VS2": { "name": "แหวนเพชร 1 กะรัต (น้ำ 96/VS2)", "category": "Jewelry", "basePrice": 190000, "rarity": 0.55 },
  "jewelry_diamond_ring_1ct_I_SI1": { "name": "แหวนเพชร 1 กะรัต (น้ำ 95/SI1)", "category": "Jewelry", "basePrice": 120000, "rarity": 0.48 },
  "jewelry_diamond_ring_1ct_J_SI2": { "name": "แหวนเพชร 1 กะรัต (น้ำ 94/SI2)", "category": "Jewelry", "basePrice": 80000, "rarity": 0.38 },
  "jewelry_diamond_ring_1ct_K_I1": { "name": "แหวนเพชร 1 กะรัต (น้ำ 93/มีตำหนิ)", "category": "Jewelry", "basePrice": 60000, "rarity": 0.30 },

  // 5. แหวนเพชร 50 สตางค์ (0.50 - 0.99 ct) - ขนาดเริ่มต้น
  "jewelry_diamond_ring_0_75ct_E_VVS1": { "name": "แหวนเพชร 75 ตัง (น้ำ 99/VVS1)", "category": "Jewelry", "basePrice": 250000, "rarity": 0.70 },
  "jewelry_diamond_ring_0_75ct_H_VS2": { "name": "แหวนเพชร 75 ตัง (น้ำ 96/VS2)", "category": "Jewelry", "basePrice": 130000, "rarity": 0.52 },
  "jewelry_diamond_ring_0_50ct_D_IF": { "name": "แหวนเพชร 50 ตัง (น้ำ 100/IF)", "category": "Jewelry", "basePrice": 180000, "rarity": 0.68 },
  "jewelry_diamond_ring_0_50ct_G_VS1": { "name": "แหวนเพชร 50 ตัง (น้ำ 97/VS1)", "category": "Jewelry", "basePrice": 90000, "rarity": 0.58 },
  "jewelry_diamond_ring_0_50ct_I_SI1": { "name": "แหวนเพชร 50 ตัง (น้ำ 95/SI1)", "category": "Jewelry", "basePrice": 50000, "rarity": 0.42 },

  // 6. แหวนเพชรทรงแฟนซี (Fancy Cuts)
  "jewelry_diamond_ring_4ct_Oval_E_VVS2": { "name": "แหวนเพชร 4 กะรัต ทรง Oval (น้ำ 99/VVS2)", "category": "Jewelry", "basePrice": 3500000, "rarity": 0.82 },
  "jewelry_diamond_ring_3ct_Princess_G_VS1": { "name": "แหวนเพชร 3 กะรัต ทรง Princess (น้ำ 97/VS1)", "category": "Jewelry", "basePrice": 1600000, "rarity": 0.73 },
  "jewelry_diamond_ring_2ct_Emerald_H_VS2": { "name": "แหวนเพชร 2 กะรัต ทรง Emerald (น้ำ 96/VS2)", "category": "Jewelry", "basePrice": 800000, "rarity": 0.63 },
  "jewelry_diamond_ring_1_5ct_Pear_F_VS1": { "name": "แหวนเพชร 1.5 กะรัต ทรง Pear (น้ำ 98/VS1)", "category": "Jewelry", "basePrice": 750000, "rarity": 0.68 },
  "jewelry_diamond_ring_1ct_Cushion_I_SI1": { "name": "แหวนเพชร 1 กะรัต ทรง Cushion (น้ำ 95/SI1)", "category": "Jewelry", "basePrice": 100000, "rarity": 0.45 },

  // 7. แหวนเพชรสีแฟนซี (Fancy Color Diamonds)
  "jewelry_diamond_ring_3ct_FancyPink": { "name": "แหวนเพชร 3 กะรัต Fancy Pink", "category": "Jewelry", "basePrice": 15000000, "rarity": 0.99 },
  "jewelry_diamond_ring_2ct_FancyBlue": { "name": "แหวนเพชร 2 กะรัต Fancy Vivid Blue", "category": "Jewelry", "basePrice": 10000000, "rarity": 0.97 },
  "jewelry_diamond_ring_1ct_FancyYellow": { "name": "แหวนเพชร 1 กะรัต Fancy Intense Yellow", "category": "Jewelry", "basePrice": 800000, "rarity": 0.85 },

  // 8. แหวนเพชร Lab-Grown (ราคาถูกกว่าเพชรธรรมชาติมาก)
  "jewelry_diamond_ring_5ct_Lab_D_VVS1": { "name": "แหวนเพชร Lab-Grown 5 กะรัต (น้ำ 100/VVS1)", "category": "Jewelry", "basePrice": 350000, "rarity": 0.70 },
  "jewelry_diamond_ring_2ct_Lab_H_VS2": { "name": "แหวนเพชร Lab-Grown 2 กะรัต (น้ำ 96/VS2)", "category": "Jewelry", "basePrice": 60000, "rarity": 0.55 },
  "jewelry_diamond_ring_1ct_Lab_J_SI1": { "name": "แหวนเพชร Lab-Grown 1 กะรัต (น้ำ 94/SI1)", "category": "Jewelry", "basePrice": 20000, "rarity": 0.40 },

  // 9. แหวนเพชรเม็ดเล็ก (Accent Diamonds)
  "jewelry_diamond_ring_0_3ct_D_VVS1": { "name": "แหวนเพชร 30 ตัง (น้ำ 100/VVS1)", "category": "Jewelry", "basePrice": 80000, "rarity": 0.60 },
  "jewelry_diamond_ring_0_2ct_H_SI1": { "name": "แหวนเพชร 20 ตัง (น้ำ 96/SI1)", "category": "Jewelry", "basePrice": 30000, "rarity": 0.45 },
  "jewelry_diamond_ring_0_1ct_I_SI2": { "name": "แหวนเพชร 10 ตัง (น้ำ 95/SI2)", "category": "Jewelry", "basePrice": 15000, "rarity": 0.30 },

  // 10. แหวนเพชรน้ำหนักเยอะรวม (Total Carat Weight - TCW)
  "jewelry_diamond_ring_8ct_TCW_H_VS1": { "name": "แหวนเพชรรวม 8 กะรัต (หลายเม็ด/น้ำ 96/VS1)", "category": "Jewelry", "basePrice": 3500000, "rarity": 0.88 },
  "jewelry_diamond_ring_6ct_TCW_I_SI2": { "name": "แหวนเพชรรวม 6 กะรัต (หลายเม็ด/น้ำ 95/SI2)", "category": "Jewelry", "basePrice": 1500000, "rarity": 0.65 },

  // 11. แหวนเพชรขนาดใหญ่พิเศษ (Big Carat)
  "jewelry_diamond_ring_10ct_D_VVS1": { "name": "แหวนเพชร 10 กะรัต (น้ำ 100/VVS1)", "category": "Jewelry", "basePrice": 20000000, "rarity": 0.999 },
  "jewelry_diamond_ring_8ct_E_VS2": { "name": "แหวนเพชร 8 กะรัต (น้ำ 99/VS2)", "category": "Jewelry", "basePrice": 8000000, "rarity": 0.93 },

  // 12. แหวนเพชรที่มีสีต่ำ/ตำหนิมาก (Low Quality)
  "jewelry_diamond_ring_4ct_K_I2": { "name": "แหวนเพชร 4 กะรัต (น้ำ 93/มีตำหนิมาก)", "category": "Jewelry", "basePrice": 600000, "rarity": 0.15 },
  "jewelry_diamond_ring_2ct_L_I3": { "name": "แหวนเพชร 2 กะรัต (น้ำ 92/ตำหนิชัดเจน)", "category": "Jewelry", "basePrice": 150000, "rarity": 0.10 },

  // 13. แหวนเพชรที่มีการเจียระไนพิเศษ (Cut Grade)
  "jewelry_diamond_ring_1ct_D_VVS1_3EX": { "name": "แหวนเพชร 1 กะรัต (น้ำ 100/VVS1/3Excellent Cut)", "category": "Jewelry", "basePrice": 450000, "rarity": 0.75 },
  "jewelry_diamond_ring_2ct_G_VS2_Ideal": { "name": "แหวนเพชร 2 กะรัต (น้ำ 97/VS2/Ideal Cut)", "category": "Jewelry", "basePrice": 1200000, "rarity": 0.78 },

  // 14. การรวมกันของขนาดและคุณภาพที่แตกต่างกัน
  "jewelry_diamond_ring_4_5ct_F_VS1": { "name": "แหวนเพชร 4.5 กะรัต (น้ำ 98/VS1)", "category": "Jewelry", "basePrice": 3200000, "rarity": 0.77 },
  "jewelry_diamond_ring_3_5ct_H_VVS2": { "name": "แหวนเพชร 3.5 กะรัต (น้ำ 96/VVS2)", "category": "Jewelry", "basePrice": 2200000, "rarity": 0.80 },
  "jewelry_diamond_ring_2_5ct_E_SI1": { "name": "แหวนเพชร 2.5 กะรัต (น้ำ 99/SI1)", "category": "Jewelry", "basePrice": 1100000, "rarity": 0.65 },
  "jewelry_diamond_ring_1_2ct_G_VS2": { "name": "แหวนเพชร 1.2 กะรัต (น้ำ 97/VS2)", "category": "Jewelry", "basePrice": 230000, "rarity": 0.58 },
  "jewelry_diamond_ring_0_8ct_F_VVS1": { "name": "แหวนเพชร 80 ตัง (น้ำ 98/VVS1)", "category": "Jewelry", "basePrice": 220000, "rarity": 0.67 },

  // 15. แหวนเพชรที่เน้นราคาย่อมเยา
  "jewelry_diamond_ring_1ct_M_I1": { "name": "แหวนเพชร 1 กะรัต (น้ำ 91/มีตำหนิ)", "category": "Jewelry", "basePrice": 45000, "rarity": 0.25 },
  "jewelry_diamond_ring_0_5ct_K_I2": { "name": "แหวนเพชร 50 ตัง (น้ำ 93/ตำหนิชัดเจน)", "category": "Jewelry", "basePrice": 25000, "rarity": 0.18 },
  "jewelry_diamond_ring_0_25ct_J_SI2": { "name": "แหวนเพชร 25 ตัง (น้ำ 94/SI2)", "category": "Jewelry", "basePrice": 18000, "rarity": 0.35 },

  // 16. แหวนเพชรที่ใช้เพชรข้าง
  "jewelry_diamond_ring_1_5ct_w_sides_G_VS2": { "name": "แหวนเพชร 1.5 กะรัต พร้อมเพชรข้าง (น้ำ 97/VS2)", "category": "Jewelry", "basePrice": 850000, "rarity": 0.68 },
  "jewelry_diamond_ring_2ct_w_halo_H_SI1": { "name": "แหวนเพชร 2 กะรัต ล้อมเพชร (น้ำ 96/SI1)", "category": "Jewelry", "basePrice": 700000, "rarity": 0.62 },
  "jewelry_diamond_ring_3ct_w_pave_E_VVS1": { "name": "แหวนเพชร 3 กะรัต พร้อม Pave (น้ำ 99/VVS1)", "category": "Jewelry", "basePrice": 3100000, "rarity": 0.87 },

  // 17. แหวนเพชรที่มีรูปทรงและราคาเฉพาะ
  "jewelry_diamond_ring_1ct_Asscher_G_VVS2": { "name": "แหวนเพชร 1 กะรัต ทรง Asscher (น้ำ 97/VVS2)", "category": "Jewelry", "basePrice": 350000, "rarity": 0.70 },
  "jewelry_diamond_ring_6ct_Radiant_I_VS1": { "name": "แหวนเพชร 6 กะรัต ทรง Radiant (น้ำ 95/VS1)", "category": "Jewelry", "basePrice": 3800000, "rarity": 0.84 },
  "jewelry_diamond_ring_7ct_Cushion_K_SI2": { "name": "แหวนเพชร 7 กะรัต ทรง Cushion (น้ำ 93/SI2)", "category": "Jewelry", "basePrice": 2500000, "rarity": 0.60 },

  // 18. แหวนเพชรขนาดกลางที่มีคุณภาพดี
  "jewelry_diamond_ring_1_8ct_D_VS1": { "name": "แหวนเพชร 1.8 กะรัต (น้ำ 100/VS1)", "category": "Jewelry", "basePrice": 800000, "rarity": 0.78 },
  "jewelry_diamond_ring_2_2ct_F_VVS2": { "name": "แหวนเพชร 2.2 กะรัต (น้ำ 98/VVS2)", "category": "Jewelry", "basePrice": 1500000, "rarity": 0.80 },



    // === ไวน์และสุราชั้นเลิศ (Fine Wines & Spirits) ===
    'wine_romanee_conti': { name: 'ไวน์ Domaine de la Romanée-Conti', category: 'Fine Wines', basePrice: 800000, rarity: 0.1 },
    'wine_bordeaux_1982': { name: 'ไวน์ Bordeaux ปี 1982', category: 'Fine Wines', basePrice: 250000, rarity: 0.3 },
    'wine_screaming_eagle': { name: 'ไวน์ Screaming Eagle Cabernet Sauvignon', category: 'Fine Wines', basePrice: 180000, rarity: 0.2 },
    'whisky_macallan_18': { name: 'วิสกี้ The Macallan 18 Year Old', category: 'Spirits', basePrice: 25000, rarity: 0.8 },
    'whisky_yamazaki_18': { name: 'วิสกี้ญี่ปุ่น Yamazaki 18 Year Old', category: 'Spirits', basePrice: 45000, rarity: 0.5 },
    'cognac_louis_xiii': { name: 'คอนญัก Louis XIII de Rémy Martin', category: 'Spirits', basePrice: 150000, rarity: 0.4 },
    // 1. Romanée-Conti Grand Cru (RC) - ไร่ที่แพงที่สุดและหายากที่สุด
  "wine_romanee_conti_2018_RC": { "name": "ไวน์ Romanée-Conti Grand Cru (วินเทจ 2018)", "category": "Fine Wines", "basePrice": 1200000, "rarity": 0.85 },
  "wine_romanee_conti_2000_RC": { "name": "ไวน์ Romanée-Conti Grand Cru (วินเทจ 2000)", "category": "Fine Wines", "basePrice": 1150000, "rarity": 0.88 },
  "wine_romanee_conti_1985_RC": { "name": "ไวน์ Romanée-Conti Grand Cru (วินเทจ 1985) - วินเทจในตำนาน", "category": "Fine Wines", "basePrice": 2500000, "rarity": 0.99 },
  "wine_romanee_conti_1978_RC": { "name": "ไวน์ Romanée-Conti Grand Cru (วินเทจ 1978) - วินเทจในตำนาน", "category": "Fine Wines", "basePrice": 3000000, "rarity": 0.995 },
  "wine_romanee_conti_2020_RC": { "name": "ไวน์ Romanée-Conti Grand Cru (วินเทจ 2020)", "category": "Fine Wines", "basePrice": 1300000, "rarity": 0.82 },
  "wine_romanee_conti_2010_RC": { "name": "ไวน์ Romanée-Conti Grand Cru (วินเทจ 2010)", "category": "Fine Wines", "basePrice": 1800000, "rarity": 0.93 },
  "wine_romanee_conti_1961_RC": { "name": "ไวน์ Romanée-Conti Grand Cru (วินเทจ 1961) - หายากพิเศษ", "category": "Fine Wines", "basePrice": 4500000, "rarity": 1.0 },

  // 2. La Tâche Grand Cru (LT) - Monopole (ไร่ที่ DRC เป็นเจ้าของทั้งหมด)
  "wine_romanee_conti_2020_LT": { "name": "ไวน์ La Tâche Grand Cru (วินเทจ 2020)", "category": "Fine Wines", "basePrice": 350000, "rarity": 0.70 },
  "wine_romanee_conti_2016_LT": { "name": "ไวน์ La Tâche Grand Cru (วินเทจ 2016)", "category": "Fine Wines", "basePrice": 420000, "rarity": 0.75 },
  "wine_romanee_conti_1995_LT": { "name": "ไวน์ La Tâche Grand Cru (วินเทจ 1995)", "category": "Fine Wines", "basePrice": 500000, "rarity": 0.80 },
  "wine_romanee_conti_1988_LT": { "name": "ไวน์ La Tâche Grand Cru (วินเทจ 1988)", "category": "Fine Wines", "basePrice": 650000, "rarity": 0.87 },
  "wine_romanee_conti_2011_LT": { "name": "ไวน์ La Tâche Grand Cru (วินเทจ 2011)", "category": "Fine Wines", "basePrice": 300000, "rarity": 0.65 },

  // 3. Richebourg Grand Cru (R)
  "wine_romanee_conti_2021_R": { "name": "ไวน์ Richebourg Grand Cru (วินเทจ 2021)", "category": "Fine Wines", "basePrice": 180000, "rarity": 0.58 },
  "wine_romanee_conti_2005_R": { "name": "ไวน์ Richebourg Grand Cru (วินเทจ 2005) - วินเทจที่ดีเยี่ยม", "category": "Fine Wines", "basePrice": 320000, "rarity": 0.72 },
  "wine_romanee_conti_1999_R": { "name": "ไวน์ Richebourg Grand Cru (วินเทจ 1999)", "category": "Fine Wines", "basePrice": 280000, "rarity": 0.68 },
  "wine_romanee_conti_1989_R": { "name": "ไวน์ Richebourg Grand Cru (วินเทจ 1989)", "category": "Fine Wines", "basePrice": 450000, "rarity": 0.81 },

  // 4. Romanée-Saint-Vivant Grand Cru (RSV)
  "wine_romanee_conti_2018_RSV": { "name": "ไวน์ Romanée-Saint-Vivant Grand Cru (วินเทจ 2018)", "category": "Fine Wines", "basePrice": 250000, "rarity": 0.65 },
  "wine_romanee_conti_2002_RSV": { "name": "ไวน์ Romanée-Saint-Vivant Grand Cru (วินเทจ 2002)", "category": "Fine Wines", "basePrice": 300000, "rarity": 0.70 },
  "wine_romanee_conti_1996_RSV": { "name": "ไวน์ Romanée-Saint-Vivant Grand Cru (วินเทจ 1996)", "category": "Fine Wines", "basePrice": 350000, "rarity": 0.73 },
  "wine_romanee_conti_2014_RSV": { "name": "ไวน์ Romanée-Saint-Vivant Grand Cru (วินเทจ 2014)", "category": "Fine Wines", "basePrice": 220000, "rarity": 0.60 },

  // 5. Grands Échezeaux Grand Cru (GE)
  "wine_romanee_conti_2020_GE": { "name": "ไวน์ Grands Échezeaux Grand Cru (วินเทจ 2020)", "category": "Fine Wines", "basePrice": 150000, "rarity": 0.55 },
  "wine_romanee_conti_2009_GE": { "name": "ไวน์ Grands Échezeaux Grand Cru (วินเทจ 2009)", "category": "Fine Wines", "basePrice": 220000, "rarity": 0.64 },
  "wine_romanee_conti_1999_GE": { "name": "ไวน์ Grands Échezeaux Grand Cru (วินเทจ 1999)", "category": "Fine Wines", "basePrice": 250000, "rarity": 0.67 },

  // 6. Échezeaux Grand Cru (E)
  "wine_romanee_conti_2021_E": { "name": "ไวน์ Échezeaux Grand Cru (วินเทจ 2021)", "category": "Fine Wines", "basePrice": 120000, "rarity": 0.50 },
  "wine_romanee_conti_2015_E": { "name": "ไวน์ Échezeaux Grand Cru (วินเทจ 2015)", "category": "Fine Wines", "basePrice": 180000, "rarity": 0.60 },
  "wine_romanee_conti_1990_E": { "name": "ไวน์ Échezeaux Grand Cru (วินเทจ 1990)", "category": "Fine Wines", "basePrice": 280000, "rarity": 0.70 },

  // 7. Corton Grand Cru (C) - ไร่ใหม่ล่าสุด
  "wine_romanee_conti_2018_Corton": { "name": "ไวน์ Corton Grand Cru (วินเทจ 2018)", "category": "Fine Wines", "basePrice": 100000, "rarity": 0.45 },
  "wine_romanee_conti_2015_Corton": { "name": "ไวน์ Corton Grand Cru (วินเทจ 2015)", "category": "Fine Wines", "basePrice": 120000, "rarity": 0.48 },

  // 8. ไวน์วินเทจที่เก่าแก่และหายาก (เน้น RC)
  "wine_romanee_conti_1945_RC": { "name": "ไวน์ Romanée-Conti Grand Cru (วินเทจ 1945) - หายากระดับตำนาน", "category": "Fine Wines", "basePrice": 10000000, "rarity": 0.9999 },
  "wine_romanee_conti_1969_RC": { "name": "ไวน์ Romanée-Conti Grand Cru (วินเทจ 1969)", "category": "Fine Wines", "basePrice": 4000000, "rarity": 0.98 },
  "wine_romanee_conti_1993_RC": { "name": "ไวน์ Romanée-Conti Grand Cru (วินเทจ 1993)", "category": "Fine Wines", "basePrice": 900000, "rarity": 0.80 },

  // 9. ไวน์ La Tâche ในขนาดใหญ่ (Magnum 1.5L)
  "wine_romanee_conti_2005_LT_Magnum": { "name": "ไวน์ La Tâche Grand Cru (วินเทจ 2005) ขนาด Magnum", "category": "Fine Wines", "basePrice": 1000000, "rarity": 0.85 },
  "wine_romanee_conti_1999_LT_Magnum": { "name": "ไวน์ La Tâche Grand Cru (วินเทจ 1999) ขนาด Magnum", "category": "Fine Wines", "basePrice": 950000, "rarity": 0.83 },

  // 10. การรวมชุด (Assortment Case)
  "wine_romanee_conti_2019_Assortment_Case": { "name": "ชุดไวน์ DRC Assortment (วินเทจ 2019) 12 ขวด OWC", "category": "Fine Wines", "basePrice": 5500000, "rarity": 0.95 },
  "wine_romanee_conti_2013_Assortment_Case": { "name": "ชุดไวน์ DRC Assortment (วินเทจ 2013) 12 ขวด OWC", "category": "Fine Wines", "basePrice": 3500000, "rarity": 0.89 },

  // 11. Richebourg วินเทจที่มีชื่อเสียงและขนาดพิเศษ
  "wine_romanee_conti_1976_R_Magnum": { "name": "ไวน์ Richebourg Grand Cru (วินเทจ 1976) ขนาด Magnum", "category": "Fine Wines", "basePrice": 750000, "rarity": 0.88 },
  "wine_romanee_conti_2003_R": { "name": "ไวน์ Richebourg Grand Cru (วินเทจ 2003)", "category": "Fine Wines", "basePrice": 380000, "rarity": 0.74 },

  // 12. การเติมเต็ม 50 รายการ (เน้นวินเทจ RC อื่นๆ)
  "wine_romanee_conti_1949_RC": { "name": "ไวน์ Romanée-Conti Grand Cru (วินเทจ 1949)", "category": "Fine Wines", "basePrice": 5000000, "rarity": 0.998 },
  "wine_romanee_conti_1959_RC": { "name": "ไวน์ Romanée-Conti Grand Cru (วินเทจ 1959)", "category": "Fine Wines", "basePrice": 4200000, "rarity": 0.99 },
  "wine_romanee_conti_1966_RC": { "name": "ไวน์ Romanée-Conti Grand Cru (วินเทจ 1966)", "category": "Fine Wines", "basePrice": 3800000, "rarity": 0.97 },
  "wine_romanee_conti_1971_RC": { "name": "ไวน์ Romanée-Conti Grand Cru (วินเทจ 1971)", "category": "Fine Wines", "basePrice": 3500000, "rarity": 0.96 },
  "wine_romanee_conti_1980_RC": { "name": "ไวน์ Romanée-Conti Grand Cru (วินเทจ 1980)", "category": "Fine Wines", "basePrice": 900000, "rarity": 0.78 },
  "wine_romanee_conti_1997_RC": { "name": "ไวน์ Romanée-Conti Grand Cru (วินเทจ 1997)", "category": "Fine Wines", "basePrice": 1050000, "rarity": 0.83 },
  "wine_romanee_conti_2005_RC": { "name": "ไวน์ Romanée-Conti Grand Cru (วินเทจ 2005) - วินเทจที่ดีเยี่ยม", "category": "Fine Wines", "basePrice": 2000000, "rarity": 0.95 },
  "wine_romanee_conti_2015_RC": { "name": "ไวน์ Romanée-Conti Grand Cru (วินเทจ 2015)", "category": "Fine Wines", "basePrice": 1700000, "rarity": 0.91 },
  "wine_romanee_conti_2019_RC": { "name": "ไวน์ Romanée-Conti Grand Cru (วินเทจ 2019)", "category": "Fine Wines", "basePrice": 1500000, "rarity": 0.89 },
  "wine_romanee_conti_2017_RC": { "name": "ไวน์ Romanée-Conti Grand Cru (วินเทจ 2017)", "category": "Fine Wines", "basePrice": 1100000, "rarity": 0.84 },
  "wine_romanee_conti_2013_RC": { "name": "ไวน์ Romanée-Conti Grand Cru (วินเทจ 2013)", "category": "Fine Wines", "basePrice": 980000, "rarity": 0.81 },
  "wine_romanee_conti_2006_RC": { "name": "ไวน์ Romanée-Conti Grand Cru (วินเทจ 2006)", "category": "Fine Wines", "basePrice": 1250000, "rarity": 0.86 },

  // 13. การเติมเต็ม (เน้น LT, R, RSV)
  "wine_romanee_conti_2019_LT": { "name": "ไวน์ La Tâche Grand Cru (วินเทจ 2019)", "category": "Fine Wines", "basePrice": 380000, "rarity": 0.73 },
  "wine_romanee_conti_2009_LT": { "name": "ไวน์ La Tâche Grand Cru (วินเทจ 2009)", "category": "Fine Wines", "basePrice": 550000, "rarity": 0.78 },
  "wine_romanee_conti_2012_R": { "name": "ไวน์ Richebourg Grand Cru (วินเทจ 2012)", "category": "Fine Wines", "basePrice": 250000, "rarity": 0.62 },
  "wine_romanee_conti_2017_RSV": { "name": "ไวน์ Romanée-Saint-Vivant Grand Cru (วินเทจ 2017)", "category": "Fine Wines", "basePrice": 280000, "rarity": 0.68 },
  "wine_romanee_conti_2016_GE": { "name": "ไวน์ Grands Échezeaux Grand Cru (วินเทจ 2016)", "category": "Fine Wines", "basePrice": 190000, "rarity": 0.60 },
  "wine_romanee_conti_2010_E": { "name": "ไวน์ Échezeaux Grand Cru (วินเทจ 2010)", "category": "Fine Wines", "basePrice": 210000, "rarity": 0.65 },




    // === ประสบการณ์สุดพิเศษ (Experiences) ===
    'exp_f1_paddock': { name: 'ตั๋ว Paddock Club Formula 1', category: 'Experiences', basePrice: 400000, rarity: 0.6 },
    'exp_space_trip': { name: 'ทริปท่องเที่ยวนอกโลก', category: 'Experiences', basePrice: 15000000, rarity: 0.05 },
    'exp_private_concert': { name: 'คอนเสิร์ตส่วนตัวจากศิลปินดัง', category: 'Experiences', basePrice: 5000000, rarity: 0.2 },
    'exp_michelin_chef_dinner': { name: 'ดินเนอร์ส่วนตัวโดยเชฟมิชลิน 3 ดาว', category: 'Experiences', basePrice: 300000, rarity: 0.8 },
    // 1. ประสบการณ์มอเตอร์สปอร์ตสุดหรู (Luxury Motorsport)
  "exp_f1_paddock_abu_dhabi": { "name": "ตั๋ว Paddock Club Formula 1 Abu Dhabi Grand Prix (วันสุดท้าย)", "category": "Experiences", "basePrice": 380000, "rarity": 0.58 },
  "exp_le_mans_vip_suite": { "name": "บัตร VIP Suite 24 Hours of Le Mans", "category": "Experiences", "basePrice": 250000, "rarity": 0.55 },
  "exp_motogp_vip_village": { "name": "บัตร VIP Village MotoGP (สนาม Jerez)", "category": "Experiences", "basePrice": 120000, "rarity": 0.45 },
  "exp_rally_monte_carlo_access": { "name": "แพ็กเกจ VIP เข้าชม WRC Rallye Monte-Carlo", "category": "Experiences", "basePrice": 180000, "rarity": 0.50 },
  "exp_goodwood_members_meeting": { "name": "ตั๋ว Goodwood Members' Meeting (Exclusive Access)", "category": "Experiences", "basePrice": 300000, "rarity": 0.65 },

  // 2. กีฬาระดับโลกและทัวร์นาเมนต์สำคัญ (Major Sports)
  "exp_wimbledon_royal_box": { "name": "ตั๋ว Royal Box Wimbledon Finals (Tennis)", "category": "Experiences", "basePrice": 850000, "rarity": 0.85 },
  "exp_super_bowl_club_level": { "name": "ตั๋ว Super Bowl Club Level Seating (NFL)", "category": "Experiences", "basePrice": 700000, "rarity": 0.80 },
  "exp_masters_patron_badge": { "name": "ตั๋ว Patron Badge US Masters Golf Tournament (สัปดาห์เต็ม)", "category": "Experiences", "basePrice": 1500000, "rarity": 0.95 },
  "exp_fifa_world_cup_vip": { "name": "บัตร VIP Hospitality FIFA World Cup Final", "category": "Experiences", "basePrice": 600000, "rarity": 0.75 },
  "exp_uefa_champions_league_skybox": { "name": "แพ็กเกจ Skybox UEFA Champions League Final", "category": "Experiences", "basePrice": 550000, "rarity": 0.70 },

  // 3. ประสบการณ์การเดินทางและเรือยอชท์ (Luxury Travel & Yachting)
  "exp_antarctica_private_yacht": { "name": "ทริปสำรวจแอนตาร์กติกาด้วยเรือยอชท์ส่วนตัว (1 สัปดาห์)", "category": "Experiences", "basePrice": 3500000, "rarity": 0.98 },
  "exp_space_tourism_near_earth": { "name": "ตั๋วขึ้นบอลลูนสู่ขอบอวกาศ (Near-Space Balloon)", "category": "Experiences", "basePrice": 15000000, "rarity": 0.99 },
  "exp_private_jet_safari": { "name": "ซาฟารีส่วนตัวในแอฟริกา (เดินทางด้วยเครื่องบินส่วนตัว)", "category": "Experiences", "basePrice": 2000000, "rarity": 0.90 },
  "exp_orient_express_suite": { "name": "ห้องสวีทสุดหรูบนรถไฟ Venice Simplon-Orient-Express", "category": "Experiences", "basePrice": 350000, "rarity": 0.63 },
  "exp_private_island_rental": { "name": "เช่าเกาะส่วนตัวในมัลดีฟส์ (1 สัปดาห์)", "category": "Experiences", "basePrice": 5000000, "rarity": 0.97 },

  // 4. การแสดงและวัฒนธรรมพิเศษ (Arts & Culture Exclusive)
  "exp_met_gala_ticket": { "name": "ตั๋วเข้าร่วมงาน Met Gala (การกุศล)", "category": "Experiences", "basePrice": 1000000, "rarity": 0.92 },
  "exp_oscar_after_party": { "name": "ตั๋วเข้าร่วมงาน Vanity Fair Oscar Party", "category": "Experiences", "basePrice": 1200000, "rarity": 0.94 },
  "exp_cannes_film_festival_vip": { "name": "บัตร VIP Access เทศกาลภาพยนตร์ Cannes", "category": "Experiences", "basePrice": 450000, "rarity": 0.68 },
  "exp_private_opera_box_milan": { "name": "เช่า Private Box โรงละคร La Scala Milan (รอบ Premiere)", "category": "Experiences", "basePrice": 200000, "rarity": 0.52 },
  "exp_private_tour_louvre": { "name": "ทัวร์ส่วนตัวพิพิธภัณฑ์ลูฟวร์ (หลังเวลาทำการ)", "category": "Experiences", "basePrice": 150000, "rarity": 0.48 },

  // 5. ประสบการณ์อาหารและเครื่องดื่ม (Gastronomy & Fine Dining)
  "exp_chef_table_noma": { "name": "Chef's Table ร้านอาหาร Noma (Copenhagen) (หายาก)", "category": "Experiences", "basePrice": 180000, "rarity": 0.77 },
  "exp_private_wine_tasting_drc": { "name": "ชิมไวน์ DRC ส่วนตัวที่ Domaine de la Romanée-Conti", "category": "Experiences", "basePrice": 600000, "rarity": 0.88 },
  "exp_sake_brewery_private_visit": { "name": "เยี่ยมชมโรงบ่มสาเกอายุร้อยปี (Private Tour & Tasting)", "category": "Experiences", "basePrice": 100000, "rarity": 0.40 },
  "exp_michelin_chef_home_cooking": { "name": "เชฟมิชลิน 3 ดาว ทำอาหารส่วนตัวที่บ้าน", "category": "Experiences", "basePrice": 500000, "rarity": 0.79 },

  // 6. การผจญภัยและกิจกรรมเฉพาะทาง (Bespoke Adventure)
  "exp_submersible_deep_sea": { "name": "ดำดิ่งสู่ห้วงลึกด้วยเรือดำน้ำส่วนตัว (Deep Sea Submersible)", "category": "Experiences", "basePrice": 4500000, "rarity": 0.96 },
  "exp_everest_base_camp_helicopter": { "name": "ทัวร์ Everest Base Camp ด้วยเฮลิคอปเตอร์ส่วนตัว", "category": "Experiences", "basePrice": 420000, "rarity": 0.66 },
  "exp_zero_gravity_flight": { "name": "ตั๋วเข้าร่วมการบินในสภาวะไร้น้ำหนัก (Zero-G Flight)", "category": "Experiences", "basePrice": 300000, "rarity": 0.60 },
  "exp_private_hot_air_balloon_safari": { "name": "บอลลูนซาฟารีส่วนตัวเหนือ Serengeti (Tanzania)", "category": "Experiences", "basePrice": 280000, "rarity": 0.55 },
  "exp_dive_titanic_wreck": { "name": "ทริปดำน้ำชมซากเรือไททานิค (เป็นรายชื่อที่มีความหายากสูง)", "category": "Experiences", "basePrice": 10000000, "rarity": 0.999 },

  // 7. การศึกษาและสัมมนาแบบเจาะจง (Exclusive Learning)
  "exp_private_lecture_nasa": { "name": "การบรรยายส่วนตัวกับนักบินอวกาศ NASA (ผ่าน Zoom)", "category": "Experiences", "basePrice": 150000, "rarity": 0.49 },
  "exp_finance_mentor_wallstreet": { "name": "ให้คำปรึกษาส่วนตัวกับอดีต CEO Wall Street (1 วัน)", "category": "Experiences", "basePrice": 750000, "rarity": 0.82 },

  // 8. การเติมเต็มให้ครบ 50 รายการ (Luxury & High Rarity Fillers)
  "exp_f1_paddock_silverstone": { "name": "ตั๋ว Paddock Club Formula 1 Silverstone Grand Prix", "category": "Experiences", "basePrice": 350000, "rarity": 0.55 },
  "exp_f1_paddock_singapore_night": { "name": "ตั๋ว Paddock Club Formula 1 Singapore Night Race", "category": "Experiences", "basePrice": 450000, "rarity": 0.62 },
  "exp_kentucky_derby_mansion": { "name": "ที่นั่ง The Mansion Kentucky Derby (Horse Racing)", "category": "Experiences", "basePrice": 500000, "rarity": 0.71 },
  "exp_dubai_world_cup_suite": { "name": "Private Suite Dubai World Cup (Horse Racing)", "category": "Experiences", "basePrice": 300000, "rarity": 0.58 },
  "exp_private_dinner_eiffel_tower": { "name": "ดินเนอร์ส่วนตัวบนหอไอเฟล (ร้านอาหารลับ)", "category": "Experiences", "basePrice": 400000, "rarity": 0.68 },
  "exp_vip_party_burning_man": { "name": "บัตร VIP เข้าพื้นที่ปิดของงาน Burning Man", "category": "Experiences", "basePrice": 220000, "rarity": 0.75 },
  "exp_mille_miglia_classic_rally": { "name": "เข้าร่วมการแข่งขัน Mille Miglia Classic Rally (รถยนต์)", "category": "Experiences", "basePrice": 800000, "rarity": 0.86 },
  "exp_private_concert_artist": { "name": "คอนเสิร์ตส่วนตัวจากศิลปินระดับโลก (แบบ Acoustic)", "category": "Experiences", "basePrice": 1500000, "rarity": 0.93 },
  "exp_hot_spring_onsen_japan": { "name": "ออนเซ็นส่วนตัวสุดหรูระดับ 'Ryokan' ในเกียวโต (1 คืน)", "category": "Experiences", "basePrice": 100000, "rarity": 0.40 },
  "exp_private_museum_auction_viewing": { "name": "ชมงานประมูลศิลปะ Masterpiece ล่วงหน้าแบบส่วนตัว", "category": "Experiences", "basePrice": 200000, "rarity": 0.53 },
  "exp_everest_summit_climb": { "name": "การปีนยอดเขาเอเวอเรสต์ (แพ็กเกจเต็มรูปแบบ)", "category": "Experiences", "basePrice": 3000000, "rarity": 0.91 },
  "exp_space_launch_viewing_vip": { "name": "ชมการปล่อยจรวด SpaceX แบบ VIP (Cape Canaveral)", "category": "Experiences", "basePrice": 350000, "rarity": 0.60 },
  "exp_private_cooking_class_italy": { "name": "คลาสทำอาหารส่วนตัวในแคว้น Tuscany พร้อมไวน์เก่า", "category": "Experiences", "basePrice": 180000, "rarity": 0.47 },
  "exp_private_movie_premiere": { "name": "เข้าร่วมงานพรีเมียร์ภาพยนตร์ฮอลลีวูด", "category": "Experiences", "basePrice": 500000, "rarity": 0.74 },
  "exp_luxury_train_rocky_mountaineer": { "name": "ที่นั่ง GoldLeaf Dome บนรถไฟ Rocky Mountaineer (Canada)", "category": "Experiences", "basePrice": 130000, "rarity": 0.42 },
  "exp_private_submarine_great_barrier": { "name": "ทัวร์ปะการัง Great Barrier Reef ด้วยเรือดำน้ำส่วนตัว", "category": "Experiences", "basePrice": 650000, "rarity": 0.78 },
  "exp_sailing_america_cup_vip": { "name": "ตั๋ว VIP Spectator Race America's Cup (Sailing)", "category": "Experiences", "basePrice": 250000, "rarity": 0.51 },
  "exp_private_chateau_bordeaux": { "name": "พักในปราสาทเก่าแก่ใน Bordeaux พร้อมชิมไวน์ (1 สัปดาห์)", "category": "Experiences", "basePrice": 900000, "rarity": 0.83 },
  "exp_gala_dinner_nobel_prize": { "name": "ตั๋วเข้าร่วมงานเลี้ยงอาหารค่ำรางวัลโนเบล (หายากมาก)", "category": "Experiences", "basePrice": 2000000, "rarity": 0.97 },

    // === เพิ่มเติม ===
    'misc_piano_steinway': { name: 'เปียโน Steinway & Sons Grand', category: 'Miscellaneous', basePrice: 6000000, rarity: 0.3 },
    'misc_cigar_humidor': { name: 'ซิการ์คิวบาหายากพร้อมตู้ Humidor', category: 'Miscellaneous', basePrice: 500000, rarity: 0.5 },
    'misc_first_edition_book': { name: 'หนังสือพิมพ์ครั้งแรกหายาก', category: 'Miscellaneous', basePrice: 1000000, rarity: 0.4 },
    'watch_fpjourne': { name: 'นาฬิกา F.P. Journe Chronomètre Bleu', category: 'Watches', basePrice: 3500000, rarity: 0.2 },
    'car_rivian_r1t': { name: 'รถกระบะไฟฟ้า Rivian R1T', category: 'Cars', basePrice: 4000000, rarity: 0.8 },
    'bag_fendi_baguette': { name: 'กระเป๋า Fendi Baguette', category: 'Handbags', basePrice: 150000, rarity: 0.9 },
    'art_kaws_companion': { name: 'ฟิกเกอร์ KAWS Companion', category: 'Art', basePrice: 400000, rarity: 0.7 },
    'jewelry_van_cleef_alhambra': { name: 'สร้อยคอ Van Cleef & Arpels Alhambra', category: 'Jewelry', basePrice: 180000, rarity: 0.9 },
    'wine_penfolds_grange': { name: 'ไวน์ Penfolds Grange', category: 'Fine Wines', basePrice: 30000, rarity: 0.8 },
    'exp_super_bowl_box': { name: 'ตั๋วห้อง VIP Super Bowl', category: 'Experiences', basePrice: 2000000, rarity: 0.3 },
    'watch_rolex_daydate': { name: 'นาฬิกา Rolex Day-Date "President"', category: 'Watches', basePrice: 1300000, rarity: 0.5 },
    'car_land_rover_defender': { name: 'Land Rover Defender', category: 'Cars', basePrice: 6500000, rarity: 0.7 },
    'art_jeff_koons': { name: 'ผลงานประติมากรรมโดย Jeff Koons', category: 'Art', basePrice: 25000000, rarity: 0.1 },
    'whisky_pappy_van_winkle': { name: 'วิสกี้ Pappy Van Winkle 23 Year', category: 'Spirits', basePrice: 200000, rarity: 0.2 },
    'watch_cartier_santos': { name: 'นาฬิกา Cartier Santos', category: 'Watches', basePrice: 280000, rarity: 0.8 },
    'car_mercedes_maybach': { name: 'Mercedes-Maybach S-Class', category: 'Cars', basePrice: 18000000, rarity: 0.3 },
    'bag_hermes_constance': { name: 'กระเป๋า Hermes Constance', category: 'Handbags', basePrice: 500000, rarity: 0.7 },
    'jewelry_bulgari_serpenti': { name: 'กำไลข้อมือ Bvlgari Serpenti', category: 'Jewelry', basePrice: 450000, rarity: 0.6 },
    'exp_safari_africa': { name: 'ทริปซาฟารีส่วนตัวในแอฟริกา', category: 'Experiences', basePrice: 1500000, rarity: 0.4 },
    'watch_iwc_pilot': { name: 'นาฬิกา IWC Pilot\'s Watch Chronograph', category: 'Watches', basePrice: 260000, rarity: 0.9 },
    'car_audi_rs7': { name: 'Audi RS7 Sportback', category: 'Cars', basePrice: 9000000, rarity: 0.6 },
    'wine_burgundy_grand_cru': { name: 'ไวน์ Burgundy Grand Cru', category: 'Fine Wines', basePrice: 90000, rarity: 0.4 },
    'art_yayoi_kusama': { name: 'ผลงานฟักทองโดย Yayoi Kusama', category: 'Art', basePrice: 40000000, rarity: 0.1 },
    'misc_fountain_pen': { name: 'ปากกา Montblanc Meisterstück', category: 'Miscellaneous', basePrice: 20000, rarity: 1.0 },
    'watch_zenith_elprimero': { name: 'นาฬิกา Zenith Chronomaster El Primero', category: 'Watches', basePrice: 350000, rarity: 0.7 },
    'car_bmw_m5': { name: 'BMW M5 Competition', category: 'Cars', basePrice: 10000000, rarity: 0.6 },
    'jewelry_emerald_necklace': { name: 'สร้อยคอมรกตโคลอมเบีย', category: 'Jewelry', basePrice: 4500000, rarity: 0.3 },
    'exp_antarctica_cruise': { name: 'ทริปล่องเรือสำรวจทวีปแอนตาร์กติกา', category: 'Experiences', basePrice: 2500000, rarity: 0.2 },
    'misc_designer_sneakers': { name: 'รองเท้าผ้าใบดีไซเนอร์รุ่นลิมิเต็ด', category: 'Miscellaneous', basePrice: 50000, rarity: 0.9 },
    'watch_blancpain_fiftyfathoms': { name: 'นาฬิกา Blancpain Fifty Fathoms', category: 'Watches', basePrice: 480000, rarity: 0.5 },
    'car_cadillac_escalade': { name: 'Cadillac Escalade', category: 'Cars', basePrice: 8500000, rarity: 0.7 },
    'art_damien_hirst': { name: 'ผลงานศิลปะโดย Damien Hirst', category: 'Art', basePrice: 18000000, rarity: 0.2 },
    'bag_balenciaga_city': { name: 'กระเป๋า Balenciaga City', category: 'Handbags', basePrice: 80000, rarity: 1.0 },
    'exp_private_island_rental': { name: 'เช่าเกาะส่วนตัว 1 สัปดาห์', category: 'Experiences', basePrice: 10000000, rarity: 0.1 },
    'misc_vintage_champagne': { name: 'แชมเปญวินเทจ Dom Pérignon', category: 'Fine Wines', basePrice: 15000, rarity: 0.8 },
};


    // ให้ค่าดีฟอลต์บัฟความสุขกับสินค้าฟุ่มเฟือยทุกชิ้น ถ้ายังไม่ได้กำหนดไว้ใน template
    for (const __lgId in LUXURY_GOODS_TEMPLATES) {
        if (!Object.prototype.hasOwnProperty.call(LUXURY_GOODS_TEMPLATES[__lgId], 'happinessBuff')) {
            // เพิ่มความสุขเล็กน้อยต่อวัน (ปรับได้) — ค่าเริ่มต้น 0.2
            LUXURY_GOODS_TEMPLATES[__lgId].happinessBuff = 0.2;
        }
    }



// gameData.js -> วางไว้ส่วนบนๆ ใกล้ๆ กับข้อมูลอื่นๆ
// gameData.js -> วางไว้ใกล้ๆ กับข้อมูลอื่นๆ

const FACULTIES = {
    'science': { name: 'คณะวิทยาศาสตร์', establishmentCost: 20000000, courseIds: ['ba_science', 'ms_science', 'phd_science', 'ba_it', 'ms_it', 'phd_it'] },
    'humanities': { name: 'คณะมนุษยศาสตร์และสังคมศาสตร์', establishmentCost: 15000000, courseIds: ['ba_arts', 'ms_arts', 'phd_arts', 'ba_pol_sci', 'ms_pol_sci', 'phd_pol_sci'] },
    'business': { name: 'คณะบริหารธุรกิจและการบัญชี', establishmentCost: 25000000, courseIds: ['ba_business', 'ms_business', 'phd_business', 'ba_economics', 'ms_economics', 'phd_economics'] },
    'engineering': { name: 'คณะวิศวกรรมศาสตร์', establishmentCost: 30000000, courseIds: ['ba_engineering', 'ms_engineering', 'phd_engineering'] },
    'law': { name: 'คณะนิติศาสตร์', establishmentCost: 18000000, courseIds: ['ba_law', 'ms_law', 'phd_law'] },
    'medicine': { name: 'คณะแพทยศาสตร์', establishmentCost: 100000000, courseIds: ['ba_medicine', 'ms_medicine', 'phd_medicine'] }, // แพทย์เป็นหลักสูตรพิเศษ อาจต้องใช้เงื่อนไขอื่น
    // gameData.js -> วางเพิ่มเข้าไปใน const FACULTIES

    'agriculture': { name: 'คณะเกษตรศาสตร์', establishmentCost: 22000000, courseIds: ['ba_agriculture', 'ms_agriculture', 'phd_agriculture'] },
    'comm_arts': { name: 'คณะนิเทศศาสตร์', establishmentCost: 18000000, courseIds: ['ba_comm_arts', 'ms_comm_arts', 'phd_comm_arts'] },
    'fine_arts': { name: 'คณะศิลปกรรมศาสตร์', establishmentCost: 19000000, courseIds: ['ba_fine_arts', 'ms_fine_arts', 'phd_fine_arts'] },
    'architecture': { name: 'คณะสถาปัตยกรรมศาสตร์', establishmentCost: 30000000, courseIds: ['ba_architecture', 'ms_architecture', 'phd_architecture'] },
    'education': { name: 'คณะครุศาสตร์/ศึกษาศาสตร์', establishmentCost: 15000000, courseIds: ['ba_education', 'ms_education', 'phd_education'] },
    'pol_sci': { name: 'คณะรัฐศาสตร์', establishmentCost: 17000000, courseIds: ['ba_pol_sci_faculty', 'ms_pol_sci_faculty', 'phd_pol_sci_faculty'] },
    'ict': { name: 'คณะเทคโนโลยีสารสนเทศและการสื่อสาร (ICT)', establishmentCost: 28000000, courseIds: ['ba_ict', 'ms_ict', 'phd_ict'] },
    'logistics': { name: 'คณะโลจิสติกส์และซัพพลายเชน', establishmentCost: 20000000, courseIds: ['ba_logistics', 'ms_logistics', 'phd_logistics'] },
    'sports_sci': { name: 'คณะวิทยาศาสตร์การกีฬา', establishmentCost: 26000000, courseIds: ['ba_sports_sci', 'ms_sports_sci', 'phd_sports_sci'] },
    'forestry': { name: 'คณะวนศาสตร์', establishmentCost: 16000000, courseIds: ['ba_forestry', 'ms_forestry', 'phd_forestry'] },
};

const TV_PROGRAMS = {
    'local_news': {
        name: 'รายการข่าวท้องถิ่น',
        type: 'News',
        productionCost: 50000,
        productionTime: 500, // ค่าพลังงานที่ต้องใช้ในการผลิต
        baseViewership: 10000,
        quality: 40 // คุณภาพพื้นฐาน (0-100)
    },
    'quiz_show': {
        name: 'เกมโชว์ควิซโชว์',
        type: 'Game Show',
        productionCost: 250000,
        productionTime: 1200,
        baseViewership: 50000,
        quality: 60
    },
    'tv_drama': {
        name: 'ละครโทรทัศน์ฟอร์มใหญ่',
        type: 'Drama',
        productionCost: 1000000,
        productionTime: 3000,
        baseViewership: 200000,
        quality: 75
    }
};

const PRIVATE_JET_TYPES = {
    'light_jet': { name: 'Light Jet (4-6 ที่นั่ง)', cost: 90000000, upkeep: 80000, speed: 800 },
    'midsize_jet': { name: 'Midsize Jet (7-9 ที่นั่ง)', cost: 250000000, upkeep: 150000, speed: 850 },
    'heavy_jet': { name: 'Heavy Jet (10-16 ที่นั่ง)', cost: 600000000, upkeep: 300000, speed: 900 }
};

const CHARTER_CONTRACTS = {
    'domestic_vip': { name: 'เช่าเหมาลำในประเทศ (VIP)', distance: 1500, baseRevenue: 500000, requiredJetType: 'light_jet' },
    'regional_corp': { name: 'เช่าเหมาลำกลุ่มผู้บริหาร (ภูมิภาค)', distance: 4000, baseRevenue: 2200000, requiredJetType: 'midsize_jet' },
    'global_luxury': { name: 'เช่าเหมาลำระดับโลก (Luxury)', distance: 12000, baseRevenue: 10000000, requiredJetType: 'heavy_jet' }
};

const MINISTRIES = {
    
    'pmo': { 
        name: 'สำนักนายกรัฐมนตรี', 
        description: 'เป็นศูนย์กลางการบริหารราชการแผ่นดิน ช่วยเพิ่มความพึงพอใจของประชาชนโดยรวม',
        effect: { publicOpinionModifier: 1.5 } 
    },
    'defence': { 
        name: 'กระทรวงกลาโหม', 
        description: 'ดูแลความมั่นคงของประเทศ เพิ่มความเชื่อมั่นของประชาชนอย่างมีนัยสำคัญ',
        effect: { publicOpinionModifier: 2.5 } 
    },
    'finance': { 
        name: 'กระทรวงการคลัง', 
        description: 'บริหารการเงินแผ่นดิน ช่วยลดภาระดอกเบี้ยจ่ายของหนี้สาธารณะเล็กน้อย',
        effect: { debtPaymentModifier: -0.02 } 
    },
    'foreign_affairs': { 
        name: 'กระทรวงการต่างประเทศ', 
        description: 'สร้างความสัมพันธ์ระหว่างประเทศที่ดี เพิ่มโอกาสเกิด Event ทางการค้าในเชิงบวก',
        effect: { eventChance_tradeDeal: 0.03 }
    },
    'tourism_sports': { 
        name: 'กระทรวงการท่องเที่ยวและกีฬา', 
        description: 'ส่งเสริมการท่องเที่ยวและกีฬา กระตุ้นการเติบโตของ GDP ในระยะสั้น',
        effect: { tempModifier: 0.005 } 
    },
    'social_development': { 
        name: 'กระทรวงการพัฒนาสังคมและความมั่นคงของมนุษย์', 
        description: 'ดูแลสวัสดิภาพสังคม เพิ่มความสุขของประชาชนโดยรวม',
        effect: { happinessModifier: 1 } 
    },
    'higher_education': {
        name: 'กระทรวงการอุดมศึกษา วิทยาศาสตร์ วิจัยและนวัตกรรม',
        description: 'ส่งเสริมการศึกษาขั้นสูงและงานวิจัย เพิ่มประสิทธิภาพให้ธุรกิจที่ต้องใช้เทคโนโลยีและงานวิจัย',
        effect: { businessEfficiency_tech: 0.03, businessEfficiency_hospital: 0.03 }
    },
    'agriculture': { 
        name: 'กระทรวงเกษตรและสหกรณ์', 
        description: 'ดูแลภาคการเกษตร ส่งผลดีต่อ GDP และธุรกิจที่เกี่ยวข้องกับอาหาร',
        effect: { gdpGrowthModifier: 0.000005, businessEfficiency_restaurant: 0.05 } 
    },
    'transport': { 
        name: 'กระทรวงคมนาคม', 
        description: 'พัฒนาโครงสร้างพื้นฐานด้านการขนส่ง ลดค่าใช้จ่ายในการบำรุงรักษานโยบายที่เกี่ยวข้อง',
        effect: { policyUpkeepModifier: -0.05 } 
    },
    'digital_economy': { 
        name: 'กระทรวงดิจิทัลเพื่อเศรษฐกิจและสังคม', 
        description: 'ขับเคลื่อนเศรษฐกิจดิจิทัล เพิ่มประสิทธิภาพให้ธุรกิจ Tech Startup และ Game Dev',
        effect: { businessEfficiency_tech: 0.05, businessEfficiency_gamedev: 0.05 } 
    },
    'natural_resources': { 
        name: 'กระทรวงทรัพยากรธรรมชาติและสิ่งแวดล้อม', 
        description: 'ดูแลรักษาสิ่งแวดล้อม เพิ่มความสุขของประชาชน แต่ส่งผลลบต่อธุรกิจโรงงานเล็กน้อย',
        effect: { happinessModifier: 2, businessEfficiency_factory: -0.02 } 
    },
    'commerce': { 
        name: 'กระทรวงพาณิชย์', 
        description: 'ส่งเสริมการค้าทั้งในและต่างประเทศ เพิ่มการเติบโตของ GDP โดยตรง',
        effect: { gdpGrowthModifier: 0.00001 } 
    },
    'interior': { 
        name: 'กระทรวงมหาดไทย', 
        description: 'ดูแลกิจการภายในประเทศ เพิ่มความพึงพอใจของประชาชนในวงกว้าง',
        effect: { publicOpinionModifier: 2.0 } 
    },
    'justice': { 
        name: 'กระทรวงยุติธรรม', 
        description: 'ดูแลกระบวนการยุติธรรม เพิ่มความเชื่อมั่นของนักลงทุนและประชาชน',
        effect: { publicOpinionModifier: 1.0, businessEfficiency_law_firm: 0.1 } 
    },
    'labour': { 
        name: 'กระทรวงแรงงาน', 
        description: 'ดูแลสวัสดิภาพแรงงาน เพิ่มความสุขของประชาชนและประสิทธิภาพในโรงงาน',
        effect: { happinessModifier: 1.5, businessEfficiency_factory: 0.03 } 
    },
    'culture': { 
        name: 'กระทรวงวัฒนธรรม', 
        description: 'ส่งเสริมวัฒนธรรมและศิลปะ เพิ่มความสุขของประชาชน',
        effect: { happinessModifier: 2 } 
    },
    'education': { 
        name: 'กระทรวงศึกษาธิการ', 
        description: 'ดูแลการศึกษาขั้นพื้นฐาน ลดค่าใช้จ่ายในการศึกษาของผู้เล่น',
        effect: { educationCostModifier: -0.05 } 
    },
    'public_health': { 
        name: 'กระทรวงสาธารณสุข', 
        description: 'ดูแลระบบสาธารณสุขของประเทศ ลดโอกาสเกิด Event ที่ส่งผลเสียต่อความสุข',
        effect: { badEventChanceModifier: -0.02 } 
    },
    'industry': { 
        name: 'กระทรวงอุตสาหกรรม', 
        description: 'ส่งเสริมภาคอุตสาหกรรม เพิ่มประสิทธิภาพให้ธุรกิจโรงงานและบริษัทรับเหมาก่อสร้าง',
        effect: { businessEfficiency_factory: 0.08, businessEfficiency_construction: 0.05 } 
    },
    'energy': { 
        name: 'กระทรวงพลังงาน', 
        description: 'ดูแลความมั่นคงทางพลังงาน ลดต้นทุนแฝงในภาคการผลิต',
        effect: { businessCost_factory: -0.03, businessCost_construction: -0.03 } 
    }
};

// gameData.js -> วางไว้ใกล้ๆ กับข้อมูลอื่นๆ

const WATCH_COMPLICATIONS = {
    'automatic_movement': { name: 'กลไกออโตเมติก', researchTime: 15000, complexity: 1 },
    'chronograph': { name: 'กลไกโครโนกราฟ (จับเวลา)', researchTime: 40000, complexity: 3 },
    'perpetual_calendar': { name: 'กลไกปฏิทินถาวร', researchTime: 120000, complexity: 5 }
};

const WATCH_MODELS = {
    'sports_watch': { name: 'นาฬิกาสปอร์ต (ตัวเรือนเหล็ก)', productionTime: 8000, requiredComplication: 'automatic_movement', basePrice: 250000, materialCost: { steel_beam: 20 } },
    'dress_watch': { name: 'นาฬิกาเดรส (ตัวเรือนทอง)', productionTime: 15000, requiredComplication: 'automatic_movement', basePrice: 800000, materialCost: { gold_ingot: 10 } }, // สมมติว่ามี gold_ingot
    'grand_complication': { name: 'นาฬิกากลไกซับซ้อน', productionTime: 50000, requiredComplication: 'perpetual_calendar', basePrice: 5000000, materialCost: { platinum_ingot: 5 } } // สมมติว่ามี platinum_ingot
};

const TAX_RATES = {
    VAT_RATE: 0.07,                 // 7%
    CORPORATE_TAX_RATE: 0.20,       // 20%
    CAPITAL_GAINS_TAX_RATE: 0.10,   // 10%
    DIVIDEND_TAX_RATE: 0.10,        // 10%
};

const PERSONAL_INCOME_TAX_BRACKETS = [
    { threshold: 150000, rate: 0 },
    { threshold: 300000, rate: 0.05 },
    { threshold: 500000, rate: 0.10 },
    { threshold: 750000, rate: 0.15 },
    { threshold: 1000000, rate: 0.20 },
    { threshold: 2000000, rate: 0.25 },
    { threshold: 5000000, rate: 0.30 },
    { threshold: Infinity, rate: 0.35 }
];

const POLITICIAN_DUTIES = {
    'นักกิจกรรมทางสังคม': {
        name: 'จัดเวทีปราศรัย',
        happinessCost: 8,
        expGain: 3,
        skill: { name: 'charisma', gain: 1 }
    },
    'ผู้ช่วย สส.': {
        name: 'ร่างหนังสือร้องเรียน',
        happinessCost: 6,
        expGain: 4,
        skill: { name: 'writing', gain: 1 }
    },
    'สมาชิกพรรคการเมือง': {
        name: 'ช่วยหาเสียงเลือกตั้ง',
        happinessCost: 10,
        expGain: 5,
        skill: { name: 'negotiation', gain: 1 }
    },
    'สมาชิกสภาผู้แทนราษฎร': {
        id: 'propose_law',
        name: 'ประชุมสภาเพื่อเสนอร่างกฎหมาย',
        happinessCost: 15,
        expGain: 8,
        choices: [
            { 
                id: 'tax_cut_biz', 
                text: 'เสนอลดภาษีภาคธุรกิจ', 
                description: 'ลดอัตราภาษีธุรกิจลง 3% เพื่อกระตุ้นการลงทุน แต่จะทำให้รายรับรัฐลดลง',
                upkeepCost: 50000,
                successEffect: (state) => {
                    // state.government.taxRateBusiness -= 0.03; // taxRateBusiness ไม่ได้ใช้แล้ว
                    state.economy.tempModifier += 0.005;
                    state.government.gdpGrowthModifier += 0.00001; // [ปรับแก้] ลดความรุนแรงลง
                    addLogEntry('สภาผ่านร่างกฎหมายลดภาษีธุรกิจ!', 'success');
                },
                failureEffect: (state) => {
                    state.government.gdpGrowthModifier -= 0.00002; // ลดการเติบโต GDP
                    state.government.publicOpinion -= 3; // ประชาชนไม่พอใจ
                    addLogEntry('สภาwไม่ผ่านร่างกฎหมายลดภาษีธุรกิจ!! สิ้นเปลืองงบประมาณและทำให้ประชาชนผิดหวัง', 'error');
                }
            },
            { 
                id: 'infrastructure_investment', 
                text: 'เสนอลงทุนโครงสร้างพื้นฐาน',
                description: 'ใช้งบประมาณ 100 ล้านเพื่อลงทุน ทำให้เศรษฐกิจระยะยาวดีขึ้น (มีความเสี่ยงที่จะล้มเหลว)',
                cost: 100000000,
                upkeepCost: 1000000,
                successChance: 0.7, // [!! เพิ่ม !!] โอกาสสำเร็จพื้นฐาน 70%
                successEffect: (state) => {
                    state.economy.tempModifier += 0.01;
                    state.government.gdpGrowthModifier += 0.00003;
                    addLogEntry('โครงการลงทุนโครงสร้างพื้นฐานได้รับการอนุมัติ!', 'success');
                },
                // [!! เพิ่ม !!] ผลกระทบเมื่อนโยบายล้มเหลว
                failureEffect: (state) => {
                    state.government.gdpGrowthModifier -= 0.00002; // ลดการเติบโต GDP
                    state.government.publicOpinion -= 3; // ประชาชนไม่พอใจ
                    addLogEntry('การผลักดันโครงการล้มเหลว! สิ้นเปลืองงบประมาณและทำให้ประชาชนผิดหวัง', 'error');
  
                }
            },
            { 
                id: 'healthcare_subsidy', 
                text: 'เสนอเพิ่มงบประมาณสาธารณสุข', 
                description: 'ใช้งบประมาณเพิ่มเติมเพื่อเพิ่มความพึงพอใจของประชาชน',
                upkeepCost: 80000,
                successEffect: (state) => {
                    state.government.publicOpinion += 5;
                    state.government.gdpGrowthModifier += 0.00005;
                    // [ปรับแก้] นโยบายสังคมไม่ควรเพิ่ม GDP โดยตรง
                    addLogEntry('สภาอนุมัติงบสาธารณสุขเพิ่มเติม!', 'success');
                },
                failureEffect: (state) => {
                    state.government.gdpGrowthModifier -= 0.00002; // ลดการเติบโต GDP
                    state.government.publicOpinion -= 3; // ประชาชนไม่พอใจ
                    addLogEntry('สภาwไม่อนุมัติงบสาธารณสุขเพิ่มเติม! สิ้นเปลืองงบประมาณและทำให้ประชาชนผิดหวัง', 'error');
                }
            },
            {
                id: 'sin_tax',
                text: 'เสนอเก็บภาษีสินค้าฟุ่มเฟือย (Sin Tax)',
                description: 'เพิ่มรายรับให้รัฐบาลก้อนใหญ่จากการเก็บภาษีใหม่ แต่จะลดความสุขของประชาชนเล็กน้อย',
                cost: 1000000,
                successEffect: (state) => {
                    state.government.budget += 20000000;
                    state.happiness -= 3;
                    state.government.gdpGrowthModifier += 0.000002; // [ปรับแก้] ลดผลกระทบเชิงลบ
                    addLogEntry('กฎหมายภาษีสินค้าฟุ่มเฟือยผ่านสภา! รัฐบาลมีรายรับเพิ่มขึ้น', 'success');
                },
                failureEffect: (state) => {
                    state.government.gdpGrowthModifier -= 0.00002; // ลดการเติบโต GDP
                    state.government.publicOpinion -= 3; // ประชาชนไม่พอใจ
                    addLogEntry('สภาไม่ผ่านกฎหมายภาษีสินค้าฟุ่มเฟือย! สิ้นเปลืองงบประมาณและทำให้ประชาชนผิดหวัง', 'error');
                }
            },
            {
                id: 'welfare_reform',
                text: 'เสนอปฏิรูประบบสวัสดิการสังคม',
                description: 'ใช้งบ 15 ล้าน เพื่อปรับปรุงระบบบำนาญและสวัสดิการผู้ยากไร้ จะเพิ่มความพึงพอใจของประชาชนอย่างมาก แต่เป็นภาระค่าใช้จ่ายต่อเนื่อง',
                cost: 15000000,
                upkeepCost: 100000,
                successEffect: (state) => {
                    state.government.publicOpinion = Math.min(100, state.government.publicOpinion + 8);
                    state.government.gdpGrowthModifier += 0.000003;
                    addLogEntry('การปฏิรูประบบสวัสดิการผ่านสภา! ประชาชนพึงพอใจอย่างมาก', 'success');
                },
                failureEffect: (state) => {
                    state.government.gdpGrowthModifier -= 0.00002; // ลดการเติบโต GDP
                    state.government.publicOpinion -= 3; // ประชาชนไม่พอใจ
                    addLogEntry('สภาไม่ผ่านการปฏิรูประบบสวัสดิการ! สิ้นเปลืองงบประมาณและทำให้ประชาชนผิดหวัง', 'error');
                }
            },
            {
                id: 'green_energy_subsidy',
                text: 'เสนอเงินอุดหนุนพลังงานสะอาด',
                description: 'ใช้งบ 8 ล้าน เพื่อสนับสนุนการใช้พลังงานสะอาด จะส่งผลดีต่อเศรษฐกิจเล็กน้อยและเพิ่มความสุขของประชาชน',
                cost: 8000000,
                upkeepCost: 20000,
                successEffect: (state) => {
                    state.happiness = Math.min(100, state.happiness + 3);
                    state.economy.tempModifier += 0.003;
                    state.government.gdpGrowthModifier += 0.000005;
                    addLogEntry('นโยบายสนับสนุนพลังงานสะอาดได้รับการอนุมัติ!', 'success');
                },
                failureEffect: (state) => {
                    state.government.gdpGrowthModifier -= 0.00002; // ลดการเติบโต GDP
                    state.government.publicOpinion -= 3; // ประชาชนไม่พอใจ
                    addLogEntry('สภาไม่ผ่านกฏหมายพลังงานสะอาด! สิ้นเปลืองงบประมาณและทำให้ประชาชนผิดหวัง', 'error');
                }
            },
            {
                id: 'financial_deregulation',
                text: 'เสนอผ่อนคลายกฎระเบียบภาคการเงิน',
                description: 'ลดกฎระเบียบเพื่อกระตุ้นการลงทุนอย่างรุนแรง จะทำให้ GDP โตขึ้นมาก แต่ลดความพอใจของประชาชนและความมั่นคงทางเศรษฐกิจ',
                cost: 5000000,
                gdpEffect: 0.00003,
                gdpGrowthModifier: 0.00004,
                successEffect: (state) => {
                    state.government.gdpGrowthModifier += 0.00004; // [ปรับแก้] ปรับให้สมดุลกับตำแหน่ง
                    state.government.publicOpinion = Math.max(0, state.government.publicOpinion - 5);
                    state.government.gdpGrowthModifier += 0.000003;
                    addLogEntry('กฎหมายผ่อนคลายกฎระเบียบภาคการเงินผ่านแล้ว! ตลาดทุนคึกคักแต่ประชาชนกังวล', 'warning');
                }
            }
        ]
    },
    'รองประธานสภาผู้แทนราษฎร': {
        name: 'ควบคุมการประชุมสภา',
        happinessCost: 18,
        expGain: 10,
        skill: { name: 'leadership', gain: 2 },
        choices: [
            {
                id: 'sell_secret_agenda',
                text: 'ขายข้อมูลวาระการประชุมลับ',
                description: 'นำข้อมูลวาระการประชุมลับที่ยังไม่เปิดเผยไปขายให้กลุ่มล็อบบี้ยิสต์ เพื่อแลกกับเงินสินบนก้อนโต',
                isCorruption: true,
                amount: 20000000 // จำนวนเงินที่ได้รับ
            },
            {
                id: 'special_session',
                text: 'จัดวาระการประชุมพิเศษ',
                description: 'เรียกประชุมวาระพิเศษเพื่อเร่งรัดการพิจารณากฎหมายสำคัญ มีโอกาสที่การประชุมจะวุ่นวายและไม่เกิดผล',
                cost: 5000000, // ค่าใช้จ่ายในการจัดประชุม
                successChance: 0.75, // โอกาสสำเร็จ 75%
                successEffect: (state) => {
                    state.government.gdpGrowthModifier += 0.00001;
                    state.government.publicOpinion += 3;
                    addLogEntry('การประชุมพิเศษดำเนินไปอย่างราบรื่น! สามารถผ่านกฎหมายสำคัญได้สำเร็จ', 'success');
                },
                failureEffect: (state) => {
                    state.government.publicOpinion -= 2;
                    addLogEntry('การประชุมพิเศษเกิดความวุ่นวาย! ไม่สามารถหาข้อสรุปได้และสิ้นเปลืองงบประมาณ', 'error');
                }
            },
            {
                id: 'mediate_conflict',
                text: 'ไกล่เกลี่ยข้อขัดแย้งระหว่างพรรค',
                description: 'เป็นตัวกลางในการเจรจาระหว่างพรรคฝ่ายค้านและรัฐบาลเพื่อหาทางออกในประเด็นที่ขัดแย้งกัน',
                cost: 1000000,
                successChance: 0.60, // โอกาสสำเร็จ 60% (ต้องใช้ทักษะสูง)
                successEffect: (state) => {
                    state.government.publicOpinion += 5;
                    state.happiness += 5; // ได้รับความสุขส่วนตัว
                    addLogEntry('การไกล่เกลี่ยสำเร็จ! ทั้งสองฝ่ายยอมลดทิฐิและทำงานร่วมกันได้', 'success');
                },
                failureEffect: (state) => {
                    state.government.publicOpinion -= 4;
                    addLogEntry('การเจรจาล้มเหลว! ความขัดแย้งทางการเมืองรุนแรงขึ้นกว่าเดิม', 'error');
                }
            },
            {
                id: 'form_ad_hoc_committee',
                text: 'ตั้งคณะกรรมาธิการวิสามัญ',
                description: 'แต่งตั้งคณะกรรมการเพื่อศึกษาปัญหาเร่งด่วนที่สังคมสนใจ เป็นการสร้างความโปร่งใสแต่ก็ใช้งบประมาณสูง',
                cost: 25000000,
                successChance: 0.85,
                successEffect: (state) => {
                    state.government.publicOpinion += 5;
                    state.skills.research += 2; // ได้ทักษะการวิจัยเพิ่ม
                    addLogEntry('คณะกรรมาธิการทำงานสำเร็จ! ได้ข้อสรุปที่เป็นประโยชน์และสร้างความเชื่อมั่นให้ประชาชน', 'success');
                },
                failureEffect: (state) => {
                    state.government.publicOpinion -= 4;
                    addLogEntry('คณะกรรมาธิการเกิดข้อขัดแย้งภายใน! ไม่สามารถหาข้อสรุปได้และสิ้นเปลืองงบประมาณไปโดยเปล่าประโยชน์', 'error');
                }
            },
            {
                id: 'summon_agency',
                text: 'เชิญหน่วยงานภายนอกมาชี้แจง',
                description: 'ใช้อำนาจสภาเชิญหน่วยงานของรัฐเข้าชี้แจงข้อเท็จจริงในประเด็นที่น่าสงสัย เพื่อตรวจสอบการทำงาน',
                cost: 2000000,
                successChance: 0.70,
                successEffect: (state) => {
                    state.government.publicOpinion += 4;
                    state.government.budget += 5000000; // สมมติว่าเจอเงินที่รั่วไหลกลับคืนมา
                    addLogEntry('การชี้แจงเป็นไปด้วยดี! สภาสามารถตรวจสอบและพบความผิดปกติเล็กน้อย ทำให้ได้งบประมาณคืนมาส่วนหนึ่ง', 'success');
                },
                failureEffect: (state) => {
                    state.government.publicOpinion -= 3;
                    state.government.gdpGrowthModifier -= 0.000005;
                    addLogEntry('การซักถามล้มเหลว! กลายเป็นการโจมตีทางการเมืองและไม่ได้รับข้อมูลที่เป็นประโยชน์', 'error');
                }
            },
            {
                id: 'youth_parliament',
                text: 'จัดโครงการสภาจำลองสำหรับเยาวชน',
                description: 'จัดโครงการให้ความรู้ด้านประชาธิปไตยแก่เยาวชน เป็นการลงทุนเพื่ออนาคตและสร้างภาพลักษณ์ที่ดี',
                cost: 12000000,
                successChance: 1.0, // สำเร็จเสมอ
                successEffect: (state) => {
                    state.government.publicOpinion += 6;
                    state.happiness += 10;
                    addLogEntry('โครงการสภาจำลองประสบความสำเร็จอย่างงดงาม! ได้รับเสียงชื่นชมจากสังคม', 'success');
                }
            }

        ]
    },
    'ประธานสภาผู้แทนราษฎร': {
        name: 'วินิจฉัยข้อขัดแย้งในสภา',
        happinessCost: 20,
        expGain: 12,
        skill: { name: 'negotiation', gain: 2 },
        choices: [
            {
                id: 'embezzle_speaker_fund',
                text: 'ยักยอกงบประมาณลับของสภา',
                description: 'ใช้ช่องโหว่ในการเบิกจ่าย "งบลับ" ของประธานสภา ซึ่งตรวจสอบได้ยาก เพื่อโอนเงินเข้าบัญชีส่วนตัว',
                isCorruption: true,
                amount: 75000000 // จำนวนเงินที่ได้รับ
            },
            {
                id: 'speaker_ruling',
                text: 'ใช้อำนาจประธานสภาชี้ขาด',
                description: 'ใช้อำนาจชี้ขาดในประเด็นสำคัญที่หาข้อสรุปไม่ได้ การตัดสินใจนี้จะส่งผลกระทบสูงและมีทั้งผู้ที่เห็นด้วยและไม่เห็นด้วย',
                cost: 0, // ไม่ใช้งบ แต่ใช้บารมี
                successChance: 0.80, // โอกาสสูงเพราะมีอำนาจเต็ม
                successEffect: (state) => {
                    state.government.gdpGrowthModifier += 0.00003;
                    state.government.publicOpinion += 7;
                    addLogEntry('การชี้ขาดของคุณได้รับการยอมรับจากทุกฝ่าย! นำพาประเทศเดินหน้าต่อไปได้', 'success');
                },
                failureEffect: (state) => {
                    state.government.gdpGrowthModifier -= 0.00002;
                    state.government.publicOpinion -= 6;
                    addLogEntry('การตัดสินใจของคุณถูกวิจารณ์อย่างหนัก! ก่อให้เกิดความแตกแยกทางการเมือง', 'error');
                }
            },
            {
                id: 'submit_to_court',
                text: 'ยื่นเรื่องให้ศาลรัฐธรรมนูญตีความ',
                description: 'ส่งร่างกฎหมายที่มีข้อโต้แย้งให้ศาลรัฐธรรมนูญวินิจฉัยเพื่อความโปร่งใสและถูกต้องตามหลักนิติธรรม',
                cost: 15000000, // ค่าใช้จ่ายในการดำเนินการทางกฎหมาย
                successChance: 1.0, // สำเร็จเสมอ
                successEffect: (state) => {
                    state.government.publicOpinion += 10; // ประชาชนชื่นชมความโปร่งใส
                    state.government.gdpGrowthModifier -= 0.000005; // แต่ทำให้เศรษฐกิจชะลอเล็กน้อยเพราะกฎหมายล่าช้า
                    addLogEntry('การยื่นเรื่องต่อศาลรัฐธรรมนูญทำให้ภาพลักษณ์ของสภาโปร่งใสขึ้นมาก', 'success');
                }
                // ไม่ต้องมี failureEffect เพราะสำเร็จเสมอ
            },
        
        {
            id: 'certify_budget',
            text: 'รับรองงบประมาณแผ่นดินฉบับเร่งด่วน',
            description: 'ใช้อำนาจรับรองร่างงบประมาณเพื่อจัดสรรเงินทุนไปยังโครงการรัฐบาลทันที เป็นการกระตุ้นเศรษฐกิจแต่เสี่ยงถูกวิจารณ์',
            cost: 0,
            successChance: 0.70,
            successEffect: (state) => {
                state.government.budget += 150000000;
                state.government.gdpGrowthModifier += 0.00004;
                addLogEntry('การรับรองงบประมาณฉบับเร่งด่วนสำเร็จ! สามารถอัดฉีดเงินเข้าสู่ระบบเศรษฐกิจได้ทันที', 'success');
            },
            failureEffect: (state) => {
                state.government.publicOpinion -= 8;
                addLogEntry('การรับรองงบประมาณโดยไม่ผ่านการตรวจสอบอย่างถี่ถ้วน ทำให้ประชาชนกังวลและสูญเสียความเชื่อมั่น', 'error');
            }
        },
        {
            id: 'preside_ceremony',
            text: 'เป็นประธานในพิธีรัฐสภา',
            description: 'เป็นประธานในพิธีสำคัญระดับชาติในนามของฝ่ายนิติบัญญัติ เป็นการสร้างภาพลักษณ์ที่ดีและเพิ่มความสุขส่วนตัว',
            cost: 5000000,
            successChance: 1.0,
            successEffect: (state) => {
                state.happiness += 15;
                state.government.publicOpinion += 5;
                addLogEntry('การปรากฏตัวในพิธีสำคัญสร้างภาพลักษณ์ที่ดีให้กับสภาและตัวคุณ', 'success');
            }
        },
        {
            id: 'lobby_vote',
            text: 'ล็อบบี้ผลการลงมติร่างกฎหมาย',
            description: 'ใช้ข้อมูลวงในและบารมีในการล็อบบี้ให้ผ่านร่างกฎหมายที่เอื้อประโยชน์กลุ่มทุน... การกระทำนี้มีความเสี่ยงสูงมาก!',
            cost: 0,
            successChance: 0.30,
            successEffect: (state) => {
                state.cash += 50000000;
                state.government.gdpGrowthModifier -= 0.00005;
                state.corruption.riskLevel += 5;
                addLogEntry('การล็อบบี้สำเร็จอย่างเงียบๆ... คุณได้รับเงินก้อนโต แต่ประเทศชาติอาจต้องจ่ายแทน', 'warning');
            },
            failureEffect: (state) => {
                state.corruption.bannedFromPolitics = true;
                state.happiness = 0;
                state.government.publicOpinion = 0;
                addLogEntry('การล็อบบี้ผลประโยชน์ของคุณถูกเปิดโปง! คุณสิ้นสุดเส้นทางการเมืองและชื่อเสียงป่นปี้ทันที!', 'error');
                window.quitJob();
            }
        }

        ]
    },
    'รัฐมนตรีช่วยว่าการกระทรวง': {
        id: 'oversee_ministry_projects',
        name: 'กำกับดูแลโครงการกระทรวง',
        happinessCost: 18,
        expGain: 12,
        choices: [  
            {
                id: 'establish_sez',
                text: 'ผลักดันโครงการจัดตั้งเขตเศรษฐกิจพิเศษ (SEZ)',
                description: 'ใช้งบประมาณก้อนใหญ่ (75 ล้าน) เพื่อดึงดูดการลงทุนจากต่างประเทศ หากสำเร็จจะเพิ่มอัตราการเติบโตของ GDP อย่างมีนัยสำคัญ',
                cost: 75000000,
                successEffect: (state) => {
                    state.government.gdpGrowthModifier += 0.00008; // [ปรับแก้] แก้ไขค่าที่ผิดพลาด
                    addLogEntry('โครงการเขตเศรษฐกิจพิเศษได้รับการอนุมัติ! การลงทุนจะหลั่งไหลเข้าประเทศ', 'success');
                },
                failureEffect: (state) => {
                    state.government.gdpGrowthModifier -= 0.00002; // ลดการเติบโต GDP
                    state.government.publicOpinion -= 3; // ประชาชนไม่พอใจ
                    addLogEntry('โครงการเขตเศรษฐกิจพิเศษไม่ได้รับการอนุมัติ! สิ้นเปลืองงบประมาณและทำให้ประชาชนผิดหวัง', 'error');
                }
            },
            {
                id: 'skill_development_program',
                text: 'ริเริ่มโครงการพัฒนาทักษะแรงงานแห่งชาติ',
                description: 'ใช้งบ 40 ล้าน เพื่อจัดอบรมยกระดับฝีมือแรงงานทั่วประเทศ จะเพิ่มความสุขและความพึงพอใจของประชาชน พร้อมส่งผลดีต่อเศรษฐกิจ',
                cost: 40000000,
                upkeepCost: 20000,
                successEffect: (state) => {
                    state.happiness += 5;
                    state.government.publicOpinion += 5;
                    state.government.gdpGrowthModifier += 0.00005; // [ปรับแก้] ปรับให้สมดุล
                    addLogEntry('โครงการพัฒนาทักษะแรงงานเริ่มต้นขึ้นแล้ว! ประชาชนมีความหวัง', 'success');
                },  
                 failureEffect: (state) => {
                    state.government.gdpGrowthModifier -= 0.00002; // ลดการเติบโต GDP
                    state.government.publicOpinion -= 3; // ประชาชนไม่พอใจ
                    addLogEntry('สภาไม่อนุมัตินโยบายนี้! สิ้นเปลืองงบประมาณและทำให้ประชาชนผิดหวัง', 'error');
                }
            } ,
            {
            id: 'sme_loan_program',
            text: 'จัดตั้งโครงการสินเชื่อดอกเบี้ยต่ำสำหรับ SME',
            description: 'ใช้งบ 50 ล้านบาท เพื่อกระตุ้นเศรษฐกิจฐานราก จะเพิ่มการเติบโตของ GDP และความพึงพอใจของประชาชน',
            cost: 50000000,
            upkeepCost: 15000,
            gdpEffect: 0.00004,
            gdpGrowthModifier: 0.00004,
            successEffect: (state) => {
                state.government.gdpGrowthModifier += 0.00004;
                state.government.publicOpinion += 4;
                addLogEntry('โครงการสินเชื่อ SME ได้รับการอนุมัติ! ช่วยกระตุ้นเศรษฐกิจฐานราก', 'success');
            },  
                 failureEffect: (state) => {
                    state.government.gdpGrowthModifier -= 0.00002; // ลดการเติบโต GDP
                    state.government.publicOpinion -= 3; // ประชาชนไม่พอใจ
                    addLogEntry('สภาไม่อนุมัตินโยบายนี้! สิ้นเปลืองงบประมาณและทำให้ประชาชนผิดหวัง', 'error');
                }
            },
            {
            id: 'public_transport_upgrade',
            text: 'ปรับปรุงระบบขนส่งสาธารณะในเมืองหลัก',
            description: 'ใช้งบ 65 ล้านบาท เพื่อยกระดับรถโดยสารและรถไฟฟ้า เพิ่มความสุขและความพึงพอใจของประชาชน',
            cost: 65000000,
            upkeepCost: 50000,
            gdpEffect: 0.0001,
            successEffect: (state) => {
                state.happiness += 5;
                state.government.publicOpinion += 3;
                state.government.gdpGrowthModifier += 0.00001;
                addLogEntry('โครงการปรับปรุงขนส่งสาธารณะได้รับการอนุมัติ! ประชาชนเดินทางสะดวกขึ้น', 'success');
            },  
                 failureEffect: (state) => {
                    state.government.gdpGrowthModifier -= 0.00002; // ลดการเติบโต GDP
                    state.government.publicOpinion -= 3; // ประชาชนไม่พอใจ
                    addLogEntry('สภาไม่อนุมัตินโยบายนี้! สิ้นเปลืองงบประมาณและทำให้ประชาชนผิดหวัง', 'error');
                }
        }
        ]
    },
    'รัฐมนตรีว่าการกระทรวง': {
        id: 'economic_stimulus',
        name: 'ใช้อำนาจกระทรวง',
        happinessCost: 20,
        expGain: 15,
        choices: [
            {
            id: 'embezzle_funds_minister',
            text: 'ยักยอกงบประมาณโครงการ',
            description: 'โอนเงิน $10,000,000 จากงบประมาณแผ่นดินเข้าบัญชีส่วนตัว... ทุกการกระทำมีสายตาจับจ้องอยู่เสมอ!',
            isCorruption: true, // เพิ่ม Flag เพื่อบอกว่าเป็น Choice พิเศษ
            amount: 10000000
             },
            {
                id: 'tax_crackdown',
                text: 'สั่งการกวาดล้างการเลี่ยงภาษี',
                description: 'ใช้งบ 3 ล้านตั้งหน่วยงานพิเศษ หากสำเร็จจะได้งบประมาณคืนจำนวนมาก แต่เสี่ยงทำให้เศรษฐกิจชะลอตัวเล็กน้อย',
                cost: 3000000,
                upkeepCost: 200000,
                successEffect: (state) => {
                    state.government.budget += 50000000;
                    state.economy.tempModifier -= 0.002;
                    state.government.gdpGrowthModifier += 0.00002; 
                    addLogEntry('การกวาดล้างการเลี่ยงภาษีประสบความสำเร็จ! งบประมาณแผ่นดินเพิ่มขึ้นมหาศาล', 'success');
                },  
                 failureEffect: (state) => {
                    state.government.gdpGrowthModifier -= 0.00002; // ลดการเติบโต GDP
                    state.government.publicOpinion -= 3; // ประชาชนไม่พอใจ
                    addLogEntry('สภาไม่อนุมัตินโยบายนี้! สิ้นเปลืองงบประมาณและทำให้ประชาชนผิดหวัง', 'error');
                }
            },
            {
                id: 'high_speed_rail',
                text: 'อนุมัติโครงการรถไฟความเร็วสูง',
                description: 'ทุ่มงบ 300 ล้าน เพื่อสร้างเครือข่ายคมนาคมแห่งอนาคต จะช่วยเพิ่มการเติบโตของ GDP อย่างมหาศาล แต่ใช้งบประมาณสูงมาก',
                cost: 300000000,
                upkeepCost: 300000,
                successEffect: (state) => {
                    state.government.gdpGrowthModifier += 0.000020; // [ปรับแก้] แก้ไขค่าที่ผิดพลาด
                    addLogEntry('โครงการรถไฟความเร็วสูงได้รับการอนุมัติแล้ว! นี่คือการลงทุนเพื่ออนาคตของประเทศ', 'success');
                },  
                 failureEffect: (state) => {
                    state.government.gdpGrowthModifier -= 0.00002; // ลดการเติบโต GDP
                    state.government.publicOpinion -= 3; // ประชาชนไม่พอใจ
                    addLogEntry('สภาไม่อนุมัตินโยบายนี้! สิ้นเปลืองงบประมาณและทำให้ประชาชนผิดหวัง', 'error');
                }
            },
            {
                id: 'global_tourism_campaign',
                text: 'จัดแคมเปญโปรโมทการท่องเที่ยวระดับโลก',
                description: 'ใช้งบ 60 ล้านบาทเพื่อดึงดูดนักท่องเที่ยว จะกระตุ้นเศรษฐกิจอย่างรวดเร็วและเพิ่มความพึงพอใจของประชาชน',
                cost: 60000000,
                upkeepCost: 200000,
                successEffect: (state) => {
                    state.government.gdpGrowthModifier += 0.000012;
                    state.government.publicOpinion += 7;
                    addLogEntry('แคมเปญท่องเที่ยวระดับโลกเริ่มต้นขึ้นแล้ว! เศรษฐกิจคึกคักขึ้นทันตา', 'success');
                },  
                 failureEffect: (state) => {
                    state.government.gdpGrowthModifier -= 0.00002; // ลดการเติบโต GDP
                    state.government.publicOpinion -= 3; // ประชาชนไม่พอใจ
                    addLogEntry('สภาไม่อนุมัตินโยบายนี้! สิ้นเปลืองงบประมาณและทำให้ประชาชนผิดหวัง', 'error');
                }
            },
            {
                id: 'digital_transformation_fund',
                text: 'จัดตั้งกองทุน Digital Transformation',
                description: 'ใช้งบ 120 ล้าน เพื่อสนับสนุนให้ภาคธุรกิจและราชการเปลี่ยนผ่านสู่ยุคดิจิทัล เพิ่มประสิทธิภาพและอัตราการเติบโตของ GDP',
                cost: 120000000,
                upkeepCost: 800000,
                successEffect: (state) => {
                    state.government.gdpGrowthModifier += 0.000012; // ค่านี้เหมาะสมดีแล้ว
                    addLogEntry('กองทุน Digital Transformation ถูกจัดตั้งขึ้นเพื่อขับเคลื่อนประเทศ!', 'success');
                },  
                 failureEffect: (state) => {
                    state.government.gdpGrowthModifier -= 0.00002; // ลดการเติบโต GDP
                    state.government.publicOpinion -= 3; // ประชาชนไม่พอใจ
                    addLogEntry('สภาไม่อนุมัตินโยบายนี้! สิ้นเปลืองงบประมาณและทำให้ประชาชนผิดหวัง', 'error');
                }
            },
            {
                id: 'universal_healthcare_upgrade',
                text: 'ยกระดับโครงการประกันสุขภาพถ้วนหน้า',
                description: 'เพิ่มงบ 90 ล้าน เพื่อขยายสิทธิประโยชน์การรักษาพยาบาล จะทำให้ความพึงพอใจของประชาชนพุ่งสูงขึ้น แต่เป็นภาระค่าใช้จ่ายต่อเนื่องมหาศาล',
                cost: 90000000,
                upkeepCost: 2500000,
                successEffect: (state) => {
                    state.government.publicOpinion = Math.min(100, state.government.publicOpinion + 15);
                    state.government.gdpGrowthModifier += 0.000005; // [ปรับแก้] แก้ไขค่าที่ผิดพลาด
                    addLogEntry('โครงการประกันสุขภาพถ้วนหน้าได้รับการยกระดับ! ประชาชนทั่วประเทศยินดี', 'success');
                },  
                 failureEffect: (state) => {
                    state.government.gdpGrowthModifier -= 0.00002; // ลดการเติบโต GDP
                    state.government.publicOpinion -= 3; // ประชาชนไม่พอใจ
                    addLogEntry('สภาไม่อนุมัตินโยบายนี้! สิ้นเปลืองงบประมาณและทำให้ประชาชนผิดหวัง', 'error');
                }
            },
            {
                id: 'smart_farming_initiative',
                text: 'ริเริ่มนโยบายเกษตรอัจฉริยะ (Smart Farming)',
                description: 'ใช้งบ 55 ล้านบาท เพื่อนำเทคโนโลยีมาใช้ในภาคเกษตรกรรม เพิ่มผลผลิตและรายได้ให้เกษตรกร',
                cost: 55000000,
                upkeepCost: 200000,
                successEffect: (state) => {
                    state.government.gdpGrowthModifier += 0.00006; // [ปรับแก้] แก้ไขค่าที่ผิดพลาด
                    state.government.publicOpinion += 3;
                    addLogEntry('นโยบายเกษตรอัจฉริยะเริ่มต้นแล้ว! ภาคเกษตรกรรมของประเทศจะเปลี่ยนไป', 'success');
                },  
                 failureEffect: (state) => {
                    state.government.gdpGrowthModifier -= 0.00002; // ลดการเติบโต GDP
                    state.government.publicOpinion -= 3; // ประชาชนไม่พอใจ
                    addLogEntry('สภาไม่อนุมัตินโยบายนี้! สิ้นเปลืองงบประมาณและทำให้ประชาชนผิดหวัง', 'error');
                }
            },
            {
                id: 'sign_free_trade_agreement',
                text: 'ลงนามข้อตกลงการค้าเสรี (FTA)',
                description: 'เปิดเสรีทางการค้ากับกลุ่มประเทศเศรษฐกิจขนาดใหญ่ จะกระตุ้น GDP อย่างมาก แต่ต้องใช้งบเจรจาสูง',
                cost: 100000000,
                successEffect: (state) => {
                    state.economy.tempModifier += 0.025; // [ปรับแก้] แก้ไขค่าที่ผิดพลาด (tempModifier ไม่ใช่ gdpGrowthModifier)
                    state.government.gdpGrowthModifier += 0.00002
                    addLogEntry('การลงนาม FTA สำเร็จ! การค้าและการส่งออกของประเทศจะเติบโตอย่างก้าวกระโดด', 'success');
                },  
                 failureEffect: (state) => {
                    state.government.gdpGrowthModifier -= 0.00002; // ลดการเติบโต GDP
                    state.government.publicOpinion -= 3; // ประชาชนไม่พอใจ
                    addLogEntry('สภาไม่อนุมัตินโยบายนี้! สิ้นเปลืองงบประมาณและทำให้ประชาชนผิดหวัง', 'error');
                }
            }
        ]
    },
    'รองนายกรัฐมนตรี': {
        id: 'direct_national_policy',
        name: 'กำกับนโยบายสำคัญระดับชาติ',
        happinessCost: 22,
        expGain: 18,
        choices: [
            {
            id: 'embezzle_funds_pm',
            text: 'ยักยอกงบประมาณแผ่นดิน',
            description: 'ใช้ช่องโหว่ทางกฎหมาย โอนเงิน $50,000,000 จากงบประมาณแผ่นดินเข้าบัญชีส่วนตัว ความเสี่ยงสูงแต่ผลตอบแทนก็สูงเช่นกัน',
            isCorruption: true,
            amount: 50000000
            },
            {
                id: 'economic_stabilization_fund',
                text: 'จัดตั้งกองทุนรักษาเสถียรภาพทางเศรษฐกิจ',
                description: 'ใช้งบ 500 ล้าน สร้างกองทุนสำรองเพื่อป้องกันวิกฤตเศรษฐกิจ จะเพิ่มความเชื่อมั่นและกระตุ้น GDP ระยะยาว',
                cost: 500000000,
                upkeepCost: 50000000,
                successEffect: (state) => {
                    state.government.publicOpinion = Math.min(100, state.government.publicOpinion + 10);
                    state.government.gdpGrowthModifier += 0.000010; // [ปรับแก้] แก้ไขค่าที่ผิดพลาด
                    addLogEntry('กองทุนรักษาเสถียรภาพฯ ได้รับการจัดตั้ง! เพิ่มความเชื่อมั่นให้นักลงทุน', 'success');
                },  
                 failureEffect: (state) => {
                    state.government.gdpGrowthModifier -= 0.00002; // ลดการเติบโต GDP
                    state.government.publicOpinion -= 3; // ประชาชนไม่พอใจ
                    addLogEntry('สภาไม่อนุมัตินโยบายนี้! สิ้นเปลืองงบประมาณและทำให้ประชาชนผิดหวัง', 'error');
                }
            },
            {
                id: 'strengthen_diplomatic_ties',
                text: 'เดินทางเยือนกระชับความสัมพันธ์ระหว่างประเทศ',
                description: 'ใช้งบ 150 ล้านบาทในการเดินทางเยือนประเทศพันธมิตร เพื่อสร้างความร่วมมือทางการค้าและการลงทุน',
                cost: 150000000,
                successEffect: (state) => {
                    state.economy.tempModifier += 0.030;
                    state.government.gdpGrowthModifier += 0.000004;
                    addLogEntry('การเยือนประเทศพันธมิตรประสบผลสำเร็จ! การค้าและการลงทุนระหว่างประเทศคึกคัก', 'success');
                },  
                 failureEffect: (state) => {
                    state.government.gdpGrowthModifier -= 0.00002; // ลดการเติบโต GDP
                    state.government.publicOpinion -= 3; // ประชาชนไม่พอใจ
                    addLogEntry('สภาไม่อนุมัตินโยบายนี้! สิ้นเปลืองงบประมาณและทำให้ประชาชนผิดหวัง', 'error');
                }
            },
            {
                id: 'cybersecurity_agency',
                text: 'จัดตั้งสำนักงานความมั่นคงปลอดภัยไซเบอร์แห่งชาติ',
                description: 'ใช้งบ 200 ล้าน เพื่อป้องกันประเทศจากภัยคุกคามทางไซเบอร์ เพิ่มความเชื่อมั่นให้ภาคธุรกิจและประชาชน',
                cost: 200000000,
                upkeepCost: 20000000,
                successEffect: (state) => {
                    state.government.publicOpinion += 8;
                    state.government.gdpGrowthModifier += 0.00007; // [ปรับแก้] แก้ไขค่าที่ผิดพลาด
                    addLogEntry('จัดตั้งหน่วยงานความมั่นคงไซเบอร์สำเร็จ! ประเทศปลอดภัยขึ้น', 'success');
                },  
                 failureEffect: (state) => {
                    state.government.gdpGrowthModifier -= 0.00002; // ลดการเติบโต GDP
                    state.government.publicOpinion -= 3; // ประชาชนไม่พอใจ
                    addLogEntry('สภาไม่อนุมัตินโยบายนี้! สิ้นเปลืองงบประมาณและทำให้ประชาชนผิดหวัง', 'error');
                }
            },
            {
                id: 'debt_restructuring',
                text: 'เจรจาปรับโครงสร้างหนี้สาธารณะ',
                description: 'ใช้งบ 80 ล้านในการเจรจาต่อรองกับเจ้าหนี้เพื่อลดภาระดอกเบี้ยจ่ายของรัฐบาลในระยะยาว',
                cost: 80000000,
                successEffect: (state) => {
                    (state.government.debtPayments || []).forEach(debt => {
                        debt.dailyPayment *= 0.80; 
                        state.government.gdpGrowthModifier += 0.000007;
                    });
                    addLogEntry('การเจรจาปรับโครงสร้างหนี้สำเร็จ! รัฐบาลลดภาระดอกเบี้ยจ่ายลง 20%', 'success');
                },  
                 failureEffect: (state) => {
                    state.government.gdpGrowthModifier -= 0.00002; // ลดการเติบโต GDP
                    state.government.publicOpinion -= 3; // ประชาชนไม่พอใจ
                    addLogEntry('สภาไม่อนุมัตินโยบายนี้! สิ้นเปลืองงบประมาณและทำให้ประชาชนผิดหวัง', 'error');
                }
            },
            {
                id: 'national_space_program',
                text: 'ประกาศโครงการสำรวจอวกาศแห่งชาติ',
                description: 'ทุ่มงบ 400 ล้านเพื่อริเริ่มโครงการอวกาศ เป็นการลงทุนด้านเทคโนโลยีขั้นสูงและสร้างชื่อเสียงให้ประเทศ',
                cost: 400000000,
                upkeepCost: 4000000,
                successEffect: (state) => {
                    state.government.publicOpinion += 12;
                    state.government.gdpGrowthModifier += 0.000015; // ค่านี้เหมาะสมดีแล้ว
                    addLogEntry('โครงการอวกาศแห่งชาติได้ถือกำเนิดขึ้นแล้ว! สร้างแรงบันดาลใจให้คนทั้งชาติ', 'success');
                },  
                 failureEffect: (state) => {
                    state.government.gdpGrowthModifier -= 0.00002; // ลดการเติบโต GDP
                    state.government.publicOpinion -= 3; // ประชาชนไม่พอใจ
                    addLogEntry('สภาไม่อนุมัตินโยบายนี้! สิ้นเปลืองงบประมาณและทำให้ประชาชนผิดหวัง', 'error');
                }
            },
            {
                id: 'judicial_reform',
                text: 'ผลักดันการปฏิรูปกระบวนการยุติธรรม',
                description: 'ใช้งบ 180 ล้าน เพื่อปรับปรุงกฎหมายและกระบวนการศาลให้ทันสมัย ลดต้นทุนและเพิ่มความรวดเร็วในการดำเนินธุรกิจ',
                cost: 180000000,
                upkeepCost: 1800000,
                successEffect: (state) => {
                    state.government.gdpGrowthModifier += 0.00009; // ค่านี้เหมาะสมดีแล้ว
                    state.government.publicOpinion += 6;
                    addLogEntry('การปฏิรูปกระบวนการยุติธรรมสำเร็จ! เพิ่มความเชื่อมั่นให้นักลงทุน', 'success');
                },  
                 failureEffect: (state) => {
                    state.government.gdpGrowthModifier -= 0.00002; // ลดการเติบโต GDP
                    state.government.publicOpinion -= 3; // ประชาชนไม่พอใจ
                    addLogEntry('สภาไม่อนุมัตินโยบายนี้! สิ้นเปลืองงบประมาณและทำให้ประชาชนผิดหวัง', 'error');
                }
            }
        ]
    }, 
    'นายกรัฐมนตรี': {
        id: 'executive_order',
        name: 'ใช้อำนาจบริหารสั่งการ',
        happinessCost: 25,
        expGain: 20,
        choices: [
            {
                id: 'embezzle_funds_pm',
                text: 'ยักยอกงบประมาณแผ่นดิน',
                description: 'ใช้ช่องโหว่ทางกฎหมาย โอนเงิน $100,000,000 จากงบประมาณแผ่นดินเข้าบัญชีส่วนตัว ความเสี่ยงสูงแต่ผลตอบแทนก็สูงเช่นกัน',
                isCorruption: true,
                amount: 100000000
            },
            
            {
                id: 'trade_deal',
                text: 'เจรจาข้อตกลงทางการค้า',
                description: 'ใช้งบ 25 ล้านเพื่อส่งคณะเจรจาการค้า หากสำเร็จจะส่งผลดีต่อเศรษฐกิจ',
                cost: 25000000,
                upkeepCost: 25000000,
                successEffect: (state) => {
                    state.economy.tempModifier += 0.03;
                    state.government.gdpGrowthModifier += 0.00007;
                    addLogEntry('การเจรจาข้อตกลงการค้าประสบความสำเร็จ! เศรษฐกิจได้รับแรงกระตุ้น', 'success');
                },  
                 failureEffect: (state) => {
                    state.government.gdpGrowthModifier -= 0.00002; // ลดการเติบโต GDP
                    state.government.publicOpinion -= 3; // ประชาชนไม่พอใจ
                    addLogEntry('สภาไม่อนุมัตินโยบายนี้! สิ้นเปลืองงบประมาณและทำให้ประชาชนผิดหวัง', 'error');
                }
            },             
            { 
                id: 'education_reform',
                text: 'ริเริ่มโครงการปฏิรูปการศึกษาแห่งชาติ',
                description: 'ทุ่มงบประมาณ 150 ล้านเพื่อยกระดับการศึกษาของประเทศ หากสำเร็จจะเพิ่มทักษะทั้งหมดของผู้เล่นอย่างถาวร',
                cost: 150000000,
                upkeepCost: 5000000,
                successEffect: (state) => {
                    Object.keys(state.skills).forEach(skill => {
                        state.skills[skill] = Math.min(SKILL_CAPS[skill], state.skills[skill] + 10);
                        state.government.gdpGrowthModifier += 0.00007;
                    });
                    addLogEntry('โครงการปฏิรูปการศึกษาสำเร็จ! ประชาชนมีทักษะความรู้เพิ่มขึ้น', 'success');
                },  
                 failureEffect: (state) => {
                    state.government.gdpGrowthModifier -= 0.00002; // ลดการเติบโต GDP
                    state.government.publicOpinion -= 3; // ประชาชนไม่พอใจ
                    addLogEntry('สภาไม่อนุมัตินโยบายนี้! สิ้นเปลืองงบประมาณและทำให้ประชาชนผิดหวัง', 'error');
                }
            },
            { // <-- เพิ่มใหม่
                id: 'military_modernization',
                text: 'อนุมัติโครงการปรับปรุงกองทัพ',
                description: 'ใช้งบประมาณ 250 ล้านเพื่อสั่งซื้อยุทโธปกรณ์ใหม่ เพิ่มความเชื่อมั่นและความพึงพอใจของประชาชนอย่างมาก',
                cost: 250000000,
                upkeepCost: 2000000,
                successEffect: (state) => {
                    state.government.publicOpinion += 15;
                    state.government.gdpGrowthModifier += 0.00003;
                    addLogEntry('โครงการปรับปรุงกองทัพได้รับการอนุมัติ! ความเชื่อมั่นของประชาชนเพิ่มสูงขึ้น', 'success');
                },  
                 failureEffect: (state) => {
                    state.government.gdpGrowthModifier -= 0.00002; // ลดการเติบโต GDP
                    state.government.publicOpinion -= 3; // ประชาชนไม่พอใจ
                    addLogEntry('สภาไม่อนุมัตินโยบายนี้! สิ้นเปลืองงบประมาณและทำให้ประชาชนผิดหวัง', 'error');
                }
            },
            {
                id: 'invest_tech',
                text: 'ลงทุนในเทคโนโลยีและนวัตกรรม',
                description: 'ใช้งบ 50 ล้านเพื่อสนับสนุนบริษัทเทคฯ จะช่วยเพิ่มอัตราการเติบโตของ GDP อย่างถาวร',
                cost: 50000000,
                upkeepCost: 2000000,
                successEffect: (state) => {
                    // เพิ่มตัวคูณการเติบโต 0.01% ต่อวัน
                    state.government.gdpGrowthModifier += 0.0001; 
                    addLogEntry('การลงทุนด้านเทคโนโลยีสำเร็จ! อัตราการเติบโตของ GDP เพิ่มขึ้น', 'success');
                },  
                    failureEffect: (state) => {
                        state.government.gdpGrowthModifier -= 0.00002; // ลดการเติบโต GDP
                        state.government.publicOpinion -= 3; // ประชาชนไม่พอใจ
                        addLogEntry('สภาไม่อนุมัตินโยบายนี้! สิ้นเปลืองงบประมาณและทำให้ประชาชนผิดหวัง', 'error');
                }
        },
        {
                id: 'issue_bonds',
                text: 'เสนอออกพันธบัตรรัฐบาล',
                description: 'กู้ยืมเงินจากประชาชนและนักลงทุนโดยการขายพันธบัตร จะได้งบประมาณก้อนใหญ่ แต่ต้องจ่ายดอกเบี้ยคืนในระยะยาว',
                isBondIssuance: true // [!! แก้ไข !!] เปลี่ยนจาก ssuccessEffect มาใช้ Flag ตัวนี้แทน
                // ไม่ต้องมี cost หรือ successEffect ที่นี่แล้ว
            },
        {
            id: 'pay_down_debt',
            text: 'เสนอแผนชำระหนี้สาธารณะ',
            description: 'นำงบประมาณแผ่นดิน 100 ล้านไปชำระคืนเงินต้นของหนี้สาธารณะที่มีภาระดอกเบี้ยสูงสุด เพื่อลดภาระค่าใช้จ่ายของประเทศในระยะยาว',
            isDebtRepayment: true, // Flag ใหม่สำหรับฟังก์ชันนี้
            cost: 100000000
        },
        {
            id: 'debt_restructuring',
            text: 'เจรจาปรับโครงสร้างหนี้สาธารณะ',
            description: 'ใช้งบ 80 ล้านในการเจรจาต่อรองกับเจ้าหนี้เพื่อลดภาระดอกเบี้ยจ่ายของรัฐบาลในระยะยาว',
            cost: 80000000,
            successEffect: (state) => {
                // ลดดอกเบี้ยของหนี้ทุกก้อนลง 20%
                (state.government.debtPayments || []).forEach(debt => {
                    debt.dailyPayment *= 0.80; 
                    state.government.gdpGrowthModifier += 0.00007;
                });
                addLogEntry('การเจรจาปรับโครงสร้างหนี้สำเร็จ! รัฐบาลลดภาระดอกเบี้ยจ่ายลง 20%', 'success');
            },  
                 failureEffect: (state) => {
                    state.government.gdpGrowthModifier -= 0.00002; // ลดการเติบโต GDP
                    state.government.publicOpinion -= 3; // ประชาชนไม่พอใจ
                    addLogEntry('สภาไม่อนุมัตินโยบายนี้! สิ้นเปลืองงบประมาณและทำให้ประชาชนผิดหวัง', 'error');
                }
        },
        {
                id: 'economic_reboot',
                text: 'ประกาศแผนฟื้นฟูเศรษฐกิจแห่งชาติ',
                description: 'ใช้เงินสดส่วนตัวทั้งหมดตั้งต้นระบบเศรษฐกิจใหม่ หนี้เก่าจะถูกหักล้างด้วยความมั่งคั่งสุทธิส่วนตัวทั้งหมดของคุณ',
                isEconomicReboot: true // Flag ใหม่สำหรับฟังก์ชันพิเศษนี้
        },
        {
            id: 'raise_tax',
            text: 'ขึ้นอัตราภาษี',
            description: 'เพิ่มอัตราภาษีของประเทศ 1% เพื่อเพิ่มรายรับให้รัฐ แต่จะทำให้เศรษฐกิจชะลอตัวเล็กน้อย',
            cost: 1000000, // ค่าผลักดันนโยบาย
            successEffect: (state) => {
                state.government.nationalTaxRate += 0.01;
                state.government.gdpGrowthModifier -= 0.00005; // ลดการเติบโต 0.005%
                addLogEntry('รัฐบาลประกาศขึ้นอัตราภาษี! รายรับเพิ่มขึ้น แต่เศรษฐกิจชะลอตัว', 'warning');
            },  
                 failureEffect: (state) => {
                    state.government.gdpGrowthModifier -= 0.00002; // ลดการเติบโต GDP
                    state.government.publicOpinion -= 3; // ประชาชนไม่พอใจ
                    addLogEntry('สภาไม่อนุมัตินโยบายนี้! สิ้นเปลืองงบประมาณและทำให้ประชาชนผิดหวัง', 'error');
                }
        },
        {
            id: 'lower_tax',
            text: 'ลดอัตราภาษี',
            description: 'ลดอัตราภาษีของประเทศ 1% เพื่อกระตุ้นเศรษฐกิจ แต่จะทำให้รายรับรัฐลดลง',
            cost: 1000000,
            successEffect: (state) => {
                state.government.nationalTaxRate = Math.max(0, state.government.nationalTaxRate - 0.01);
                state.government.gdpGrowthModifier += 0.00005; // เพิ่มการเติบโต 0.005%
                addLogEntry('รัฐบาลประกาศลดอัตราภาษี! เศรษฐกิจเติบโตขึ้น แต่รายรับรัฐลดลง', 'info');
            },  
                 failureEffect: (state) => {
                    state.government.gdpGrowthModifier -= 0.00002; // ลดการเติบโต GDP
                    state.government.publicOpinion -= 3; // ประชาชนไม่พอใจ
                    addLogEntry('สภาไม่อนุมัตินโยบายนี้! สิ้นเปลืองงบประมาณและทำให้ประชาชนผิดหวัง', 'error');
                }
        } ,
        {
            id: 'raise_loan_rate',
            text: 'ขึ้นอัตราดอกเบี้ยสินเชื่อบุคคล',
            description: 'เพิ่มอัตราดอกเบี้ย 2% เพื่อชะลอความร้อนแรงของเศรษฐกิจและลดหนี้ภาคครัวเรือน อาจทำให้ประชาชนไม่พอใจ',
            cost: 10000000, // ค่านโยบาย
            successChance: 0.9,
            successEffect: (state) => {
                state.economy.personalLoanRate += 0.02;
                state.government.publicOpinion -= 3;
                state.government.gdpGrowthModifier -= 0.00001;
                addLogEntry(`รัฐบาลประกาศขึ้นอัตราดอกเบี้ยสินเชื่อบุคคลเป็น ${(state.economy.personalLoanRate * 100).toFixed(0)}%`, 'warning');
            },
            failureEffect: (state) => {
                state.government.publicOpinion -= 5;
                addLogEntry('การผลักดันนโยบายขึ้นดอกเบี้ยล้มเหลว ทำให้ประชาชนไม่พอใจ', 'error');
            }
        },

        // choice ที่ 2: ลดดอกเบี้ย
        {
            id: 'lower_loan_rate',
            text: 'ลดอัตราดอกเบี้ยสินเชื่อบุคคล',
            description: 'ลดอัตราดอกเบี้ย 2% เพื่อกระตุ้นการใช้จ่ายและการลงทุนภาคประชาชน ทำให้เศรษฐกิจเติบโต',
            cost: 10000000,
            successChance: 0.9,
            successEffect: (state) => {
                state.economy.personalLoanRate -= 0.02; //Math.max(0.01, state.economy.personalLoanRate - 0.02); // ลด แต่ไม่ให้ต่ำกว่า 1%
                state.government.publicOpinion += 3;
                state.government.gdpGrowthModifier += 0.00001;
                addLogEntry(`รัฐบาลประกาศลดอัตราดอกเบี้ยสินเชื่อบุคคลเป็น ${(state.economy.personalLoanRate * 100).toFixed(0)}%`, 'success');
            },
            failureEffect: (state) => {
                state.government.publicOpinion -= 5;
                addLogEntry('การผลักดันนโยบายลดดอกเบี้ยล้มเหลว ทำให้ประชาชนไม่พอใจ', 'error');
            }
        }
            
        ]
    }
};

const PILOT_DUTIES = {
    'นักเรียนการบิน': { name: 'ฝึกบินกับเครื่องจำลอง', happinessCost: 7, expGain: 10, skill: { name: 'logic', gain: 1 } },
    'นักบินฝึกหัด': { name: 'ทบทวนคู่มือการบิน', happinessCost: 8, expGain: 5, skill: { name: 'mechanics', gain: 1 } },
    'นักบินผู้ช่วยที่ 2': { name: 'ช่วยตรวจสอบระบบ', happinessCost: 9, expGain: 5, skill: { name: 'logic', gain: 1 } },
    'โคไพลอต': { name: 'ทบทวนแผนการบิน', happinessCost: 10, expGain: 6, skill: { name: 'research', gain: 1 } },
    'กัปตัน': { name: 'ตัดสินใจเปลี่ยนเส้นทางฉุกเฉิน', happinessCost: 12, expGain: 8, skill: { name: 'leadership', gain: 1 } },
    'กัปตันครูฝึก': { name: 'ออกแบบโปรแกรมฝึกสอน', happinessCost: 14, expGain: 10, skill: { name: 'creativity', gain: 1 } },
    'กัปตันตรวจสอบ': { name: 'ประเมินผลนักบิน', happinessCost: 15, expGain: 11, skill: { name: 'leadership', gain: 2 } },
    'กัปตันฝูงบิน': { name: 'ประชุมวางแผนฝูงบิน', happinessCost: 16, expGain: 12, skill: { name: 'finance', gain: 1 } },
    'ผู้อำนวยการฝ่ายปฏิบัติการบิน': { name: 'เจรจาสั่งซื้อเครื่องบินใหม่', happinessCost: 18, expGain: 15, skill: { name: 'negotiation', gain: 2 } }
};

const POLICE_DUTIES = {
    'สิบตำรวจตรี': { name: 'ออกตรวจพื้นที่', happinessCost: 6, expGain: 3, skill: { name: 'logic', gain: 1 } },
    'จ่าสิบตำรวจ': { name: 'สอบสวนคดีเล็กน้อย', happinessCost: 8, expGain: 5, skill: { name: 'research', gain: 1 } },
    'ร้อยตำรวจเอก': { name: 'นำทีมเข้าจับกุม', happinessCost: 10, expGain: 7, skill: { name: 'leadership', gain: 1 } },
    'พันตำรวจโท': { name: 'วางแผนการสืบสวน', happinessCost: 12, expGain: 9, skill: { name: 'logic', gain: 2 } },
    'พันตำรวจเอก (พิเศษ)': { name: 'แถลงข่าวต่อสื่อมวลชน', happinessCost: 14, expGain: 12, skill: { name: 'charisma', gain: 1 } },
    'พลตำรวจโท': { name: 'ประชุมร่วมฝ่ายความมั่นคง', happinessCost: 16, expGain: 15, skill: { name: 'negotiation', gain: 2 } },
    'ผู้บัญชาการตำรวจแห่งชาติ': { name: 'บัญชาการสถานการณ์ฉุกเฉิน', happinessCost: 20, expGain: 20, skill: { name: 'leadership', gain: 2 } }
};

const MEDICAL_DUTIES = {
    'นักศึกษาแพทย์': { name: 'เข้าคลาสเรียนเสริม', happinessCost: 5, expGain: 3, skill: { name: 'science', gain: 1 } },
    'แพทย์ใช้ทุน': { name: 'อยู่เวรห้องฉุกเฉิน', happinessCost: 8, expGain: 5, skill: { name: 'logic', gain: 1 } },
    'แพทย์ประจำบ้าน': { name: 'ช่วยผ่าตัดเคสใหญ่', happinessCost: 10, expGain: 7, skill: { name: 'research', gain: 1 } },
    'แพทย์เฉพาะทาง': { name: 'นำเสนอผลงานวิจัย', happinessCost: 12, expGain: 8, skill: { name: 'research', gain: 2 } },
    'อาจารย์แพทย์': { name: 'ให้คำปรึกษาเคสซับซ้อน', happinessCost: 15, expGain: 10, skill: { name: 'leadership', gain: 1 } }
};

const LAWYER_DUTIES = {
    'นิติกร': { name: 'ตรวจสอบร่างสัญญา', happinessCost: 7, expGain: 4, skill: { name: 'research', gain: 1 } },
    'ที่ปรึกษากฎหมายประจำองค์กร': { name: 'ให้คำปรึกษาฝ่ายบุคคล', happinessCost: 8, expGain: 5, skill: { name: 'negotiation', gain: 1 } },
    'ที่ปรึกษากฎหมายอาวุโส': { name: 'จัดการข้อพิพาทเล็กน้อย', happinessCost: 10, expGain: 6, skill: { name: 'negotiation', gain: 2 } },
    'ผู้จัดการฝ่ายกฎหมาย': { name: 'วางแผนกลยุทธ์ทางกฎหมาย', happinessCost: 12, expGain: 8, skill: { name: 'leadership', gain: 1 } },
    'ผู้อำนวยการฝ่ายกฎหมาย': { name: 'เจรจาต่อรองดีลสำคัญ', happinessCost: 15, expGain: 10, skill: { name: 'leadership', gain: 2 } }
};
// --- สิ้นสุดส่วนที่เพิ่ม ---


const FINANCE_CAREER_DUTIES = {
    'เจ้าหน้าที่การเงิน': { name: 'กระทบยอดบัญชีรายวัน', happinessCost: 5, expGain: 3, skill: { name: 'logic', gain: 1 } },
    'นักวิเคราะห์การเงิน': { name: 'วิเคราะห์งบการเงินไตรมาส', happinessCost: 7, expGain: 4, skill: { name: 'research', gain: 1 } },
    'นักวิเคราะห์สินเชื่อ': { name: 'ประเมินความเสี่ยงสินเชื่อลูกค้า', happinessCost: 8, expGain: 5, skill: { name: 'finance', gain: 1 } },
    'เจ้าหน้าที่อาวุโส': { name: 'จัดทำรายงานเสนอผู้บริหาร', happinessCost: 9, expGain: 5, skill: { name: 'writing', gain: 1 } },
    'ผู้ช่วยผู้จัดการ': { name: 'ฝึกสอนนักวิเคราะห์ใหม่', happinessCost: 10, expGain: 6, skill: { name: 'leadership', gain: 1 } },
    'ผู้จัดการกองทุน': { name: 'ตัดสินใจปรับพอร์ตลงทุน', happinessCost: 12, expGain: 8, skill: { name: 'finance', gain: 2 } },
    'วาณิชธนากร': { name: 'เตรียมข้อมูลสำหรับดีล M&A', happinessCost: 15, expGain: 10, skill: { name: 'negotiation', gain: 2 } },
    'ผู้อำนวยการฝ่ายวิเคราะห์หลักทรัพย์': { name: 'กำหนดกลยุทธ์การลงทุน', happinessCost: 16, expGain: 12, skill: { name: 'leadership', gain: 2 } },
    'ประธานเจ้าหน้าที่บริหารฝ่ายการเงิน (CFO)': { name: 'ประชุมนักลงทุนสัมพันธ์', happinessCost: 18, expGain: 15, skill: { name: 'charisma', gain: 2 } },
    'ประธานเจ้าหน้าที่บริหาร (CEO)': { name: 'แถลงผลประกอบการต่อสาธารณะ', happinessCost: 20, expGain: 20, skill: { name: 'leadership', gain: 3 } }
};


const REAL_ESTATE_DUTIES = {
    'นายหน้าอสังหาริมทรัพย์': { name: 'ลงประกาศขายทรัพย์สิน', happinessCost: 6, expGain: 3, skill: { name: 'marketing', gain: 1 } },
    'นายหน้าอาวุโส': { name: 'พาลูกค้า VIP เยี่ยมชมโครงการ', happinessCost: 8, expGain: 5, skill: { name: 'charisma', gain: 1 } },
    'หัวหน้าทีมนายหน้า': { name: 'จัดอบรมเทคนิคการขาย', happinessCost: 10, expGain: 6, skill: { name: 'leadership', gain: 1 } },
    'ผู้จัดการฝ่ายขาย': { name: 'วิเคราะห์ยอดขายและตั้งเป้า', happinessCost: 12, expGain: 8, skill: { name: 'finance', gain: 2 } },
    'ผู้จัดการสาขา': { name: 'สำรวจทำเลเปิดสาขาใหม่', happinessCost: 14, expGain: 9, skill: { name: 'research', gain: 2 } },
    'ผู้อำนวยการอสังหาริมทรัพย์': { name: 'เจรจาซื้อขายที่ดินแปลงใหญ่', happinessCost: 18, expGain: 12, skill: { name: 'negotiation', gain: 2 } }
};

const SENATOR_DUTIES = {
    'ผู้ช่วยวุฒิสมาชิก': { name: 'รวบรวมข้อมูลกระทู้ถาม', happinessCost: 10, expGain: 8, skill: { name: 'research', gain: 2 } },
    'แคนดิเดตสมาชิกวุฒิสมาชิก': { name: 'เดินสายแนะนำตัว', happinessCost: 15, expGain: 10, skill: { name: 'charisma', gain: 2 } },
    'วุฒิสมาชิก': {
        id: 'senator_actions', // ID สำหรับการทำหน้าที่
        name: 'ดำเนินการในฐานะวุฒิสมาชิก', // ชื่อปุ่มใหม่
        happinessCost: 15, // ปรับค่าใช้จ่ายความสุข
        expGain: 10,
        // -- เพิ่ม choices เข้าไปตรงนี้ --
        choices: [
            { 
                id: 'review_law', 
                text: 'พิจารณากลั่นกรองร่างกฎหมาย', 
                description: 'ตรวจสอบร่างกฎหมายที่ผ่านสภาผู้แทนราษฎรแล้ว เพื่อให้ความเห็นชอบหรือยับยั้ง เป็นการถ่วงดุลอำนาจฝ่ายนิติบัญญัติ',
                cost: 100000000, // ค่าใช้จ่ายงบประมาณแผ่นดิน
                upkeepCost: 5000000,
                successEffect: (state) => {
                    state.government.publicOpinion += 2;
                    state.government.gdpGrowthModifier += 0.0002;
                    addLogEntry('การพิจารณากฎหมายสำเร็จลุล่วง เพิ่มความเชื่อมั่นของประชาชน', 'success');
                }
            },
            { 
                id: 'approve_official', 
                text: 'ให้ความเห็นชอบแต่งตั้งบุคคลสำคัญ',
                description: 'พิจารณาคุณสมบัติและให้ความเห็นชอบบุคคลเพื่อดำรงตำแหน่งในองค์กรอิสระตามรัฐธรรมนูญ',
                cost: 50000000,
                upkeepCost: 5000000,
                successEffect: (state) => {
                    state.government.publicOpinion += 3;
                    state.government.gdpGrowthModifier += 0.0001;
                    addLogEntry('การแต่งตั้งบุคคลสำคัญผ่านความเห็นชอบ เพิ่มประสิทธิภาพการทำงานของรัฐ', 'success');
                }
            },
            {
                id: 'open_inquiry',
                text: 'เปิดกระทู้ถามเพื่อตรวจสอบรัฐบาล',
                description: 'ตั้งกระทู้ถามเพื่อตรวจสอบการดำเนินงานของฝ่ายบริหารในประเด็นที่สังคมให้ความสนใจ เพื่อสร้างความโปร่งใส',
                cost: 25000000,
                upkeepCost: 2500000,
                successEffect: (state) => {
                    state.government.publicOpinion += 1;
                    state.happiness += 2;
                    addLogEntry('การเปิดกระทู้ถามสำเร็จ สร้างความโปร่งใสในการบริหาร', 'info');
                }
            },
            {
                id: 'investigate_mega_project',
                text: 'ตั้งกรรมาธิการตรวจสอบ Mega Project',
                description: 'ใช้อำนาจวุฒิสภาตั้งคณะกรรมาธิการวิสามัญเพื่อตรวจสอบโครงการลงทุนขนาดใหญ่ของรัฐบาลที่ส่อว่าจะมีการทุจริต',
                cost: 30000000,
                successChance: 0.60, // มีโอกาสล้มเหลว หากไม่เจอหลักฐาน
                successEffect: (state) => {
                    const recoveredFunds = 100000000 + Math.random() * 400000000;
                    state.government.budget += recoveredFunds;
                    state.government.publicOpinion += 10;
                    addLogEntry(`การตรวจสอบพบการทุจริตจริง! สามารถนำงบประมาณแผ่นดินคืนมาได้ ${Math.floor(recoveredFunds).toLocaleString()}`, 'success');
                },
                failureEffect: (state) => {
                    state.government.publicOpinion -= 5;
                    addLogEntry('การตรวจสอบไม่พบสิ่งผิดปกติ... ถูกมองว่าเป็นการโจมตีทางการเมืองและสิ้นเปลืองงบประมาณ', 'error');
                }
            },

            // --- [!! เพิ่มใหม่ !!] ภารกิจวางแผนระยะยาว ---
            {
                id: 'propose_national_strategy',
                text: 'เสนอแผนยุทธศาสตร์ชาติระยะยาว',
                description: 'ริเริ่มการจัดทำแผนยุทธศาสตร์ชาติเพื่อการพัฒนาที่ยั่งยืน เป็นโครงการที่ต้องใช้บารมีและความสามารถสูงในการผลักดัน',
                cost: 500000000, // ใช้เงินลงทุนสูงมาก
                upkeepCost: 500000,
                gdpGrowthModifier: 0.00008,
                successEffect: (state) => {
                    state.government.gdpGrowthModifier += 0.00008;
                    state.government.publicOpinion += 15;
                    addLogEntry('แผนยุทธศาสตร์ชาติได้รับการยอมรับ! วางรากฐานการเติบโตให้ประเทศในระยะยาว', 'success');
                },
                failureEffect: (state) => {
                    state.government.publicOpinion -= 8;
                    addLogEntry('การผลักดันแผนยุทธศาสตร์ชาติล้มเหลว ถูกมองว่าเป็นโครงการเพ้อฝัน', 'error');
                }
            },
            
            // --- [!! เพิ่มใหม่ !!] ภารกิจสายมืด ---
            {
                id: 'bribe_for_appointment',
                text: 'รับสินบนแลกกับการโหวตผ่านบุคคล',
                description: 'รับเงินใต้โต๊ะจากผู้สมัครตำแหน่งในองค์กรอิสระ เพื่อแลกกับการใช้เสียงของคุณโหวตให้ความเห็นชอบในการแต่งตั้ง',
                isCorruption: true,
                amount: 1500000000 // จำนวนเงินสินบน
            }
        ]
    },
};
const TECH_DUTIES = {
    'ตัวแทนฝ่ายขาย': { name: 'ทำงานล่วงเวลาเพื่อปิดดีล', happinessCost: 5, expGain: 2, ecoImpact: 0.0001 },
    'นักการตลาดดิจิทัล': { name: 'วิเคราะห์ข้อมูลการตลาดนอกเวลา', happinessCost: 5, expGain: 2, ecoImpact: 0.0001 },
    'นักออกแบบประสบการณ์ผู้ใช้': { name: 'ทำ A/B testing เพิ่มเติม', happinessCost: 5, expGain: 2, ecoImpact: 0.0002 },
    'นักวิทยาศาสตร์ข้อมูล': { name: 'เรียนรู้โมเดล Machine Learning ใหม่', happinessCost: 6, expGain: 3, ecoImpact: 0.0003 },
    'หัวหน้าทีมผลิตภัณฑ์': { name: 'ประชุมกับ Stakeholder นอกเวลา', happinessCost: 7, expGain: 4, ecoImpact: 0.0005 },
    'ผู้จัดการฝ่ายการตลาด': { name: 'จัดทำรายงานแคมเปญเร่งด่วน', happinessCost: 7, expGain: 4, ecoImpact: 0.0005 },
    'ผู้อำนวยการฝ่ายการตลาด': { name: 'วางแผนกลยุทธ์สำหรับไตรมาสหน้า', happinessCost: 10, expGain: 5, ecoImpact: 0.001 },
    'หัวหน้าฝ่ายผลิตภัณฑ์': { name: 'แก้ไขปัญหาผลิตภัณฑ์ฉุกเฉิน', happinessCost: 10, expGain: 6, ecoImpact: 0.0015 },
    'ประธานเจ้าหน้าที่ฝ่ายการตลาด': { name: 'ประชุมบอร์ดวาระพิเศษ', happinessCost: 12, expGain: 7, ecoImpact: 0.005 },
    'ประธานเจ้าหน้าที่ฝ่ายการเงิน': { name: 'ประชุมบอร์ดวาระพิเศษ', happinessCost: 12, expGain: 7, ecoImpact: 0.005 },
    'ประธานเจ้าหน้าที่ฝ่ายเทคโนโลยี': { name: 'ประชุมบอร์ดวาระพิเศษ', happinessCost: 12, expGain: 7, ecoImpact: 0.006 },
    'ประธานเจ้าหน้าที่ฝ่ายปฏิบัติการ': { name: 'ประชุมบอร์ดวาระพิเศษ', happinessCost: 12, expGain: 7, ecoImpact: 0.005 },
    'ประธานเจ้าหน้าที่บริหาร': { name: 'เดินทางเจรจาธุรกิจสำคัญ', happinessCost: 15, expGain: 10, ecoImpact: 0.01 }
};
const MILITARY_DUTIES = {
    'พลทหาร': { name: 'เข้าเวรยามพิเศษ', happinessCost: 5, expGain: 3 },
    'สิบตรี': { name: 'ฝึกซ้อมรบเพิ่มเติม', happinessCost: 6, expGain: 4 },
    'สิบโท': { name: 'ฝึกซ้อมรบเพิ่มเติม', happinessCost: 6, expGain: 4 },
    'สิบเอก': { name: 'ดูแลคลังอาวุธ', happinessCost: 7, expGain: 5 },
    'จ่าสิบตรี': { name: 'ฝึกอบรมนายสิบใหม่', happinessCost: 8, expGain: 6, skill: { name: 'leadership', gain: 1 } },
    'จ่าสิบโท': { name: 'ฝึกอบรมนายสิบใหม่', happinessCost: 8, expGain: 6, skill: { name: 'leadership', gain: 1 } },
    'จ่าสิบเอก': { name: 'เป็นผู้ช่วยครูฝึก', happinessCost: 9, expGain: 7, skill: { name: 'leadership', gain: 1 } },
    'ร้อยตรี': { name: 'วางแผนภารกิจลาดตระเวน', happinessCost: 10, expGain: 8, skill: { name: 'logic', gain: 1 } },
    'ร้อยโท': { name: 'นำทีมลาดตระเวน', happinessCost: 11, expGain: 9, skill: { name: 'leadership', gain: 1 } },
    'ร้อยเอก': { name: 'ประชุมสรุปผลภารกิจ', happinessCost: 12, expGain: 10, skill: { name: 'negotiation', gain: 1 } },
    'พันตรี': { name: 'วางแผนยุทธวิธี', happinessCost: 13, expGain: 12, skill: { name: 'logic', gain: 1 } },
    'พันโท': { name: 'ประชุมร่วมฝ่ายเสนาธิการ', happinessCost: 14, expGain: 13, skill: { name: 'negotiation', gain: 1 } },
    'พันเอก': { name: 'ประชุมร่วมฝ่ายเสนาธิการ', happinessCost: 14, expGain: 13, skill: { name: 'negotiation', gain: 1 } },
    'พันเอก (พิเศษ)': { name: 'ตรวจเยี่ยมหน่วยทหาร', happinessCost: 15, expGain: 15, skill: { name: 'leadership', gain: 1 } },
    'พลตรี': { name: 'ประชุมความมั่นคง', happinessCost: 16, expGain: 16, skill: { name: 'negotiation', gain: 1 } },
    'พลโท': { name: 'ประชุมความมั่นคงระดับประเทศ', happinessCost: 18, expGain: 18, skill: { name: 'negotiation', gain: 1 } },
    'พลเอก': { name: 'เดินทางเยือนกองทัพต่างประเทศ', happinessCost: 20, expGain: 20, skill: { name: 'negotiation', gain: 2 } },
    'ผู้บัญชาการทหารสูงสุด': { name: 'บัญชาการซ้อมรบร่วม', happinessCost: 25, expGain: 25, skill: { name: 'leadership', gain: 2 } }
};

const TEACHER_DUTIES = {
    'ครูผู้ช่วย': { name: 'จัดทำสื่อการสอน', happinessCost: 5, expGain: 3, skill: { name: 'creativity', gain: 1 } },
    'ครู': { name: 'ตรวจการบ้านนอกเวลา', happinessCost: 7, expGain: 4, skill: { name: 'logic', gain: 1 } },
    'ครูชำนาญการ': { name: 'เป็นที่ปรึกษาโครงงานนักเรียน', happinessCost: 8, expGain: 5, skill: { name: 'leadership', gain: 1 } },
    'ครูชำนาญการพิเศษ': { name: 'จัดอบรมให้เพื่อนครู', happinessCost: 10, expGain: 7, skill: { name: 'charisma', gain: 1 } },
    'ครูเชี่ยวชาญ': { name: 'เขียนบทความทางวิชาการ', happinessCost: 12, expGain: 8, skill: { name: 'research', gain: 2 } },
    'ครูเชี่ยวชาญพิเศษ': { name: 'นำเสนอผลงานระดับชาติ', happinessCost: 15, expGain: 10, skill: { name: 'negotiation', gain: 1 } }
};

const MARKETING_DUTIES = {
    'ผู้ช่วยฝ่ายการตลาด': { name: 'รวบรวมข้อมูลลูกค้า', happinessCost: 5, expGain: 2, skill: { name: 'research', gain: 1 } },
    'เจ้าหน้าที่การตลาด': { name: 'เขียนบทความสำหรับบล็อก', happinessCost: 6, expGain: 3, skill: { name: 'writing', gain: 1 } },
    'เจ้าหน้าที่การตลาดอาวุโส': { name: 'ออกแบบแคมเปญโฆษณา', happinessCost: 7, expGain: 4, skill: { name: 'creativity', gain: 1 } },
    'ผู้เชี่ยวชาญด้าน SEO/SEM': { name: 'วิเคราะห์คีย์เวิร์ดคู่แข่ง', happinessCost: 8, expGain: 5, skill: { name: 'research', gain: 2 } },
    'ผู้จัดการฝ่ายการตลาด': { name: 'จัดทำรายงานสรุปผล', happinessCost: 10, expGain: 6, skill: { name: 'finance', gain: 1 } },
    'หัวหน้าฝ่ายการตลาด': { name: 'เจรจาต่อรองกับเอเจนซี่', happinessCost: 12, expGain: 7, skill: { name: 'negotiation', gain: 1 } },
    'ผู้อำนวยการฝ่ายการตลาด': { name: 'วางแผนกลยุทธ์ประจำปี', happinessCost: 14, expGain: 8, skill: { name: 'leadership', gain: 2 } },
    'ประธานเจ้าหน้าที่บริหารฝ่ายการตลาด': { name: 'ให้สัมภาษณ์สื่อชั้นนำ', happinessCost: 15, expGain: 10, skill: { name: 'charisma', gain: 2 } }
};

const CHEF_DUTIES = {
    'คนล้างจาน': { name: 'จัดระเบียบเครื่องครัว', happinessCost: 4, expGain: 2, skill: { name: 'logic', gain: 1 } },
    'ผู้ช่วยในครัว': { name: 'หั่นผักเตรียมของ', happinessCost: 5, expGain: 3, skill: { name: 'cooking', gain: 1 } },
    'ผู้ช่วยเชฟ': { name: 'เรียนรู้สูตรใหม่', happinessCost: 6, expGain: 4, skill: { name: 'research', gain: 1 } },
    'เชฟประจำตำแหน่ง': { name: 'คิดค้นเมนูพิเศษประจำวัน', happinessCost: 8, expGain: 5, skill: { name: 'creativity', gain: 1 } },
    'รองหัวหน้าเชฟ': { name: 'ฝึกสอนผู้ช่วยเชฟ', happinessCost: 10, expGain: 6, skill: { name: 'leadership', gain: 1 } },
    'หัวหน้าเชฟ': { name: 'ออกแบบเมนูใหม่สำหรับฤดูกาล', happinessCost: 12, expGain: 8, skill: { name: 'finance', gain: 1 } },
    'เชฟใหญ่': { name: 'เจรจาต่อรองกับซัพพลายเออร์', happinessCost: 15, expGain: 10, skill: { name: 'negotiation', gain: 2 } },
    'เชฟผู้มีชื่อเสียง': { name: 'ออกรายการทีวี', happinessCost: 18, expGain: 15, skill: { name: 'charisma', gain: 2 } }
};

const ARTIST_DUTIES = {
    'ผู้ช่วยศิลปิน': { name: 'ผสมสีและเตรียมผ้าใบ', happinessCost: 5, expGain: 3, skill: { name: 'art', gain: 1 } },
    'ศิลปินหน้าใหม่': { name: 'นำผลงานเสนอแกลเลอรี่', happinessCost: 8, expGain: 5, skill: { name: 'negotiation', gain: 1 } },
    'ศิลปินผู้มีชื่อเสียง': { name: 'ให้สัมภาษณ์นิตยสารศิลปะ', happinessCost: 12, expGain: 8, skill: { name: 'charisma', gain: 2 } },
    'ศิลปินชั้นครู': { name: 'จัดเวิร์คช็อปสอนศิลปะ', happinessCost: 15, expGain: 10, skill: { name: 'leadership', gain: 2 } }
};

const CONSULTANT_DUTIES = {
    'ที่ปรึกษาสมทบ': { name: 'รวบรวมข้อมูลและทำสไลด์', happinessCost: 7, expGain: 4, skill: { name: 'research', gain: 1 } },
    'ที่ปรึกษา': { name: 'วิเคราะห์ Case Study', happinessCost: 8, expGain: 5, skill: { name: 'logic', gain: 1 } },
    'ที่ปรึกษาอาวุโส': { name: 'นำเสนอแผนงานให้ลูกค้า', happinessCost: 10, expGain: 7, skill: { name: 'charisma', gain: 1 } },
    'หัวหน้าโครงการ': { name: 'จัดสรรงานให้ทีม', happinessCost: 12, expGain: 8, skill: { name: 'leadership', gain: 2 } },
    'ผู้จัดการโครงการ': { name: 'บริหารงบประมาณโครงการ', happinessCost: 15, expGain: 10, skill: { name: 'finance', gain: 2 } },
    'ผู้อำนวยการโครงการ': { name: 'เจรจาต่อรองขอบเขตงาน', happinessCost: 18, expGain: 12, skill: { name: 'negotiation', gain: 2 } }
};


const IT_CAREER_DUTIES = {
    'เจ้าหน้าที่ไอทีซัพพอร์ต': { name: 'แก้ไขปัญหาคอมพิวเตอร์ให้พนักงาน', happinessCost: 6, expGain: 3, skill: { name: 'logic', gain: 1 } },
    'ผู้เชี่ยวชาญฝ่ายสนับสนุนด้านเทคนิค': { name: 'วิเคราะห์ Log เพื่อหาสาเหตุปัญหา', happinessCost: 8, expGain: 5, skill: { name: 'research', gain: 1 } },
    'ผู้ดูแลระบบ': { name: 'อัปเดตแพตช์ความปลอดภัยเซิร์ฟเวอร์', happinessCost: 10, expGain: 6, skill: { name: 'programming', gain: 1 } },
    'ผู้ดูแลเครือข่าย': { name: 'ปรับปรุงปรับปรุงการตั้งค่า Firewall', happinessCost: 10, expGain: 6, skill: { name: 'logic', gain: 2 } },
    'วิศวกรระบบ': { name: 'ออกแบบสถาปัตยกรรมระบบใหม่', happinessCost: 12, expGain: 8, skill: { name: 'creativity', gain: 2 } },
    'หัวหน้าทีมไอทีซัพพอร์ต': { name: 'ประเมินผลการทำงานของทีม', happinessCost: 14, expGain: 9, skill: { name: 'leadership', gain: 2 } },
    'ผู้จัดการฝ่ายไอที': { name: 'วางแผนงบประมาณฝ่ายไอที', happinessCost: 15, expGain: 10, skill: { name: 'finance', gain: 2 } },
    'ผู้อำนวยการฝ่ายเทคโนโลยีสารสนเทศ': { name: 'กำหนดนโยบายความปลอดภัยไซเบอร์', happinessCost: 17, expGain: 11, skill: { name: 'leadership', gain: 2 } },
    'ประธานเจ้าหน้าที่ฝ่ายสารสนเทศ (CIO)': { name: 'เจรจาต่อรองกับผู้ให้บริการคลาวด์', happinessCost: 20, expGain: 15, skill: { name: 'negotiation', gain: 2 } }
};

const SCIENTIST_ACADEMIC_DUTIES = {
    'นักวิทยาศาสตร์ปฏิบัติการ': { name: 'วิเคราะห์ข้อมูลการทดลอง', happinessCost: 8, expGain: 5, skill: { name: 'logic', gain: 1 } },
    'นักวิทยาศาสตร์ทรงคุณวุฒิ': { id: 'research_duty', name: 'ทำวิจัยเชิงลึก', happinessCost: 10, expGain: 7, skill: { name: 'research', gain: 2 } },
    'นักวิจัยหลังปริญญาเอก': { name: 'ตีพิมพ์ผลงานวิจัย', happinessCost: 12, expGain: 8, skill: { name: 'writing', gain: 2 } },
    'อาจารย์คณะวิทยาศาสตร์': {
        id: 'research_duty',      // << เพิ่ม ID ให้ตรงกับเงื่อนไข
        name: 'ทำวิจัยและสอนหนังสือ', // << ปรับชื่อให้สอดคล้อง
        happinessCost: 10,
        expGain: 7,
        skill: { name: 'research', gain: 1, charisma: 1 } // << ปรับ skill ให้ได้ทั้งวิจัยและการสอน
    },
    'ผู้ช่วยศาสตราจารย์': {
    // ไม่มี id ที่นี่ เพื่อให้การนับไปอยู่ที่ choice แทน
    name: 'เป็นที่ปรึกษานิพนธ์',
    happinessCost: 0, // กำหนดเป็น 0 เพราะจะไปใช้ค่าความสุขในแต่ละ choice แทน
    expGain: 7,
    choices: [
        {
            id: 'advise_bachelor',
            text: 'เป็นที่ปรึกษาปริญญานิพนธ์ (ป.ตรี)',
            description: 'ให้คำปรึกษาแก่นักศึกษาปริญญาตรี ใช้เวลาและความทุ่มเทไม่มาก',
            happinessCost: 5, // ใช้ความสุขน้อย
            skill: { name: 'research', gain: 1, charisma: 1 },
            successEffect: (state) => {
                state.dutyCounters['advising_points'] = (state.dutyCounters['advising_points'] || 0) + 1;
                
                addLogEntry('ให้คำปรึกษา ป.ตรี สำเร็จ! ได้รับคะแนนที่ปรึกษา +1', 'success');
            }
        },
        {
            id: 'advise_master',
            text: 'เป็นที่ปรึกษาวิทยานิพนธ์ (ป.โท)',
            description: 'ให้คำปรึกษาแก่นักศึกษาปริญญาโทอย่างเข้มข้น ต้องใช้ความทุ่มเทสูงขึ้น',
            happinessCost: 15, // ใช้ความสุขปานกลาง
            skill: { name: 'research', gain: 3, charisma: 2 },
            successEffect: (state) => {
                state.dutyCounters['advising_points'] = (state.dutyCounters['advising_points'] || 0) + 3;
                addLogEntry('ให้คำปรึกษา ป.โท สำเร็จ! ได้รับคะแนนที่ปรึกษา +3', 'success');
            }
        },
        {
            id: 'advise_phd',
            text: 'เป็นที่ปรึกษาดุษฎีนิพนธ์ (ป.เอก)',
            description: 'ให้คำปรึกษาแก่นักศึกษาปริญญาเอก ต้องทุ่มเทเวลาและสติปัญญาสูงสุด',
            happinessCost: 25, // ใช้ความสุขเยอะที่สุด
            skill: { name: 'research', gain: 6, charisma: 1 },
            successEffect: (state) => {
                state.dutyCounters['advising_points'] = (state.dutyCounters['advising_points'] || 0) + 5;
                addLogEntry('ให้คำปรึกษา ป.เอก สำเร็จ! ได้รับคะแนนที่ปรึกษา +5', 'success');
            }
        }
    ]
},

// เพิ่ม dummy object นี้เข้าไปใน SCIENTIST_ACADEMIC_DUTIES ด้วย (วางต่อกันได้เลย)
// เพื่อให้ชื่อเงื่อนไขการเลื่อนตำแหน่งแสดงผลถูกต้อง
'dummy_advisor_duty': { id: 'advising_points', name: 'สะสมคะแนนที่ปรึกษา' },
        
    // ใน const SCIENTIST_ACADEMIC_DUTIES

'รองศาสตราจารย์': {
    name: 'เป็นที่ปรึกษาหลัก/กรรมการสอบ',
    happinessCost: 0, // กำหนดเป็น 0 เพราะจะไปใช้ค่าความสุขในแต่ละ choice
    expGain: 8,
    choices: [
        {
            id: 'advise_senior_project',
            text: 'เป็นที่ปรึกษาโครงงานวิจัย ป.ตรี (ปีสูง)',
            description: 'ให้คำปรึกษาโครงงานวิจัยที่ซับซ้อนของนักศึกษา ป.ตรี ปีสุดท้าย',
            happinessCost: 10,
            skill: { name: 'research', gain: 1, charisma: 1 },
            successEffect: (state) => {
                state.dutyCounters['advising_points'] = (state.dutyCounters['advising_points'] || 0) + 2;
                addLogEntry('ให้คำปรึกษาโครงงานวิจัยสำเร็จ! ได้รับคะแนนที่ปรึกษา +2', 'success');
            }
        },
        {
            id: 'master_committee',
            text: 'เป็นกรรมการสอบวิทยานิพนธ์ (ป.โท)',
            description: 'เข้าร่วมเป็นกรรมการสอบป้องกันวิทยานิพนธ์ของนักศึกษา ป.โท',
            happinessCost: 20,
            skill: { name: 'research', gain: 3, charisma: 1 },
            successEffect: (state) => {
                state.dutyCounters['advising_points'] = (state.dutyCounters['advising_points'] || 0) + 4;
                addLogEntry('ทำหน้าที่กรรมการสอบ ป.โท สำเร็จ! ได้รับคะแนนที่ปรึกษา +4', 'success');
            }
        },
        {
            id: 'phd_committee',
            text: 'เป็นกรรมการสอบดุษฎีนิพนธ์ (ป.เอก)',
            description: 'เข้าร่วมเป็นกรรมการสอบป้องกันดุษฎีนิพนธ์ ซึ่งต้องใช้ความเชี่ยวชาญขั้นสูงสุด',
            happinessCost: 30,
            skill: { name: 'research', gain: 5, charisma: 1 },
            successEffect: (state) => {
                state.dutyCounters['advising_points'] = (state.dutyCounters['advising_points'] || 0) + 6;
                addLogEntry('ทำหน้าที่กรรมการสอบ ป.เอก สำเร็จ! ได้รับคะแนนที่ปรึกษา +6', 'success');
            }
        }
    ]
},
    'ศาสตราจารย์': { name: 'กล่าวปาฐกถาพิเศษนานาชาติ', happinessCost: 15, expGain: 10, skill: { name: 'charisma', gain: 2 } },
    'รองคณบดี': { name: 'ประชุมคณะกรรมการบริหารคณะ', happinessCost: 14, expGain: 9, skill: { name: 'leadership', gain: 2 } },
    'คณบดี': { name: 'วางแผนพัฒนาหลักสูตรและคณะ', happinessCost: 16, expGain: 11, skill: { name: 'finance', gain: 2 } },
    'รองอธิการบดี': { name: 'เจรจาความร่วมมือกับภาคเอกชน', happinessCost: 18, expGain: 12, skill: { name: 'negotiation', gain: 2 } },
    'อธิการบดี': { name: 'แถลงวิสัยทัศน์มหาวิทยาลัยต่อสภา', happinessCost: 20, expGain: 15, skill: { name: 'leadership', gain: 3 } },
    'อธิบดี': { name: 'ประชุมกำหนดนโยบายวิทยาศาสตร์', happinessCost: 18, expGain: 12, skill: { name: 'leadership', gain: 2 } },
    'ปลัดกระทรวง': { name: 'ชี้แจงงบประมาณต่อคณะรัฐมนตรี', happinessCost: 22, expGain: 18, skill: { name: 'negotiation', gain: 3 } }
};

const DATA_SCIENCE_DUTIES = {
    'นักวิเคราะห์ข้อมูล': { name: 'สร้าง Dashboard รายงานผล', happinessCost: 7, expGain: 4, skill: { name: 'logic', gain: 1 } },
    'นักวิทยาศาสตร์ข้อมูล': { name: 'พัฒนาโมเดล Machine Learning', happinessCost: 10, expGain: 6, skill: { name: 'programming', gain: 2 } },
    'นักวิทยาศาสตร์ข้อมูลอาวุโส': { name: 'ทำวิจัยและทดลองอัลกอริทึมใหม่', happinessCost: 12, expGain: 8, skill: { name: 'research', gain: 2 } },
    'ผู้จัดการฝ่ายวิทยาศาสตร์ข้อมูล': { name: 'วางแผน Roadmap ของทีม', happinessCost: 15, expGain: 10, skill: { name: 'leadership', gain: 2 } },
    'ประธานเจ้าหน้าที่ฝ่ายข้อมูล (CDO)': { name: 'กำหนดนโยบายธรรมาภิบาลข้อมูล', happinessCost: 18, expGain: 12, skill: { name: 'negotiation', gain: 2 } }
};

    const JUDICIAL_DUTIES = {
    'ผู้ช่วยผู้พิพากษา': { name: 'สรุปสำนวนคดี', happinessCost: 8, expGain: 5, skill: { name: 'research', gain: 1 } },
    'ผู้พิพากษา': { name: 'ไต่สวนพยาน', happinessCost: 10, expGain: 6, skill: { name: 'logic', gain: 1 } },
    'ผู้พิพากษาหัวหน้าศาล': { name: 'พิจารณาคำร้องขอประกันตัว', happinessCost: 12, expGain: 8, skill: { name: 'negotiation', gain: 2 } },
    'ผู้พิพากษาศาลอุทธรณ์': { name: 'ตรวจคำพิพากษาศาลชั้นต้น', happinessCost: 15, expGain: 10, skill: { name: 'writing', gain: 2 } },
    'ประธานศาลฎีกา': { name: 'ประชุมองค์คณะเพื่อลงมติ', happinessCost: 20, expGain: 15, skill: { name: 'leadership', gain: 2 } }
};


// [!! วางทับ const PRIVY_COUNCIL_DUTIES เดิมทั้งหมด !!]
const PRIVY_COUNCIL_DUTIES = {
    'องคมนตรี': {
        name: 'ถวายงานในฐานะองคมนตรี',
        happinessCost: 25, // ค่าความสุขพื้นฐานในการทำงาน
        expGain: 0,
        choices: [
            {
                id: 'pc_advise_rainmaking',
                text: 'เสนอโครงการ "ฝนหลวง" ทั่วประเทศ',
                description: 'ถวายคำปรึกษาในการจัดทำโครงการฝนหลวงขนาดใหญ่ทั่วประเทศ เพื่อแก้ปัญหาภัยแล้งอย่างยั่งยืน จะส่งผลดีอย่างมหาศาลต่อภาคเกษตรกรรม',
                cost: 1500000000, // 1.5 พันล้าน
                successEffect: (state) => {
                    state.government.gdpGrowthModifier += 0.00010;
                    state.happiness += 10;
                    // ส่งผลดีต่อธุรกิจการเกษตรของผู้เล่น
                    state.businesses.forEach(b => {
                        if (b.typeId === 'agriculture') {
                            if(b.isPublic) b.sharePrice *= 1.3;
                        }
                    });
                    addLogEntry('โครงการฝนหลวงได้รับการอนุมัติ! สร้างความมั่นคงทางแหล่งน้ำให้ภาคเกษตรกรรมทั่วประเทศ', 'success');
                }
            },
            {
                id: 'pc_mediate_conflict',
                text: 'เป็นประธานไกล่เกลี่ยความขัดแย้งทางการเมือง',
                description: 'ใช้บารมีและเกียรติภูมิของคุณในการเป็นตัวกลางไกล่เกลี่ยความขัดแย้งรุนแรงระหว่างรัฐบาลและฝ่ายค้าน เพื่อรักษาเสถียรภาพของประเทศ',
                cost: 50000000,
                successChance: 0.75,
                successEffect: (state) => {
                    state.government.publicOpinion += 25;
                    state.economy.cycle = 'stable'; // ทำให้เศรษฐกิจมีเสถียรภาพ
                    addLogEntry('คุณสามารถไกล่เกลี่ยความขัดแย้งได้สำเร็จ! สถานการณ์ทางการเมืองกลับสู่ภาวะปกติ', 'success');
                },
                failureEffect: (state) => {
                    state.government.publicOpinion -= 20;
                    addLogEntry('การไกล่เกลี่ยล้มเหลว! ความขัดแย้งทางการเมืองบานปลายยิ่งขึ้น', 'error');
                }
            },
            {
                id: 'pc_nominate_national_artist',
                text: 'เสนอชื่อบุคคลดีเด่นเพื่อรับการเชิดชูเกียรติ',
                description: 'คัดเลือกและเสนอชื่อศิลปินหรือนักวิชาการผู้มีคุณูปการต่อประเทศ เพื่อรับการเชิดชูเกียรติเป็นศิลปินแห่งชาติหรือนักวิจัยดีเด่น',
                cost: 10000000,
                successEffect: (state) => {
                    state.happiness += 15;
                    state.government.publicOpinion += 10;
                    // ส่งผลดีต่อธุรกิจที่เกี่ยวข้อง
                     state.businesses.forEach(b => {
                        if (b.typeId === 'university' || b.typeId === 'entertainment_group') {
                            if(b.isPublic) b.sharePrice *= 1.15;
                        }
                    });
                    addLogEntry('บุคคลที่คุณเสนอชื่อได้รับการเชิดชูเกียรติ สร้างความภาคภูมิใจให้คนในวงการ', 'success');
                }
            },
            {
                id: 'pc_advise_against_monopoly',
                text: 'ถวายรายงานลับเรื่องการผูกขาด',
                description: 'ใช้ช่องทางพิเศษในการถวายรายงานข้อมูลลับเกี่ยวกับพฤติกรรมการผูกขาดของบริษัทข้ามชาติที่ส่งผลเสียต่อธุรกิจในประเทศ',
                cost: 0,
                isPersonalCost: true, // ไม่ใช้งบหลวง แต่เป็น action ส่วนตัว
                successEffect: (state) => {
                    // ส่งผลเสียต่อหุ้นของบริษัทเป้าหมาย
                    STOCKS['AMZN'].price *= 0.7; // สมมติเป้าหมายคือ Amazon
                    // ส่งผลดีอย่างมหาศาลต่อธุรกิจค้าปลีกของผู้เล่น
                    state.businesses.forEach(b => {
                        if (b.typeId === 'supermarket_chain' || b.typeId === 'retail') {
                             b.cash += 1000000000; // ได้รับประโยชน์ 1 พันล้าน
                             if(b.isPublic) b.sharePrice *= 2.5;
                        }
                    });
                    addLogEntry('รายงานลับของคุณส่งผลให้รัฐบาลออกมาตรการต่อต้านการผูกขาด! ธุรกิจของคุณได้รับประโยชน์เต็มๆ', 'success');
                }
            },
            {
                id: 'pc_influence_concession',
                text: 'ใช้อิทธิพลเพื่อให้บริษัทของคุณได้รับสัมปทาน',
                description: 'ใช้บารมีและคอนเนคชันในทางมิชอบ เพื่อให้บริษัทของคุณได้รับสัมปทานโครงการหลวงขนาดใหญ่โดยไม่ต้องผ่านการประมูล... ความเสี่ยงสูงสุด!',
                isCorruption: true,
                amount: 3000000000 // มูลค่าสินบนเทียบเท่า 3 พันล้าน
            }
        ]
    }
};

// [!! วาง const ใหม่ 5 ตัวนี้ไว้เหนือ const SPECIAL_DUTIES !!]

const ARCHITECT_DUTIES = {
    'นักศึกษาฝึกงาน': { name: 'เขียนแบบเบื้องต้น', happinessCost: 7, expGain: 4, skill: { name: 'art', gain: 1 } },
    'สถาปนิกจูเนียร์': { name: 'ลงพื้นที่ตรวจไซด์งาน', happinessCost: 9, expGain: 6, skill: { name: 'logic', gain: 1 } },
    'สถาปนิกโครงการ': { name: 'นำเสนอแบบให้ลูกค้า', happinessCost: 12, expGain: 8, skill: { name: 'charisma', gain: 2 } },
    'สถาปนิกอาวุโส': { name: 'ควบคุมงบประมาณโครงการ', happinessCost: 15, expGain: 10, skill: { name: 'finance', gain: 2 } },
    'ผู้อำนวยการฝ่ายออกแบบ': { name: 'ตัดสินใจเลือกวัสดุหลัก', happinessCost: 18, expGain: 12, skill: { name: 'leadership', gain: 2 } },
    'สถาปนิกชื่อดังระดับประเทศ': { name: 'ออกแบบแลนด์มาร์คสำคัญ', happinessCost: 25, expGain: 20, skill: { name: 'creativity', gain: 3 } }
};

const ASTRONAUT_DUTIES = {
    'ผู้สมัครนักบินอวกาศ': { name: 'ทดสอบสภาพร่างกาย', happinessCost: 15, expGain: 10, skill: { name: 'science', gain: 1 } },
    'นักบินอวกาศฝึกหัด': { name: 'ฝึกในสภาวะไร้น้ำหนักจำลอง', happinessCost: 20, expGain: 15, skill: { name: 'mechanics', gain: 2 } },
    'นักบินอวกาศ': { name: 'ปฏิบัติภารกิจนอกยาน', happinessCost: 30, expGain: 25, skill: { name: 'logic', gain: 3 } },
    'ผู้บัญชาการภารกิจ': { name: 'ตัดสินใจในภาวะวิกฤต', happinessCost: 25, expGain: 20, skill: { name: 'leadership', gain: 3 } },
    'ผู้อำนวยการองค์การอวกาศ': { name: 'ล็อบบี้ของบประมาณโครงการ', happinessCost: 22, expGain: 18, skill: { name: 'negotiation', gain: 3 } }
};

const DIPLOMAT_DUTIES = {
    // --- ตำแหน่งระดับต้น (ยังคงเหมือนเดิม) ---
    'นักศึกษาฝึกงาน': { name: 'แปลและสรุปข่าวต่างประเทศ', happinessCost: 7, expGain: 4, skill: { name: 'writing', gain: 1 } },
    'ผู้ช่วยทูตฝ่ายวัฒนธรรม': { name: 'จัดงานเผยแพร่วัฒนธรรมไทย', happinessCost: 9, expGain: 6, skill: { name: 'creativity', gain: 1 } },
    'เจ้าหน้าที่โต๊ะข่าว': { name: 'สรุปรายงานสถานการณ์โลก', happinessCost: 8, expGain: 5, skill: { name: 'research', gain: 2 } },
    'เจ้าหน้าที่กงสุล': { name: 'ช่วยเหลือคนไทยในต่างแดน', happinessCost: 12, expGain: 8, skill: { name: 'charisma', gain: 2 } },
    'เลขานุการตรี': { name: 'จัดงานเลี้ยงรับรองทูต', happinessCost: 10, expGain: 7, skill: { name: 'charisma', gain: 2 } },
    'เลขานุการโท': { name: 'จดบันทึกการประชุมลับ', happinessCost: 11, expGain: 8, skill: { name: 'writing', gain: 2 } },
    'เลขานุการเอก': { name: 'เจรจาข้อตกลงเบื้องต้น', happinessCost: 14, expGain: 9, skill: { name: 'negotiation', gain: 2 } },
    'ที่ปรึกษาฝ่ายการเมือง': { name: 'วิเคราะห์สถานการณ์การเมืองท้องถิ่น', happinessCost: 15, expGain: 10, skill: { name: 'research', gain: 3 } },
    'ที่ปรึกษาฝ่ายเศรษฐกิจ': { name: 'จัดทำรายงานแนวโน้มเศรษฐกิจ', happinessCost: 15, expGain: 10, skill: { name: 'finance', gain: 2 } },
    'หัวหน้าฝ่ายกงสุล': { name: 'จัดการกรณีฉุกเฉิน', happinessCost: 18, expGain: 12, skill: { name: 'leadership', gain: 2 } },
    'อัครราชทูตที่ปรึกษา': { name: 'ร่างสุนทรพจน์ให้ทูต', happinessCost: 16, expGain: 11, skill: { name: 'writing', gain: 2 } },
    'รองหัวหน้าสำนักงาน': { name: 'บริหารจัดการภายในสถานทูต', happinessCost: 17, expGain: 12, skill: { name: 'leadership', gain: 2 } },

    // --- [!! ส่วนที่แก้ไข: เพิ่ม choices ตั้งแต่ตำแหน่ง กงสุลใหญ่ ขึ้นไป !!] ---
    'กงสุลใหญ่': {
        name: 'บริหารสถานกงสุลใหญ่',
        happinessCost: 19,
        expGain: 14,
        choices: [
            {
                id: 'dip_promote_business',
                text: 'จัดงานจับคู่ธุรกิจไทย-ท้องถิ่น',
                description: 'จัดอีเวนต์เพื่อส่งเสริมให้บริษัทของคุณ (ถ้ามี) และบริษัทไทยอื่นๆ ได้พบปะกับนักลงทุนท้องถิ่น',
                cost: 5000000,
                successChance: 0.8,
                successEffect: (state) => {
                    state.businesses.forEach(b => {
                        b.cash += 1000000; // ธุรกิจของคุณได้เงินทุนสนับสนุน
                        if(b.isPublic) b.sharePrice *= 1.05;
                    });
                    addLogEntry('งานจับคู่ธุรกิจประสบความสำเร็จ! บริษัทของคุณได้รับเงินทุนสนับสนุน', 'success');
                }
            },
            {
                id: 'dip_investment_roadshow',
                text: 'จัดโรดโชว์ "Invest in Thailand"',
                description: 'จัดงานสัมมนาขนาดใหญ่เพื่อดึงดูดนักลงทุนจากเมืองที่คุณประจำการให้ไปลงทุนในประเทศไทย ส่งผลดีต่อ GDP',
                cost: 15000000,
                successEffect: (state) => {
                    state.government.gdpGrowthModifier += 0.00003;
                    STOCKS['GOV_BOND'].price *= 1.02; // พันธบัตรรัฐบาลน่าสนใจขึ้น
                    addLogEntry('การจัดโรดโชว์สำเร็จ! สร้างความเชื่อมั่นและดึงดูดการลงทุนเข้าประเทศ', 'success');
                }
            },
            {
                id: 'dip_resolve_visa_issue',
                text: 'แก้ไขปัญหาวีซ่าให้นักธุรกิจ',
                description: 'ใช้อำนาจเพื่อช่วยเหลือและอำนวยความสะดวกเรื่องวีซ่าให้นักธุรกิจคนสำคัญ เพิ่มความสุขส่วนตัวและความนิยม',
                cost: 1000000,
                successEffect: (state) => {
                    state.happiness += 10;
                    state.government.publicOpinion += 2;
                    addLogEntry('คุณได้ช่วยเหลือเคลียร์ปัญหาให้นักธุรกิจได้สำเร็จ', 'success');
                }
            },
            {
                id: 'dip_tourism_campaign',
                text: 'จัดแคมเปญส่งเสริมการท่องเที่ยว',
                description: 'จัดแคมเปญโปรโมทการท่องเที่ยวไทยในเมืองที่คุณอยู่ กระตุ้นเศรษฐกิจระยะสั้น',
                cost: 10000000,
                successEffect: (state) => {
                    state.economy.tempModifier += 0.01;
                    addLogEntry('แคมเปญท่องเที่ยวประสบความสำเร็จ ดึงดูดนักท่องเที่ยวได้มากขึ้น', 'success');
                }
            },
            {
                id: 'dip_sell_info_consul',
                text: 'ขายข้อมูลวงในให้นักธุรกิจ',
                description: 'นำข้อมูลแผนการลงทุนของนักลงทุนท้องถิ่นที่คุณได้มา ไปขายต่อให้คู่แข่งเพื่อแลกกับเงินก้อนโต',
                isCorruption: true,
                amount: 30000000
            }
        ]
    },
    'เอกอัครราชทูต': {
    name: 'ปฏิบัติหน้าที่เอกอัครราชทูต',
    happinessCost: 22,
    expGain: 17,
    choices: [
        {
            id: 'dip_sectoral_trade_deal',
            text: 'เจรจาข้อตกลงการค้าเฉพาะกลุ่มอุตสาหกรรม',
            description: 'เป็นผู้นำในการเจรจาเปิดตลาดสินค้าเฉพาะกลุ่ม เช่น ยานยนต์ หรือ สินค้าเกษตรแปรรูป จะส่งผลดีอย่างมากต่อหุ้นและบริษัทของคุณที่เกี่ยวข้อง',
            cost: 75000000, // งบประมาณแผ่นดิน 75 ล้าน
            successChance: 0.7,
            successEffect: (state) => {
                state.government.gdpGrowthModifier += 0.00008;
                // ส่งผลดีต่อธุรกิจที่เกี่ยวข้อง
                state.businesses.forEach(b => {
                    if (b.typeId === 'factory' || b.typeId === 'agriculture') { // สมมติว่าเกี่ยวข้องกับ 2 กลุ่มนี้
                        if(b.isPublic) b.sharePrice *= 1.25;
                    }
                });
                addLogEntry('เจรจาข้อตกลงการค้าสำเร็จ! อุตสาหกรรมเป้าหมายของประเทศเติบโตอย่างก้าวกระโดด', 'success');
            },
            failureEffect: (state) => {
                state.government.publicOpinion -= 8;
                addLogEntry('การเจรจาล้มเหลวเนื่องจากข้อเรียกร้องที่ไม่เป็นธรรม', 'error');
            }
        },
        {
            id: 'dip_mediate_corporate_dispute',
            text: 'ไกล่เกลี่ยข้อพิพาทบริษัทข้ามชาติ',
            description: 'เป็นตัวกลางในการไกล่เกลี่ยข้อพิพาททางธุรกิจระหว่างบริษัทไทยกับบริษัทในประเทศที่คุณประจำการ เพื่อปกป้องผลประโยชน์ของบริษัทคุณ',
            cost: 25000000,
            isPersonalCost: true, // ใช้เงินส่วนตัว
            successEffect: (state) => {
                const randomBiz = state.businesses[Math.floor(Math.random() * state.businesses.length)];
                if (randomBiz) {
                    const compensation = 200000000; // ได้รับค่าชดเชย 200 ล้าน
                    randomBiz.cash += compensation;
                    addLogEntry(`ไกล่เกลี่ยสำเร็จ! บริษัท "${randomBiz.name}" ของคุณได้รับค่าชดเชยจำนวนมาก`, 'success');
                } else {
                     addLogEntry('การไกล่เกลี่ยสำเร็จ แต่คุณไม่มีบริษัทที่จะได้รับประโยชน์โดยตรง', 'info');
                }
            }
        },
        {
            id: 'dip_promote_thai_investment',
            text: 'ชักชวนให้บริษัทท้องถิ่นไปลงทุนในไทย',
            description: 'ใช้วาทศิลป์และความสัมพันธ์ส่วนตัวเพื่อชักชวนให้บริษัทยักษ์ใหญ่ในประเทศที่คุณประจำการ ไปลงทุนตั้งโรงงานในประเทศไทย',
            cost: 0,
            successEffect: (state) => {
                state.government.gdpGrowthModifier += 0.00009;
                state.government.publicOpinion += 5;
                addLogEntry('คุณชักชวนนักลงทุนได้สำเร็จ! จะเกิดการจ้างงานและเงินสะพัดในประเทศ', 'success');
            }
        },
        {
            id: 'dip_strengthen_cultural_ties',
            text: 'กระชับความสัมพันธ์ทางวัฒนธรรม',
            description: 'จัดตั้ง "ปีแห่งวัฒนธรรมไทย" ในประเทศที่คุณประจำการ จัดงานแสดงศิลปะและคอนเสิร์ตตลอดทั้งปี',
            cost: 120000000,
            successEffect: (state) => {
                state.happiness += 15;
                state.government.publicOpinion += 8;
                addLogEntry('ปีแห่งวัฒนธรรมไทยประสบความสำเร็จอย่างงดงาม สร้างชื่อเสียงให้ประเทศ', 'success');
            }
        },
        {
            id: 'dip_abuse_diplomatic_pouch',
            text: 'ใช้ถุงเมล์การทูตขนของหนีภาษี',
            description: 'ใช้เอกสิทธิ์ "ถุงเมล์การทูต" ซึ่งไม่สามารถถูกตรวจสอบได้ เพื่อลักลอบนำเข้านาฬิกาหรูและไวน์ราคาแพงมาขายในตลาดมืด',
            isCorruption: true,
            amount: 700000000 // 700 ล้าน
        }
    ]
},
    'ผู้อำนวยการกองต่างประเทศ': {
    name: 'บริหารงานระดับกอง',
    happinessCost: 21,
    expGain: 16,
    choices: [
        {
            id: 'dip_launch_cultural_exchange',
            text: 'ริเริ่มโครงการแลกเปลี่ยนวัฒนธรรม',
            description: 'จัดทำโครงการแลกเปลี่ยนเยาวชนและศิลปินกับประเทศเป้าหมาย เพื่อสร้างความสัมพันธ์ระยะยาวและส่งเสริม Soft Power',
            cost: 60000000, // งบประมาณแผ่นดิน 60 ล้าน
            successEffect: (state) => {
                state.government.publicOpinion += 6;
                state.happiness += 5;
                // ส่งผลดีต่อธุรกิจบันเทิงและสายการบินของผู้เล่น
                state.businesses.forEach(b => {
                    if (b.typeId === 'entertainment_group' || b.typeId === 'airline') {
                        if(b.isPublic) b.sharePrice *= 1.10;
                    }
                });
                addLogEntry('โครงการแลกเปลี่ยนวัฒนธรรมประสบความสำเร็จ สร้างมิตรภาพและความเข้าใจอันดี', 'success');
            }
        },
        {
            id: 'dip_establish_trade_office',
            text: 'เสนอจัดตั้งสำนักงานการค้าในต่างแดน',
            description: 'เสนอแผนจัดตั้งสำนักงานส่งเสริมการค้า (Trade Office) ในเมืองเศรษฐกิจสำคัญที่ยังไม่มีสถานทูต เพื่อเปิดช่องทางให้ธุรกิจของคุณและบริษัทไทยอื่นๆ',
            cost: 150000000,
            successEffect: (state) => {
                state.government.gdpGrowthModifier += 0.00006;
                // ธุรกิจของผู้เล่นได้ประโยชน์โดยตรง
                state.businesses.forEach(b => {
                    if (b.typeId === 'logistics' || b.isProducer) { // ธุรกิจผลิตและขนส่งได้ประโยชน์
                         b.cash += 50000000;
                    }
                });
                addLogEntry('การจัดตั้งสำนักงานการค้าแห่งใหม่ได้รับการอนุมัติ! เปิดประตูสู่ตลาดใหม่', 'success');
            }
        },
        {
            id: 'dip_negotiate_disaster_aid',
            text: 'เจรจาขอรับความช่วยเหลือด้านภัยพิบัติ',
            description: 'เป็นตัวแทนประเทศในการเจรจาขอรับเงินช่วยเหลือและอุปกรณ์จากองค์การระหว่างประเทศเพื่อรับมือกับภัยพิบัติในประเทศ',
            cost: 0,
            successChance: 0.7,
            successEffect: (state) => {
                const aidAmount = 500000000 + Math.random() * 500000000;
                state.government.budget += aidAmount;
                state.government.publicOpinion += 10;
                addLogEntry(`เจรจาสำเร็จ! ประเทศไทยได้รับเงินช่วยเหลือด้านภัยพิบัติจำนวน $${Math.floor(aidAmount).toLocaleString()}`, 'success');
            },
            failureEffect: (state) => {
                state.government.publicOpinion -= 7;
                addLogEntry('การเจรจาขอความช่วยเหลือล้มเหลว ทำให้รัฐบาลเสียความน่าเชื่อถือ', 'error');
            }
        },
        {
            id: 'dip_recommend_staff_promotion',
            text: 'เสนอชื่อคนของคุณเพื่อไปประจำการ',
            description: 'ใช้อำนาจในฐานะ ผอ.กอง เสนอชื่อคนสนิทของคุณให้ไปดำรงตำแหน่งสำคัญในสถานทูตต่างประเทศ เพื่อสร้างเครือข่ายอำนาจส่วนตัว',
            cost: 5000000, // ใช้เงินส่วนตัว
            isPersonalCost: true,
            successEffect: (state) => {
                state.happiness += 15;
                // สามารถเพิ่มตัวแปร state.politicalPower เพื่อสะสมบารมีได้ในอนาคต
                addLogEntry('คุณสามารถส่งคนของคุณไปประจำตำแหน่งสำคัญได้สำเร็จ! เพิ่มพูนเครือข่ายและบารมีของคุณ', 'success');
            }
        },
        {
            id: 'dip_siphon_project_funds',
            text: 'ยักยอกงบประมาณโครงการระหว่างประเทศ',
            description: 'สร้างโครงการ "ลม" เพื่อขอเบิกงบประมาณจากกองทุนความร่วมมือระหว่างประเทศ แล้วโอนเงินเข้าบัญชีลับของคุณในต่างแดน',
            isCorruption: true,
            amount: 350000000 // 350 ล้าน
        }
    ]
},
    'รองอธิบดีกรมองค์การระหว่างประเทศ': {
    name: 'บริหารงานองค์การระหว่างประเทศ',
    happinessCost: 23,
    expGain: 18,
    choices: [
        {
            id: 'dip_lobby_un_leadership',
            text: 'ผลักดันคนไทยชิงตำแหน่งในองค์กร UN',
            description: 'ล็อบบี้ชาติสมาชิกเพื่อสนับสนุนผู้แทนจากประเทศไทยให้ได้รับเลือกเป็นหัวหน้าองค์กรย่อยของ UN (เช่น WHO, ITU) เพิ่มชื่อเสียงและอิทธิพลของประเทศ',
            cost: 200000000, // งบประมาณแผ่นดิน 200 ล้าน
            successChance: 0.5,
            successEffect: (state) => {
                state.government.publicOpinion += 15;
                state.happiness += 10;
                // ส่งผลดีต่อหุ้นกลุ่มที่เกี่ยวข้อง เช่น ยา (PFE) หรือ เทคโนโลยี (AAPL)
                STOCKS['PFE'].price *= 1.2;
                STOCKS['AAPL'].price *= 1.1;
                addLogEntry('ล็อบบี้สำเร็จ! คนไทยได้เป็นผู้นำองค์กร UN สร้างชื่อเสียงให้ประเทศ', 'success');
            },
            failureEffect: (state) => {
                state.government.publicOpinion -= 10;
                addLogEntry('การล็อบบี้ล้มเหลว... เราพลาดตำแหน่งสำคัญในเวทีโลก', 'error');
            }
        },
        {
            id: 'dip_host_global_summit',
            text: 'เสนอตัวเป็นเจ้าภาพการประชุมสุดยอดผู้นำ',
            description: 'เสนอประเทศไทยเป็นเจ้าภาพจัดงานประชุมระดับโลก (เช่น World Economic Forum) จะกระตุ้นเศรษฐกิจภาคบริการและการท่องเที่ยวอย่างมหาศาล',
            cost: 300000000,
            successEffect: (state) => {
                state.economy.tempModifier += 0.03;
                // ส่งผลดีต่อธุรกิจโรงแรมและสายการบินของผู้เล่น
                state.businesses.forEach(b => {
                    if (b.typeId === 'hotel_chain' || b.typeId === 'airline') {
                        if(b.isPublic) b.sharePrice *= 1.3;
                    }
                });
                addLogEntry('ประเทศไทยได้เป็นเจ้าภาพการประชุมสุดยอดผู้นำ! กระตุ้นเศรษฐกิจภาคบริการอย่างยิ่งใหญ่', 'success');
            }
        },
        {
            id: 'dip_secure_un_office',
            text: 'เจรจาจัดตั้งสำนักงาน UN ประจำภูมิภาค',
            description: 'เจรจาต่อรองเพื่อให้สหประชาชาติมาจัดตั้งสำนักงานภูมิภาคแห่งใหม่ในประเทศไทย ส่งผลดีต่อ GDP และธุรกิจอสังหาริมทรัพย์ในระยะยาว',
            cost: 400000000,
            successEffect: (state) => {
                state.government.gdpGrowthModifier += 0.00009;
                // ส่งผลดีต่อธุรกิจอสังหาฯ ของผู้เล่น
                state.businesses.forEach(b => {
                    if (b.typeId === 'real_estate_firm' || b.typeId === 'real_estate_dev') {
                        if(b.isPublic) b.sharePrice *= 1.2;
                    }
                });
                addLogEntry('เจรจาสำเร็จ! การมีสำนักงาน UN ใหม่จะดึงดูดการลงทุนและบุคลากรเข้าประเทศ', 'success');
            }
        },
        {
            id: 'dip_fast_track_iso',
            text: 'ใช้อิทธิพลเร่งรัดมาตรฐานสากล',
            description: 'ใช้คอนเนคชันในองค์กรมาตรฐานระหว่างประเทศ เพื่อเร่งรัดกระบวนการตรวจสอบและมอบใบรับรอง (เช่น ISO) ให้กับบริษัทของคุณ',
            cost: 30000000,
            isPersonalCost: true, // ใช้เงินส่วนตัว
            successEffect: (state) => {
                const targetBiz = state.businesses.find(b => b.isPublic && b.typeId === 'factory');
                if (targetBiz) {
                    targetBiz.sharePrice *= 1.4;
                    addLogEntry(`บริษัท "${targetBiz.name}" ของคุณได้รับการรับรองมาตรฐานสากลก่อนใคร!`, 'success');
                } else {
                    addLogEntry('คุณไม่มีบริษัทอุตสาหกรรมที่เป็นมหาชนที่จะได้รับประโยชน์จากเรื่องนี้', 'info');
                }
            }
        },
        {
            id: 'dip_embezzle_un_dues',
            text: 'ยักยอกเงินค่าบำรุงสมาชิกองค์กร',
            description: 'ทำเรื่องเบิกจ่ายเงินค่าบำรุงสมาชิกประจำปีขององค์กรระหว่างประเทศต่างๆ เกินจริง แล้วนำเงินส่วนต่างเข้ากระเป๋าตัวเอง',
            isCorruption: true,
            amount: 550000000 // 550 ล้าน
        }
    ]
},
    'รองอธิบดีกรมการต่างประเทศ': {
    name: 'กำกับดูแลการบริหารกรม',
    happinessCost: 23,
    expGain: 18,
    choices: [
        {
            id: 'dip_reallocate_budget',
            text: 'จัดสรรงบประมาณสถานทูตใหม่',
            description: 'โยกย้ายงบประมาณจากสถานทูตในภูมิภาคที่ไม่สำคัญ ไปเพิ่มให้กับสถานทูตในเขตเศรษฐกิจใหม่ เพื่อเพิ่มโอกาสทางการค้า',
            cost: 10000000,
            successEffect: (state) => {
                state.government.gdpGrowthModifier += 0.00005;
                // ส่งผลดีต่อธุรกิจส่งออกของผู้เล่น
                state.businesses.forEach(b => {
                    if (b.typeId === 'logistics') {
                        if(b.isPublic) b.sharePrice *= 1.12;
                    }
                });
                addLogEntry('การจัดสรรงบประมาณใหม่ประสบผลสำเร็จ! เพิ่มโอกาสทางการค้าในตลาดใหม่', 'success');
            }
        },
        {
            id: 'dip_establish_academy',
            text: 'จัดตั้งสถาบันการทูต',
            description: 'ลงทุนสร้างสถาบันเพื่อฝึกอบรมนักการทูตรุ่นใหม่โดยเฉพาะ จะช่วยเพิ่มประสิทธิภาพของกระทรวงในระยะยาว',
            cost: 500000000, // 500 ล้าน
            successEffect: (state) => {
                // สามารถเพิ่มบัฟถาวรให้กระทรวงได้ในอนาคต
                state.government.publicOpinion += 5;
                addLogEntry('สถาบันการทูตแห่งใหม่จะช่วยสร้างบุคลากรคุณภาพให้ประเทศชาติ', 'success');
            }
        },
        {
            id: 'dip_audit_embassies',
            text: 'ส่งทีมตรวจสอบสถานทูต',
            description: 'ส่งทีมผู้ตรวจราชการไปตรวจสอบการใช้งบประมาณของสถานทูตทั่วโลก มีโอกาสพบการทุจริตและได้งบประมาณคืน',
            cost: 20000000,
            successChance: 0.5,
            successEffect: (state) => {
                const recoveredFunds = 100000000 + Math.random() * 200000000;
                state.government.budget += recoveredFunds;
                state.government.publicOpinion += 8;
                addLogEntry(`ทีมตรวจสอบพบการทุจริต! สามารถนำงบประมาณคืนแผ่นดินได้ ${Math.floor(recoveredFunds).toLocaleString()}`, 'success');
            },
            failureEffect: (state) => {
                state.government.publicOpinion -= 5;
                state.happiness -= 10;
                addLogEntry('การตรวจสอบไม่พบสิ่งผิดปกติ และสร้างความขัดแย้งภายในกระทรวง', 'error');
            }
        },
        {
            id: 'dip_propose_protectionism',
            text: 'เสนอนโยบายการค้าแบบปกป้อง',
            description: 'เสนอให้รัฐบาลขึ้นกำแพงภาษีสินค้าจากต่างประเทศ เพื่อปกป้องอุตสาหกรรมในประเทศและบริษัทของคุณ แต่จะส่งผลเสียต่อตลาดหุ้นโดยรวม',
            cost: 0,
            successEffect: (state) => {
                // ธุรกิจของผู้เล่นได้ประโยชน์
                state.businesses.forEach(b => {
                    if (b.typeId === 'factory' || b.typeId === 'retail') {
                        if(b.isPublic) b.sharePrice *= 1.3;
                    }
                });
                // ตลาดหุ้นโดยรวมตกลง
                for (const symbol in STOCKS) {
                    if (!symbol.includes('BOND')) {
                        STOCKS[symbol].price *= 0.95;
                    }
                }
                addLogEntry('นโยบายปกป้องการค้าถูกนำมาใช้ ส่งผลดีต่อธุรกิจของคุณ แต่ตลาดหุ้นโดยรวมซบเซา', 'warning');
            }
        },
        {
            id: 'dip_influence_appointments',
            text: 'ใช้อิทธิพลในการแต่งตั้งโยกย้าย',
            description: 'รับเงินสินบนเพื่อช่วยวิ่งเต้นโยกย้ายข้าราชการในกระทรวงให้ได้ไปประจำในประเทศที่ต้องการ',
            isCorruption: true,
            amount: 400000000 // 400 ล้าน
        }
    ]
},
    'อธิบดีกรมพิธีการทูต': {
    name: 'บริหารงานกรมพิธีการทูต',
    happinessCost: 23,
    expGain: 18,
    choices: [
        {
            id: 'dip_host_royal_banquet',
            text: 'จัดงานเลี้ยงรับรองพระราชอาคันตุกะ',
            description: 'เป็นเจ้าภาพจัดงานเลี้ยงรับรองประมุขหรือราชวงศ์ต่างประเทศที่มาเยือนประเทศไทยอย่างเป็นทางการ จะช่วยสร้างภาพลักษณ์ที่ดีและกระชับความสัมพันธ์ในระดับสูงสุด',
            cost: 80000000, // งบประมาณแผ่นดิน 80 ล้าน
            successEffect: (state) => {
                state.government.publicOpinion += 10;
                state.happiness += 10;
                // ส่งผลดีต่อหุ้นกลุ่มสินค้าฟุ่มเฟือยและการท่องเที่ยว
                state.businesses.forEach(b => {
                    if (b.typeId === 'hotel_chain' || b.typeId === 'fashion_house') {
                        if(b.isPublic) b.sharePrice *= 1.15;
                    }
                });
                addLogEntry('งานเลี้ยงรับรองพระราชอาคันตุกะสำเร็จลุล่วงด้วยดี! สร้างความประทับใจและกระชับความสัมพันธ์อันดีเยี่ยม', 'success');
            }
        },
        {
            id: 'dip_arrange_business_dinner',
            text: 'จัดเลี้ยงอาหารค่ำนักธุรกิจชั้นนำ',
            description: 'ใช้คอนเนคชันส่วนตัวจัดงานเลี้ยงอาหารค่ำระหว่างนักธุรกิจชั้นนำของประเทศกับคณะทูตานุทูต เพื่อสร้างโอกาสทางธุรกิจให้กับบริษัทของคุณ',
            cost: 10000000, // ใช้เงินส่วนตัว
            isPersonalCost: true,
            successEffect: (state) => {
                // บริษัทของผู้เล่น (ทุกบริษัท) ได้รับโอกาสทางธุรกิจ
                state.businesses.forEach(b => {
                    b.cash += 150000000; // ได้รับเงินลงทุน/สัญญาใหม่
                    if(b.isPublic) b.sharePrice *= 1.20;
                });
                addLogEntry('งานเลี้ยงอาหารค่ำประสบความสำเร็จ! บริษัทของคุณได้รับโอกาสทางธุรกิจครั้งสำคัญ', 'success');
            }
        },
        {
            id: 'dip_secure_state_visit',
            text: 'ล็อบบี้ให้เกิดการเยือนระดับรัฐ',
            description: 'ล็อบบี้ให้เกิดการเดินทางเยือนอย่างเป็นทางการของผู้นำประเทศที่คุณต้องการสร้างสัมพันธ์ด้วย เพื่อทำข้อตกลงทางการค้าขนาดใหญ่',
            cost: 120000000,
            successChance: 0.6,
            successEffect: (state) => {
                state.government.gdpGrowthModifier += 0.00010;
                addLogEntry('การเยือนระดับรัฐเกิดขึ้นจริง! นำมาซึ่งข้อตกลงทางการค้าที่เป็นประโยชน์ต่อเศรษฐกิจ', 'success');
            },
            failureEffect: (state) => {
                state.government.publicOpinion -= 8;
                addLogEntry('การล็อบบี้ล้มเหลวและถูกมองว่าเป็นการแทรกแซงทางการทูต', 'error');
            }
        },
        {
            id: 'dip_grant_diplomatic_immunity',
            text: 'ให้เอกสิทธิ์คุ้มกันทางการทูต',
            description: 'ใช้อำนาจในการมอบเอกสิทธิ์คุ้มกันทางการทูตให้กับบุคคลสำคัญ เพื่อแลกกับผลประโยชน์ส่วนตัว',
            cost: 0,
            successEffect: (state) => {
                state.cash += 250000000; // ได้รับเงินใต้โต๊ะ 250 ล้าน
                state.corruption.riskLevel += 4;
                state.government.publicOpinion -= 5;
                addLogEntry('คุณใช้อำนาจในทางมิชอบเพื่อแลกกับผลประโยชน์ส่วนตน... ค่าความเสี่ยงคอรัปชันเพิ่มขึ้น', 'warning');
            }
        },
        {
            id: 'dip_exploit_state_gifts',
            text: 'ยักยอกของขวัญจากผู้นำต่างชาติ',
            description: 'นำของขวัญล้ำค่าที่ผู้นำต่างชาติมอบให้แก่ประมุขของประเทศ ซึ่งตามธรรมเนียมต้องตกเป็นของแผ่นดิน มาเป็นของสะสมส่วนตัว',
            isCorruption: true,
            amount: 0, // ไม่ได้เป็นเงินสดโดยตรง แต่จะสุ่มได้ของหรู
            successEffect: (state) => {
                // สุ่มของหรูจากหมวด Art หรือ Jewelry
                const luxuryItems = Object.keys(LUXURY_GOODS_TEMPLATES).filter(id => 
                    LUXURY_GOODS_TEMPLATES[id].category === 'Art' || LUXURY_GOODS_TEMPLATES[id].category === 'Jewelry'
                );
                const randomItemId = luxuryItems[Math.floor(Math.random() * luxuryItems.length)];
                const itemTemplate = LUXURY_GOODS_TEMPLATES[randomItemId];
                
                if (!state.assets.luxuryGoods) state.assets.luxuryGoods = [];
                state.assets.luxuryGoods.push({
                    id: Date.now(),
                    templateId: randomItemId,
                    name: itemTemplate.name,
                    category: itemTemplate.category,
                    purchasePrice: 0, // ได้มาฟรี
                    currentValue: itemTemplate.basePrice
                });

                state.corruption.riskLevel += 5;
                addLogEntry(`คุณยักยอก "${itemTemplate.name}" มาเป็นของตัวเองสำเร็จ!`, 'warning');
            }
        }
    ]
},
    'อธิบดีกรมการกงสุล': {
    name: 'บริหารงานกรม',
    happinessCost: 26,
    expGain: 21,
    choices: [
        {
            id: 'dip_passport_reform',
            text: 'ปฏิรูประบบพาสปอร์ตอิเล็กทรอนิกส์',
            description: 'ลงทุนในระบบ E-Passport รุ่นใหม่ที่มีความปลอดภัยสูงและเชื่อมต่อกับระบบ Biometric ทั่วโลก เพิ่มความน่าเชื่อถือของพาสปอร์ตไทย',
            cost: 800000000, // 800 ล้าน
            successEffect: (state) => {
                state.government.publicOpinion += 7;
                // ส่งผลดีต่อธุรกิจสายการบินของผู้เล่น
                state.businesses.forEach(b => {
                    if (b.typeId === 'airline') {
                        if(b.isPublic) b.sharePrice *= 1.10;
                    }
                });
                addLogEntry('ระบบพาสปอร์ตใหม่ของไทยได้รับการยอมรับในระดับสากล!', 'success');
            }
        },
        {
            id: 'dip_crisis_evacuation_plan',
            text: 'บัญชาการแผนอพยพคนไทยในต่างแดน',
            description: 'จัดทำและบัญชาการแผนอพยพคนไทยออกจากพื้นที่วิกฤต (เช่น สงคราม, ภัยพิบัติ) เป็นภารกิจที่สร้างชื่อเสียงให้ประเทศอย่างมาก',
            cost: 150000000,
            successChance: 0.85,
            successEffect: (state) => {
                state.government.publicOpinion += 15;
                state.happiness += 10;
                addLogEntry('ภารกิจอพยพคนไทยสำเร็จลุล่วง! ได้รับเสียงชื่นชมจากทั่วโลก', 'success');
            },
            failureEffect: (state) => {
                state.government.publicOpinion -= 20;
                state.happiness -= 15;
                addLogEntry('ภารกิจอพยพเกิดความผิดพลาดร้ายแรง! ส่งผลกระทบต่อชีวิตและชื่อเสียงของประเทศ', 'error');
            }
        },
        {
            id: 'dip_streamline_visa_process',
            text: 'ปรับลดขั้นตอนการขอวีซ่าสำหรับนักลงทุน',
            description: 'ปฏิรูปกฎระเบียบและลดขั้นตอนการขอวีซ่าประเภทธุรกิจและนักลงทุน เพื่อดึงดูดเม็ดเงินจากต่างชาติโดยตรง',
            cost: 50000000,
            successEffect: (state) => {
                state.government.gdpGrowthModifier += 0.00008;
                // ส่งผลดีต่อตลาดหุ้นโดยรวม
                for (const symbol in STOCKS) {
                    if (!symbol.includes('BOND')) {
                        STOCKS[symbol].price *= 1.05;
                    }
                }
                addLogEntry('การปฏิรูปวีซ่านักลงทุนได้ผล! เม็ดเงินลงทุนจากต่างชาติหลั่งไหลเข้าประเทศ', 'success');
            }
        },
        {
            id: 'dip_negotiate_consular_access',
            text: 'เจรจาข้อตกลงการเข้าถึงตัว领事',
            description: 'เจรจาต่อรองกับประเทศที่คนไทยถูกจำคุกจำนวนมาก เพื่อทำข้อตกลงให้เจ้าหน้าที่กงสุลสามารถเข้าเยี่ยมและให้ความช่วยเหลือได้ง่ายขึ้น',
            cost: 20000000,
            successEffect: (state) => {
                state.government.publicOpinion += 12;
                state.happiness += 5;
                addLogEntry('การเจรจาสำเร็จ! เราสามารถให้ความช่วยเหลือคนไทยในต่างแดนได้ดีขึ้น', 'success');
            }
        },
        {
            id: 'dip_exploit_visa_system',
            text: 'ใช้ช่องโหว่ระบบวีซ่าเพื่อรับสินบน',
            description: 'สร้างเครือข่ายลับกับเอเจนซี่วีซ่า เพื่อเรียกรับเงินสินบนแลกกับการอนุมัติวีซ่าประเภทพิเศษให้กับกลุ่มทุนต่างชาติอย่างรวดเร็ว',
            isCorruption: true,
            amount: 900000000 // 900 ล้าน
        }
    ]
},
    'เอกอัครราชทูตผู้แทนถาวรประจำ UN': {
    name: 'ปฏิบัติหน้าที่ ณ สหประชาชาติ',
    happinessCost: 30,
    expGain: 25,
    choices: [
        {
            id: 'dip_un_security_council_bid',
            text: 'ล็อบบี้เพื่อที่นั่งในคณะมนตรีความมั่นคง',
            description: 'ทุ่มงบประมาณและบารมีทั้งหมดเพื่อล็อบบี้ให้ประเทศไทยได้รับเลือกเป็นสมาชิกไม่ถาวรของคณะมนตรีความมั่นคงแห่งสหประชาชาติ (UNSC)',
            cost: 1000000000, // 1 พันล้าน
            successChance: 0.40,
            successEffect: (state) => {
                state.government.gdpGrowthModifier += 0.00010;
                state.government.publicOpinion += 20;
                // ทำให้เศรษฐกิจมีเสถียรภาพอย่างมาก
                state.economy.cycle = 'stable';
                addLogEntry('ประวัติศาสตร์ชาติไทย! เราได้รับเลือกเป็นสมาชิกคณะมนตรีความมั่นคง UN!', 'success');
            },
            failureEffect: (state) => {
                state.government.publicOpinion -= 15;
                addLogEntry('การล็อบบี้ล้มเหลว... ประเทศไทยพลาดที่นั่งใน UNSC อย่างน่าเสียดาย', 'error');
            }
        },
        {
            id: 'dip_propose_global_treaty',
            text: 'เสนอสนธิสัญญาระดับโลก',
            description: 'เป็นผู้นำในการเสนอร่างสนธิสัญญาใหม่ (เช่น สนธิสัญญาด้านสิ่งแวดล้อม หรือ การค้าดิจิทัล) จะสร้างชื่อเสียงให้ประเทศอย่างมาก',
            cost: 250000000,
            successEffect: (state) => {
                state.government.publicOpinion += 15;
                state.happiness += 10;
                // ส่งผลดีต่อธุรกิจที่เกี่ยวข้อง
                state.businesses.forEach(b => {
                    if (b.typeId === 'data_center' || b.typeId === 'waste_management') {
                         if(b.isPublic) b.sharePrice *= 1.3;
                    }
                });
                addLogEntry('สนธิสัญญาที่คุณเสนอได้รับการยอมรับจากประชาคมโลก!', 'success');
            }
        },
        {
            id: 'dip_head_un_agency',
            text: 'ลงสมัครชิงตำแหน่งหัวหน้าองค์กร UN',
            description: 'ใช้คอนเนคชันทั้งหมดเพื่อลงสมัครชิงตำแหน่งประธานขององค์กรย่อยในเครือสหประชาชาติ (เช่น WHO, UNESCO)',
            cost: 50000000,
            isPersonalCost: true,
            successChance: 0.5,
            successEffect: (state) => {
                state.happiness += 50; // เกียรติยศสูงสุดส่วนตัว
                state.government.publicOpinion += 10;
                addLogEntry('ยินดีด้วย! คุณได้รับเลือกให้เป็นหัวหน้าองค์กรของ UN!', 'success');
            },
            failureEffect: (state) => {
                state.happiness -= 20;
                addLogEntry('คุณพ่ายแพ้ในการชิงตำแหน่ง... เสียหน้าและบารมีอย่างมาก', 'error');
            }
        },
        {
            id: 'dip_sanction_influence',
            text: 'ใช้อิทธิพลล็อบบี้มาตรการคว่ำบาตร',
            description: 'ใช้อิทธิพลใน UN เพื่อล็อบบี้ให้มีการคว่ำบาตรทางเศรษฐกิจต่อประเทศคู่แข่งทางการค้าของบริษัทคุณ',
            cost: 200000000,
            isPersonalCost: true,
            successEffect: (state) => {
                // บริษัทของผู้เล่น (ทุกบริษัท) จะได้เปรียบทางการแข่งขัน
                state.businesses.forEach(b => {
                    b.cash += 500000000;
                    if(b.isPublic) b.sharePrice *= 1.5;
                });
                addLogEntry('การล็อบบี้สำเร็จ! คู่แข่งทางการค้าของคุณถูกกีดกัน ทำให้ธุรกิจของคุณเติบโตอย่างก้าวกระโดด', 'success');
            }
        },
        {
            id: 'dip_divert_aid_funds',
            text: 'ยักยอกเงินกองทุนช่วยเหลือของ UN',
            description: 'ใช้ตำแหน่งของคุณในการเข้าถึงและยักยอกเงินจากกองทุนช่วยเหลือเพื่อการพัฒนาของ UN ที่จะส่งมายังภูมิภาค',
            isCorruption: true,
            amount: 1500000000 // 1.5 พันล้าน
        }
    ]
},
    'รองปลัดกระทรวง': {
    name: 'กำกับดูแลการบริหารกระทรวง',
    happinessCost: 28,
    expGain: 22,
    choices: [
        {
            id: 'dip_oversee_embassy_network',
            text: 'ตรวจสอบและปรับโครงสร้างสถานทูต',
            description: 'เดินทางไปตรวจสอบการทำงานของสถานทูตทั่วโลกและสั่งปรับลดงบประมาณที่ไม่จำเป็น เพิ่มประสิทธิภาพ แต่ลดความสุขของเจ้าหน้าที่',
            cost: 30000000, // ค่าเดินทาง
            successEffect: (state) => {
                state.government.currentUpkeepModifier -= 0.08; // ลดค่าใช้จ่ายต่อเนื่องของนโยบายทั้งหมด 8%
                state.happiness -= 5;
                addLogEntry('การปรับโครงสร้างสถานทูตสำเร็จ! ลดค่าใช้จ่ายแฝงของรัฐบาลได้อย่างมาก', 'success');
            }
        },
        {
            id: 'dip_initiate_mega_project',
            text: 'ริเริ่มโครงการ "สะพานเศรษฐกิจเชื่อมโลก"',
            description: 'เสนอโครงการเมกะโปรเจกต์ (Land Bridge) เชื่อมทะเลอันดามันและอ่าวไทย เพื่อยกระดับประเทศเป็นศูนย์กลางโลจิสติกส์โลก',
            cost: 100000000, // งบศึกษาโครงการ
            successChance: 0.6,
            successEffect: (state) => {
                state.government.gdpGrowthModifier += 0.00015;
                // ส่งผลดีต่อธุรกิจโลจิสติกส์และก่อสร้างของผู้เล่นอย่างมหาศาล
                state.businesses.forEach(b => {
                    if (b.typeId === 'logistics' || b.typeId === 'construction_firm') {
                        if(b.isPublic) b.sharePrice *= 1.8;
                    }
                });
                addLogEntry('โครงการ Land Bridge ได้รับการอนุมัติในหลักการ! ส่งผลดีต่อเศรษฐกิจระยะยาว', 'success');
            },
            failureEffect: (state) => {
                state.government.publicOpinion -= 10;
                addLogEntry('โครงการถูกคัดค้านอย่างหนักและต้องพับเก็บไป', 'error');
            }
        },
        {
            id: 'dip_appoint_ambassador',
            text: 'เสนอแต่งตั้งเอกอัครราชทูต',
            description: 'ใช้อิทธิพลของคุณในการเสนอชื่อและผลักดันคนของคุณให้ได้รับตำแหน่งเอกอัครราชทูตในประเทศสำคัญ',
            cost: 15000000,
            isPersonalCost: true, // ใช้เงินส่วนตัว
            successEffect: (state) => {
                state.happiness += 20;
                state.government.publicOpinion += 3;
                addLogEntry('คุณผลักดันคนของคุณขึ้นสู่ตำแหน่งทูตได้สำเร็จ! เพิ่มบารมีและคอนเนคชันของคุณ', 'success');
            }
        },
        {
            id: 'dip_author_foreign_policy',
            text: 'ร่างนโยบาย "การทูตเชิงรุก"',
            description: 'เขียนและนำเสนอนโยบายการต่างประเทศฉบับใหม่ที่เน้นการสร้างพันธมิตรและขยายอิทธิพลของไทยในเวทีโลก',
            cost: 0,
            successEffect: (state) => {
                // เพิ่มโอกาสสำเร็จของ Event ที่เกี่ยวกับการทูตและการค้า
                // (ต้องมีการเพิ่ม state.diplomacySuccessBonus และนำไปใช้ใน Event ต่างๆ)
                state.government.publicOpinion += 8;
                addLogEntry('นโยบาย "การทูตเชิงรุก" ของคุณได้รับการยอมรับจากรัฐบาล', 'success');
            }
        },
        {
            id: 'dip_manipulate_procurement',
            text: 'แทรกแซงการจัดซื้อของสถานทูต',
            description: 'ใช้อำนาจในการอนุมัติงบประมาณ เพื่อบังคับให้สถานทูตทั่วโลกจัดซื้ออุปกรณ์สำนักงานจากบริษัทของคุณในราคาที่สูงเกินจริง',
            isCorruption: true,
            amount: 600000000 // 600 ล้าน
        }
    ]
},
    
    'ปลัดกระทรวงการต่างประเทศ': {
        name: 'บริหารกระทรวงการต่างประเทศ',
        happinessCost: 32,
        expGain: 28,
        choices: [
            {
                id: 'dip_restructure_ministry',
                text: 'ปฏิรูปโครงสร้างกระทรวง',
                description: 'ปรับโครงสร้างการทำงานของกระทรวงและสถานทูตทั่วโลกเพื่อเพิ่มประสิทธิภาพ ลดค่าใช้จ่าย แต่จะลดความสุขของข้าราชการในระยะสั้น',
                cost: 50000000,
                successEffect: (state) => {
                    state.government.currentUpkeepModifier -= 0.05; // ลดค่าใช้จ่ายนโยบาย 5%
                    state.happiness -= 10;
                    addLogEntry('การปฏิรูปกระทรวงสำเร็จ! เพิ่มประสิทธิภาพการทำงานในระยะยาว', 'success');
                }
            },
            {
                id: 'dip_global_soft_power',
                text: 'ผลักดันแคมเปญ Soft Power ระดับโลก',
                description: 'ใช้งบประมาณมหาศาลเพื่อโปรโมทวัฒนธรรมไทย (อาหาร, ภาพยนตร์, กีฬา) พร้อมกันทั่วโลก',
                cost: 500000000,
                successEffect: (state) => {
                    state.economy.tempModifier += 0.03;
                    state.government.publicOpinion += 10;
                    // Boost your entertainment companies
                    state.businesses.forEach(b => {
                        if (['film_studio', 'entertainment_group', 'restaurant'].includes(b.typeId)) {
                             if(b.isPublic) b.sharePrice *= 1.2;
                        }
                    });
                    addLogEntry('แคมเปญ Soft Power ประสบความสำเร็จอย่างงดงาม!', 'success');
                }
            },
            {
                id: 'dip_deescalate_crisis',
                text: 'เจรจาลดความตึงเครียดระดับโลก',
                description: 'เป็นตัวกลางในการเจรจาไกล่เกลี่ยความขัดแย้งระหว่างประเทศมหาอำนาจ มีความเสี่ยงสูง แต่ถ้าสำเร็จจะป้องกันวิกฤตเศรษฐกิจได้',
                cost: 0,
                successChance: 0.40,
                successEffect: (state) => {
                    state.economy.cycle = 'boom'; // ป้องกันวิกฤตและทำให้เศรษฐกิจรุ่งเรือง
                    state.government.publicOpinion += 20;
                    addLogEntry('การเจรจาของคุณสำเร็จ! คุณได้ช่วยป้องกันวิกฤตการณ์ระดับโลก!', 'success');
                },
                failureEffect: (state) => {
                    state.economy.cycle = 'recession';
                    state.government.publicOpinion -= 15;
                    addLogEntry('การเจรจาล้มเหลว! ความขัดแย้งบานปลายและส่งผลกระทบต่อเศรษฐกิจโลก', 'error');
                }
            },
            {
                id: 'dip_advise_alliance',
                text: 'ถวายคำปรึกษาเข้าร่วมพันธมิตรใหม่',
                description: 'ให้คำปรึกษาแก่รัฐบาลในการเข้าร่วมกลุ่มพันธมิตรทางเศรษฐกิจหรือความมั่นคงใหม่ๆ',
                cost: 10000000,
                successEffect: (state) => {
                    state.government.gdpGrowthModifier += 0.00008;
                    addLogEntry('ข้อเสนอของคุณได้รับการยอมรับ! การเข้าร่วมพันธมิตรใหม่จะส่งผลดีต่อเศรษฐกิจระยะยาว', 'success');
                }
            },
            {
                id: 'dip_sell_secrets_permsec',
                text: 'ขายความลับสุดยอดของรัฐ',
                description: 'นำข้อมูลความลับด้านความมั่นคงและการต่างประเทศที่ละเอียดอ่อนที่สุดไปขายให้แก่มหาอำนาจ... ความเสี่ยงสูงสุด!',
                isCorruption: true,
                amount: 1000000000 // 1 พันล้าน
            }
        ]
    },
    
    'ผู้แทนพิเศษของนายกรัฐมนตรี': {
    name: 'ปฏิบัติภารกิจพิเศษ',
    happinessCost: 35,
    expGain: 30,
    choices: [
        {
            id: 'dip_secret_arms_deal',
            text: 'เจรจาดีลอาวุธลับ',
            description: 'เดินทางไปเจรจาซื้อขายเทคโนโลยีป้องกันประเทศกับชาติมหาอำนาจแบบลับๆ จะส่งผลดีอย่างมหาศาลต่อหุ้นกลุ่มอุตสาหกรรมและบริษัทของคุณ',
            cost: 50000000, // 50 ล้าน
            isPersonalCost: true, // ใช้เงินส่วนตัวในการล็อบบี้
            successChance: 0.65,
            successEffect: (state) => {
                state.government.gdpGrowthModifier += 0.00006;
                // หุ้นโบอิ้ง (ตัวแทนอุตสาหกรรมป้องกันประเทศ) พุ่ง
                STOCKS['BA'].price *= 1.30;
                // บริษัทสายการบินและอวกาศของผู้เล่นได้รับเทคโนโลยี
                state.businesses.forEach(b => {
                    if (b.typeId === 'airline' || b.typeId === 'space_company') {
                        b.cash += 250000000;
                        if(b.isPublic) b.sharePrice *= 1.4;
                    }
                });
                addLogEntry('การเจรจาลับสำเร็จ! คุณนำเทคโนโลยีป้องกันประเทศกลับมาได้สำเร็จ', 'success');
            },
            failureEffect: (state) => {
                state.government.publicOpinion -= 5;
                state.happiness -= 15;
                addLogEntry('การเจรจาล้มเหลวและข่าวรั่วไหล ทำให้เสียหน้าในเวทีโลก', 'error');
            }
        },
        {
            id: 'dip_backchannel_negotiation',
            text: 'เจรจาลับหลังม่าน',
            description: 'เป็นตัวแทนลับของนายกฯ ในการเจรจาเพื่อยุติความขัดแย้งทางการค้ากับคู่แข่งสำคัญ มีความเสี่ยงสูง แต่ถ้าสำเร็จจะทำให้เศรษฐกิจรุ่งเรืองทันที',
            cost: 0,
            successChance: 0.50,
            successEffect: (state) => {
                state.economy.cycle = 'boom'; // ทำให้เศรษฐกิจเข้าสู่สภาวะรุ่งเรือง
                state.government.publicOpinion += 15;
                addLogEntry('ภารกิจสำเร็จ! คุณสามารถยุติสงครามการค้าได้ เศรษฐกิจโลกกลับมาสดใสอีกครั้ง', 'success');
            },
            failureEffect: (state) => {
                state.economy.cycle = 'recession';
                state.government.publicOpinion -= 20;
                addLogEntry('การเจรจาล้มเหลว! ความขัดแย้งบานปลายจนกลายเป็นวิกฤตเศรษฐกิจ', 'error');
            }
        },
        {
            id: 'dip_secure_sovereign_fund',
            text: 'ดึงดูดกองทุนความมั่งคั่งแห่งชาติ',
            description: 'ใช้คอนเนคชันส่วนตัวเพื่อโน้มน้าวให้กองทุนความมั่งคั่งแห่งชาติ (Sovereign Wealth Fund) เข้ามาลงทุนในตลาดหุ้นไทย',
            cost: 10000000,
            isPersonalCost: true,
            successEffect: (state) => {
                // หุ้นทุกตัวในตลาด (ยกเว้นพันธบัตร) ขึ้นทั้งหมด
                for (const symbol in STOCKS) {
                    if (!symbol.includes('BOND')) {
                        STOCKS[symbol].price *= (1.10 + Math.random() * 0.1); // ขึ้น 10-20%
                    }
                }
                addLogEntry('สำเร็จ! กองทุนความมั่งคั่งแห่งชาติเข้าลงทุนในตลาดหุ้นไทย ทำให้ตลาดคึกคักอย่างมาก', 'success');
            }
        },
        {
            id: 'dip_resolve_citizen_crisis',
            text: 'แก้ไขวิกฤตตัวประกัน',
            description: 'เดินทางไปเจรจาเพื่อช่วยเหลือพลเมืองไทยที่ถูกจับเป็นตัวประกันในต่างแดน เป็นภารกิจที่ได้รับความชื่นชมและสร้างชื่อเสียงให้ตัวเอง',
            cost: 0,
            successEffect: (state) => {
                state.happiness += 25;
                state.government.publicOpinion += 15;
                addLogEntry('คุณเจรจาช่วยเหลือตัวประกันได้สำเร็จ! คุณคือวีรบุรุษของชาติ', 'success');
            }
        },
        {
            id: 'dip_leak_negotiation_info',
            text: 'ปล่อยข่าวลับทางการเจรจา',
            description: 'นำข้อมูลลับสุดยอดเกี่ยวกับจุดอ่อนของฝ่ายตรงข้ามในการเจรจาการค้า ไปขายให้กับบริษัทข้ามชาติเพื่อทำกำไรส่วนตัว',
            isCorruption: true,
            amount: 850000000 // 850 ล้าน
        }
    ]
},
   
    'ที่ปรึกษานายกรัฐมนตรีด้านการต่างประเทศ': {
    name: 'ถวายคำปรึกษาแก่นายกรัฐมนตรี',
    happinessCost: 30,
    expGain: 25,
    choices: [
        {
            id: 'dip_advise_trade_bloc',
            text: 'เสนอแผนเข้าร่วมกลุ่มการค้าใหม่',
            description: 'วิเคราะห์และเสนอให้นายกรัฐมนตรีนำประเทศเข้าร่วมกลุ่มพันธมิตรทางการค้าขนาดใหญ่ (เช่น CPTPP, RCEP) จะกระตุ้น GDP อย่างมหาศาล',
            cost: 100000000, // งบประมาณแผ่นดินสำหรับเจรจา
            successChance: 0.7,
            successEffect: (state) => {
                state.government.gdpGrowthModifier += 0.00012; // เพิ่ม GDP Growth อย่างมาก
                // หุ้นกลุ่มส่งออกและอุตสาหกรรมพุ่ง
                state.businesses.forEach(b => {
                    if (['factory', 'logistics', 'commerce'].includes(b.typeId)) {
                        if(b.isPublic) b.sharePrice *= 1.25;
                    }
                });
                addLogEntry('ข้อเสนอของคุณได้รับการยอมรับ! การเข้าร่วมกลุ่มการค้าใหม่จะเปลี่ยนโฉมเศรษฐกิจของประเทศ', 'success');
            },
            failureEffect: (state) => {
                state.government.publicOpinion -= 10;
                addLogEntry('การเจรจาล้มเหลวไม่เป็นท่า! ทำให้ประเทศเสียหน้าในเวทีโลก', 'error');
            }
        },
        {
            id: 'dip_arrange_state_visit',
            text: 'จัดโรดโชว์ให้บริษัทของคุณ',
            description: 'ใช้ตำแหน่งของคุณในการจัดโรดโชว์ระดับรัฐบาลให้กับธุรกิจของคุณโดยเฉพาะ เพื่อดึงดูดการลงทุนจากกองทุนต่างชาติ',
            cost: 20000000,
            isPersonalCost: true, // ใช้เงินส่วนตัว
            successEffect: (state) => {
                const targetBiz = state.businesses.find(b => b.isPublic); // หาบริษัทแรกที่เป็นมหาชน
                if (targetBiz) {
                    const investment = 1000000000; // ได้รับเงินลงทุน 1 พันล้าน
                    targetBiz.cash += investment;
                    targetBiz.sharePrice *= 1.5;
                    addLogEntry(`บริษัท "${targetBiz.name}" ของคุณประสบความสำเร็จในการระดมทุนจากการโรดโชว์!`, 'success');
                } else {
                    addLogEntry('คุณไม่มีบริษัทมหาชนที่จะได้รับประโยชน์จากการจัดโรดโชว์นี้', 'info');
                }
            }
        },
        {
            id: 'dip_intelligence_pact',
            text: 'ให้คำปรึกษาข้อตกลงข่าวกรอง',
            description: 'ให้คำแนะนำแก่นายกฯ ในการทำข้อตกลงแลกเปลี่ยนข้อมูลข่าวกรองกับชาติมหาอำนาจ เพื่อเพิ่มความมั่นคงของประเทศ',
            cost: 50000000,
            successEffect: (state) => {
                state.government.publicOpinion += 5;
                // สามารถเพิ่มตัวแปร state.government.securityLevel และเพิ่มค่าตรงนี้ได้
                addLogEntry('ข้อตกลงข่าวกรองใหม่ช่วยเพิ่มความมั่นคงของประเทศได้อย่างมีนัยสำคัญ', 'success');
            }
        },
        {
            id: 'dip_global_strategy_paper',
            text: 'ร่างยุทธศาสตร์ "ไทยในเวทีโลก"',
            description: 'จัดทำเอกสารยุทธศาสตร์การต่างประเทศฉบับใหม่เพื่อนำเสนอต่อคณะรัฐมนตรี เป็นการสร้างชื่อเสียงและบารมีให้ตัวเอง',
            cost: 5000000,
            successEffect: (state) => {
                state.happiness += 15;
                state.government.publicOpinion += 4;
                addLogEntry('เอกสารยุทธศาสตร์ของคุณได้รับการยอมรับและชื่นชมอย่างกว้างขวาง', 'success');
            }
        },
        {
            id: 'dip_sell_pm_access',
            text: 'ขายอิทธิพล (Access to PM)',
            description: 'รับเงินสินบนก้อนใหญ่จากบริษัทต่างชาติ เพื่อแลกกับการจัดให้มีการเข้าพบนายกรัฐมนตรีเป็นการส่วนตัว',
            isCorruption: true,
            amount: 750000000 // 750 ล้าน
        }
    ]
},
    
    'รัฐมนตรีช่วยว่าการกระทรวงการต่างประเทศ': {
    name: 'ปฏิบัติหน้าที่รัฐมนตรีช่วยฯ',
    happinessCost: 28,
    expGain: 24,
    choices: [
        {
            id: 'dip_lead_trade_mission',
            text: 'นำคณะผู้แทนการค้าเยือนตลาดใหม่',
            description: 'นำคณะนักธุรกิจจากบริษัทของคุณ (ถ้ามี) และบริษัทชั้นนำของประเทศไปเปิดตลาดใหม่ เพิ่มโอกาสทางธุรกิจและการส่งออก',
            cost: 25000000, // งบประมาณแผ่นดิน
            successChance: 0.75,
            successEffect: (state) => {
                // ส่งผลดีต่อหุ้นกลุ่มส่งออกและธุรกิจของผู้เล่น
                STOCKS['XOM'].price *= 1.10; // สมมติ XOM เป็นตัวแทนกลุ่มพลังงาน/ส่งออก
                state.businesses.forEach(b => {
                    if (b.typeId === 'factory' || b.typeId === 'logistics') {
                        b.cash += 20000000;
                        if(b.isPublic) b.sharePrice *= 1.08;
                    }
                });
                addLogEntry('ภารกิจการค้าประสบความสำเร็จ! เปิดตลาดใหม่และสร้างรายได้ให้ภาคธุรกิจ', 'success');
            }
        },
        {
            id: 'dip_host_rights_conference',
            text: 'เป็นเจ้าภาพจัดประชุมสิทธิมนุษยชน',
            description: 'จัดประชุมนานาชาติว่าด้วยสิทธิมนุษยชนในประเทศไทย สร้างภาพลักษณ์ที่ดีให้ประเทศในเวทีโลก แต่ใช้งบประมาณสูง',
            cost: 40000000,
            successEffect: (state) => {
                state.government.publicOpinion += 8;
                state.happiness += 5;
                addLogEntry('การประชุมสิทธิมนุษยชนได้รับการชื่นชมจากนานาชาติ', 'success');
            }
        },
        {
            id: 'dip_facilitate_jv',
            text: 'อำนวยความสะดวก Joint Venture',
            description: 'ใช้เส้นสายทางการทูตช่วยให้บริษัทของคุณ (โดยเฉพาะ Tech Startup) ได้ร่วมทุนกับบริษัทเทคโนโลยีต่างชาติ',
            cost: 5000000,
            isPersonalCost: true, // ใช้เงินส่วนตัว
            successEffect: (state) => {
                const techBiz = state.businesses.find(b => b.typeId === 'tech_startup');
                if (techBiz) {
                    techBiz.cash += 500000000; // ได้รับเงินลงทุน 500 ล้าน
                    if (techBiz.isPublic) techBiz.sharePrice *= 2.0; // หุ้นขึ้น 100%
                    addLogEntry(`บริษัท "${techBiz.name}" ของคุณปิดดีลร่วมทุนสำเร็จ!`, 'success');
                } else {
                    addLogEntry('คุณไม่มีบริษัท Tech Startup ที่จะได้รับประโยชน์จากดีลนี้', 'info');
                }
            }
        },
        {
            id: 'dip_visa_waiver',
            text: 'เจรจายกเว้นวีซ่า (Visa Waiver)',
            description: 'เจรจากับประเทศเป้าหมายเพื่อทำข้อตกลงยกเว้นวีซ่าให้นักท่องเที่ยว จะช่วยกระตุ้นภาคการท่องเที่ยวอย่างมาก',
            cost: 30000000,
            successEffect: (state) => {
                state.economy.tempModifier += 0.025; // กระตุ้นเศรษฐกิจระยะสั้น
                state.happiness += 5;
                // ส่งผลดีต่อธุรกิจโรงแรมและสายการบิน
                state.businesses.forEach(b => {
                    if (b.typeId === 'hotel_chain' || b.typeId === 'airline') {
                        if(b.isPublic) b.sharePrice *= 1.15;
                    }
                });
                addLogEntry('เจรจายกเว้นวีซ่าสำเร็จ! คาดว่านักท่องเที่ยวจะหลั่งไหลเข้าประเทศ', 'success');
            }
        },
        {
            id: 'dip_embassy_budget_scandal',
            text: 'สร้างเรื่องเบิกงบสถานทูตเกินจริง',
            description: 'สร้างโครงการจัดซื้อจัดจ้างปลอมในสถานทูตต่างประเทศ แล้วเบิกงบประมาณเกินจริงเพื่อนำเงินส่วนต่างเข้ากระเป๋าตัวเอง',
            isCorruption: true,
            amount: 200000000 // 200 ล้าน
        }
    ]
},
    
    'รัฐมนตรีว่าการกระทรวงการต่างประเทศ': {
        name: 'กำหนดนโยบายการต่างประเทศ',
        happinessCost: 40,
        expGain: 35,
        choices: [
            {
                id: 'dip_host_peace_summit',
                text: 'เป็นเจ้าภาพจัดประชุมสันติภาพโลก',
                description: 'ทุ่มงบประมาณมหาศาลเพื่อเชิญผู้นำทั่วโลกมาประชุมสันติภาพในประเทศไทย สร้างภาพลักษณ์ที่ดีที่สุดให้แก่ประเทศ',
                cost: 2000000000, // 2 พันล้าน
                successEffect: (state) => {
                    state.government.publicOpinion += 25;
                    state.happiness += 20;
                    addLogEntry('การประชุมสันติภาพโลกที่ไทยเป็นเจ้าภาพจบลงอย่างงดงาม!', 'success');
                }
            },
            {
                id: 'dip_secure_foreign_loan',
                text: 'เจรจาเงินกู้ดอกเบี้ยต่ำจากต่างประเทศ',
                description: 'ใช้ความสัมพันธ์ทางการทูตเพื่อเจรจาขอกู้เงินจำนวนมหาศาลจากองค์กรการเงินระหว่างประเทศด้วยอัตราดอกเบี้ยต่ำพิเศษ',
                cost: 0,
                successEffect: (state) => {
                    const loanAmount = 50000000000; // 5 หมื่นล้าน
                    state.government.budget += loanAmount;
                    state.government.debtPayments.push({
                        description: `เงินกู้พิเศษระหว่างประเทศ`,
                        dailyPayment: (loanAmount * 0.01) / 365, // ดอกเบี้ยแค่ 1%
                        principal: loanAmount,
                        daysRemaining: 7300 // 20 ปี
                    });
                    addLogEntry(`เจรจาสำเร็จ! รัฐบาลได้รับเงินกู้ดอกเบี้ยต่ำจำนวน $${loanAmount.toLocaleString()}`, 'success');
                }
            },
            {
                id: 'dip_tech_transfer_deal',
                text: 'ทำข้อตกลงแลกเปลี่ยนเทคโนโลยี',
                description: 'เจรจาข้อตกลงกับประเทศมหาอำนาจเพื่อแลกเปลี่ยนเทคโนโลยีขั้นสูง (เช่น AI, Biotech) ซึ่งจะส่งผลดีต่อบริษัทเทคฯ ของคุณ',
                cost: 100000000,
                successEffect: (state) => {
                    // Boost all player's tech companies
                    state.businesses.forEach(b => {
                        if (['tech_startup', 'pharmaceutical', 'space_company'].includes(b.typeId)) {
                             b.cash += 100000000;
                             if(b.isPublic) b.sharePrice *= 1.5;
                        }
                    });
                    STOCKS['NVDA'].price *= 1.25; // NVIDIA stock as proxy
                    addLogEntry('ข้อตกลงแลกเปลี่ยนเทคโนโลยีสำเร็จ! บริษัทในเครือของคุณได้รับประโยชน์มหาศาล', 'success');
                }
            },
            {
                id: 'dip_set_foreign_doctrine',
                text: 'ประกาศหลักการต่างประเทศใหม่',
                description: 'ประกาศจุดยืนทางการทูตของประเทศ เช่น "นโยบายเป็นกลาง" หรือ "นโยบายเป็นพันธมิตรเต็มตัว"',
                cost: 0,
                successEffect: (state) => {
                    state.government.gdpGrowthModifier += 0.00005;
                    state.government.publicOpinion += 5;
                    addLogEntry('การประกาศหลักการใหม่สร้างความชัดเจนและเสถียรภาพในเวทีโลก', 'success');
                }
            },
            {
                id: 'dip_smuggle_goods',
                text: 'ใช้เอกสิทธิ์ทางการทูตลักลอบนำเข้าสินค้า',
                description: 'ใช้สิทธิ์ "ถุงเมล์การทูต" ซึ่งไม่สามารถถูกตรวจสอบได้ เพื่อลักลอบนำเข้าสินค้าฟุ่มเฟือยโดยไม่เสียภาษีมาขายทำกำไรส่วนตัว',
                isCorruption: true,
                amount: 500000000 // 500 ล้าน
            }
        ]
    }
};

const JOURNALIST_DUTIES = {
    'นักข่าวภาคสนาม': { name: 'ทำสกู๊ปข่าวสืบสวน', happinessCost: 9, expGain: 6, skill: { name: 'research', gain: 2 } },
    'ผู้ประกาศข่าว': { name: 'อ่านข่าวช่วงไพรม์ไทม์', happinessCost: 10, expGain: 7, skill: { name: 'charisma', gain: 2 } },
    'บรรณาธิการข่าว': { name: 'ตัดสินใจพาดหัวข่าว', happinessCost: 13, expGain: 9, skill: { name: 'leadership', gain: 2 } },
    'พิธีกรรายการทอล์คโชว์': { name: 'สัมภาษณ์บุคคลสำคัญ', happinessCost: 16, expGain: 12, skill: { name: 'negotiation', gain: 2 } },
    'เจ้าของสำนักข่าว': { name: 'ขยายสาขาสื่อ', happinessCost: 20, expGain: 15, skill: { name: 'finance', gain: 3 } }
};

const CONSERVATIONIST_DUTIES = {
    'เจ้าหน้าที่พิทักษ์ป่า': { name: 'ลาดตระเวนเชิงคุณภาพ', happinessCost: 10, expGain: 7, skill: { name: 'logic', gain: 1 } },
    'นักวิจัยภาคสนาม': { name: 'เก็บตัวอย่างพันธุ์พืชใหม่', happinessCost: 12, expGain: 8, skill: { name: 'science', gain: 2 } },
    'หัวหน้าสถานีวิจัย': { name: 'ของบประมาณสนับสนุนงานวิจัย', happinessCost: 15, expGain: 10, skill: { name: 'finance', gain: 2 } },
    'ผู้อำนวยการอุทยานแห่งชาติ': { name: 'วางแผนพัฒนาเส้นทางท่องเที่ยว', happinessCost: 18, expGain: 13, skill: { name: 'leadership', gain: 2 } },
    'อธิบดีกรมอุทยานแห่งชาติ': { name: 'ประกาศเขตคุ้มครองพิเศษ', happinessCost: 22, expGain: 18, skill: { name: 'negotiation', gain: 3 } }
};
const SPECIAL_DUTIES = {
    'tech': TECH_DUTIES,
    'military': MILITARY_DUTIES,
    'doctor': MEDICAL_DUTIES,
    'teacher': TEACHER_DUTIES,
    'marketing': MARKETING_DUTIES,
    'lawyer': LAWYER_DUTIES,
    'politician': POLITICIAN_DUTIES,
    'police': POLICE_DUTIES,
    'pilot': PILOT_DUTIES,
    'chef': CHEF_DUTIES,
    'artist': ARTIST_DUTIES,
    'scientist_academic': SCIENTIST_ACADEMIC_DUTIES,
    'finance_career': FINANCE_CAREER_DUTIES, // <-- [!! เพิ่มบรรทัดนี้ !!]
    'business_consultant': CONSULTANT_DUTIES,
    'real_estate_career': REAL_ESTATE_DUTIES,
    'data_science_career': DATA_SCIENCE_DUTIES,
    'it_career': IT_CAREER_DUTIES,
    'judicial_officer': JUDICIAL_DUTIES,
    'senator': SENATOR_DUTIES,// <-- เพิ่มบรรทัดนี้
    'privy_councillor': PRIVY_COUNCIL_DUTIES,
    'architect': ARCHITECT_DUTIES,
    'astronaut': ASTRONAUT_DUTIES,
    'diplomat': DIPLOMAT_DUTIES,
    'journalist': JOURNALIST_DUTIES,
    'conservationist': CONSERVATIONIST_DUTIES,

};


const FREELANCE_JOBS = {
    'freelance_delivery': {
        name: 'พนักงานส่งอาหาร',
        description: 'งานพื้นฐานที่ไม่ต้องใช้ทักษะ แค่มีแรงและเวลา',
        type: 'freelance',
        req: {}, // ไม่ต้องการทักษะ
        income: (skills) => 35 + Math.floor(Math.random() * 10) // รายได้พื้นฐาน + สุ่มเล็กน้อย
    },
    'freelance_survey': {
        name: 'ทำแบบสอบถามออนไลน์',
        description: 'ตอบคำถามง่ายๆ เพื่อช่วยในการวิจัยตลาด',
        type: 'freelance',
        req: {}, // ไม่ต้องการทักษะ
        income: (skills) => 25 + Math.floor(Math.random() * 15) // รายได้ต่ำแต่มีความผันผวน
    },
    'freelance_writer': {
        name: 'นักเขียนบทความ',
        description: 'รับจ้างเขียนบทความทั่วไป ยิ่งทักษะการเขียนสูงยิ่งได้ราคาดี',
        type: 'freelance',
        req: { writing: 1 },
        income: (skills) => 20 + (skills.writing * 5) // รายได้ = ค่าพื้นฐาน + (ทักษะการเขียน * 5)
    },
    'freelance_tutor': {
        name: 'ติวเตอร์',
        description: 'สอนพิเศษวิชาพื้นฐาน ต้องมีเสน่ห์ในการพูดเพื่อดึงดูดนักเรียน',
        type: 'freelance',
        req: { charisma: 3, science: 3 },
        income: (skills) => 30 + (skills.charisma * 4) + (skills.science * 2) // รายได้ขึ้นอยู่กับเสน่ห์และวิทยาศาสตร์
    },
    'freelance_translator': {
        name: 'นักแปลภาษา',
        description: 'แปลเอกสาร ต้องใช้ทักษะการเขียนและการค้นคว้า',
        type: 'freelance',
        req: { writing: 5, research: 3 },
        income: (skills) => 40 + (skills.writing * 4) + (skills.research * 3)
    },
    'freelance_graphic': {
        name: 'กราฟิกดีไซเนอร์',
        description: 'ออกแบบโลโก้ แบนเนอร์ หรือภาพประกอบต่างๆ',
        type: 'freelance',
        req: { art: 5, creativity: 5 },
        income: (skills) => 50 + (skills.art * 3) + (skills.creativity * 4)
    },
    'freelance_webdev': {
        name: 'นักพัฒนาเว็บไซต์อิสระ',
        description: 'รับจ้างทำเว็บไซต์ตามความต้องการของลูกค้า เป็นที่ต้องการสูงและรายได้ดี',
        type: 'freelance',
        req: { programming: 10, logic: 5 },
        income: (skills) => 80 + (skills.programming * 8) + (skills.logic * 4)
    },
    'freelance_content_creator': {
        name: 'คอนเทนต์ครีเอเตอร์',
        description: 'ผลิตวิดีโอหรือบทความลงโซเชียลมีเดีย รายได้มาจากยอดผู้เข้าชมและสปอนเซอร์',
        type: 'freelance',
        req: { creativity: 8, marketing: 5, writing: 5 },
        income: (skills) => 60 + (skills.creativity * 5) + (skills.marketing * 4) + (skills.writing * 2)
    },
     'freelance_seo_specialist': {
        name: 'ผู้เชี่ยวชาญ SEO',
        description: 'ปรับแต่งเว็บไซต์ให้ติดอันดับบน Google ต้องใช้ทักษะการตลาด การค้นคว้า และการเขียน',
        type: 'freelance',
        req: { marketing: 12, research: 10, writing: 8 },
        income: (skills) => 100 + (skills.marketing * 6) + (skills.research * 5) + (skills.writing * 3)
    },
    'freelance_consultant': {
        name: 'ที่ปรึกษาธุรกิจอิสระ',
        description: 'ให้คำปรึกษาธุรกิจขนาดเล็กในด้านการเงิน การตลาด และการเจรจาต่อรอง',
        type: 'freelance',
        req: { finance: 15, negotiation: 12, leadership: 10 },
        income: (skills) => 150 + (skills.finance * 8) + (skills.negotiation * 6) + (skills.leadership * 4)
    }
};

const CAREERS = {

    // [!! วางโค้ดส่วนนี้ต่อท้ายอาชีพอื่นๆ ใน const CAREERS !!]

'architect': {
    name: 'สถาปนิก',
    entryReq: { education: 'Bachelors' },
    levels: [
        { name: 'นักศึกษาฝึกงาน', salary: 80, req: { art: 5, logic: 5 }, exp: 365 },
        { name: 'สถาปนิกจูเนียร์', salary: 250, req: { art: 15, logic: 15 }, exp: 730 },
        { name: 'สถาปนิกโครงการ', salary: 600, req: { leadership: 10, art: 25 }, exp: 1095 },
        { name: 'สถาปนิกอาวุโส', salary: 1200, req: { leadership: 20, negotiation: 15, education: 'Masters' }, exp: 1460 },
        { name: 'ผู้อำนวยการฝ่ายออกแบบ', salary: 2500, req: { leadership: 35, creativity: 30 }, exp: 1825 },
        { name: 'สถาปนิกชื่อดังระดับประเทศ', salary: 5000, req: { charisma: 40, leadership: 40, education: 'Doctorate' } }
    ]
},

'astronaut': {
    name: 'นักบินอวกาศ',
    entryReq: { education: 'Doctorate' }, // เงื่อนไขเริ่มต้นสูงมาก
    levels: [
        { name: 'ผู้สมัครนักบินอวกาศ', salary: 1000, req: { science: 40, mechanics: 30, logic: 30 }, exp: 730 },
        { name: 'นักบินอวกาศฝึกหัด', salary: 2500, req: { science: 50, mechanics: 40 }, exp: 1095 },
        { name: 'นักบินอวกาศ', salary: 6000, req: { leadership: 20, science: 60 }, exp: 1825 },
        { name: 'ผู้บัญชาการภารกิจ', salary: 12000, req: { leadership: 40, negotiation: 30 }, exp: 1460 },
        { name: 'ผู้อำนวยการองค์การอวกาศ', salary: 25000, req: { leadership: 50, charisma: 50 } }
    ]
},

// [!! วางทับ 'diplomat' เดิมใน const CAREERS !!]
'diplomat': {
    name: 'นักการทูต',
    entryReq: { education: 'Masters' },
    levels: [
        // ระดับปฏิบัติการ (Junior Level)
        { name: 'นักศึกษาฝึกงาน', salary: 150, req: { research: 10, writing: 10 }, exp: 180 },
        { name: 'ผู้ช่วยทูตฝ่ายวัฒนธรรม', salary: 220, req: { charisma: 15, research: 15 }, exp: 250 },
        { name: 'เจ้าหน้าที่โต๊ะข่าว', salary: 300, req: { research: 20, writing: 20 }, exp: 365 },
        { name: 'เจ้าหน้าที่กงสุล', salary: 400, req: { negotiation: 15, logic: 15 }, exp: 365 },
        { name: 'เลขานุการตรี', salary: 550, req: { negotiation: 20, charisma: 20 }, exp: 400 },
        { name: 'เลขานุการโท', salary: 700, req: { negotiation: 25, writing: 25 }, exp: 450 },
        { name: 'เลขานุการเอก', salary: 1100, req: { negotiation: 30, leadership: 10 }, exp: 500 },

        // ระดับชำนาญการ (Mid-Level)
        { name: 'ที่ปรึกษาฝ่ายการเมือง', salary: 1400, req: { research: 35, logic: 30 }, exp: 550 },
        { name: 'ที่ปรึกษาฝ่ายเศรษฐกิจ', salary: 1400, req: { finance: 30, negotiation: 30 }, exp: 550 },
        { name: 'หัวหน้าฝ่ายกงสุล', salary: 1600, req: { leadership: 20, charisma: 30 }, exp: 600 },
        { name: 'อัครราชทูตที่ปรึกษา', salary: 2200, req: { negotiation: 40, leadership: 25 }, exp: 730 },
        { name: 'รองหัวหน้าสำนักงาน', salary: 2800, req: { leadership: 30, negotiation: 35 }, exp: 730 },

        // ระดับบริหารต้น (Senior Level)
        { name: 'กงสุลใหญ่', salary: 3500, req: { leadership: 35, charisma: 40, education: 'Doctorate' }, exp: 800 },
        { name: 'เอกอัครราชทูต', salary: 4200, req: { negotiation: 45, leadership: 40 }, exp: 900 },
        { name: 'ผู้อำนวยการกองต่างประเทศ', salary: 4800, req: { leadership: 45, research: 40 }, exp: 900 },
        { name: 'รองอธิบดีกรมองค์การระหว่างประเทศ', salary: 5500, req: { negotiation: 50, charisma: 45 }, exp: 1095 },
        { name: 'รองอธิบดีกรมการต่างประเทศ', salary: 6200, req: { leadership: 50, finance: 30 }, exp: 1095 },
        
        // ระดับบริหารสูง (Top Executive Level)
        { name: 'อธิบดีกรมพิธีการทูต', salary: 7000, req: { negotiation: 60, leadership: 55 }, exp: 1200 },
        { name: 'อธิบดีกรมการกงสุล', salary: 8000, req: { leadership: 60, negotiation: 55 }, exp: 1200 },
        { name: 'เอกอัครราชทูตผู้แทนถาวรประจำ UN', salary: 9500, req: { charisma: 60, negotiation: 65 }, exp: 1460 },
        { name: 'รองปลัดกระทรวง', salary: 11000, req: { leadership: 65, finance: 40 }, exp: 1460 },
        { name: 'ปลัดกระทรวงการต่างประเทศ', salary: 14000, req: { leadership: 70, negotiation: 70 }, exp: 1825 },
        
        // ระดับการเมือง (Political Appointee Level)
        { name: 'ผู้แทนพิเศษของนายกรัฐมนตรี', salary: 18000, req: { charisma: 75, negotiation: 75 }, exp: 1095 },
        { name: 'ที่ปรึกษานายกรัฐมนตรีด้านการต่างประเทศ', salary: 22000, req: { leadership: 75, research: 70 }, exp: 1095 },
        { name: 'รัฐมนตรีช่วยว่าการกระทรวงการต่างประเทศ', salary: 28000, req: { leadership: 80, charisma: 80 }, exp: 1460 },
        { name: 'รัฐมนตรีว่าการกระทรวงการต่างประเทศ', salary: 35000, req: { leadership: 90, negotiation: 90, charisma: 90 } }
    ]
},

'journalist': {
    name: 'นักข่าว/สื่อมวลชน',
    entryReq: { education: 'Bachelors' },
    levels: [
        { name: 'นักข่าวภาคสนาม', salary: 120, req: { writing: 10, research: 5 }, exp: 365 },
        { name: 'ผู้ประกาศข่าว', salary: 300, req: { charisma: 20, writing: 15 }, exp: 730 },
        { name: 'บรรณาธิการข่าว', salary: 700, req: { leadership: 15, research: 20 }, exp: 1095 },
        { name: 'พิธีกรรายการทอล์คโชว์', salary: 1500, req: { charisma: 35, negotiation: 25, education: 'Masters' }, exp: 1460 },
        { name: 'เจ้าของสำนักข่าว', salary: 4000, req: { leadership: 40, finance: 30, charisma: 40, education: 'Doctorate' } }
    ]
},

'conservationist': {
    name: 'นักอนุรักษ์',
    entryReq: { education: 'Bachelors' },
    levels: [
        { name: 'เจ้าหน้าที่พิทักษ์ป่า', salary: 90, req: { science: 10, mechanics: 5 }, exp: 500 },
        { name: 'นักวิจัยภาคสนาม', salary: 220, req: { research: 20, science: 15 }, exp: 730 },
        { name: 'หัวหน้าสถานีวิจัย', salary: 550, req: { leadership: 20, science: 25, education: 'Masters' }, exp: 1095 },
        { name: 'ผู้อำนวยการอุทยานแห่งชาติ', salary: 1300, req: { leadership: 35, negotiation: 20 }, exp: 1460 },
        { name: 'อธิบดีกรมอุทยานแห่งชาติ', salary: 3500, req: { leadership: 45, charisma: 30, education: 'Doctorate' } }
    ]
},

    'privy_councillor': {
        name: 'องคมนตรี',
        entryReq: {}, // ไม่สามารถสมัครได้โดยตรง
        levels: [
            { 
                name: 'องคมนตรี', 
                salary: 3833, // บำเหน็จรายเดือน 115,000 / 30 วัน
                description: 'ถวายงานแด่สถาบันพระมหากษัตริย์ในพระราชกรณียกิจตามพระราชอัธยาศัย และปฏิบัติหน้าที่อื่นตามที่กฎหมายบัญญัติ' 
            }
        ]
    },
        
    'military': {
        name: 'ทหาร',
        entryReq: {},
        levels: [
            { name: 'พลทหาร', salary: 50, req: {} },
            { name: 'สิบตรี', salary: 70, req: { logic: 5 }, exp: 180 },
            { name: 'สิบโท', salary: 90, req: { logic: 10 }, exp: 200 },
            { name: 'สิบเอก', salary: 110, req: { logic: 15 }, exp: 250 },
            { name: 'จ่าสิบตรี', salary: 150, req: { leadership: 5 }, exp: 300 },
            { name: 'จ่าสิบโท', salary: 170, req: { leadership: 10 }, exp: 365 },
            { name: 'จ่าสิบเอก', salary: 200, req: { leadership: 15 }, exp: 400 },
            { name: 'ร้อยตรี', salary: 300, req: { education: 'Bachelors', leadership: 20 }, exp: 365 },
            { name: 'ร้อยโท', salary: 350, req: { leadership: 25 }, exp: 400 },
            { name: 'ร้อยเอก', salary: 400, req: { leadership: 30 }, exp: 500 },
            { name: 'พันตรี', salary: 1000, req: { negotiation: 10 }, exp: 500 },
            { name: 'พันโท', salary: 1200, req: { negotiation: 15 }, exp: 600 },
            { name: 'พันเอก', salary: 1400, req: { negotiation: 20 }, exp: 730 },
            { name: 'พันเอก (พิเศษ)', salary: 2000, req: { education: 'Masters', leadership: 35 }, exp: 730 },
            { name: 'พลตรี', salary: 3000, req: { leadership: 40, negotiation: 25 }, exp: 800 },
            { name: 'พลโท', salary: 4500, req: { leadership: 45, negotiation: 30 }, exp: 900 },
            { name: 'พลเอก', salary: 7000, req: { education: 'Doctorate', leadership: 50, negotiation: 35 }, exp: 1000 },
            { name: 'ผู้บัญชาการทหารสูงสุด', salary: 10000, req: { leadership: 50, negotiation: 50 } }
        ]
    },

    'it_career': {
                name: 'ฝ่ายสนับสนุนไอที',
                entryReq: {}, // ไม่ต้องการวุฒิการศึกษาในการเริ่มต้น
                levels: [
                    { name: 'เจ้าหน้าที่ไอทีซัพพอร์ต', salary: 100, req: { logic: 5, mechanics: 5 }, exp: 180 },
                    { name: 'ผู้เชี่ยวชาญฝ่ายสนับสนุนด้านเทคนิค', salary: 180, req: { logic: 10, research: 5 }, exp: 365 },
                    { name: 'ผู้ดูแลระบบ', salary: 320, req: { programming: 10, logic: 15, education: 'Bachelors' }, exp: 500 },
                    { name: 'ผู้ดูแลเครือข่าย', salary: 380, req: { programming: 15, logic: 20 }, exp: 500 },
                    { name: 'วิศวกรระบบ', salary: 650, req: { programming: 25, creativity: 10 }, exp: 730 },
                    { name: 'หัวหน้าทีมไอทีซัพพอร์ต', salary: 1200, req: { leadership: 20, programming: 25 }, exp: 730 },
                    { name: 'ผู้จัดการฝ่ายไอที', salary: 2500, req: { leadership: 30, finance: 15, education: 'Masters' }, exp: 1095 },
                    { name: 'ผู้อำนวยการฝ่ายเทคโนโลยีสารสนเทศ', salary: 5500, req: { leadership: 40, negotiation: 20 }, exp: 1095 },
                    { name: 'ประธานเจ้าหน้าที่ฝ่ายสารสนเทศ (CIO)', salary: 9000, req: { leadership: 50, finance: 30, negotiation: 30, education: 'Doctorate' } }
                ]
            },

               
    'tech': {
        name: 'พนักงานบริษัทเทคฯ',
        isComplex: true,
        entryReq: {},
        entryLevels: ['sales_rep', 'digital_marketer', 'ux_designer', 'data_scientist_entry'],
        levels: {
            'sales_rep': { name: 'ตัวแทนฝ่ายขาย', salary: 100, req: { negotiation: 5, charisma: 5 }, exp: 180, next: ['product_lead', 'marketing_manager'], description: 'นำเสนอและขายผลิตภัณฑ์ของบริษัทให้ได้ตามเป้าหมาย' },
            'digital_marketer': { name: 'นักการตลาดดิจิทัล', salary: 120, req: { marketing: 5, creativity: 5 }, exp: 180, next: ['product_lead', 'marketing_manager'], description: 'วางแผนและดำเนินแคมเปญการตลาดผ่านช่องทางออนไลน์' },
            'ux_designer': { name: 'นักออกแบบประสบการณ์ผู้ใช้', salary: 140, req: { art: 5, creativity: 5, logic: 5 }, exp: 180, next: ['product_lead'], description: 'ออกแบบแอปพลิเคชันและเว็บไซต์ให้ใช้งานง่ายและสวยงาม' },
            'data_scientist_entry': { name: 'นักวิทยาศาสตร์ข้อมูล', salary: 160, req: { programming: 5, science: 5, research: 5 }, exp: 180, next: ['product_lead'], description: 'วิเคราะห์ข้อมูลขนาดใหญ่เพื่อค้นหาแนวโน้มทางธุรกิจ' },
            'product_lead': { name: 'หัวหน้าทีมผลิตภัณฑ์', salary: 300, req: { leadership: 10, logic: 10 }, exp: 250, next: ['head_of_product'], description: 'บริหารทีมขนาดเล็กเพื่อพัฒนาและปรับปรุงฟีเจอร์ของผลิตภัณฑ์' },
            'marketing_manager': { name: 'ผู้จัดการฝ่ายการตลาด', salary: 280, req: { marketing: 15, leadership: 10 }, exp: 250, next: ['marketing_director'], description: 'ควบคุมกลยุทธ์และบริหารทีมการตลาดให้บรรลุเป้าหมาย' },
            'marketing_director': { name: 'ผู้อำนวยการฝ่ายการตลาด', salary: 600, req: { marketing: 25, leadership: 20 }, exp: 365, next: ['cmo', 'cfo', 'cto', 'coo'], description: 'กำหนดทิศทางและกลยุทธ์การตลาดทั้งหมดขององค์กร' },
            'head_of_product': { name: 'หัวหน้าฝ่ายผลิตภัณฑ์', salary: 650, req: { leadership: 25, logic: 20 }, exp: 365, next: ['cmo', 'cfo', 'cto', 'coo'], description: 'กำหนดวิสัยทัศน์และดูแลภาพรวมการพัฒนาผลิตภัณฑ์ทั้งหมด' },
            'cmo': { name: 'ประธานเจ้าหน้าที่ฝ่ายการตลาด', salary: 1500, req: { marketing: 40, leadership: 30, education: 'Masters' }, exp: 500, next: ['ceo'], description: 'บริหารภาพลักษณ์ แบรนด์ และการเข้าถึงตลาดในระดับบริหารสูงสุด' },
            'cfo': { name: 'ประธานเจ้าหน้าที่ฝ่ายการเงิน', salary: 1600, req: { finance: 40, leadership: 30, education: 'Masters' }, exp: 500, next: ['ceo'], description: 'บริหารการเงิน การลงทุน และวางแผนสภาพคล่องทั้งหมดของบริษัท' },
            'cto': { name: 'ประธานเจ้าหน้าที่ฝ่ายเทคโนโลยี', salary: 1700, req: { programming: 40, leadership: 30, education: 'Masters' }, exp: 500, next: ['ceo'], description: 'กำหนดทิศทางและนวัตกรรมทางเทคโนโลยีทั้งหมดขององค์กร' },
            'coo': { name: 'ประธานเจ้าหน้าที่ฝ่ายปฏิบัติการ', salary: 1650, req: { logic: 40, leadership: 30, education: 'Masters' }, exp: 500, next: ['ceo'], description: 'ดูแลการดำเนินงานประจำวันทั้งหมดของบริษัทให้มีประสิทธิภาพ' },
            'ceo': { name: 'ประธานเจ้าหน้าที่บริหาร', salary: 5000, req: { leadership: 50, finance: 30, negotiation: 30, education: 'Doctorate' }, exp: 730, next: [], description: 'ผู้นำสูงสุด ตัดสินใจในเรื่องสำคัญและกำหนดทิศทางอนาคตของบริษัท' }
        }
    },
    'marketing': {
        name: 'นักการตลาด',
        entryReq: {},
        levels: [
            { name: 'ผู้ช่วยฝ่ายการตลาด', salary: 80, req: {}, exp: 180 },
            { name: 'เจ้าหน้าที่การตลาด', salary: 130, req: { marketing: 5, writing: 5 }, exp: 365 },
            { name: 'เจ้าหน้าที่การตลาดอาวุโส', salary: 220, req: { marketing: 10, creativity: 8 }, exp: 365 },
            { name: 'ผู้เชี่ยวชาญด้าน SEO/SEM', salary: 350, req: { marketing: 15, research: 10, logic: 10, education: 'Bachelors' }, exp: 500 },
            { name: 'ผู้จัดการฝ่ายการตลาด', salary: 600, req: { marketing: 25, leadership: 10, finance: 5 }, exp: 730 },
            { name: 'หัวหน้าฝ่ายการตลาด', salary: 1200, req: { marketing: 35, leadership: 20, negotiation: 15, education: 'Masters' }, exp: 730 },
            { name: 'ผู้อำนวยการฝ่ายการตลาด', salary: 2500, req: { marketing: 40, leadership: 30, finance: 20 }, exp: 1095 },
            { name: 'ประธานเจ้าหน้าที่บริหารฝ่ายการตลาด', salary: 4500, req: { marketing: 50, leadership: 45, negotiation: 30, education: 'Doctorate' } }
        ]
    },

    'real_estate_career': {
            name: 'นายหน้าอสังหาริมทรัพย์',
            entryReq: {}, // ไม่ต้องการวุฒิการศึกษาในการเริ่มต้น
            levels: [
                { name: 'นายหน้าอสังหาริมทรัพย์', salary: 60, req: { negotiation: 5, charisma: 5 }, exp: 180 },
                { name: 'นายหน้าอาวุโส', salary: 150, req: { negotiation: 15, charisma: 10 }, exp: 365 },
                { name: 'หัวหน้าทีมนายหน้า', salary: 350, req: { leadership: 10, negotiation: 20 }, exp: 500 },
                { name: 'ผู้จัดการฝ่ายขาย', salary: 700, req: { leadership: 20, marketing: 15, education: 'Bachelors' }, exp: 730 },
                { name: 'ผู้จัดการสาขา', salary: 1500, req: { leadership: 30, finance: 20 }, exp: 1095 },
                { name: 'ผู้อำนวยการอสังหาริมทรัพย์', salary: 4500, req: { leadership: 40, finance: 30, negotiation: 30, education: 'Masters' } }
            ]
        },
    
    //... (โค้ดส่วนอื่น)

    'politician': {
        name: 'นักการเมือง',
        isComplex: true,
        entryReq: {},
        entryLevels: ['social_activist'],
        levels: {
            'social_activist': { name: 'นักกิจกรรมทางสังคม', salary: 50, req: { charisma: 5 }, exp: 180, next: ['mp_assistant'] },
            'mp_assistant': { name: 'ผู้ช่วย สส.', salary: 100, req: { charisma: 10, research: 5 }, exp: 365, next: ['party_member'] },
            'party_member': { name: 'สมาชิกพรรคการเมือง', salary: 120, req: { charisma: 15, negotiation: 5 }, exp: 365, next: ['mp'] },
            'mp': {
                name: 'สมาชิกสภาผู้แทนราษฎร',
                salary: 8000,
                // --- แก้ไข: ลบเงื่อนไข duty ออกจากตำแหน่งนี้ ---
                req: { 
                    leadership: 25, 
                    negotiation: 20, 
                    finance: 35,
                    charisma: 40,
                    education: 'Bachelors', 
                    cash: 2000000
                },
                exp: 730,
                next: ['deputy_minister', 'deputy_speaker'],
            },
            'deputy_speaker': { 
                name: 'รองประธานสภาผู้แทนราษฎร', 
                salary: 35000, 
                // --- แก้ไข: เพิ่มเงื่อนไข duty ที่นี่ ---
                req: { 
                    leadership: 35, 
                    negotiation: 30,
                    duty: { id: 'propose_law', count: 2 } 
                }, 
                exp: 1095, 
                next: ['speaker'] 
            },
            'speaker': { name: 'ประธานสภาผู้แทนราษฎร', salary: 40000, req: { leadership: 45, negotiation: 40 }, next: [] },
            'deputy_minister': {
                name: 'รัฐมนตรีช่วยว่าการกระทรวง',
                salary: 28000,
                // --- แก้ไข: เพิ่มเงื่อนไข duty ที่นี่ ---
                req: { 
                    leadership: 35, 
                    finance: 25, 
                    education: 'Masters',
                    duty: { id: 'propose_law', count: 2 }
                },
                exp: 1095,
                next: ['minister']
            },
            'minister': {
                name: 'รัฐมนตรีว่าการกระทรวง',
                salary: 35000 ,
                // --- แก้ไข: ลบเงื่อนไข duty ออกจากตำแหน่งนี้ ---
                req: { 
                    leadership: 40, 
                    finance: 35
                },
                exp: 1095,
                next: ['deputy_pm'],
            },
            'deputy_pm': { 
                name: 'รองนายกรัฐมนตรี', 
                salary: 35000, 
                // --- แก้ไข: เพิ่มเงื่อนไข duty ที่นี่ ---
                req: { 
                    leadership: 45, 
                    negotiation: 40, 
                    education: 'Doctorate',
                    duty: { id: 'economic_stimulus', count: 1 }
                }, 
                exp: 1460, 
                next: ['prime_minister'] 
            },
            'prime_minister': { name: 'นายกรัฐมนตรี', salary: 50000, req: { leadership: 50, negotiation: 50, charisma: 50 },exp: 1460,  next: [] }
        }
    },

//... (โค้ดส่วนอื่น)
     'police': {
        name: 'ตำรวจ',
        entryReq: {},
        levels: [
            { name: 'สิบตำรวจตรี', salary: 80, req: { logic: 5 }, exp: 180 },
            { name: 'สิบตำรวจโท', salary: 100, req: { logic: 8 }, exp: 200 },
            { name: 'สิบตำรวจเอก', salary: 120, req: { logic: 12 }, exp: 250 },
            { name: 'จ่าสิบตำรวจ', salary: 160, req: { leadership: 5 }, exp: 300 },
            { name: 'ดาบตำรวจ', salary: 190, req: { leadership: 8 }, exp: 365 },
            { name: 'ร้อยตำรวจตรี', salary: 250, req: { education: 'Bachelors', leadership: 10, logic: 15 }, exp: 365 },
            { name: 'ร้อยตำรวจโท', salary: 320, req: { leadership: 15 }, exp: 400 },
            { name: 'ร้อยตำรวจเอก', salary: 450, req: { leadership: 20, negotiation: 5 }, exp: 500 },
            { name: 'พันตำรวจตรี', salary: 800, req: { leadership: 25, negotiation: 10 }, exp: 500 },
            { name: 'พันตำรวจโท', salary: 1100, req: { leadership: 30, negotiation: 15 }, exp: 600 },
            { name: 'พันตำรวจเอก', salary: 1500, req: { leadership: 35, negotiation: 20 }, exp: 730 },
            { name: 'พันตำรวจเอก (พิเศษ)', salary: 2200, req: { education: 'Masters', leadership: 40, finance: 10 }, exp: 730 },
            { name: 'พลตำรวจตรี', salary: 3500, req: { leadership: 45, negotiation: 25 }, exp: 800 },
            { name: 'พลตำรวจโท', salary: 5000, req: { leadership: 50, negotiation: 30 }, exp: 900 },
            { name: 'พลตำรวจเอก', salary: 7500, req: { education: 'Doctorate', leadership: 50, negotiation: 35 }, exp: 1000 },
            { name: 'รองผู้บัญชาการตำรวจแห่งชาติ', salary: 10000, req: { leadership: 50, negotiation: 45 } , exp: 1200 },
            { name: 'ผู้บัญชาการตำรวจแห่งชาติ', salary: 18000, req: { leadership: 50, negotiation: 50, charisma: 40 } }
        ]
    },
    'pilot': {
        name: 'นักบิน',
        entryReq: {},
        levels: [
            { name: 'นักเรียนการบิน', salary: 0, req: { mechanics: 5, logic: 5 }, exp: 1000 },
            { name: 'นักบินฝึกหัด', salary: 500, req: { mechanics: 10, logic: 10 }, exp: 365 },
            { name: 'นักบินผู้ช่วยที่ 2', salary: 1000, req: { mechanics: 15, logic: 15, education: 'Bachelors' }, exp: 500 },
            { name: 'โคไพลอต', salary: 3000, req: { mechanics: 20, logic: 20 }, exp: 1095 },
            { name: 'กัปตัน', salary: 8000, req: { mechanics: 30, logic: 25, leadership: 10 }, exp: 1460 },
            { name: 'ครูฝึกกัปตัน', salary: 10000, req: { leadership: 20 }, exp: 1050 },
            { name: 'กัปตันตรวจสอบ', salary: 12000, req: { leadership: 30, research: 10, education: 'Masters' }, exp: 1292 },
            { name: 'กัปตันฝูงบิน', salary: 20000, req: { leadership: 40, finance: 10 }, exp: 1095 },
            { name: 'ผู้อำนวยการฝ่ายปฏิบัติการบิน', salary: 30000, req: { leadership: 50, negotiation: 20, education: 'Doctorate' } }
        ]
    },
    'chef': {
        name: 'เชฟ',
        entryReq: {},
        levels: [
            // เพิ่มตำแหน่งเริ่มต้น
            { name: 'คนล้างจาน', salary: 40, req: {} },
            { name: 'ผู้ช่วยในครัว', salary: 60, req: { cooking: 5 }, exp: 90 },
            { name: 'ผู้ช่วยเชฟ', salary: 100, req: { cooking: 10 }, exp: 180 },
            { name: 'เชฟประจำตำแหน่ง', salary: 180, req: { cooking: 20, creativity: 5 }, exp: 365 },
            { name: 'รองหัวหน้าเชฟ', salary: 350, req: { cooking: 30, leadership: 10, creativity: 10 }, exp: 500 },
            { name: 'หัวหน้าเชฟ', salary: 600, req: { cooking: 40, leadership: 20, finance: 10, education: 'Bachelors' }, exp: 730 },
            // เพิ่มตำแหน่งระดับสูง
            { name: 'เชฟใหญ่', salary: 1200, req: { leadership: 35, finance: 25, negotiation: 15, education: 'Masters' }, exp: 1095 },
            { name: 'เชฟผู้มีชื่อเสียง', salary: 3000, req: { leadership: 45, marketing: 30, charisma: 30, education: 'Doctorate' } }
        ]
    },

     'artist': {
        name: 'ศิลปิน',
        entryReq: {},
        levels: [
            { name: 'ผู้ช่วยศิลปิน', salary: 50, req: { art: 5 }, exp: 180 },
            { name: 'ศิลปินหน้าใหม่', salary: 120, req: { art: 15, marketing: 5 }, exp: 365 },
            { name: 'ศิลปินผู้มีชื่อเสียง', salary: 500, req: { art: 30, charisma: 15, negotiation: 10 }, exp: 730 },
            { name: 'ศิลปินชั้นครู', salary: 1500, req: { art: 45, leadership: 20, education: 'Masters' } }
        ]
    },

        //... (โค้ดส่วนอื่น)

    'scientist_academic': {
        name: 'นักวิทยาศาสตร์/นักวิชาการ',
        isComplex: false, 
        entryReq: { education: 'Bachelors' },
        levels: [
            { 
                name: 'นักวิทยาศาสตร์ปฏิบัติการ', salary: 250,
                req: { science: 15, logic: 15, education: 'Masters' }, 
                exp: 365 
            },
            { 
                name: 'นักวิทยาศาสตร์ทรงคุณวุฒิ', 
                salary: 600, 
                req: { science: 30, research: 25 }, 
                exp: 730 
            },
            { 
                name: 'นักวิจัยหลังปริญญาเอก', 
                salary: 800, 
                req: { education: 'Doctorate', research: 30 }, 
                exp: 500 
            },
            { 
                name: 'อาจารย์คณะวิทยาศาสตร์', 
                salary: 1000, 
                req: { charisma: 10 }, 
                exp: 500 
            },
            { 
                name: 'ผู้ช่วยศาสตราจารย์', 
                salary: 1500, 
                // --- ส่วนที่แก้ไข ---
                req: { 
                    research: 40,
                    duty: { id: 'research_duty', count: 5 } // <-- ย้าย duty มาไว้ในนี้
                },
                // --- สิ้นสุดส่วนที่แก้ไข ---
                exp: 730 
            },
            { 
                name: 'รองศาสตราจารย์', 
                salary: 2500, 
                req: { 
                    research: 50, // เงื่อนไขเดิมยังคงอยู่
                    duty: { id: 'advising_points', count: 30 } // << เพิ่มเงื่อนไขใหม่: ต้องมีคะแนนที่ปรึกษา 30 คะแนน
                }, 
                exp: 1095  
            },
            { 
                name: 'ศาสตราจารย์', 
                salary: 4000, 
                req: { 
                    research: 80, // เพิ่มทักษะวิจัยที่ต้องการ
                    duty: { id: 'advising_points', count: 100 } // << เปลี่ยนเป็นใช้คะแนนที่ปรึกษา 100 คะแนน
                }, 
                exp: 1460 
            },
            { 
                name: 'รองคณบดี', 
                salary: 5000, 
                req: { leadership: 35 }, 
                exp: 730 
            },
            { 
                name: 'คณบดี', 
                salary: 7000, 
                req: { leadership: 40, finance: 20 }, 
                exp: 1095 
            },
            { 
                name: 'รองอธิการบดี', 
                salary: 8000, 
                req: { leadership: 45, negotiation: 30 }, 
                exp: 1460 
            },
            { 
                name: 'อธิการบดี', 
                salary: 15000, 
                req: { leadership: 50, finance: 35, negotiation: 40 }, 
                exp: 1460
            },
            { 
                name: 'อธิบดี', 
                salary: 20000, 
                req: { leadership: 40, negotiation: 35 }, 
                exp: 1095 
            },
            { 
                name: 'ปลัดกระทรวง', 
                salary: 30000, 
                req: { leadership: 50, negotiation: 50, charisma: 40 } 
            }
        ]
    },

//... (โค้ดส่วนอื่น)
    'teacher': {
        name: 'ครู/อาจารย์',
        entryReq: { education: 'Bachelors' },
        levels: [
            { name: 'ครูผู้ช่วย', salary: 100, req: { charisma: 5, research: 5 }, exp: 365 },
            { name: 'ครู', salary: 180, req: { charisma: 10, research: 10 }, exp: 730 },
            { name: 'ครูชำนาญการ', salary: 300, req: { charisma: 15, research: 15, leadership: 5 }, exp: 1095 },
            { name: 'ครูชำนาญการพิเศษ', salary: 500, req: { charisma: 20, research: 20, leadership: 10, education: 'Masters' }, exp: 1095 },
            { name: 'ครูเชี่ยวชาญ', salary: 900, req: { charisma: 25, research: 30, leadership: 20 }, exp: 1460 },
            { name: 'ครูเชี่ยวชาญพิเศษ', salary: 1500, req: { charisma: 30, research: 40, leadership: 30, education: 'Doctorate' } }
        ]
    },
    'finance_career': {
    name: 'สายงานการเงิน',
    entryReq: { education: 'Bachelors' }, // ต้องการวุฒิ ป.ตรี ในการเข้าทำงาน
    levels: [
        { name: 'เจ้าหน้าที่การเงิน', salary: 200, req: { finance: 5, logic: 5 }, exp: 180 },
        { name: 'นักวิเคราะห์การเงิน', salary: 350, req: { finance: 10, research: 10 }, exp: 365 },
        { name: 'นักวิเคราะห์สินเชื่อ', salary: 400, req: { finance: 15, research: 15 }, exp: 365 },
        { name: 'เจ้าหน้าที่อาวุโส', salary: 600, req: { finance: 20, leadership: 5 }, exp: 500 },
        { name: 'ผู้ช่วยผู้จัดการ', salary: 900, req: { finance: 25, leadership: 15 }, exp: 730 },
        { name: 'ผู้จัดการกองทุน', salary: 1500, req: { finance: 35, negotiation: 15, education: 'Masters' }, exp: 730 },
        { name: 'วาณิชธนากร', salary: 2500, req: { finance: 40, negotiation: 30 }, exp: 1095 },
        { name: 'ผู้อำนวยการฝ่ายวิเคราะห์หลักทรัพย์', salary: 4000, req: { finance: 45, leadership: 30 }, exp: 1095 },
        { name: 'ประธานเจ้าหน้าที่บริหารฝ่ายการเงิน (CFO)', salary: 7000, req: { finance: 50, leadership: 40, education: 'Doctorate' }, exp: 1460 },
        { name: 'ประธานเจ้าหน้าที่บริหาร (CEO)', salary: 12000, req: { leadership: 50, negotiation: 40, charisma: 30 } }
    ]
    },
    'business_consultant': {
    name: 'ที่ปรึกษาธุรกิจ',
    entryReq: { education: 'Bachelors' }, // ต้องการวุฒิ ป.ตรี ในการเข้าทำงาน
    levels: [
        { name: 'ที่ปรึกษาสมทบ', salary: 300, req: { research: 10, logic: 10 }, exp: 365 },
        { name: 'ที่ปรึกษา', salary: 550, req: { research: 20, negotiation: 10 }, exp: 500 },
        { name: 'ที่ปรึกษาอาวุโส', salary: 1000, req: { leadership: 15, negotiation: 20, education: 'Masters' }, exp: 730 },
        { name: 'หัวหน้าโครงการ', salary: 1800, req: { leadership: 25, finance: 10 }, exp: 730 },
        { name: 'ผู้จัดการโครงการ', salary: 3000, req: { leadership: 35, finance: 25, negotiation: 25 }, exp: 1095 },
        { name: 'ผู้อำนวยการโครงการ', salary: 6000, req: { leadership: 45, finance: 35, negotiation: 35, education: 'Doctorate' } }
    ]
    },

    'data_science_career': {
    name: 'นักวิทยาศาสตร์ข้อมูล',
    entryReq: { education: 'Bachelors' }, // ต้องการวุฒิ ป.ตรี ในการเข้าทำงาน
    levels: [
        { name: 'นักวิเคราะห์ข้อมูล', salary: 280, req: { logic: 10, research: 10 }, exp: 365 },
        { name: 'นักวิทยาศาสตร์ข้อมูล', salary: 500, req: { programming: 15, science: 15, education: 'Masters' }, exp: 500 },
        { name: 'นักวิทยาศาสตร์ข้อมูลอาวุโส', salary: 950, req: { programming: 25, research: 25 }, exp: 730 },
        { name: 'ผู้จัดการฝ่ายวิทยาศาสตร์ข้อมูล', salary: 2200, req: { leadership: 20, programming: 30 }, exp: 1095 },
        { name: 'ประธานเจ้าหน้าที่ฝ่ายข้อมูล (CDO)', salary: 6500, req: { leadership: 40, negotiation: 30, finance: 25, education: 'Doctorate' } }
    ]
},
    // ใน const CAREERS เพิ่ม object ใหม่นี้เข้าไป
        
    // ใน const CAREERS เพิ่ม object ใหม่นี้เข้าไป
            'lawyer': {
        name: 'นักกฎหมาย',
        entryReq: { education: 'Bachelors' },
        levels: [
            { name: 'นิติกร', salary: 150, req: { negotiation: 5, research: 5 }, exp: 365 },
            { name: 'ที่ปรึกษากฎหมายประจำองค์กร', salary: 350, req: { negotiation: 15, research: 15 }, exp: 730 },
            { name: 'ที่ปรึกษากฎหมายอาวุโส', salary: 700, req: { negotiation: 25, research: 25, leadership: 5 }, exp: 730 },
            { name: 'ผู้จัดการฝ่ายกฎหมาย', salary: 1500, req: { negotiation: 35, leadership: 15, education: 'Masters' }, exp: 1095 },
            { name: 'ผู้อำนวยการฝ่ายกฎหมาย', salary: 3000, req: { negotiation: 50, leadership: 30, finance: 10, education: 'Doctorate' } }
        ]
    },
    'doctor': {
        name: 'แพทย์',
        entryReq: { education: 'Bachelors' }, // ต้องการวุฒิ ป.ตรี ใบใดก็ได้เพื่อสมัคร
        levels: [
            // ตำแหน่งนักศึกษาแพทย์จะไม่มีเงินเดือน แต่จะนับเป็นประสบการณ์เพื่อเลื่อนขั้น
            { name: 'นักศึกษาแพทย์', salary: 0, req: {}, exp: 1095 }, // เรียน 3 ปี (ในเกม)
            { name: 'แพทย์ใช้ทุน', salary: 150, req: { science: 10 }, exp: 365 },
            { name: 'แพทย์ประจำบ้าน', salary: 400, req: { science: 20, research: 5 }, exp: 730 },
            { name: 'แพทย์เฉพาะทาง', salary: 600, req: { science: 35, research: 15 }, exp: 1095 },
            { name: 'อาจารย์แพทย์', salary: 1200, req: { science: 50, research: 30, leadership: 20, education: 'Doctorate' } } // <-- แก้ไข 'Masters' เป็น 'Doctorate'
        ]
    },

        'judicial_officer': {
    name: 'ข้าราชการตุลาการ',
    entryReq: { education: 'Bachelors' }, // ต้องการวุฒิ ป.ตรี นิติศาสตร์
    levels: [
        { name: 'ผู้ช่วยผู้พิพากษา', salary: 400, req: { research: 20, logic: 20 }, exp: 730 },
        { name: 'ผู้พิพากษาประจำศาล', salary: 600, req: { research: 25, logic: 25 }, exp: 730 },
        { name: 'ผู้พิพากษา', salary: 800, req: { research: 30, logic: 30 }, exp: 1095 },
        { name: 'ผู้พิพากษาหัวหน้าคณะในศาลชั้นต้น', salary: 1200, req: { leadership: 10 }, exp: 1095 },
        { name: 'ผู้พิพากษาหัวหน้าศาล', salary: 1800, req: { leadership: 20, education: 'Masters' }, exp: 1095 },
        { name: 'รองอธิบดีผู้พิพากษาศาลชั้นต้น', salary: 2500, req: { leadership: 25 }, exp: 1095 },
        { name: 'อธิบดีผู้พิพากษาภาค', salary: 3500, req: { leadership: 30 }, exp: 1095 },
        { name: 'ผู้พิพากษาศาลอุทธรณ์', salary: 4500, req: { research: 40, logic: 40 }, exp: 1460 },
        { name: 'ผู้พิพากษาหัวหน้าคณะในศาลอุทธรณ์', salary: 5500, req: { leadership: 35 }, exp: 1460 },
        { name: 'รองประธานศาลอุทธรณ์', salary: 6500, req: { leadership: 40, education: 'Doctorate' }, exp: 1460 },
        { name: 'ประธานศาลอุทธรณ์', salary: 8000, req: { leadership: 45 }, exp: 1460 },
        { name: 'ผู้พิพากษาศาลฎีกา', salary: 10000, req: { research: 50, logic: 50 }, exp: 1825 },
        { name: 'ผู้พิพากษาหัวหน้าคณะในศาลฎีกา', salary: 12000, req: { leadership: 50 }, exp: 1825 },
        { name: 'รองประธานศาลฎีกา', salary: 15000, req: { negotiation: 40 }, exp: 1825 },
        { name: 'ประธานศาลฎีกา', salary: 20000, req: { negotiation: 50 }, exp: 1825 },
        // ตำแหน่งสุดท้ายสำหรับรับบำนาญ
        //{ name: 'ผู้พิพากษาอาวุโส', salary: 12000, req: {}, isPensionable: true }
    ]
        },
        'senator': {
                name: 'สมาชิกวุฒิสภา',
                entryReq: {}, // เงื่อนไขพิเศษจะถูกจัดการใน main.js
                levels: [
                    { name: 'ผู้ช่วยวุฒิสมาชิก', salary: 1500, req: { leadership: 40, research: 40, writing: 40 }, exp: 730 },
                    { name: 'แคนดิเดตสมาชิกวุฒิสมาชิก', salary: 0, req: { charisma: 45, negotiation: 45, cash: 5000000 }, exp: 1095 },
                    { name: 'วุฒิสมาชิก', salary: 10000, req: { leadership: 50, negotiation: 50, education: 'Masters' } }
                ]
            }
};

// gameData.js

// gameData.js

const BANK_UPGRADES = {
    'core_banking_system': {
        name: 'อัปเกรด Core Banking System',
        description: 'รากฐานของเทคโนโลยีทั้งหมด เพิ่มประสิทธิภาพโดยรวมเล็กน้อยและจำเป็นสำหรับการอัปเกรดอื่นๆ',
        cost: 500000,
        req: {},
        effects: { efficiencyBoost: 0.05 } 
    },
    'mobile_banking_app': {
        name: 'พัฒนา Mobile Banking App',
        description: 'ดึงดูดลูกค้ารายย่อย เพิ่มอัตราการเติบโตของเงินฝากอย่างมีนัยสำคัญ',
        cost: 1200000,
        req: { upgrades: ['core_banking_system'] },
        effects: { depositGrowth: 0.002 } // เพิ่มอัตราการเติบโต 0.2% ต่อวัน
    },
    'atm_network': {
        name: 'ขยายเครือข่ายตู้ ATM',
        description: 'เพิ่มความสะดวกสบายให้ลูกค้า ทำให้เงินฝากเติบโตเร็วขึ้น',
        cost: 800000,
        req: { upgrades: ['core_banking_system'] },
        effects: { depositGrowth: 0.0005 } // เพิ่มอัตราการเติบโต 0.05% ต่อวัน
    },
    'ai_credit_scoring': {
        name: 'ติดตั้ง AI ประเมินสินเชื่อ',
        description: 'วิเคราะห์ความเสี่ยงของลูกหนี้ได้แม่นยำขึ้น ลดโอกาสเกิดหนี้เสีย (NPL)',
        cost: 2500000,
        req: { upgrades: ['core_banking_system'] },
        effects: { defaultRiskModifier: 0.5 } // ลดความเสี่ยงหนี้เสียลง 50%
    },
};  

const HOSPITAL_UPGRADES = {
    'xray_machine': {
        name: 'เครื่องเอกซเรย์',
        cost: 700000,
        description: 'ช่วยในการวินิจฉัยโรคพื้นฐานได้เร็วขึ้น เพิ่มรายได้เล็กน้อย',
        effects: { revenue: 0.1 }, // ปรับลด Effect เล็กน้อยเพื่อความสมดุล
        req: {},
    },
    'emergency_trauma_center': { // << อัปเกรดใหม่
        name: 'ศูนย์อุบัติเหตุและฉุกเฉิน',
        cost: 82000000,
        description: 'สร้างห้องฉุกเฉินที่ทันสมัย เพิ่มขีดความสามารถในการรับผู้ป่วยจำนวนมาก',
        effects: { patientCapacity: 20, revenue: 0.15 },
        req: { upgradedItems: ['xray_machine'] },
    },
    'pharmacy_automation': { // << อัปเกรดใหม่
        name: 'ระบบเภสัชกรรมอัตโนมัติ',
        cost: 1000000,
        description: 'ใช้หุ่นยนต์และระบบอัตโนมัติในการจัดการคลังยา ช่วยลดต้นทุนการดำเนินงานแฝง',
        effects: { dailyCashBonus: 500 }, // เพิ่มเงินสดให้ธุรกิจทุกวัน (จำลองการลดต้นทุน)
        req: {},
    },
    'mri_scanner': {
        name: 'เครื่อง MRI',
        cost: 6000000,
        description: 'วินิจฉัยโรคซับซ้อนได้แม่นยำขึ้น เพิ่มรายได้ปานกลาง',
        effects: { revenue: 0.25, successRate: 0.005 }, // ปรับ Effect เล็กน้อย
        req: { employees: { doctor: 5 } },
    },
    'specialized_care_wing': { // << อัปเกรดใหม่
        name: 'แผนกผู้ป่วยเฉพาะทาง',
        cost: 35000000,
        description: 'เปิดแผนกรักษาโรคเฉพาะทาง เช่น หัวใจ, มะเร็ง, หรือระบบประสาท เพิ่มประสิทธิภาพแพทย์และรายได้',
        effects: { revenue: 0.2, employee_efficiency: 0.05 },
        req: { upgradedItems: ['mri_scanner'] },
    },
    'smart_surgical_room': {
        name: 'ห้องผ่าตัดอัจฉริยะ',
        cost: 50000000,
        description: 'เพิ่มอัตราความสำเร็จในการผ่าตัด ลดโอกาสเกิดข้อผิดพลาดร้ายแรง',
        effects: { successRate: 0.01, revenue: 0.3 }, // ปรับ Effect เล็กน้อย
        req: { upgradedItems: ['mri_scanner'] },
    },
    'research_lab': {
        name: 'ห้องปฏิบัติการวิจัย',
        cost: 100000000,
        description: 'ลงทุนในการวิจัยและพัฒนาทางการแพทย์ เพิ่มประสิทธิภาพของบุคลากรทั้งหมดอย่างถาวร',
        effects: { employee_efficiency: 0.1 },
        req: { upgradedItems: ['smart_surgical_room'] },
    },
    'telemedicine_platform': { // << อัปเกรดใหม่
        name: 'แพลตฟอร์มการแพทย์ทางไกล',
        cost: 20000000,
        description: 'ให้บริการปรึกษาแพทย์ออนไลน์ ขยายฐานผู้ป่วยไปยังนอกพื้นที่',
        effects: { revenue: 0.1 },
        req: { upgradedItems: ['research_lab'] },
    },
    'helipad_ambulance_fleet': { // << อัปเกรดใหม่
        name: 'ลานจอดเฮลิคอปเตอร์และหน่วยรถพยาบาล',
        cost: 10000000,
        description: 'สุดยอดการอัปเกรดด้านบริการฉุกเฉิน สามารถรับผู้ป่วยทางอากาศและภาคพื้นดินได้อย่างรวดเร็ว',
        effects: { patientCapacity: 15, revenue: 0.1 },
        req: { upgradedItems: ['emergency_trauma_center', 'smart_surgical_room'] },
    },
};

const DEPOSIT_INSURANCE_POLICIES = {
    'gov_basic': {
        id: 'gov_basic',
        name: 'กองทุนคุ้มครองเงินฝากภาครัฐ',
        provider: 'government',
        cost: 1000000, // ค่าธรรมเนียมแรกเข้า
        coveragePercent: 0.80, // คุ้มครอง 80% ของเงินฝากทั้งหมด
        premiumRate: 0.005, // 0.5% ของยอดเงินฝากทั้งหมดต่อปี
        description: 'กรมคุ้มครองเงินฝากของรัฐบาล ให้ความคุ้มครองพื้นฐานแก่ผู้ฝากเงิน'
    },
    'private_standard': {
        id: 'private_standard',
        name: 'ประกันเงินฝากเอกชน (Standard)',
        provider: 'player_insurance',
        cost: 5000000,
        coveragePercent: 0.95, // คุ้มครอง 95%
        premiumRate: 0.003, // 0.3% ต่อปี (ถูกกว่า)
        description: 'กรมธรรม์จากบริษัทประกันของคุณเอง ให้ความคุ้มครองที่ดีกว่าและเบี้ยประกันที่ถูกกว่า'
    },
    'private_premium': {
        id: 'private_premium',
        name: 'ประกันเงินฝากเอกชน (Premium)',
        provider: 'player_insurance',
        cost: 25000000,
        coveragePercent: 1.0, // คุ้มครอง 100%
        premiumRate: 0.002, // 0.2% ต่อปี (ถูกที่สุด)
        description: 'กรมธรรม์ระดับสูงสุด คุ้มครองเงินฝากทั้งหมด 100% เต็ม'
    }
};



// gameData.js -> วางไว้ใกล้ๆ กับข้อมูลอื่นๆ

// gameData.js -> วางทับ const THEME_PARK_ATTRACTIONS เดิมทั้งหมด

const THEME_PARK_ATTRACTIONS = {
    // --- เครื่องเล่นพื้นฐาน (Original) ---
    'carousel': { name: 'ม้าหมุน', buildCost: 2000000, dailyUpkeep: 5000, appeal: 10, visitorCapacity: 200, requiredAttendants: 1 },
    'ferris_wheel': { name: 'ชิงช้าสวรรค์', buildCost: 5000000, dailyUpkeep: 12000, appeal: 25, visitorCapacity: 500, requiredAttendants: 2 },
    'roller_coaster': { name: 'รถไฟเหาะ', buildCost: 30000000, dailyUpkeep: 80000, appeal: 80, visitorCapacity: 1500, requiredAttendants: 5 },
    'water_park': { name: 'สวนน้ำ', buildCost: 100000000, dailyUpkeep: 250000, appeal: 200, visitorCapacity: 4000, requiredAttendants: 10 },

    // --- เครื่องเล่นสำหรับครอบครัว (Family Rides) ---
    'teacups': { name: 'ถ้วยชาหมุน', buildCost: 1500000, dailyUpkeep: 4000, appeal: 8, visitorCapacity: 150, requiredAttendants: 1 },
    'bumper_cars': { name: 'รถบั๊ม', buildCost: 3500000, dailyUpkeep: 9000, appeal: 18, visitorCapacity: 300, requiredAttendants: 2 },
    'haunted_mansion': { name: 'บ้านผีสิง', buildCost: 12000000, dailyUpkeep: 30000, appeal: 45, visitorCapacity: 800, requiredAttendants: 4 },
    'log_flume': { name: 'ล่องแก่ง', buildCost: 18000000, dailyUpkeep: 55000, appeal: 60, visitorCapacity: 1000, requiredAttendants: 4 },
    '4d_cinema': { name: 'โรงภาพยนตร์ 4 มิติ', buildCost: 22000000, dailyUpkeep: 45000, appeal: 55, visitorCapacity: 1200, requiredAttendants: 3 },

    // --- เครื่องเล่นหวาดเสียว (Thrill Rides) ---
    'drop_tower': { name: 'ดรอปทาวเวอร์', buildCost: 15000000, dailyUpkeep: 40000, appeal: 70, visitorCapacity: 700, requiredAttendants: 3 },
    'swinging_ship': { name: 'เรือไวกิ้ง', buildCost: 8000000, dailyUpkeep: 20000, appeal: 35, visitorCapacity: 600, requiredAttendants: 2 },
    'inverted_coaster': { name: 'รถไฟเหาะตีลังกา (แบบห้อยขา)', buildCost: 65000000, dailyUpkeep: 150000, appeal: 150, visitorCapacity: 1800, requiredAttendants: 7 },
    'launch_coaster': { name: 'รถไฟเหาะความเร็วสูง', buildCost: 80000000, dailyUpkeep: 180000, appeal: 180, visitorCapacity: 1600, requiredAttendants: 8 },
    'giant_swing': { name: 'เครื่องเล่นวงสวิงยักษ์', buildCost: 25000000, dailyUpkeep: 60000, appeal: 90, visitorCapacity: 500, requiredAttendants: 4 },
    
    // --- การแสดงและขบวนพาเหรด (Shows & Parades) ---
    'stunt_show': { name: 'การแสดงสตั๊นท์โชว์', buildCost: 40000000, dailyUpkeep: 120000, appeal: 100, visitorCapacity: 3000, requiredAttendants: 15 },
    'animal_show': { name: 'การแสดงละครสัตว์', buildCost: 35000000, dailyUpkeep: 150000, appeal: 90, visitorCapacity: 2500, requiredAttendants: 12 },
    'daily_parade': { name: 'ขบวนพาเหรดประจำวัน', buildCost: 50000000, dailyUpkeep: 200000, appeal: 120, visitorCapacity: 10000, requiredAttendants: 20 },
    'fireworks_show': { name: 'การแสดงพลุปิดท้าย', buildCost: 20000000, dailyUpkeep: 300000, appeal: 150, visitorCapacity: 15000, requiredAttendants: 8 },

    // --- เครื่องเล่นระดับเรือธง (Flagship Attractions) ---
    'giga_coaster': { name: 'กิก้าโคสเตอร์ (รถไฟเหาะยักษ์)', buildCost: 250000000, dailyUpkeep: 400000, appeal: 350, visitorCapacity: 2500, requiredAttendants: 15 },
    'themed_dark_ride': { name: 'เครื่องเล่นท่องโลกจินตนาการ', buildCost: 180000000, dailyUpkeep: 220000, appeal: 280, visitorCapacity: 3500, requiredAttendants: 10 },
    'safari_adventure': { name: 'ผจญภัยในแดนซาฟารี', buildCost: 220000000, dailyUpkeep: 500000, appeal: 320, visitorCapacity: 5000, requiredAttendants: 25 },
    'vr_simulator': { name: 'เครื่องเล่น VR จำลองสถานการณ์', buildCost: 90000000, dailyUpkeep: 160000, appeal: 190, visitorCapacity: 800, requiredAttendants: 6 },
    'island_adventure_ride': { name: 'ล่องเรือผจญภัยเกาะไดโนเสาร์', buildCost: 200000000, dailyUpkeep: 350000, appeal: 300, visitorCapacity: 4000, requiredAttendants: 18 },
    'mountain_expedition_coaster': { name: 'รถไฟเหาะตะลุยเหมือง', buildCost: 160000000, dailyUpkeep: 280000, appeal: 260, visitorCapacity: 2200, requiredAttendants: 12 },
};

// gameData.js -> วางทับ const THEME_PARK_EXPANSIONS เดิมทั้งหมด

const THEME_PARK_EXPANSIONS = {
    // --- โซนร้านอาหารและร้านค้า (F&B and Retail) ---
    'food_stalls': {
        name: 'โซนร้านอาหารและของที่ระลึก',
        cost: 10000000,
        revenueBoost: 0.15, // เพิ่มรายได้รวม 15%
        description: 'เพิ่มรายได้จากการขายอาหาร, เครื่องดื่ม, และสินค้าที่ระลึก'
    },
    'themed_restaurant': {
        name: 'ภัตตาคารตามธีม',
        cost: 45000000,
        revenueBoost: 0.25,
        description: 'สร้างประสบการณ์การทานอาหารที่ไม่เหมือนใคร ดึงดูดลูกค้าที่ใช้จ่ายสูง'
    },
    'food_court': {
        name: 'ศูนย์อาหารขนาดใหญ่',
        cost: 25000000,
        revenueBoost: 0.20,
        description: 'รองรับผู้เข้าชมจำนวนมากด้วยร้านอาหารหลากหลายประเภท'
    },

    // --- โซนการแสดงและความบันเทิง (Shows & Entertainment) ---
    'live_music_stage': {
        name: 'เวทีแสดงดนตรีสด',
        cost: 30000000,
        revenueBoost: 0.10, // เพิ่มรายได้ทางอ้อมจากการดึงคนให้อยู่ในสวนสนุกนานขึ้น
        description: 'จัดการแสดงดนตรีและอีเวนต์พิเศษ เพิ่มความบันเทิงและดึงดูดผู้เข้าชม'
    },
    'character_meet_greet': {
        name: 'โซนถ่ายรูปกับมาสคอต',
        cost: 15000000,
        revenueBoost: 0.12,
        description: 'สร้างจุดถ่ายรูปและพบปะกับตัวละครมาสคอตของสวนสนุก'
    },
    'arcade_center': {
        name: 'ศูนย์เกมอาเขต',
        cost: 20000000,
        revenueBoost: 0.18,
        description: 'สร้างรายได้เพิ่มเติมจากตู้เกมและกิจกรรมต่างๆ'
    },

    // --- บริการระดับพรีเมียมและสิ่งอำนวยความสะดวก (Premium & Facilities) ---
    'hotel_resort': {
        name: 'โรงแรมและรีสอร์ทในสวนสนุก',
        cost: 150000000,
        revenueBoost: 0.40,
        description: 'สร้างที่พักสำหรับนักท่องเที่ยว ทำให้พวกเขาใช้เวลาและเงินในสวนสนุกมากขึ้น'
    },
    'express_pass_system': {
        name: 'ระบบบัตรด่วน (Express Pass)',
        cost: 50000000,
        revenueBoost: 0.30,
        description: 'สร้างรายได้เพิ่มเติมจากการขายบัตรลัดคิวสำหรับเครื่องเล่นยอดนิยม'
    },
    'premium_lounge': {
        name: 'เลานจ์พิเศษสำหรับสมาชิก VIP',
        cost: 35000000,
        revenueBoost: 0.10,
        description: 'ให้บริการพื้นที่พักผ่อนและอาหารว่างสุดพิเศษสำหรับลูกค้าระดับพรีเมียม'
    },
    'shuttle_bus_service': {
        name: 'บริการรถรับ-ส่งภายในสวนสนุก',
        cost: 18000000,
        revenueBoost: 0.05, // เพิ่มความสะดวกสบาย ส่งผลต่อรายได้เล็กน้อย
        description: 'อำนวยความสะดวกให้ผู้เข้าชมเดินทางระหว่างโซนต่างๆ ได้ง่ายขึ้น'
    },
    'water_attraction_upgrade': {
        name: 'อัปเกรดโซนน้ำและสไลเดอร์',
        cost: 75000000,
        revenueBoost: 0.22,
        description: 'เพิ่มสไลเดอร์และเครื่องเล่นใหม่ๆ ในโซนสวนน้ำ'
    }
};

// gameData.js -> วางไว้ใกล้ๆ กับข้อมูลอื่นๆ

const STADIUM_UPGRADES = [
    { level: 1, name: 'สนามซ้อมพื้นฐาน', cost: 100000000, capacity: 5000, upkeep: 100000, requiredDivision: 3 },
    { level: 2, name: 'สนามแข่งลีกรอง', cost: 500000000, capacity: 20000, upkeep: 500000, requiredDivision: 2 },
    { level: 3, name: 'สเตเดียมระดับชาติ', cost: 2500000000, capacity: 60000, upkeep: 2000000, requiredDivision: 1 },
    // --- [!! ส่วนที่เพิ่มใหม่ !!] ---
    { level: 4, name: 'สนามกีฬานานาชาติ', cost: 8000000000, capacity: 95000, upkeep: 5000000, requiredDivision: 1 },
    { level: 5, name: 'โกลบอลซูเปอร์ดอม', cost: 20000000000, capacity: 150000, upkeep: 12000000, requiredDivision: 1 }

];

// gameData.js -> วางทับ const PLAYER_NAMES เดิมทั้งหมด

const PLAYER_NAMES = [
    // Original Names
    "สมชาย", "ประเสริฐ", "มานะ", "ธีรศิลป์", "ชนาธิป", "กวินทร์", "ธีราทร", "ศุภชัย", 
    "สารัช", "อดิศักดิ์", "ปกเกล้า", "ธนบูรณ์",

    // Added Names (100+)
    "พิธิวัต", "บดินทร์", "ศุภณัฏฐ์", "เอกนิษฐ์", "สุภโชค", "พีรดนย์", "วีระเทพ", "กฤษดา",
    "พรรษา", "นฤบดินทร์", "ศศลักษณ์", "ปฐมพล", "วรชิต", "เจริญศักดิ์", "ศุภนันท์",
    "ฉัตรชัย", "ศิวรักษ์", "ทริสตอง", "ชินภัทร", "อานนท์", "จักรกฤษ", "ธิติพันธ์",
    "สุมัญญา", "สรรวัชญ์", "ฐิติพันธ์", "บดินทร์", "กรวิชญ์", "มงคล", "นูรูล",
    "เจนรบ", "สิโรจน์", "ชนานันท์", "วัฒนา", "ชาริล", "เกริกฤทธิ์", "ประกิต",
    "อดุล", "สุเชาว์", "จักรพันธ์", "อนาวิน", "อาทิตย์", "สุรีย์", "สุรัตน์",
    "ดัสกร", "พิภพ", "ณัฐพร", "รังสรรค์", "สุทธินันท์", "สินทวีชัย", "นิเวส",
    "ชลทิตย์", "ภานุพงศ์", "สุรชาติ", "ไพฑูรย์", "ณรงค์ชัย", "เทิดศักดิ์", "พิชิตพงษ์",
    "สุธี", "ศรายุทธ", "กิตติศักดิ์", "วิทยา", "ธวัชชัย", "เศกสรรค์", "โชคทวี",
    "ดุสิต", "เกียรติศักดิ์", "ซิโก้", "ธชตวัน", "วรวุธ", "สุรชัย", "นที",
    "ปิยะพงษ์", "เฉลิมวุฒิ", "ประทีป", "วิฑูรย์", "สราวุธ", "อภิชาติ", "พงศกร",
    "จักรพงษ์", "วรเวศ", "คณิน", "ชัยวัฒน์", "ทศวรรษ", "อัครวินท์", "อิทธิพล",
    "พีรพัฒน์", "นพพล", "อุกฤษณ์", "ประวีณวัช", "กรพรหม", "สุรเชษฐ์", "ธนาสิทธิ์",
    "ชัยณรงค์", "อนุวัติ", "ภูริทัต", "มิก้า", "มานูเอล", "เควิน", "ฟิลิป", "เอเลียส"
];

// gameData.js -> วางไว้ใกล้ๆ กับข้อมูลอื่นๆ

const CLOUD_SERVICES = {
    'shared_hosting': {
        name: 'Shared Hosting',
        monthlyRevenuePerRack: 5000,
        powerConsumptionPerRack: 10 // หน่วยพลังงาน
    },
    'vps': {
        name: 'Virtual Private Server (VPS)',
        monthlyRevenuePerRack: 12000,
        powerConsumptionPerRack: 15
    },
    'dedicated_server': {
        name: 'Dedicated Server',
        monthlyRevenuePerRack: 30000,
        powerConsumptionPerRack: 25
    },
    'enterprise_cloud': {
        name: 'Enterprise Cloud Solution',
        monthlyRevenuePerRack: 80000,
        powerConsumptionPerRack: 40
    }
};
// gameData.js -> วางไว้ใกล้ๆ กับข้อมูลอื่นๆ

const LOGISTICS_VEHICLES = {
    'pickup_truck': { name: 'รถกระบะ', cost: 40000, capacity: 1, upkeep: 100 },
    'box_truck': { name: 'รถบรรทุก 6 ล้อ', cost: 150000, capacity: 5, upkeep: 400 },
    'semi_truck': { name: 'รถบรรทุกหัวลาก', cost: 500000, capacity: 20, upkeep: 1200 }
};

const LOGISTICS_HUBS = [
    { level: 1, name: 'โกดังขนาดเล็ก', cost: 500000, capacity: 50 },
    { level: 2, name: 'ศูนย์กระจายสินค้าขนาดกลาง', cost: 2000000, capacity: 200 },
    { level: 3, name: 'ศูนย์กระจายสินค้าขนาดใหญ่', cost: 8000000, capacity: 1000 }
];
// gameData.js

// gameData.js -> ADD this new constant

const SPORTS_LEAGUES = {
    3: { name: 'ลีก ดิวิชั่น 3', prizeMoney: 50000000, tvRevenue: 10000000, promotionSpots: 2, relegationSpots: 0 },
    2: { name: 'ลีก ดิวิชั่น 2', prizeMoney: 200000000, tvRevenue: 50000000, promotionSpots: 2, relegationSpots: 2 },
    1: { name: 'ลีกสูงสุด', prizeMoney: 1000000000, tvRevenue: 300000000, promotionSpots: 0, relegationSpots: 2 }
};

const FILM_PROJECTS = {
    'indie_drama': {
        name: 'ภาพยนตร์ดราม่าอินดี้',
        productionCost: 5000000,
        productionTime: 8000, // ค่าพลังงานที่ต้องใช้
        boxOfficePotential: 30000 // ศักยภาพรายได้ต่อวัน (พื้นฐาน)
    },
    'action_comedy': {
        name: 'ภาพยนตร์แอ็คชั่นคอมเมดี้',
        productionCost: 250000000,
        productionTime: 15000,
        boxOfficePotential: 1800000
    },
    'sci_fi_blockbuster': {
        name: 'ภาพยนตร์ไซไฟฟอร์มยักษ์',
        productionCost: 1200000000, // 120 ล้าน
        productionTime: 40000,
        boxOfficePotential: 9000000
    },
    'superhero_franchise': { // <-- เพิ่มใหม่
        name: 'ภาพยนตร์ซูเปอร์ฮีโร่ (เปิดแฟรนไชส์)',
        productionCost: 2500000000, // 250 ล้าน
        productionTime: 60000,
        boxOfficePotential: 20000000 // 20 ล้าน
    }
};

// [!! เพิ่ม const ใหม่นี้เข้าไปใน gameData.js !!]
const FILM_STUDIO_UPGRADES = {
    'sound_stage': {
        name: 'สร้างโรงถ่ายทำ (Sound Stage)',
        description: 'สร้างโรงถ่ายทำพร้อมฉาก Green Screen ช่วยลดระยะเวลาในการถ่ายทำภาพยนตร์ทุกเรื่องลง 10%',
        cost: 30000000, // 30 ล้าน
        effects: { productionTimeModifier: -0.10 }
    },
    'editing_suite': {
        name: 'อัปเกรดห้องตัดต่อ (Editing Suite)',
        description: 'ลงทุนในคอมพิวเตอร์และซอฟต์แวร์ตัดต่อรุ่นล่าสุด เพิ่มคุณภาพ (Quality) ให้กับภาพยนตร์ทุกเรื่องที่ผลิต +5 คะแนน',
        cost: 15000000,
        effects: { qualityBonus: 5 }
    },
    'cgi_render_farm': {
        name: 'สร้างฟาร์มคอมพิวเตอร์สำหรับทำ CGI',
        description: 'สร้าง Render Farm ประสิทธิภาพสูงสำหรับงาน CGI ช่วยเพิ่มคุณภาพให้หนังฟอร์มยักษ์ (ไซไฟ, ซูเปอร์ฮีโร่) +15 คะแนน',
        cost: 75000000,
        effects: { qualityBonusSciFi: 15 }
    },
    'casting_department': {
        name: 'จัดตั้งแผนกคัดเลือกนักแสดง',
        description: 'สร้างแผนกแคสติ้งมืออาชีพ ช่วยเพิ่ม "กระแส" (Buzz) เริ่มต้นของภาพยนตร์ทุกเรื่องขึ้น 20%',
        cost: 20000000,
        effects: { buzzMultiplier: 0.20 }
    }
};
// gameData.js -> วางไว้ใกล้ๆ กับข้อมูลอื่นๆ

const MARKETING_CAMPAIGNS = {
    'limited': { name: 'ฉายแบบจำกัดโรง', cost: 1000000, buzzMultiplier: 0.5 },
    'standard': { name: 'แคมเปญระดับมาตรฐาน', cost: 15000000, buzzMultiplier: 1.2 },
    'blockbuster': { name: 'แคมเปญระดับบล็อกบัสเตอร์', cost: 80000000, buzzMultiplier: 2.5 }
};

const FASHION_COLLECTIONS = {
    'ready_to_wear': {
        name: 'คอลเลคชั่นเสื้อผ้าสำเร็จรูป (Ready-to-Wear)',
        devCost: 800000,
        devTime: 3000, // ค่าพลังงานที่ต้องใช้
        baseRevenuePerUnit: 400, // รายได้ต่อหน่วย
        unitsProduced: 500 // จำนวนที่ผลิตได้ต่อคอลเลคชั่น
    },
    'accessories': {
        name: 'คอลเลคชั่นเครื่องประดับ',
        devCost: 1500000,
        devTime: 2500,
        baseRevenuePerUnit: 1200,
        unitsProduced: 300
    },
    'haute_couture': {
        name: 'คอลเลคชั่นแฟชั่นชั้นสูง (Haute Couture)',
        devCost: 10000000, // 10 ล้าน
        devTime: 10000,
        baseRevenuePerUnit: 300000,
        unitsProduced: 50 // ผลิตจำนวนจำกัด
    }
};

const LAND_TYPES = {
    'suburban': { name: 'ที่ดินชานเมือง', basePrice: 5000000 },
    'downtown': { name: 'ที่ดินใจกลางเมือง', basePrice: 20000000 },
    'industrial': { name: 'ที่ดินเขตอุตสาหกรรม', basePrice: 12000000 }
};

const DEVELOPMENT_PROJECTS = {
    'housing_estate': {
        name: 'โครงการหมู่บ้านจัดสรร',
        landType: 'suburban',
        devCost: 15000000,
        devTime: 12000, // ค่าพลังงานที่ต้องใช้
        baseSaleValue: 45000000
    },
    'office_building': {
        name: 'อาคารสำนักงานให้เช่า',
        landType: 'downtown',
        devCost: 80000000,
        devTime: 30000,
        baseSaleValue: 180000000
    },
    'warehouse_complex': {
        name: 'โครงการคลังสินค้า',
        landType: 'industrial',
        devCost: 30000000,
        devTime: 18000,
        baseSaleValue: 70000000
    }
};

const SECURITY_CONTRACTS = {
    'static_guard': {
        name: 'รักษาความปลอดภัยอาคารสำนักงาน',
        type: 'Physical',
        requiredPower: 1500, // ค่าพลังงานที่ต้องใช้ในการทำสัญญาจนจบ
        baseRevenue: 180000,
        duration: 30 // ระยะเวลาสัญญา 30 วัน
    },
    'event_security': {
        name: 'รักษาความปลอดภัยงานคอนเสิร์ต',
        type: 'Physical',
        requiredPower: 3000,
        baseRevenue: 500000,
        duration: 7 // สัญญาระยะสั้น
    },
    'cyber_audit': {
        name: 'ตรวจสอบความปลอดภัยทางไซเบอร์',
        type: 'Cyber',
        requiredPower: 8000,
        baseRevenue: 2500000,
        duration: 45
    }
};

// gameData.js -> วางไว้ใกล้ๆ กับข้อมูลอื่นๆ

const RECYCLING_UPGRADES = [
    { level: 1, name: 'สายพานคัดแยกพื้นฐาน', cost: 25000000, sort_efficiency: 0.3, upkeep: 50000 },
    { level: 2, name: 'เครื่องคัดแยกแม่เหล็ก', cost: 100000000, sort_efficiency: 0.6, upkeep: 150000 },
    { level: 3, name: 'ระบบคัดแยกด้วย AI', cost: 450000000, sort_efficiency: 0.9, upkeep: 400000 }
];

    // gameData.js -> วางทับ const SECURITY_EQUIPMENT เดิมทั้งหมด

const SECURITY_EQUIPMENT = {
    // --- อุปกรณ์พื้นฐาน (Tier 1) ---
    'uniforms_gear': { 
        name: 'เครื่องแบบและอุปกรณ์พื้นฐาน', 
        cost: 50000, 
        efficiencyBoost: 0.05,
        description: 'เพิ่มความเป็นมืออาชีพและความพร้อมให้เจ้าหน้าที่ภาคสนาม' 
    },
    'cctv_system': { 
        name: 'ระบบกล้องวงจรปิด', 
        cost: 150000, 
        efficiencyBoost: 0.10,
        description: 'เพิ่มความสามารถในการเฝ้าระวังและรวบรวมหลักฐาน'
    },
    'basic_firewall': {
        name: 'ระบบ Firewall พื้นฐาน',
        cost: 200000,
        efficiencyBoost: 0.05, // ให้ boost น้อยกว่า แต่สำหรับงาน cyber
        description: 'อุปกรณ์เริ่มต้นสำหรับทีมไซเบอร์ ใช้ป้องกันการโจมตีที่ไม่ซับซ้อน'
    },
    // --- อุปกรณ์ขั้นสูง (Tier 2) ---
    'access_control': {
        name: 'ระบบควบคุมการเข้า-ออก (คีย์การ์ด)',
        cost: 450000,
        efficiencyBoost: 0.15,
        description: 'จำกัดและบันทึกการเข้าถึงพื้นที่สำคัญ เพิ่มความปลอดภัยให้สถานที่'
    },
    'armored_vehicle': { 
        name: 'รถยนต์หุ้มเกราะ', 
        cost: 1200000, 
        efficiencyBoost: 0.25,
        description: 'เพิ่มความปลอดภัยให้เจ้าหน้าที่ในการขนส่งทรัพย์สินมีค่าหรืองานอารักขาบุคคล'
    },
    'threat_intelligence_platform': {
        name: 'แพลตฟอร์มวิเคราะห์ภัยคุกคามไซเบอร์',
        cost: 2000000,
        efficiencyBoost: 0.20, // boost สำหรับงาน cyber
        description: 'ใช้ AI วิเคราะห์และแจ้งเตือนภัยคุกคามทางไซเบอร์ล่วงหน้า'
    },

    // --- อุปกรณ์ระดับสูง (Tier 3) ---
    'drone_surveillance': {
        name: 'โดรนตรวจการณ์',
        cost: 800000,
        efficiencyBoost: 0.20,
        description: 'เพิ่มความสามารถในการลาดตระเวนในพื้นที่กว้างหรือเข้าถึงยาก'
    },
    'command_center': {
        name: 'ศูนย์บัญชาการและควบคุม (Command Center)',
        cost: 5000000,
        efficiencyBoost: 0.35,
        description: 'ศูนย์กลางในการสั่งการและเฝ้าระวังแบบ Real-time เพิ่มประสิทธิภาพสูงสุดในการปฏิบัติงาน'
    },
    'penetration_testing_suite': {
        name: 'ชุดเครื่องมือทดสอบเจาะระบบ',
        cost: 3500000,
        efficiencyBoost: 0.30, // boost สำหรับงาน cyber
        description: 'เครื่องมือขั้นสูงสำหรับทีมไซเบอร์ในการทดสอบหาช่องโหว่ของระบบลูกค้า'
    }

};

const BEVERAGE_TYPES = {
    'craft_beer': {
        name: 'คราฟต์เบียร์',
        productionTime: 2, // 2 วัน
        requiresAging: false,
        basePrice: 15,
        materialCost: { barley: 5 }
    },
    'whiskey': {
        name: 'วิสกี้',
        productionTime: 5, // 5 วัน
        requiresAging: true,
        basePrice: 50, // ราคาก่อนบ่ม
        materialCost: { barley: 10 }
    }
};

const BARREL_TYPES = {
    'oak_standard': {
        name: 'ถังไม้โอ๊คธรรมดา',
        cost: 25000,
        capacity: 100, // บ่มได้ 100 หน่วย
        agingFactor: 1.05 // เพิ่มมูลค่า 5% ต่อ 30 วัน
    }
};

const ARTIST_TYPES = {
    'trainee': {
        name: 'ศิลปินฝึกหัด',
        scoutCost: 50000,
        trainTime: 2000, // ค่าพลังงานที่ต้องใช้ในการฝึก
        basePopularity: 10
    },
    'indie_artist': {
        name: 'ศิลปินอินดี้',
        scoutCost: 250000,
        trainTime: 1000,
        basePopularity: 40
    },
    'superstar': {
        name: 'ซูเปอร์สตาร์ (มีแวว)',
        scoutCost: 1500000,
        trainTime: 500,
        basePopularity: 75
    }
};

const HOTEL_TYPES = {
    // --- ระดับเริ่มต้น (Entry-Level) ---
    'hostel': {
        name: 'โฮสเทล',
        buildCost: 15000000,
        rooms: 80, // คิดเป็นจำนวนเตียง
        basePricePerRoom: 60
    },
    'budget': {
        name: 'โรงแรมบัดเจ็ท',
        buildCost: 50000000,
        rooms: 50,
        basePricePerRoom: 300 
    },

    // --- ระดับกลาง และ เฉพาะทาง (Mid-Range & Niche) ---
    'boutique': {
        name: 'โรงแรมบูทีค',
        buildCost: 100000000,
        rooms: 40, // ห้องน้อย แต่ราคาต่อห้องสูง
        basePricePerRoom: 700
    },
    'mid_range': {
        name: 'โรงแรม 3-4 ดาว',
        buildCost: 300000000,
        rooms: 120,
        basePricePerRoom: 700
    },
    'business_hotel': {
        name: 'โรงแรมธุรกิจ',
        buildCost: 700000000,
        rooms: 180,
        basePricePerRoom: 1000
    },

    // --- ระดับสูง (High-End) ---
    'luxury': {
        name: 'โรงแรมหรู 5 ดาว',
        buildCost: 1500000000,
        rooms: 200,
        basePricePerRoom: 2000
    },
    'all_suite': {
        name: 'โรงแรมแบบออลสวีท',
        buildCost: 2000000000,
        rooms: 80, // จำนวนห้องน้อย แต่เป็นห้องสวีททั้งหมด
        basePricePerRoom: 6500
    },
    'beach_resort': {
        name: 'รีสอร์ทริมหาด',
        buildCost: 3000000000,
        rooms: 250,
        basePricePerRoom: 3200
    },
    'ultra_luxury': {
        name: 'โรงแรมอัลตร้าลักชัวรี (6 ดาว)',
        buildCost: 10000000000,
        rooms: 150,
        basePricePerRoom: 18000
    }
};


// gameData.js
// gameData.js -> วางไว้ใกล้ๆ กับข้อมูลอื่นๆ

const PHARMA_DRUGS = {
    'painkiller_basic': {
        name: 'ยาแก้ปวดพื้นฐาน',
        researchCost: 500000,
        researchTime: 1500, // ค่าพลังงานวิจัย
        trialSuccessRate: 0.80, // โอกาสสำเร็จในการทดลอง
        baseRevenue: 10000, // รายได้ต่อวันพื้นฐาน
        patentDuration: 730 // ระยะเวลาสิทธิบัตร (2 ปีในเกม)
    },
    'antibiotic_adv': {
        name: 'ยาปฏิชีวนะขั้นสูง',
        researchCost: 3000000,
        researchTime: 5000,
        trialSuccessRate: 0.60,
        baseRevenue: 80000,
        patentDuration: 1825 // 5 ปีในเกม
    },
    'cancer_treatment': {
        name: 'ยารักษามะเร็งแบบมุ่งเป้า',
        researchCost: 25000000,
        researchTime: 20000,
        trialSuccessRate: 0.35,
        baseRevenue: 500000,
        patentDuration: 3650 // 10 ปีในเกม
    },
    'alzheimer_drug': {
        name: 'ยาชะลออัลไซเมอร์',
        researchCost: 100000000,
        researchTime: 50000,
        trialSuccessRate: 0.15,
        baseRevenue: 2000000,
        patentDuration: 5475 // 15 ปีในเกม
    },
    'painkiller_basic': {
        name: 'ยาแก้ปวดพาราเซตามอล',
        researchCost: 500000,
        researchTime: 1500, // ค่าพลังงานวิจัย
        trialSuccessRate: 0.90, // โอกาสสำเร็จสูง
        baseRevenue: 10000, // รายได้ต่อวันพื้นฐาน
        patentDuration: 730 // ระยะเวลาสิทธิบัตร (2 ปี)
    },
    'allergy_med': {
        name: 'ยาแก้แพ้',
        researchCost: 800000,
        researchTime: 2000,
        trialSuccessRate: 0.85,
        baseRevenue: 18000,
        patentDuration: 1095 // 3 ปี
    },

    // --- ยารักษาโรคติดเชื้อ (ความเสี่ยงปานกลาง, ผลตอบแทนปานกลาง) ---
    'antibiotic_adv': {
        name: 'ยาปฏิชีวนะขั้นสูง',
        researchCost: 3000000,
        researchTime: 5000,
        trialSuccessRate: 0.65,
        baseRevenue: 80000,
        patentDuration: 1825 // 5 ปี
    },
    'antiviral_flu': {
        name: 'ยาต้านไวรัสไข้หวัดใหญ่',
        researchCost: 5500000,
        researchTime: 7500,
        trialSuccessRate: 0.55,
        baseRevenue: 150000,
        patentDuration: 2190 // 6 ปี
    },

    // --- ยารักษาโรคเรื้อรัง (ความเสี่ยงสูง, ผลตอบแทนสูง) ---
    'hypertension_drug': {
        name: 'ยาลดความดันโลหิต',
        researchCost: 12000000,
        researchTime: 15000,
        trialSuccessRate: 0.45,
        baseRevenue: 300000,
        patentDuration: 3650 // 10 ปี
    },
    'cholesterol_med': {
        name: 'ยาลดไขมันในเลือด',
        researchCost: 15000000,
        researchTime: 18000,
        trialSuccessRate: 0.40,
        baseRevenue: 350000,
        patentDuration: 3650 // 10 ปี
    },

    // --- ยารักษาโรคร้ายแรง (ความเสี่ยงสูงมาก, ผลตอบแทนมหาศาล) ---
    'cancer_treatment': {
        name: 'ยารักษามะเร็งแบบมุ่งเป้า',
        researchCost: 30000000,
        researchTime: 25000,
        trialSuccessRate: 0.30,
        baseRevenue: 600000,
        patentDuration: 4380 // 12 ปี
    },
    'alzheimer_drug': {
        name: 'ยาชะลออัลไซเมอร์',
        researchCost: 120000000,
        researchTime: 50000,
        trialSuccessRate: 0.15,
        baseRevenue: 2500000,
        patentDuration: 5475 // 15 ปี
    },
    'hiv_treatment': {
        name: 'ยาต้านไวรัส HIV สูตรใหม่',
        researchCost: 85000000,
        researchTime: 40000,
        trialSuccessRate: 0.25,
        baseRevenue: 1800000,
        patentDuration: 5110 // 14 ปี
    },

    // --- วัคซีน (ความเสี่ยงและความสำเร็จขึ้นอยู่กับสถานการณ์) ---
    'vaccine_seasonal_flu': {
        name: 'วัคซีนไข้หวัดใหญ่ตามฤดูกาล',
        researchCost: 20000000,
        researchTime: 10000,
        trialSuccessRate: 0.70,
        baseRevenue: 200000,
        patentDuration: 1460 // 4 ปี
    },
};
// gameData.js -> วางไว้ใกล้ๆ กับข้อมูลอื่นๆ

const CONSULTING_PROJECTS = {
    'market_research': {
        name: 'วิจัยและวิเคราะห์ตลาด',
        difficulty: 1, // 1-5
        baseRevenue: 150000,
        requiredPower: 1000, // ค่าพลังงานที่ต้องใช้
        risk: 0.10 // โอกาสล้มเหลว 10%
    },
    'process_improvement': {
        name: 'ปรับปรุงกระบวนการทางธุรกิจ',
        difficulty: 2,
        baseRevenue: 400000,
        requiredPower: 2500,
        risk: 0.15
    },
    'digital_transformation': {
        name: 'วางกลยุทธ์ Digital Transformation',
        difficulty: 3,
        baseRevenue: 1200000,
        requiredPower: 6000,
        risk: 0.25
    },
    'merger_acquisition': {
        name: 'ให้คำปรึกษาการควบรวมกิจการ (M&A)',
        difficulty: 5,
        baseRevenue: 5000000,
        requiredPower: 15000,
        risk: 0.40
    }

};

// gameData.js -> วางไว้ใกล้ๆ กับข้อมูลอื่นๆ

// gameData.js -> วางทับ const ROCKET_PARTS เดิมทั้งหมด

const ROCKET_PARTS = {
    'engine_basic': {
        name: 'เครื่องยนต์จรวดขั้นพื้นฐาน',
        researchTime: 25000,
        productionTime: 10000, // << เพิ่มใหม่
        productionCost: 50000000
    },
    'frame_standard': {
        name: 'โครงสร้างจรวดมาตรฐาน',
        researchTime: 15000,
        productionTime: 7000,  // << เพิ่มใหม่
        productionCost: 30000000
    },
    'capsule_satellite': {
        name: 'แคปซูลสำหรับปล่อยดาวเทียม',
        researchTime: 10000,
        productionTime: 5000,  // << เพิ่มใหม่
        productionCost: 20000000
    },
    'engine_advanced': {
        name: 'เครื่องยนต์จรวดขั้นสูง (สำหรับดวงจันทร์)',
        researchTime: 80000,
        productionTime: 40000, // << เพิ่มใหม่
        productionCost: 250000000
    },
    'capsule_manned': {
        name: 'แคปซูลสำหรับมนุษย์',
        researchTime: 60000,
        productionTime: 30000, // << เพิ่มใหม่
        productionCost: 180000000
    }
};

const MISSIONS = {
    'satellite_launch': {
        name: 'ภารกิจปล่อยดาวเทียมวงโคจรต่ำ',
        requiredParts: ['engine_basic', 'frame_standard', 'capsule_satellite'],
        launchCost: 10000000,
        baseReward: 300000000, // 300 ล้าน
        baseSuccessRate: 0.85
    },
    'moon_landing': {
        name: 'ภารกิจส่งมนุษย์ไปดวงจันทร์',
        requiredParts: ['engine_advanced', 'frame_standard', 'capsule_manned'],
        launchCost: 100000000,
        baseReward: 5000000000, // 5 พันล้าน
        baseSuccessRate: 0.60
    }
};

const AIRCRAFT_TYPES = {
    'short_haul': { name: 'เครื่องบินระยะใกล้ (70 ที่นั่ง)', cost: 100000000, capacity: 70, range: 2000, upkeep: 10000 },
    'medium_haul': { name: 'เครื่องบินระยะกลาง (180 ที่นั่ง)', cost: 700000000, capacity: 180, range: 6000, upkeep: 60000 },
    'long_haul': { name: 'เครื่องบินระยะไกล (300 ที่นั่ง)', cost: 1000000000, capacity: 300, range: 15000, upkeep: 100000 }
};

const AIRLINE_ROUTES = {
    // Domestic (ต้องการ Range > 0)
    'bkk_cnx': { name: 'กรุงเทพฯ - เชียงใหม่', distance: 600, demand: 500, competition: 0.8 },
    'bkk_hkt': { name: 'กรุงเทพฯ - ภูเก็ต', distance: 700, demand: 600, competition: 0.7 },
    // Regional (ต้องการ Range > 2000)
    'bkk_sin': { name: 'กรุงเทพฯ - สิงคโปร์', distance: 1800, demand: 400, competition: 0.6 },
    'bkk_hkg': { name: 'กรุงเทพฯ - ฮ่องกง', distance: 2100, demand: 350, competition: 0.5 },
    // International (ต้องการ Range > 6000)
    'bkk_nrt': { name: 'กรุงเทพฯ - โตเกียว', distance: 4600, demand: 300, competition: 0.4 },
    'bkk_lhr': { name: 'กรุงเทพฯ - ลอนดอน', distance: 9500, demand: 250, competition: 0.3 }
};

const STOCKS = {
    'GOV_BOND': { name: 'พันธบัตรรัฐบาล', price: 1000.00, minPrice: 950.00, maxPrice: 1050.00, baseDividendYield: 0.005, history: [] },
    'AAPL': { name: 'Apple Inc.', price: 170.00, minPrice: 124.17, maxPrice: 199.62, baseDividendYield: 0.0057, history: [] },
    'MSFT': { name: 'Microsoft Corp.', price: 330.00, minPrice: 213.43, maxPrice: 366.78, baseDividendYield: 0.0082, history: [] },
    'GOOGL': { name: 'Alphabet Inc.', price: 135.00, minPrice: 83.34, maxPrice: 152.10, baseDividendYield: 0.00, history: [] },
    'AMZN': { name: 'Amazon.com, Inc.', price: 138.00, minPrice: 81.43, maxPrice: 188.65, baseDividendYield: 0.00, history: [] },
    'NVDA': { name: 'NVIDIA Corp.', price: 450.00, minPrice: 108.13, maxPrice: 505.48, baseDividendYield: 0.0009, history: [] },
    'TSLA': { name: 'Tesla, Inc.', price: 250.00, minPrice: 101.81, maxPrice: 414.50, baseDividendYield: 0.00, history: [] },
    'META': { name: 'Meta Platforms', price: 300.00, minPrice: 88.09, maxPrice: 384.33, baseDividendYield: 0.00, history: [] },
    'BRK-B': { name: 'Berkshire Hathaway', price: 360.00, minPrice: 263.48, maxPrice: 373.43, baseDividendYield: 0.00, history: [] },
    'JPM': { name: 'JPMorgan Chase', price: 145.00, minPrice: 101.29, maxPrice: 171.78, baseDividendYield: 0.029, history: [] },
    'XOM': { name: 'Exxon Mobil', price: 115.00, minPrice: 76.11, maxPrice: 120.70, baseDividendYield: 0.031, history: [] },
    'V': { name: 'Visa Inc.', price: 240.00, minPrice: 174.60, maxPrice: 252.67, baseDividendYield: 0.0075, history: [] },
    'JNJ': { name: 'Johnson & Johnson', price: 160.00, minPrice: 150.11, maxPrice: 186.69, baseDividendYield: 0.029, history: [] },
    'WMT': { name: 'Walmart Inc.', price: 160.00, minPrice: 125.76, maxPrice: 165.85, baseDividendYield: 0.013, history: [] },
    'PG': { name: 'Procter & Gamble', price: 150.00, minPrice: 122.25, maxPrice: 165.35, baseDividendYield: 0.025, history: [] },
    'KO': { name: 'Coca-Cola Co', price: 58.00, minPrice: 52.28, maxPrice: 67.20, baseDividendYield: 0.032, history: [] },
    'PFE': { name: 'Pfizer Inc.', price: 35.00, minPrice: 32.38, maxPrice: 61.71, baseDividendYield: 0.047, history: [] },
    'DIS': { name: 'Walt Disney Co', price: 85.00, minPrice: 78.73, maxPrice: 203.02, baseDividendYield: 0.00, history: [] },
    'MCD': { name: 'McDonald\'s Corp', price: 280.00, minPrice: 221.74, maxPrice: 299.35, baseDividendYield: 0.021, history: [] },
    'COST': { name: 'Costco Wholesale', price: 550.00, minPrice: 447.16, maxPrice: 612.27, baseDividendYield: 0.007, history: [] },
    'BA': { name: 'Boeing Co', price: 210.00, minPrice: 113.02, maxPrice: 446.01, baseDividendYield: 0.00, history: [] },
};

    // gameData.js

function generateRealEstate(count) {
    const properties = [];
    const types = [
        { name: 'คอนโด', basePrice: 50000, volatility: 0.0005 },
        { name: 'ทาวน์เฮาส์', basePrice: 120000, volatility: 0.0004 },
        { name: 'บ้านเดี่ยว', basePrice: 2500000, volatility: 0.0003 },
        { name: 'ตึกแถว', basePrice: 5000000, volatility: 0.0006 },
        { name: 'อพาร์ตเมนต์', basePrice: 10000000, volatility: 0.0007 },
    ];
    for (let i = 1; i <= count; i++) {
        const type = types[Math.floor(Math.random() * types.length)];
        const priceFluctuation = 1 + (Math.random() - 0.5) * 0.4;
        const price = Math.floor((type.basePrice * priceFluctuation) / 1000) * 1000;
        
        // [!! เราลบการคำนวณค่าเช่า (rent) แบบเก่าออกจากตรงนี้ !!]

        properties.push({
            id: i,
            name: `${type.name} #${i}`,
            basePrice: price,
            currentPrice: price,
            // [!! ไม่มี property 'rent' อีกต่อไป !!]
            volatility: type.volatility * (1 + (Math.random() - 0.5) * 0.2)
        });
    }
    return properties;
}
function getAllPolicies() {
    return [
        // ส่วนที่ 1: นโยบายของนักการเมือง (เหมือนเดิม)
        ...Object.values(POLITICIAN_DUTIES).flatMap(duty => duty.choices || []),
        
        // ส่วนที่ 2: นโยบายของรัฐมนตรี (แก้ไข)
        // ใช้ Object.entries เพื่อดึงทั้ง key (id) และ value (policy) ออกมา
        // จากนั้น map เพื่อสร้าง object ใหม่ที่มี property 'id' อยู่ข้างใน
        ...Object.entries(MINISTER_PROPOSALS).map(([id, policy]) => ({ ...policy, id: id }))
    ];
}

const REAL_ESTATE = generateRealEstate(200);

const LIFESTYLE_ITEMS = [
    // --- ไอเทมใช้แล้วหมดไป (ไม่มีโบนัสรายวัน) ---
    { id: 1, name: 'ดูหนัง', cost: 50, happiness: 5 },
    { id: 2, name: 'ทานอาหารหรู', cost: 200, happiness: 10 },
    { id: 3, name: 'ไปคอนเสิร์ต', cost: 800, happiness: 15 },
    { id: 4, name: 'ท่องเที่ยวสุดสัปดาห์', cost: 1000, happiness: 20 },
    //-----------------------------------------------------------------------
    { id: 5, name: 'เพนท์เฮาส์หรู', cost: 50000000, happiness: 60,  oneTime: true,dailyCost: 500000, dailyHappinessBonus: 0.5,happinessEffect: 2.0 , },
    { id: 6, name: 'โรงรถซูเปอร์คาร์', cost: 450000000, happiness: 75,oneTime: true,dailyCost: 4500000, dailyHappinessBonus: 0.7,happinessEffect: 2.0 ,},
    { id: 7, name: 'คฤหาสน์', cost: 800000000, happiness: 80,oneTime: true,dailyCost: 8000000, dailyHappinessBonus: 0.8,happinessEffect: 2.0 ,},
    { id: 8, name: 'เรือยอร์ช', cost: 1200000000, happiness: 85,oneTime: true,dailyCost: 12000000, dailyHappinessBonus: 0.9,happinessEffect: 2.0 ,},
    { id: 9, name: 'คฤหาสน์ลอยน้ำ (Superyacht)', cost: 3000000000, happiness: 88,  oneTime: true,dailyCost: 30000000, dailyHappinessBonus: 0.95,happinessEffect: 2.0 ,},
    { id: 10, name: 'เครื่องบินเจ็ตส่วนตัว', cost: 5000000000, happiness: 90,oneTime: true,dailyCost: 50000000, dailyHappinessBonus: 1.0,happinessEffect: 2.0 ,},
    { id: 11, name: 'ทีมแข่งรถฟอร์มูล่าวัน', cost: 15000000000, happiness: 95,oneTime: true,dailyCost: 150000000, dailyHappinessBonus: 1.5,happinessEffect: 2.0 ,},
    { id: 12, name: 'เกาะส่วนตัว', cost: 25000000000, happiness: 100,oneTime: true,dailyCost: 250000000, dailyHappinessBonus: 2.0,happinessEffect: 2.0 ,}

];

const LIFESTYLE_LEVELS = {
    'homeless': { name: 'คนไร้บ้าน', dailyCost: 5, happinessEffect: -10.0 },
    'modest': { name: 'ประหยัด', dailyCost: 50, happinessEffect: -5.0 },
    'comfortable': { name: 'สุขสบาย', dailyCost: 250, happinessEffect: 0, req: { netWorth: 50000 } },
    'luxurious': { name: 'หรูหรา', dailyCost: 1500, happinessEffect: 5.0, req: { netWorth: 500000 } },
    'extravagant': { name: 'โคตรแพง', dailyCost: 10000, happinessEffect: 10.0, req: { netWorth: 10000000 } }
};

const LOAN_OFFERS = {
    'personal': { name: 'สินเชื่อส่วนบุคคล', amount: 10000, term: 180, interestRate: 0.10, req: {} },
    'business': { name: 'สินเชื่อธุรกิจขนาดย่อม', amount: 100000, term: 365, interestRate: 0.07, req: { netWorth: 50000 } },
    'mogul': { name: 'สินเชื่ออภิมหาโปรเจค', amount: 1000000, term: 730, interestRate: 0.05, req: { netWorth: 2000000 } }
};

const EVENTS = [
    { title: 'ตลาดหุ้นคึกคัก!', description: 'ข่าวดีทางเศรษฐกิจทำให้หุ้นทุกตัวราคาขึ้น!', effect: () => { for (let s in STOCKS) { if (s !== 'GOV_BOND') STOCKS[s].price *= (1 + Math.random() * 0.15 + 0.05); } updateUI(); } },
    { title: 'วิกฤตเศรษฐกิจ!', description: 'ตลาดหุ้นตกลงอย่างหนักจากความกังวลของนักลงทุน', effect: () => { for (let s in STOCKS) { if (s !== 'GOV_BOND') STOCKS[s].price *= (1 - Math.random() * 0.15 - 0.05); } updateUI(); } },
    { title: 'โบนัสพิเศษ!', description: 'คุณได้รับโบนัสจากการทำงานอย่างหนัก', effect: () => { state.cash += 500; updateUI(); } },
    { title: 'ค่าใช้จ่ายไม่คาดฝัน', description: 'เกิดเหตุฉุกเฉินทำให้คุณต้องเสียเงินซ่อมแซมของ', effect: () => { state.cash -= 200; updateUI(); } },  
    {
        title: 'ได้รับพระบรมราชโองการโปรดเกล้าฯ',
        description: 'ด้วยประสบการณ์และความสามารถอันเป็นที่ประจักษ์ คุณได้รับการทาบทามให้ดำรงตำแหน่ง "องคมนตรี" เพื่อถวายงานรับใช้สถาบันฯ และประเทศชาติสืบไป ถือเป็นเกียรติยศสูงสุดแก่วงศ์ตระกูล',
        isInteractive: true,
        trigger: () => {
            // เงื่อนไข: 1. มีคุณสมบัติครบ 2. ยังไม่เป็นองคมนตรี 3. สุ่มโอกาส 2% ที่จะเกิดในแต่ละวัน
            return hasReachedMaxCivilServantLevel() && state.career.id !== 'privy_councillor' && Math.random() < 0.02;
        },
        effect: () => {
            showChoiceModal(
                'การตัดสินใจครั้งสำคัญ',
                'คุณจะตอบรับการโปรดเกล้าฯ แต่งตั้งให้ดำรงตำแหน่งองคมนตรีหรือไม่?',
                [
                    { id: 'accept_privy_council', text: 'ตอบรับด้วยความสำนึกในพระมหากรุณาธิคุณ' },
                    { id: 'reject_privy_council', text: 'ปฏิเสธด้วยเหตุผลส่วนตัว' }
                ],
                (choiceId) => {
                    if (choiceId === 'accept_privy_council') {
                        // ลาออกจากงานปัจจุบัน (ถ้ามี)
                        if (state.career.id) {
                            state.pension.isActive = false; // หยุดบำนาญ (ถ้ามี)
                        }
                        // เปลี่ยนอาชีพเป็นองคมนตรี
                        state.career.id = 'privy_councillor';
                        state.career.level = 0;
                        state.career.daysInLevel = 0;
                        state.happiness = 100; // ได้รับความสุขเต็ม
                        state.government.publicOpinion = Math.min(100, state.government.publicOpinion + 20);
                        addLogEntry('คุณได้รับการโปรดเกล้าฯ แต่งตั้งเป็นองคมนตรี! ถือเป็นเกียรติยศสูงสุดในชีวิต', 'success');
                    } else {
                        state.happiness = Math.min(100, state.happiness + 10);
                        addLogEntry('คุณปฏิเสธการรับตำแหน่ง แต่ยังคงรู้สึกเป็นเกียรติอย่างยิ่งที่ได้รับการทาบทาม', 'info');
                    }
                    updateUI();
                }
            );
        }
    },
    
    { 
        title: 'โอกาสทางธุรกิจครั้งใหญ่!', 
        description: 'มีบริษัทเทคโนโลยีเกิดใหม่ต้องการเข้าตลาด (IPO) และมองหาผู้จัดจำหน่ายหลักทรัพย์',
        isInteractive: true,
        trigger: () => {
            const financialFirms = state.businesses.filter(b => b.typeId === 'financial_firm' && b.employees.some(e => e.type === 'general_manager'));
            return state.skills.finance >= 30 && financialFirms.length > 0;
        },
        effect: () => {
            const valuation = Math.floor(Math.random() * 5000000) + 1000000;
            const fee = valuation * 0.05;
            const firm = state.businesses.find(b => b.typeId === 'financial_firm');
             showConfirmModal(
                `บริษัท TechNewbie ต้องการให้ "${firm.name}" ของคุณช่วยจัดจำหน่ายหุ้น IPO มูลค่า $${valuation.toLocaleString()} คุณจะได้รับค่าตอบแทน 5% เป็นเงิน $${fee.toLocaleString()} คุณจะรับงานนี้หรือไม่?`,
                () => {
                    firm.cash += fee;
                    state.happiness += 5;
                    addLogEntry(`"${firm.name}" ประสบความสำเร็จในการจัดจำหน่ายหุ้น IPO และได้รับเงิน $${fee.toLocaleString()}`, 'success');
                    updateUI();
                }
            );
        }
    },
    {
    title: 'ข้อเสนอจากนายทุนท้องถิ่น',
    description: 'เจ้าของโรงงานในพื้นที่ได้ติดต่อคุณเป็นการส่วนตัว พร้อมข้อเสนอทางธุรกิจบางอย่าง...',
    isInteractive: true,
    trigger: () => {
        // อีเวนต์นี้จะเกิดขึ้นเมื่อเป็น สส. เท่านั้น
        if (state.career.id !== 'politician' || state.corruption.bannedFromPolitics) return false;
        const career = CAREERS.politician;
        const levelName = career.isComplex ? career.levels[state.career.level].name : career.levels[state.career.level].name;
        return levelName === 'สมาชิกสภาผู้แทนราษฎร';
    },
    effect: () => {
        const bribeAmount = 5000000 + Math.floor(Math.random() * 30000000); // สุ่มสินบน 5-10 ล้าน
        showChoiceModal(
            'ข้อเสนอที่ต้องเลือก',
            `นายทุนเจ้าของโรงงานเสนอเงิน $${bribeAmount.toLocaleString()} ให้คุณ หากช่วยเสนอ 'ร่างกฎหมายผ่อนปรนมาตรฐานสิ่งแวดล้อม' เข้าสู่สภาเพื่อลดต้นทุนให้โรงงานของเขา`,
            [
                { id: 'accept_bribe', text: `🌿 รับข้อเสนอ (รับเงิน $${bribeAmount.toLocaleString()})` },
                { id: 'reject_bribe', text: '💼 ปฏิเสธ (รักษาผลประโยชน์ของส่วนรวม)' }
            ],
            (choiceId) => {
                if (choiceId === 'accept_bribe') {
                    // ผลของการรับสินบน
                    state.cash += bribeAmount;
                    state.government.publicOpinion -= 4; // ประชาชนไม่พอใจปัญหาสิ่งแวดล้อม
                    state.government.gdpGrowthModifier -= 0.000005; // ผลเสียระยะยาวต่อเศรษฐกิจ
                    state.corruption.riskLevel += 3; // เพิ่มความเสี่ยงถูกจับได้
                    addLogEntry(`คุณรับเงินสินบนและเตรียมเสนอกฎหมายเอื้อนายทุน... ค่าความเสี่ยงเพิ่มขึ้นเป็น ${state.corruption.riskLevel}`, 'warning');
                } else {
                    // ผลของการปฏิเสธ
                    state.happiness += 5;
                    state.government.publicOpinion += 2;
                    addLogEntry('คุณปฏิเสธข้อเสนอของนายทุนและเลือกที่จะยืนหยัดเพื่อสิ่งแวดล้อม', 'success');
                }
                updateUI();
            }
        );
    }
},
    {
    title: 'ล็อบบี้ส.ส.เข้าพบ',
    description: 'กลุ่มล็อบบี้ส.ส.ได้ติดต่อคุณเป็นการส่วนตัว เพื่อเสนอเงินแลกกับการชะลอการพิจารณากฎหมายบางฉบับ...',
    isInteractive: true,
            trigger: () => {
                // อีเวนต์นี้จะเกิดเมื่อเป็นรองประธานสภาเท่านั้น
                if (state.career.id !== 'politician' || state.corruption.bannedFromPolitics) return false;
                const career = CAREERS.politician;
                const levelName = career.isComplex ? career.levels[state.career.level].name : career.levels[state.career.level].name;
                return levelName === 'รองประธานสภาผู้แทนราษฎร';
            },
            effect: () => {
                const bribeAmount = 50000000 + Math.floor(Math.random() * 80000000); // สุ่มสินบน 20-30 ล้าน
                showChoiceModal(
                    'ข้อเสนอที่น่าสนใจ',
                    `ล็อบบี้ยิสต์เสนอเงิน $${bribeAmount.toLocaleString()} ให้คุณ เพื่อแลกกับการใช้ตำแหน่งของคุณในการ 'ดึงเรื่อง' ชะลอการพิจารณาร่างกฎหมายควบคุมมลพิษฉบับใหม่ คุณจะทำอย่างไร?`,
                    [
                        { id: 'accept_bribe', text: `รับข้อเสนอ (รับเงิน $${bribeAmount.toLocaleString()})` },
                        { id: 'reject_bribe', text: 'ปฏิเสธ (รักษาเกียรติของสภา)' }
                    ],
                    (choiceId) => {
                        if (choiceId === 'accept_bribe') {
                            state.cash += bribeAmount;
                            state.government.publicOpinion -= 5; // การชะลอกฎหมายดีๆ ทำให้คนไม่พอใจ
                            state.government.gdpGrowthModifier -= 0.00001; // เศรษฐกิจเสียโอกาส
                            state.corruption.riskLevel += 4; // ความเสี่ยงสูง
                            addLogEntry(`คุณรับสินบนและใช้เทคนิคทางสภาเพื่อชะลอกฎหมาย... ค่าความเสี่ยงเพิ่มขึ้นเป็น ${state.corruption.riskLevel}`, 'warning');
                        } else {
                            state.happiness += 10;
                            state.government.publicOpinion += 3;
                            addLogEntry('คุณปฏิเสธข้อเสนอสกปรกและมุ่งมั่นที่จะทำหน้าที่อย่างตรงไปตรงมา', 'success');
                        }
                        updateUI();
                    }
                );
            }
        },
        {
    title: 'ข้อเสนอจากกลุ่มทุนใหญ่',
    description: 'ตัวแทนจากกลุ่มทุนขนาดใหญ่ของประเทศได้เข้าพบคุณเป็นการลับ พร้อมกับข้อเสนอที่ยากจะปฏิเสธ...',
    isInteractive: true,
            trigger: () => {
                // อีเวนต์นี้จะเกิดเมื่อเป็นประธานสภาเท่านั้น
                if (state.career.id !== 'politician' || state.corruption.bannedFromPolitics) return false;
                const career = CAREERS.politician;
                const levelName = career.isComplex ? career.levels[state.career.level].name : career.levels[state.career.level].name;
                return levelName === 'ประธานสภาผู้แทนราษฎร';
            },
            effect: () => {
                const bribeAmount = 100000000 + Math.floor(Math.random() * 500000000); // สุ่มสินบน 40-80 ล้าน
                showChoiceModal(
                    'การตัดสินใจครั้งประวัติศาสตร์',
                    `กลุ่มทุนเสนอเงิน $${bribeAmount.toLocaleString()} หากคุณใช้อำนาจประธานสภาบรรจุ 'ร่างกฎหมายผูกขาดทางการค้า' เข้าสู่วาระการประชุมโดยเร็วที่สุด คุณจะทำอย่างไร?`,
                    [
                        { id: 'accept_bribe', text: `รับข้อเสนอ (รับเงิน $${bribeAmount.toLocaleString()})` },
                        { id: 'reject_bribe', text: 'ปฏิเสธ (พิทักษ์ผลประโยชน์ของชาติ)' }
                    ],
                    (choiceId) => {
                        if (choiceId === 'accept_bribe') {
                            state.cash += bribeAmount;
                            state.government.gdpGrowthModifier -= 0.00004; // กฎหมายผูกขาดทำลายเศรษฐกิจอย่างรุนแรง
                            state.corruption.riskLevel += 5; // ความเสี่ยงสูงมาก
                            addLogEntry(`คุณใช้อำนาจเพื่อเอื้อประโยชน์ให้กลุ่มทุน... ประเทศชาติอาจต้องชดใช้ในระยะยาว ค่าความเสี่ยงเพิ่มเป็น ${state.corruption.riskLevel}`, 'warning');
                        } else {
                            state.happiness += 15;
                            state.government.publicOpinion += 5;
                            addLogEntry('คุณปฏิเสธเงินสินบนและปกป้องผลประโยชน์ของประชาชนอย่างกล้าหาญ', 'success');
                        }
                        updateUI();
                    }
                );
            }
        },


    {
        title: 'ข้อเสนอใต้โต๊ะ!',
        description: 'นักธุรกิจรายใหญ่ติดต่อคุณเป็นการส่วนตัว เสนอเงินก้อนโตแลกกับการอนุมัตินโยบายที่จะเอื้อประโยชน์ให้แก่บริษัทของเขา...',
        isInteractive: true,
        trigger: () => {
            if (state.career.id !== 'politician' || state.corruption.bannedFromPolitics) return false;
            const career = CAREERS.politician;
            const levelName = career.isComplex ? career.levels[state.career.level].name : career.levels[state.career.level].name;
            const powerfulPositions = ['รัฐมนตรีว่าการกระทรวง', 'รองนายกรัฐมนตรี', 'นายกรัฐมนตรี'];
            return powerfulPositions.includes(levelName);
        },
        effect: () => {
            const bribeAmount = 1000000 + Math.floor(Math.random() * 150000000); // สุ่มเงินสินบน 1-150 000 000 ล้าน
            
            // สุ่มนโยบายที่จะส่งผลเสียเล็กน้อย
            const badPolicies = POLITICIAN_DUTIES['สมาชิกสภาผู้แทนราษฎร'].choices.filter(c => c.id === 'financial_deregulation' || c.id === 'tax_cut_biz');
            const policyToPass = badPolicies[Math.floor(Math.random() * badPolicies.length)];

            showChoiceModal(
                'การตัดสินใจครั้งสำคัญ',
                `นักธุรกิจเสนอเงิน $${bribeAmount.toLocaleString()} ให้คุณ หากคุณช่วยผลักดันนโยบาย '${policyToPass.text}' ซึ่งจะส่งผลเสียต่อความเชื่อมั่นของประชาชนเล็กน้อย คุณจะทำอย่างไร?`,
                [
                    { id: 'accept_bribe', text: `รับข้อเสนอ (รับเงิน $${bribeAmount.toLocaleString()})` },
                    { id: 'reject_bribe', text: 'ปฏิเสธ (รักษาความซื่อสัตย์)' }
                ],
                (choiceId) => {
                    if (choiceId === 'accept_bribe') {
                        // --- รับสินบน ---
                        state.cash += bribeAmount;
                        if (policyToPass.successEffect) {
                            policyToPass.successEffect(state); // ใช้นโยบายทันที
                        }
                        state.corruption.riskLevel += 3; // การรับสินบนเสี่ยงกว่ายักยอกเอง
                        addLogEntry(`คุณรับสินบนและอนุมัตินโยบายตามข้อตกลง... ค่าความเสี่ยงเพิ่มขึ้นเป็น ${state.corruption.riskLevel}`, 'warning');
                    } else {
                        // --- ปฏิเสธ ---
                        state.happiness += 10;
                        state.government.publicOpinion = Math.min(100, state.government.publicOpinion + 5);
                        state.corruption.riskLevel = Math.max(0, state.corruption.riskLevel - 1);
                        addLogEntry('คุณปฏิเสธสินบนและรักษาจุดยืนที่ซื่อสัตย์ ความสุขและความนิยมเพิ่มขึ้น', 'success');
                    }
                    updateUI();
                }
            );
        }
    },
    { 
        title: 'อุบัติเหตุครั้งใหญ่!', 
        description: 'ลูกค้าประกันภัยของคุณประสบอุบัติเหตุรุนแรง บริษัทต้องจ่ายค่าสินไหมทดแทนจำนวนมาก', 
        isInteractive: true,
        trigger: () => {
             // ตรวจสอบว่าผู้เล่นมีธุรกิจประกันภัยอย่างน้อย 1 แห่ง
             return state.businesses.some(b => b.typeId === 'insurance_company');
        },
        effect: () => {
            const insuranceCompanies = state.businesses.filter(b => b.typeId === 'insurance_company');
            const totalClaimAmount = Math.floor(Math.random() * 50000) + 10000; // สุ่มค่าสินไหม $10,000 - $60,000
            
            // ใช้พนักงานคุมสินไหมและนักคณิตศาสตร์มาช่วยลดค่าเคลม
            const totalAdjusterPower = insuranceCompanies.reduce((sum, b) => {
                 return sum + b.employees.filter(e => e.type === 'claims_adjuster' || e.type === 'actuary').length;
            }, 0);
            
            const reductionFactor = Math.min(0.5, totalAdjusterPower * 0.01); // ลดสูงสุด 50%
            const finalClaim = Math.floor(totalClaimAmount * (1 - reductionFactor));

            insuranceCompanies.forEach(biz => {
                biz.cash -= finalClaim / insuranceCompanies.length; // แบ่งจ่ายเคลม
            });

            addLogEntry(`<strong>${insuranceCompanies[0].name}</strong> และบริษัทประกันภัยของคุณต้องจ่ายค่าสินไหม $${finalClaim.toLocaleString()} (ลดลง ${Math.round(reductionFactor*100)}% ด้วยอำนาจพนักงาน)!`, 'error');
        }
    },

    /**{
    title: 'ข่าวฉาวคอรัปชันระดับชาติ!',
    description: 'มีการเปิดโปงโครงการทุจริตขนาดใหญ่ในรัฐบาล ทำให้ประชาชนสิ้นศรัทธาและเศรษฐกิจหยุดชะงัก คุณจะทำอย่างไรกับสถานการณ์นี้?',
    isInteractive: true,
    trigger: () => {
        // Event นี้สามารถเกิดขึ้นได้กับทุกคน
        return true; 
    },
    effect: () => {
        // ผลกระทบระดับประเทศจะเกิดขึ้นทันที ไม่ว่าผู้เล่นจะเลือกอะไร
        state.government.gdpGrowthModifier -= 0.0002; // ผลกระทบรุนแรงมาก
        state.government.publicOpinion = Math.max(0, state.government.publicOpinion - 10);
        addLogEntry('เศรษฐกิจของประเทศได้รับผลกระทบอย่างรุนแรงจากข่าวการทุจริตครั้งใหญ่!', 'error');

        // จากนั้นจึงแสดงทางเลือกให้ผู้เล่น
        showChoiceModal(
            'ประเทศกำลังสั่นคลอน',
            'ข่าวฉาวคอรัปชันระดับชาติส่งผลกระทบต่อทุกคน คุณจะเลือกทำอะไร?',
            [
                { id: 'speak_out', text: 'ร่วมประณามการกระทำนี้' },
                { id: 'stay_silent', text: 'อยู่เงียบๆ ไม่ขอยุ่งเกี่ยว' },
                { id: 'profit_from_it', text: 'หาช่องทางทำกำไรจากความโกลาหล (ต้องการ การเงิน > 30)' }
            ],
            (choiceId) => {
                if (choiceId === 'speak_out') {
                    state.happiness = Math.min(100, state.happiness + 5);
                    addLogEntry('คุณเลือกที่จะยืนหยัดต่อต้านการทุจริต และรู้สึกดีกับตัวเอง', 'success');
                } else if (choiceId === 'stay_silent') {
                    addLogEntry('คุณเลือกที่จะไม่เข้าไปยุ่งเกี่ยวกับปัญหาการเมือง', 'info');
                } else if (choiceId === 'profit_from_it') {
                    if (state.skills.finance >= 30) {
                        const profit = Math.floor(Math.random() * 50000) + 10000;
                        state.cash += profit;
                        state.happiness = Math.max(0, state.happiness - 10);
                        addLogEntry(`คุณใช้ความรู้ด้านการเงินหาผลประโยชน์จากความผันผวนของตลาด ได้เงินมา $${profit.toLocaleString()} แต่ความรู้สึกผิดก็เกิดขึ้นในใจ`, 'warning');
                    } else {
                        addLogEntry('คุณพยายามหาช่องทางทำกำไร แต่ความรู้ด้านการเงินของคุณยังไม่มากพอที่จะฉวยโอกาสนี้ได้', 'error');
                    }
                }
                updateUI();
            }
        );
    }
}**/
];

// แก้ไขฟังก์ชัน window.startBusiness ทั้งฟังก์ชัน
// แก้ไขฟังก์ชัน window.startBusiness ทั้งฟังก์ชัน
