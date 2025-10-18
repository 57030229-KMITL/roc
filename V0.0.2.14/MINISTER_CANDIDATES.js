const DEPUTY_PM_CANDIDATES = {
    'dpm_01': { id: 'dpm_01', name: 'นายสมคิด จาตุศรีพิทักษ์', description: 'รองนายกฯ ฝ่ายเศรษฐกิจ: เพิ่มอัตราการเติบโตของ GDP โดยรวมอย่างมีนัยสำคัญ', effect: { gdpGrowthModifier: 0.00003 } },
    'dpm_02': { id: 'dpm_02', name: 'นางกนกวรรณ วิลาวัลย์', description: 'รองนายกฯ ฝ่ายการศึกษา: พัฒนาคุณภาพการศึกษาขั้นพื้นฐาน', effect: { educationModifier: 0.00004 } },
    'dpm_03': { id: 'dpm_03', name: 'นายอนุทิน ชาญวีรกูล', description: 'รองนายกฯ ฝ่ายสาธารณสุข: ยกระดับระบบสาธารณสุขของประเทศ', effect: { healthModifier: 0.00005 } },
    'dpm_04': { id: 'dpm_04', name: 'นายประวิตร วงษ์สุวรรณ', description: 'รองนายกฯ ฝ่ายความมั่นคง: เพิ่มเสถียรภาพทางความมั่นคงของชาติ', effect: { securityModifier: 0.00004 } },
    'dpm_05': { id: 'dpm_05', name: 'นางตรีนุช เทียนทอง', description: 'รองนายกฯ ฝ่ายเยาวชนและกีฬา: ส่งเสริมสุขภาพและพลังเยาวชน', effect: { youthDevelopmentModifier: 0.00003 } },
    'dpm_06': { id: 'dpm_06', name: 'นายเฉลิมชัย ศรีอ่อน', description: 'รองนายกฯ ฝ่ายเกษตร: ส่งเสริมผลผลิตทางการเกษตรและรายได้เกษตรกร', effect: { agricultureModifier: 0.00005 } },
    'dpm_07': { id: 'dpm_07', name: 'นายสุพัฒนพงษ์ พันธ์มีเชาว์', description: 'รองนายกฯ ฝ่ายพลังงาน: พัฒนาแหล่งพลังงานทางเลือก', effect: { energyModifier: 0.00004 } },
    'dpm_08': { id: 'dpm_08', name: 'นางสาวแพทองธาร ชินวัตร', description: 'รองนายกฯ ฝ่ายเศรษฐกิจดิจิทัล: ส่งเสริมเทคโนโลยีและนวัตกรรม', effect: { techInnovationModifier: 0.00005 } },
    'dpm_09': { id: 'dpm_09', name: 'นายศักดิ์สยาม ชิดชอบ', description: 'รองนายกฯ ฝ่ายคมนาคม: พัฒนาระบบขนส่งและโครงสร้างพื้นฐาน', effect: { infrastructureModifier: 0.00005 } },
    'dpm_10': { id: 'dpm_10', name: 'นายพิพัฒน์ รัชกิจประการ', description: 'รองนายกฯ ฝ่ายท่องเที่ยว: เพิ่มจำนวนนักท่องเที่ยวต่างชาติ', effect: { tourismModifier: 0.00006 } },
    'dpm_11': { id: 'dpm_11', name: 'นายจุรินทร์ ลักษณวิศิษฏ์', description: 'รองนายกฯ ฝ่ายการค้า: ส่งเสริมการค้าระหว่างประเทศ', effect: { exportModifier: 0.00005 } },
    'dpm_12': { id: 'dpm_12', name: 'นายเสรี ศุภราทิตย์', description: 'รองนายกฯ ฝ่ายสิ่งแวดล้อม: ลดมลภาวะและพัฒนาเมืองสีเขียว', effect: { environmentModifier: 0.00004 } },
    'dpm_13': { id: 'dpm_13', name: 'นายวราวุธ ศิลปอาชา', description: 'รองนายกฯ ฝ่ายทรัพยากรธรรมชาติ: ฟื้นฟูป่าไม้และระบบนิเวศ', effect: { forestRegenModifier: 0.00005 } },
    'dpm_14': { id: 'dpm_14', name: 'นางมนัญญา ไทยเศรษฐ์', description: 'รองนายกฯ ฝ่ายความเท่าเทียมทางสังคม: ลดช่องว่างรายได้', effect: { equalityModifier: 0.00004 } },
    'dpm_15': { id: 'dpm_15', name: 'นายชัยวุฒิ ธนาคมานุสรณ์', description: 'รองนายกฯ ฝ่ายดิจิทัล: ยกระดับโครงสร้างพื้นฐานอินเทอร์เน็ตทั่วประเทศ', effect: { digitalInfraModifier: 0.00006 } },
    'dpm_16': { id: 'dpm_16', name: 'นางสาวไทยรัฐ ไชยวิเศษ', description: 'รองนายกฯ ฝ่ายนวัตกรรม: สนับสนุนสตาร์ทอัพและเทคโนโลยีใหม่', effect: { startupGrowthModifier: 0.00005 } },
    'dpm_17': { id: 'dpm_17', name: 'นายสุชาติ ชมกลิ่น', description: 'รองนายกฯ ฝ่ายแรงงาน: เพิ่มโอกาสการจ้างงานและทักษะอาชีพ', effect: { employmentModifier: 0.00005 } },
    'dpm_18': { id: 'dpm_18', name: 'นางรัชดา ธนาดิเรก', description: 'รองนายกฯ ฝ่ายสื่อสารมวลชน: เสริมสร้างภาพลักษณ์ประเทศ', effect: { reputationModifier: 0.00003 } },
    'dpm_19': { id: 'dpm_19', name: 'นายสุทิน คลังแสง', description: 'รองนายกฯ ฝ่ายกลาโหม: พัฒนากองทัพและระบบความปลอดภัย', effect: { defenseModifier: 0.00004 } },
    'dpm_20': { id: 'dpm_20', name: 'นายธีรภัทร ประยูรสิทธิ', description: 'รองนายกฯ ฝ่ายการคลัง: เพิ่มประสิทธิภาพการจัดเก็บภาษี', effect: { taxRevenueModifier: 0.00005 } },
    'dpm_21': { id: 'dpm_21', name: 'นายสมชาย วงศ์สวัสดิ์', description: 'รองนายกฯ ฝ่ายบริหารราชการแผ่นดิน: ปรับปรุงระบบราชการ', effect: { adminEfficiencyModifier: 0.00004 } },
    'dpm_22': { id: 'dpm_22', name: 'นางสุดารัตน์ เกยุราพันธุ์', description: 'รองนายกฯ ฝ่ายสังคมสงเคราะห์: พัฒนาคุณภาพชีวิตผู้สูงอายุ', effect: { welfareModifier: 0.00005 } },
    'dpm_23': { id: 'dpm_23', name: 'นายกรณ์ จาติกวณิช', description: 'รองนายกฯ ฝ่ายการเงิน: เพิ่มประสิทธิภาพตลาดทุนและการลงทุน', effect: { financeModifier: 0.00005 } },
    'dpm_24': { id: 'dpm_24', name: 'นายปริญญ์ พานิชภักดิ์', description: 'รองนายกฯ ฝ่ายเทคโนโลยีทางการเงิน: ส่งเสริมระบบ e-Payment', effect: { fintechModifier: 0.00005 } },
    'dpm_25': { id: 'dpm_25', name: 'นางสาวพิมพ์รดา วงศ์ประยูร', description: 'รองนายกฯ ฝ่ายศิลปะและวัฒนธรรม: ส่งเสริมศิลปินและการท่องเที่ยวเชิงวัฒนธรรม', effect: { cultureModifier: 0.00004 } },
    'dpm_26': { id: 'dpm_26', name: 'นายสุรเกียรติ์ เสถียรไทย', description: 'รองนายกฯ ฝ่ายต่างประเทศ: เสริมสร้างความร่วมมือระหว่างประเทศ', effect: { diplomacyModifier: 0.00005 } },
    'dpm_27': { id: 'dpm_27', name: 'นายวิษณุ เครืองาม', description: 'รองนายกฯ ฝ่ายกฎหมาย: ปรับปรุงกฎหมายให้ทันสมัย', effect: { legalReformModifier: 0.00004 } },
    'dpm_28': { id: 'dpm_28', name: 'นางปิยะมาศ คงเจริญ', description: 'รองนายกฯ ฝ่ายสิทธิมนุษยชน: ส่งเสริมสิทธิเสรีภาพของประชาชน', effect: { humanRightsModifier: 0.00003 } },
    'dpm_29': { id: 'dpm_29', name: 'นายมิ่งขวัญ แสงสุวรรณ์', description: 'รองนายกฯ ฝ่ายเศรษฐกิจฐานราก: พัฒนาเศรษฐกิจท้องถิ่น', effect: { localEconomyModifier: 0.00005 } },
    'dpm_30': { id: 'dpm_30', name: 'นางสาวณัฐวดี สาระพันธ์', description: 'รองนายกฯ ฝ่ายสตรีและครอบครัว: เสริมบทบาทสตรีในสังคม', effect: { genderEqualityModifier: 0.00004 } },
    'dpm_31': { id: 'dpm_31', name: 'นายสุเทพ เทือกสุบรรณ', description: 'รองนายกฯ ฝ่ายความมั่นคงภายใน: เพิ่มประสิทธิภาพการป้องกันภัยภายในประเทศ', effect: { internalSecurityModifier: 0.00005 } },
    'dpm_32': { id: 'dpm_32', name: 'นายจาตุรนต์ ฉายแสง', description: 'รองนายกฯ ฝ่ายนโยบายสาธารณะ: ปรับปรุงนโยบายภาครัฐให้ตอบโจทย์ประชาชน', effect: { policyEfficiencyModifier: 0.00004 } },
    'dpm_33': { id: 'dpm_33', name: 'นางสาวสุรีย์พร พูนสุข', description: 'รองนายกฯ ฝ่ายแรงงานต่างชาติ: ควบคุมแรงงานต่างด้าวอย่างมีระบบ', effect: { migrantControlModifier: 0.00003 } },
    'dpm_34': { id: 'dpm_34', name: 'นายสุเมธ ตันติเวชกุล', description: 'รองนายกฯ ฝ่ายทรัพยากรน้ำ: บริหารจัดการน้ำเพื่อการเกษตร', effect: { waterManagementModifier: 0.00005 } },
    'dpm_35': { id: 'dpm_35', name: 'นางสาวศศินา แก้วศรี', description: 'รองนายกฯ ฝ่ายโลจิสติกส์: ลดต้นทุนขนส่งสินค้าทั่วประเทศ', effect: { logisticsModifier: 0.00005 } },
    'dpm_36': { id: 'dpm_36', name: 'นายอภิสิทธิ์ เวชชาชีวะ', description: 'รองนายกฯ ฝ่ายยุทธศาสตร์ชาติ: กำหนดทิศทางการพัฒนาระยะยาว', effect: { strategyModifier: 0.00004 } },
    'dpm_37': { id: 'dpm_37', name: 'นางสาวเบญจา หลุยเจริญ', description: 'รองนายกฯ ฝ่ายพลังงานสะอาด: สนับสนุนพลังงานแสงอาทิตย์และลม', effect: { greenEnergyModifier: 0.00005 } },
    'dpm_38': { id: 'dpm_38', name: 'นายธีระ วงศ์สมบัติ', description: 'รองนายกฯ ฝ่ายการคลังท้องถิ่น: เพิ่มรายได้องค์กรปกครองส่วนท้องถิ่น', effect: { localFinanceModifier: 0.00004 } },
    'dpm_39': { id: 'dpm_39', name: 'นายพงษ์ศักดิ์ รักตระกูล', description: 'รองนายกฯ ฝ่ายการท่องเที่ยวภายในประเทศ: กระตุ้นการท่องเที่ยวในประเทศ', effect: { domesticTourismModifier: 0.00005 } },
    'dpm_40': { id: 'dpm_40', name: 'นางสาวกมลชนก สุริยะ', description: 'รองนายกฯ ฝ่ายพาณิชย์อิเล็กทรอนิกส์: สนับสนุนธุรกิจออนไลน์', effect: { ecommerceModifier: 0.00005 } },
    'dpm_41': { id: 'dpm_41', name: 'นายปราโมทย์ นาคะสุวรรณ', description: 'รองนายกฯ ฝ่ายการปกครองท้องถิ่น: เสริมความเข้มแข็งของชุมชน', effect: { communityEmpowermentModifier: 0.00004 } },
    'dpm_42': { id: 'dpm_42', name: 'นางสาวอรอนงค์ บุญสว่าง', description: 'รองนายกฯ ฝ่ายความมั่นคงทางอาหาร: พัฒนาอุตสาหกรรมอาหารไทย', effect: { foodSecurityModifier: 0.00005 } },
    'dpm_43': { id: 'dpm_43', name: 'นายเจษฎา โชติรัตน์', description: 'รองนายกฯ ฝ่ายการลงทุนต่างประเทศ: ดึงดูดนักลงทุนต่างชาติ', effect: { fdiModifier: 0.00006 } },
    'dpm_44': { id: 'dpm_44', name: 'นางสาวธิดารัตน์ สุทธาวงศ์', description: 'รองนายกฯ ฝ่ายพัฒนาเมือง: ปรับปรุงโครงสร้างพื้นฐานเมืองใหญ่', effect: { urbanDevelopmentModifier: 0.00005 } },
    'dpm_45': { id: 'dpm_45', name: 'นายสมชาย พิชัย', description: 'รองนายกฯ ฝ่ายวิทยาศาสตร์: ส่งเสริมงานวิจัยและนวัตกรรม', effect: { scienceModifier: 0.00005 } },
    'dpm_46': { id: 'dpm_46', name: 'นายก้องภพ วงศ์ภักดี', description: 'รองนายกฯ ฝ่ายทรัพย์สินทางปัญญา: ปกป้องลิขสิทธิ์และนวัตกรรม', effect: { ipProtectionModifier: 0.00004 } },
    'dpm_47': { id: 'dpm_47', name: 'นางสาวนภัสสร ชัยชาญ', description: 'รองนายกฯ ฝ่ายวัฒนธรรมร่วมสมัย: ส่งเสริมอุตสาหกรรมบันเทิง', effect: { creativeIndustryModifier: 0.00005 } },
    'dpm_48': { id: 'dpm_48', name: 'นายพิชัย นริพทะพันธุ์', description: 'รองนายกฯ ฝ่ายพลังงานและอุตสาหกรรม: ยกระดับอุตสาหกรรมพลังงาน', effect: { industrialGrowthModifier: 0.00005 } },
    'dpm_49': { id: 'dpm_49', name: 'นางสาวจิราภรณ์ เกษมสุข', description: 'รองนายกฯ ฝ่ายสิ่งแวดล้อมเมือง: ลดคาร์บอนในเขตเมือง', effect: { urbanCarbonReductionModifier: 0.00004 } },
    'dpm_50': { id: 'dpm_50', name: 'นายพิเชฐ เชื้อเมืองพาน', description: 'รองนายกฯ ฝ่ายตรวจสอบ: ลดความเสี่ยงที่จะเกิด Event คอรัปชั่นในรัฐบาล', effect: { badEventChanceModifier: -0.05 } },
    'dpm_51': { id: 'dpm_51', name: 'นายพิธา ลิ้มเจริญรัตน์', description: 'รองนายกฯ ฝ่ายนโยบายปฏิรูป: ผลักดันการเปลี่ยนแปลงเชิงโครงสร้าง', effect: { reformModifier: 0.00006 } },
    'dpm_52': { id: 'dpm_52', name: 'นายวิโรจน์ ลักขณาอดิศร', description: 'รองนายกฯ ฝ่ายแรงงานและสวัสดิการ: ปกป้องสิทธิแรงงานและลดความเหลื่อมล้ำ', effect: { welfareEqualityModifier: 0.00005 } },
    'dpm_53': { id: 'dpm_53', name: 'พล.ต.อ. เสรีพิศุทธ์ เตมียเวส', description: 'รองนายกฯ ฝ่ายปราบปรามคอร์รัปชัน: ลดการทุจริตในภาครัฐ', effect: { antiCorruptionModifier: 0.00005 } },
    'dpm_54': { id: 'dpm_54', name: 'นายชัชชาติ สิทธิพันธุ์', description: 'รองนายกฯ ฝ่ายโครงสร้างพื้นฐานเมือง: พัฒนาเมืองให้น่าอยู่และยั่งยืน', effect: { smartCityModifier: 0.00006 } },
    'dpm_55': { id: 'dpm_55', name: 'นายกรณ์ จาติกวณิช', description: 'รองนายกฯ ฝ่ายเศรษฐกิจมหภาค: ปรับเสถียรภาพเศรษฐกิจและเงินเฟ้อ', effect: { macroEconomyModifier: 0.00005 } },
    'dpm_56': { id: 'dpm_56', name: 'นายศิริกัญญา ตันสกุล', description: 'รองนายกฯ ฝ่ายงบประมาณและการเงิน: เพิ่มความโปร่งใสในการใช้จ่ายงบ', effect: { budgetTransparencyModifier: 0.00005 } },
    'dpm_57': { id: 'dpm_57', name: 'นายชัยธวัช ตุลาธน', description: 'รองนายกฯ ฝ่ายยุทธศาสตร์ก้าวไกล: ผลักดันนโยบายดิจิทัลและการเปลี่ยนผ่านพลังงาน', effect: { digitalTransitionModifier: 0.00005 } },
    'dpm_58': { id: 'dpm_58', name: 'นายเศรษฐา ทวีสิน', description: 'รองนายกฯ ฝ่ายเศรษฐกิจเพื่อประชาชน: กระตุ้นการบริโภคภายในประเทศ', effect: { domesticDemandModifier: 0.00006 } },
    'dpm_59': { id: 'dpm_59', name: 'ม.ร.ว.ปรีดิยาธร เทวกุล', description: 'รองนายกฯ ฝ่ายพลังงาน: บริหารจัดการด้านพลังงาน ลดต้นทุนให้ภาคอุตสาหกรรม', effect: { businessCost_factory: -0.08 } },
    'dpm_60': { id: 'dpm_60', name: 'นายไตรรงค์ สุวรรณคีรี', description: 'รองนายกฯ ฝ่ายตรวจสอบ: ลดความเสี่ยงที่จะเกิด Event คอรัปชั่นในรัฐบาล', effect: { badEventChanceModifier: -0.05 } },
    'dpm_61': { id: 'dpm_61', name: 'นายจุรินทร์ ลักษณวิศิษฏ์', description: 'รองนายกฯ ฝ่ายพาณิชย์และการค้า: เปิดตลาดใหม่ในภูมิภาค', effect: { regionalTradeModifier: 0.00005 } },
    'dpm_62': { id: 'dpm_62', name: 'นายสันติ พร้อมพัฒน์', description: 'รองนายกฯ ฝ่ายการคลังและภาษี: ปรับปรุงระบบภาษีสมัยใหม่', effect: { taxReformModifier: 0.00004 } },
    'dpm_63': { id: 'dpm_63', name: 'นายภูมิธรรม เวชยชัย', description: 'รองนายกฯ ฝ่ายการเมืองและประชาธิปไตย: เสริมสร้างธรรมาภิบาล', effect: { governanceModifier: 0.00005 } },
    'dpm_64': { id: 'dpm_64', name: 'นายธนกร วังบุญคงชนะ', description: 'รองนายกฯ ฝ่ายการสื่อสารและนวัตกรรมสังคม: พัฒนาเทคโนโลยีเพื่อการสื่อสารของรัฐ', effect: { govTechModifier: 0.00004 } },
    'dpm_65': { id: 'dpm_65', name: 'นายอรรถวิชช์ สุวรรณภักดี', description: 'รองนายกฯ ฝ่ายเศรษฐกิจเมืองใหม่: ส่งเสริมสตาร์ทอัพและเศรษฐกิจเมือง', effect: { urbanStartupModifier: 0.00005 } },
    'dpm_66': { id: 'dpm_66', name: 'นายเทวัญ ลิปตพัลลภ', description: 'รองนายกฯ ฝ่ายศาสนาและวัฒนธรรมไทย: เสริมความเข้มแข็งของศาสนาในสังคม', effect: { religionModifier: 0.00003 } },
    'dpm_67': { id: 'dpm_67', name: 'นายณัฏฐพล ทีปสุวรรณ', description: 'รองนายกฯ ฝ่ายการศึกษาเอกชน: ส่งเสริมความร่วมมือภาครัฐและเอกชนด้านการศึกษา', effect: { educationPrivateModifier: 0.00004 } },
    'dpm_68': { id: 'dpm_68', name: 'นายอภิรักษ์ โกษะโยธิน', description: 'รองนายกฯ ฝ่ายนวัตกรรมอาหาร: พัฒนาอุตสาหกรรมเกษตรสมัยใหม่', effect: { agriInnovationModifier: 0.00005 } },
    'dpm_69': { id: 'dpm_69', name: 'นายสมชาย แสวงการ', description: 'รองนายกฯ ฝ่ายยุทธศาสตร์ชาติและความมั่นคง: วางแผนยุทธศาสตร์ระยะยาว', effect: { nationalStrategyModifier: 0.00005 } },
    'dpm_70': { id: 'dpm_70', name: 'นายพงศ์เทพ เทพกาญจนา', description: 'รองนายกฯ ฝ่ายกฎหมายและยุติธรรม: ปรับปรุงระบบศาลและกระบวนการยุติธรรม', effect: { justiceModifier: 0.00004 } },
};

const MINISTER_CANDIDATES = {
// 1. สำนักนายกรัฐมนตรี (pmo)
    // 1. สำนักนายกรัฐมนตรี (pmo)
    'pmo_01': { id: 'pmo_01', name: 'นายวิษณุ เครืองาม', ministry: 'pmo', description: 'เนติบริกรมือฉมัง เพิ่มความเสถียรของรัฐบาล ลดโอกาสเกิด Event แย่ๆ', effect: { badEventChanceModifier: -0.05, upkeepCost: 150000 } },
    'pmo_02': { id: 'pmo_02', name: 'นายสุรนันทน์ เวชชาชีวะ', ministry: 'pmo', description: 'โฆษกฝีปากกล้า เพิ่ม Public Opinion ได้ดีเยี่ยม', effect: { publicOpinionModifier: 5, upkeepCost: 120000 } },
    'pmo_03': { id: 'pmo_03', name: 'นายสมศักดิ์ เทพสุทิน', ministry: 'pmo', description: 'นักการเมืองลายคราม ชำนาญการเจรจา เพิ่มโอกาสสำเร็จของนโยบาย', effect: { policySuccessBonus: 0.05, upkeepCost: 180000 } },
    'pmo_04': { id: 'pmo_04', name: 'คุณหญิงสุดารัตน์ เกยุราพันธุ์', ministry: 'pmo', description: 'เน้นนโยบายฐานราก เพิ่มความนิยม แต่ใช้งบประมาณสูง', effect: { publicOpinionModifier: 3, upkeepCostModifier: 0.02, upkeepCost: 200000 } },
    'pmo_05': { id: 'pmo_05', name: 'นายธนาธร จึงรุ่งเรืองกิจ', ministry: 'pmo', description: 'นักธุรกิจรุ่นใหม่ เพิ่ม GDP Growth แต่ลดความนิยมในกลุ่มอนุรักษ์นิยม', effect: { gdpGrowthModifier: 0.000015, publicOpinionModifier: -1, upkeepCost: 160000 } },
    'pmo_06': { id: 'pmo_06', name: 'นายอภิสิทธิ์ เวชชาชีวะ', ministry: 'pmo', description: 'ภาพลักษณ์ดี เพิ่มความเชื่อมั่นระหว่างประเทศ', effect: { eventChance_tradeDeal: 0.05, upkeepCost: 140000 } },
    'pmo_07': { id: 'pmo_07', name: 'นายชัชชาติ สิทธิพันธุ์', ministry: 'pmo', description: 'ทำงานหนัก โปร่งใส เพิ่มประสิทธิภาพการทำงานของข้าราชการ', effect: { upkeepCostModifier: -0.05, upkeepCost: 250000 } },
    'pmo_08': { id: 'pmo_08', name: 'ร.อ.ธรรมนัส พรหมเผ่า', ministry: 'pmo', description: 'สายแข็ง แก้ปัญหาเด็ดขาด เพิ่มความนิยมในพื้นที่ แต่เสี่ยงต่อ Event เชิงลบ', effect: { publicOpinionModifier: 4, badEventChanceModifier: 0.02, upkeepCost: 220000 } },
    'pmo_09': { id: 'pmo_09', name: 'นายอนุทิน ชาญวีรกูล', ministry: 'pmo', description: 'เน้นแก้ปัญหาปากท้อง เพิ่มความสุขให้ประชาชน', effect: { happinessModifier: 3, upkeepCost: 180000 } },
    'pmo_10': { id: 'pmo_10', name: 'นายกรณ์ จาติกวณิช', ministry: 'pmo', description: 'ผู้เชี่ยวชาญการคลัง เพิ่มประสิทธิภาพธุรกิจสายการเงิน', effect: { businessEfficiency_financial: 0.15, upkeepCost: 170000 } },
    'pmo_11': { id: 'pmo_11', name: 'นายพิธา ลิ้มเจริญรัตน์', ministry: 'pmo', description: 'เน้นปฏิรูปโครงสร้าง เพิ่มนวัตกรรมและเทคโนโลยี', effect: { techInnovationModifier: 0.00003, reformSpeed: 0.05, upkeepCost: 190000 } },
    'pmo_12': { id: 'pmo_12', name: 'นายประวิตร วงษ์สุวรรณ', ministry: 'pmo', description: 'กำกับดูแลความมั่นคง สร้างเสถียรภาพทางการเมือง', effect: { stabilityModifier: 0.05, securityModifier: 0.00002, upkeepCost: 240000 } },
    'pmo_13': { id: 'pmo_13', name: 'นายสุเทพ เทือกสุบรรณ', ministry: 'pmo', description: 'นักการเมืองผู้มากบารมี เพิ่มอำนาจในการผลักดันกฎหมาย', effect: { legislativeSupport: 0.04, upkeepCost: 210000 } },
    'pmo_14': { id: 'pmo_14', name: 'นายจาตุรนต์ ฉายแสง', ministry: 'pmo', description: 'เน้นการศึกษาและประชาธิปไตย เพิ่ม Public Opinion ในกลุ่มนักเรียน', effect: { educationModifier: 0.00002, publicOpinionModifier: 2, upkeepCost: 150000 } },
    'pmo_15': { id: 'pmo_15', name: 'นางสาวแพทองธาร ชินวัตร', ministry: 'pmo', description: 'ตัวแทนคนรุ่นใหม่ กระตุ้นเศรษฐกิจดิจิทัล', effect: { digitalEconomyModifier: 0.00004, upkeepCost: 180000 } },
    'pmo_16': { id: 'pmo_16', name: 'นายวราวุธ ศิลปอาชา', ministry: 'pmo', description: 'เน้นการอนุรักษ์สิ่งแวดล้อมและทรัพยากรธรรมชาติ', effect: { environmentModifier: 0.00003, forestRegenModifier: 0.00003, upkeepCost: 160000 } },
    'pmo_17': { id: 'pmo_17', name: 'นายจุรินทร์ ลักษณวิศิษฏ์', ministry: 'pmo', description: 'กำกับดูแลด้านการค้าและพาณิชย์ เพิ่มยอดส่งออก', effect: { exportModifier: 0.00003, upkeepCost: 170000 } },
    'pmo_18': { id: 'pmo_18', name: 'นายสุพัฒนพงษ์ พันธ์มีเชาว์', ministry: 'pmo', description: 'ผู้เชี่ยวชาญด้านพลังงานและเศรษฐกิจ เพิ่มการลงทุนภาคอุตสาหกรรม', effect: { industrialGrowthModifier: 0.00003, upkeepCost: 190000 } },
    'pmo_19': { id: 'pmo_19', name: 'นายศักดิ์สยาม ชิดชอบ', ministry: 'pmo', description: 'เน้นการคมนาคมและโครงสร้างพื้นฐาน ลดต้นทุนโลจิสติกส์', effect: { logisticsModifier: -0.05, upkeepCost: 200000 } },
    'pmo_20': { id: 'pmo_20', name: 'นายพิพัฒน์ รัชกิจประการ', ministry: 'pmo', description: 'ส่งเสริมการท่องเที่ยว เพิ่มรายได้จากการท่องเที่ยวต่างชาติ', effect: { tourismModifier: 0.00005, upkeepCost: 180000 } },
    'pmo_21': { id: 'pmo_21', name: 'นายชัยวุฒิ ธนาคมานุสรณ์', ministry: 'pmo', description: 'พัฒนาระบบดิจิทัลของรัฐ เพิ่มประสิทธิภาพบริการภาครัฐ', effect: { govTechModifier: 0.00003, upkeepCost: 160000 } },
    'pmo_22': { id: 'pmo_22', name: 'นางกนกวรรณ วิลาวัลย์', ministry: 'pmo', description: 'ดูแลด้านการศึกษาและวัฒนธรรมพื้นฐาน', effect: { educationModifier: 0.00002, upkeepCost: 130000 } },
    'pmo_23': { id: 'pmo_23', name: 'นายเฉลิมชัย ศรีอ่อน', ministry: 'pmo', description: 'ดูแลด้านการเกษตรและสหกรณ์ เพิ่มผลผลิตทางการเกษตร', effect: { agricultureModifier: 0.00003, upkeepCost: 170000 } },
    'pmo_24': { id: 'pmo_24', name: 'นายสุชาติ ชมกลิ่น', ministry: 'pmo', description: 'ดูแลด้านแรงงาน เพิ่มการจ้างงานและทักษะอาชีพ', effect: { employmentModifier: 0.00004, upkeepCost: 180000 } },
    'pmo_25': { id: 'pmo_25', name: 'นางมนัญญา ไทยเศรษฐ์', ministry: 'pmo', description: 'เน้นการพัฒนาสังคมและสวัสดิการ ลดความเหลื่อมล้ำ', effect: { equalityModifier: 0.00003, upkeepCost: 150000 } },
    'pmo_26': { id: 'pmo_26', name: 'นายสุทิน คลังแสง', ministry: 'pmo', description: 'ดูแลด้านกลาโหมและความมั่นคงทางทหาร', effect: { defenseModifier: 0.00003, upkeepCost: 190000 } },
    'pmo_27': { id: 'pmo_27', name: 'นายเสรี ศุภราทิตย์', ministry: 'pmo', description: 'ผู้เชี่ยวชาญด้านน้ำและภัยพิบัติ ปรับปรุงการจัดการทรัพยากรน้ำ', effect: { waterManagementModifier: 0.00004, upkeepCost: 140000 } },
    'pmo_28': { id: 'pmo_28', name: 'นายมิ่งขวัญ แสงสุวรรณ์', ministry: 'pmo', description: 'ส่งเสริมเศรษฐกิจฐานรากและ SMEs', effect: { localEconomyModifier: 0.00004, upkeepCost: 160000 } },
    'pmo_29': { id: 'pmo_29', name: 'นางสาวตรีนุช เทียนทอง', ministry: 'pmo', description: 'ดูแลด้านเยาวชนและกีฬา เพิ่มศักยภาพด้านกีฬา', effect: { youthDevelopmentModifier: 0.00002, upkeepCost: 130000 } },
    'pmo_30': { id: 'pmo_30', name: 'พล.ต.อ. เสรีพิศุทธ์ เตมียเวส', ministry: 'pmo', description: 'ปราบปรามคอร์รัปชัน เพิ่มความเชื่อมั่นในภาครัฐ', effect: { antiCorruptionModifier: 0.00005, upkeepCost: 200000 } },
    'pmo_31': { id: 'pmo_31', name: 'นายชวน หลีกภัย', ministry: 'pmo', description: 'นักการเมืองอาวุโส สร้างภาพลักษณ์ที่ดีด้านความซื่อสัตย์', effect: { reputationModifier: 0.05, upkeepCost: 120000 } },
    'pmo_32': { id: 'pmo_32', name: 'นายไตรรงค์ สุวรรณคีรี', ministry: 'pmo', description: 'ผู้เชี่ยวชาญด้านการเงิน เพิ่มเสถียรภาพทางการคลัง', effect: { financeStabilityModifier: 0.00003, upkeepCost: 150000 } },
    'pmo_33': { id: 'pmo_33', name: 'นายพงศ์เทพ เทพกาญจนา', ministry: 'pmo', description: 'เน้นปฏิรูปกฎหมายและกระบวนการยุติธรรม', effect: { legalReformModifier: 0.00003, upkeepCost: 140000 } },
    'pmo_34': { id: 'pmo_34', name: 'นายณัฏฐพล ทีปสุวรรณ', ministry: 'pmo', description: 'ดูแลด้านการศึกษาและเทคโนโลยีการศึกษา', effect: { edTechModifier: 0.00003, upkeepCost: 160000 } },
    'pmo_35': { id: 'pmo_35', name: 'นายอภิรักษ์ โกษะโยธิน', ministry: 'pmo', description: 'เน้นการพัฒนาเมืองและสมาร์ทซิตี้', effect: { smartCityModifier: 0.00004, upkeepCost: 180000 } },
    'pmo_36': { id: 'pmo_36', name: 'นางสาวศิริกัญญา ตันสกุล', ministry: 'pmo', description: 'ผู้เชี่ยวชาญด้านงบประมาณและการคลัง เพิ่มความโปร่งใสการใช้จ่าย', effect: { budgetTransparencyModifier: 0.00004, upkeepCost: 170000 } },
    'pmo_37': { id: 'pmo_37', name: 'นายเศรษฐา ทวีสิน', ministry: 'pmo', description: 'กระตุ้นการบริโภคในประเทศและอสังหาริมทรัพย์', effect: { domesticDemandModifier: 0.00005, upkeepCost: 210000 } },
    'pmo_38': { id: 'pmo_38', name: 'นายวิโรจน์ ลักขณาอดิศร', ministry: 'pmo', description: 'เน้นสวัสดิการแรงงานและปกป้องสิทธิผู้บริโภค', effect: { welfareEqualityModifier: 0.00004, upkeepCost: 190000 } },
    'pmo_39': { id: 'pmo_39', name: 'นายกรณ์ จาติกวณิช ', ministry: 'pmo', description: 'ส่งเสริม FinTech และนวัตกรรมทางการเงิน', effect: { fintechModifier: 0.00003, upkeepCost: 170000 } },
    'pmo_40': { id: 'pmo_40', name: 'นายธนกร วังบุญคงชนะ', ministry: 'pmo', description: 'โฆษกและประชาสัมพันธ์ภาครัฐ สร้างการรับรู้ของนโยบาย', effect: { policyAwareness: 0.05, upkeepCost: 140000 } },
    'pmo_41': { id: 'pmo_41', name: 'นายเทวัญ ลิปตพัลลภ', ministry: 'pmo', description: 'ดูแลด้านศาสนา ศิลปวัฒนธรรม และการท่องเที่ยวเชิงวัฒนธรรม', effect: { cultureModifier: 0.00003, upkeepCost: 150000 } },
    'pmo_42': { id: 'pmo_42', name: 'นายสันติ พร้อมพัฒน์', ministry: 'pmo', description: 'ดูแลด้านการคลังและภาษีท้องถิ่น เพิ่มรายได้ท้องถิ่น', effect: { localFinanceModifier: 0.00003, upkeepCost: 160000 } },
    'pmo_43': { id: 'pmo_43', name: 'นายภูมิธรรม เวชยชัย', ministry: 'pmo', description: 'เน้นการเมืองและประชาธิปไตย สร้างธรรมาภิบาล', effect: { governanceModifier: 0.00004, upkeepCost: 170000 } },
    'pmo_44': { id: 'pmo_44', name: 'นายวรชัย เหมะ', ministry: 'pmo', description: 'สายมวลชน เพิ่มความนิยมในพื้นที่ชนบท', effect: { publicOpinionModifier: 3, ruralSupport: 0.05, upkeepCost: 180000 } },
    'pmo_45': { id: 'pmo_45', name: 'นายสมคิด จาตุศรีพิทักษ์ ', ministry: 'pmo', description: 'เน้นเศรษฐกิจภาพรวมและส่งเสริมการลงทุนต่างประเทศ', effect: { fdiModifier: 0.00004, gdpGrowthModifier: 0.00001, upkeepCost: 220000 } },
    'pmo_46': { id: 'pmo_46', name: 'นายวุฒิสาร ตันไชย', ministry: 'pmo', description: 'ผู้เชี่ยวชาญด้านรัฐธรรมนูญและกฎหมายมหาชน', effect: { legalStabilityModifier: 0.03, upkeepCost: 140000 } },
    'pmo_47': { id: 'pmo_47', name: 'นางสาวรสนา โตสิตระกูล', ministry: 'pmo', description: 'เน้นการตรวจสอบพลังงานและทรัพยากร ลดการผูกขาด', effect: { energyReformModifier: 0.00003, upkeepCost: 150000 } },
    'pmo_48': { id: 'pmo_48', name: 'นายพิชัย นริพทะพันธุ์', ministry: 'pmo', description: 'เน้นเศรษฐกิจมหภาคและอุตสาหกรรมพลังงาน', effect: { macroEconomyModifier: 0.00004, upkeepCost: 160000 } },
    'pmo_49': { id: 'pmo_49', name: 'นายปราโมทย์ นาคะสุวรรณ', ministry: 'pmo', description: 'ดูแลการปกครองท้องถิ่นและเสริมสร้างชุมชนเข้มแข็ง', effect: { communityEmpowermentModifier: 0.00003, upkeepCost: 140000 } },
    'pmo_50': { id: 'pmo_50', name: 'นางสาวเบญจา หลุยเจริญ', ministry: 'pmo', description: 'ส่งเสริมพลังงานสะอาดและลดการปล่อยคาร์บอน', effect: { greenEnergyModifier: 0.00004, urbanCarbonReductionModifier: 0.00002, upkeepCost: 170000 } },
    'pmo_51': { id: 'pmo_51', name: 'นางสุดารัตน์ เกยุราพันธุ์ ', ministry: 'pmo', description: 'พัฒนาคุณภาพชีวิตผู้สูงอายุและสวัสดิการสังคม', effect: { welfareModifier: 0.00004, upkeepCost: 190000 } },
    'pmo_52': { id: 'pmo_52', name: 'นายพงษ์ศักดิ์ รักตระกูล', ministry: 'pmo', description: 'กระตุ้นการท่องเที่ยวภายในประเทศและท้องถิ่น', effect: { domesticTourismModifier: 0.00004, upkeepCost: 160000 } },
    'pmo_53': { id: 'pmo_53', name: 'นายเจษฎา โชติรัตน์', ministry: 'pmo', description: 'ดูแลด้านการลงทุนและเศรษฐกิจระหว่างประเทศ', effect: { internationalInvestmentModifier: 0.00005, upkeepCost: 180000 } },
    'pmo_54': { id: 'pmo_54', name: 'นางสาวธิดารัตน์ สุทธาวงศ์', ministry: 'pmo', description: 'พัฒนาเมืองใหญ่และโครงสร้างพื้นฐานเขตเมือง', effect: { urbanDevelopmentModifier: 0.00004, upkeepCost: 170000 } },
    'pmo_55': { id: 'pmo_55', name: 'นายสมชาย พิชัย', ministry: 'pmo', description: 'ส่งเสริมวิทยาศาสตร์ การวิจัยและพัฒนา', effect: { scienceModifier: 0.00004, upkeepCost: 150000 } },
    'pmo_56': { id: 'pmo_56', name: 'นายก้องภพ วงศ์ภักดี', ministry: 'pmo', description: 'ปกป้องทรัพย์สินทางปัญญาและลิขสิทธิ์ ส่งเสริมนวัตกรรม', effect: { ipProtectionModifier: 0.00003, upkeepCost: 140000 } },
    'pmo_57': { id: 'pmo_57', name: 'นางสาวนภัสสร ชัยชาญ', ministry: 'pmo', description: 'ส่งเสริมอุตสาหกรรมสร้างสรรค์และวัฒนธรรมร่วมสมัย', effect: { creativeIndustryModifier: 0.00004, upkeepCost: 160000 } },
    'pmo_58': { id: 'pmo_58', name: 'นายสมชาย แสวงการ', ministry: 'pmo', description: 'วางแผนยุทธศาสตร์ชาติระยะยาวและกำกับดูแลความมั่นคง', effect: { nationalStrategyModifier: 0.00004, upkeepCost: 180000 } },
    'pmo_59': { id: 'pmo_59', name: 'นายธีรภัทร ประยูรสิทธิ', ministry: 'pmo', description: 'เน้นการจัดเก็บภาษีและรายได้รัฐบาลอย่างมีประสิทธิภาพ', effect: { taxRevenueModifier: 0.00004, upkeepCost: 170000 } },
    'pmo_60': { id: 'pmo_60', name: 'นายสมชาย วงศ์สวัสดิ์', ministry: 'pmo', description: 'ปรับปรุงระบบราชการและเพิ่มประสิทธิภาพการบริหารแผ่นดิน', effect: { adminEfficiencyModifier: 0.00003, upkeepCost: 150000 } },
    'pmo_61': { id: 'pmo_61', name: 'นางรัชดา ธนาดิเรก', ministry: 'pmo', description: 'โฆษกและสื่อสารมวลชน เสริมสร้างภาพลักษณ์ที่ดีของประเทศ', effect: { reputationModifier: 0.03, upkeepCost: 130000 } },
    'pmo_62': { id: 'pmo_62', name: 'นายสุรเกียรติ์ เสถียรไทย', ministry: 'pmo', description: 'ดูแลด้านต่างประเทศและส่งเสริมความสัมพันธ์ระหว่างประเทศ', effect: { diplomacyModifier: 0.00004, upkeepCost: 160000 } },
    'pmo_63': { id: 'pmo_63', name: 'นายปริญญ์ พานิชภักดิ์', ministry: 'pmo', description: 'ส่งเสริมการลงทุนในตลาดทุนและนวัตกรรมใหม่', effect: { investmentModifier: 0.00003, upkeepCost: 150000 } },
    'pmo_64': { id: 'pmo_64', name: 'นางสาวพิมพ์รดา วงศ์ประยูร', ministry: 'pmo', description: 'ส่งเสริมศิลปะท้องถิ่นและการท่องเที่ยวเชิงวัฒนธรรม', effect: { cultureLocalModifier: 0.00003, upkeepCost: 140000 } },
    'pmo_65': { id: 'pmo_65', name: 'นางสาวอรอนงค์ บุญสว่าง', ministry: 'pmo', description: 'พัฒนาอุตสาหกรรมอาหารไทยและความมั่นคงทางอาหาร', effect: { foodSecurityModifier: 0.00004, upkeepCost: 160000 } },
    'pmo_66': { id: 'pmo_66', name: 'นางสาวณัฐวดี สาระพันธ์', ministry: 'pmo', description: 'ส่งเสริมบทบาทสตรีและความเท่าเทียมทางเพศ', effect: { genderEqualityModifier: 0.00003, upkeepCost: 140000 } },
    'pmo_67': { id: 'pmo_67', name: 'นายอรรถวิชช์ สุวรรณภักดี', ministry: 'pmo', description: 'เน้นเศรษฐกิจเมืองใหม่และสนับสนุนสตาร์ทอัพในเขตเมือง', effect: { urbanStartupModifier: 0.00004, upkeepCost: 170000 } },
    'pmo_68': { id: 'pmo_68', name: 'นายวิษณุ เครืองาม ', ministry: 'pmo', description: 'กำกับดูแลด้านกฎหมายและความโปร่งใสของรัฐบาล', effect: { policyEfficiencyModifier: 0.00003, badEventChanceModifier: -0.02, upkeepCost: 160000 } },
    'pmo_69': { id: 'pmo_69', name: 'นางปิยะมาศ คงเจริญ', ministry: 'pmo', description: 'ส่งเสริมสิทธิมนุษยชนและเสรีภาพของประชาชน', effect: { humanRightsModifier: 0.00004, upkeepCost: 150000 } },
    'pmo_70': { id: 'pmo_70', name: 'นางสาวสุรีย์พร พูนสุข', ministry: 'pmo', description: 'บริหารจัดการแรงงานต่างชาติอย่างเป็นระบบ', effect: { migrantControlModifier: 0.00002, upkeepCost: 140000 } },
// 2. กระทรวงกลาโหม (defence)
'defence_01': { id: 'defence_01', name: 'พล.อ.ประยุทธ์ จันทร์โอชา', ministry: 'defence', description: 'เน้นความมั่นคง เพิ่ม Public Opinion อย่างมาก แต่ลดการเติบโต GDP', effect: { publicOpinionModifier: 6, gdpGrowthModifier: -0.000005, upkeepCost: 350000 } },
'defence_02': { id: 'defence_02', name: 'พล.อ.ประวิตร วงษ์สุวรรณ', ministry: 'defence', description: 'สายสัมพันธ์กว้างขวาง ลดความขัดแย้งทางการเมือง เพิ่มเสถียรภาพ', effect: { publicOpinionModifier: 4, upkeepCost: 300000 } },
'defence_03': { id: 'defence_03', name: 'นายสุทิน คลังแสง', ministry: 'defence', description: 'พลเรือนคุมทหาร ลดงบประมาณกองทัพลงอย่างมีนัยสำคัญ', effect: { upkeepCostModifier: -0.15, upkeepCost: 120000 } },
'defence_04': { id: 'defence_04', name: 'พล.ต.อ.เสรีพิศุทธ์ เตมียเวส', ministry: 'defence', description: 'มือปราบตงฉิน ลดโอกาสเกิด Event คอรัปชั่น', effect: { badEventChanceModifier: -0.03, upkeepCost: 180000 } },
'defence_05': { id: 'defence_05', name: 'พล.อ.อนุพงษ์ เผ่าจินดา', ministry: 'defence', description: 'นักบริหารจัดการ เพิ่มประสิทธิภาพการใช้จ่ายงบประมาณ', effect: { upkeepCostModifier: -0.08, upkeepCost: 150000 } },
'defence_06': { id: 'defence_06', name: 'พล.อ.อ.สุกำพล สุวรรณทัต', ministry: 'defence', description: 'เน้นจัดซื้อยุทโธปกรณ์ เพิ่มค่าใช้จ่าย แต่เพิ่มความนิยม', effect: { upkeepCostModifier: 0.1, publicOpinionModifier: 3, upkeepCost: 400000 } },
'defence_07': { id: 'defence_07', name: 'นายวิโรจน์ ลักขณาอดิศร', ministry: 'defence', description: 'ปฏิรูปกองทัพ ลดขนาด เพิ่มประสิทธิภาพ แต่ลด Public Opinion ในกลุ่มทหาร', effect: { upkeepCostModifier: -0.1, publicOpinionModifier: -2, upkeepCost: 160000 } },
'defence_08': { id: 'defence_08', name: 'พล.ร.อ.สถิรพันธุ์ เกยานนท์', ministry: 'defence', description: 'เน้นความมั่นคงทางทะเล ส่งเสริมการค้า', effect: { gdpGrowthModifier: 0.00001, upkeepCost: 180000 } },
'defence_09': { id: 'defence_09', name: 'พล.อ.ชัยสิทธิ์ ชินวัตร', ministry: 'defence', description: 'เน้นความสัมพันธ์กับกองทัพมิตรประเทศ', effect: { eventChance_tradeDeal: 0.03, upkeepCost: 170000 } },
'defence_10': { id: 'defence_10', name: 'พล.อ.บุญรอด สมทัศน์', ministry: 'defence', description: 'ผู้ใหญ่ใจดี เพิ่มขวัญและกำลังใจให้ทหาร เพิ่มความสุขโดยรวม', effect: { happinessModifier: 2, upkeepCost: 140000 } },
'defence_11': { id: 'defence_11', name: 'พล.อ.ชวลิต ยงใจยุทธ', ministry: 'defence', description: 'นักยุทธศาสตร์การเมือง เพิ่มโอกาสสำเร็จของนโยบายสำคัญ', effect: { policySuccessBonus: 0.07, upkeepCost: 200000 } },
'defence_12': { id: 'defence_12', name: 'นายชวน หลีกภัย', ministry: 'defence', description: 'ภาพลักษณ์ซื่อสัตย์ เพิ่มความเชื่อมั่นและความโปร่งใสในงบกลาโหม', effect: { budgetTransparencyModifier: 0.05, upkeepCost: 130000 } },
'defence_13': { id: 'defence_13', name: 'น.ส.ยิ่งลักษณ์ ชินวัตร', ministry: 'defence', description: 'พลเรือนหญิงคนแรก เพิ่มความนิยมในกลุ่มฐานเสียง ลดความขัดแย้งกับต่างชาติ', effect: { publicOpinionModifier: 5, diplomacyModifier: 0.00001, upkeepCost: 190000 } },
'defence_14': { id: 'defence_14', name: 'พล.อ.ธรรมรักษ์ อิสรางกูร ณ อยุธยา', ministry: 'defence', description: 'นักการทหารผู้ชำนาญการ เพิ่มความร่วมมือด้านความมั่นคงระดับภูมิภาค', effect: { regionalSecurityModifier: 0.00002, upkeepCost: 180000 } },
'defence_15': { id: 'defence_15', name: 'พล.อ.อ.สิทธิ เศวตศิลา', ministry: 'defence', description: 'เน้นการต่างประเทศและความสัมพันธ์ระหว่างทัพอากาศ', effect: { internationalCooperation: 0.05, upkeepCost: 160000 } },
'defence_16': { id: 'defence_16', name: 'พล.อ.สมทัต อัตตะนันทน์', ministry: 'defence', description: 'นักพัฒนาบุคลากร เน้นการฝึกอบรมและเพิ่มทักษะทหาร', effect: { personnelEfficiencyModifier: 0.00003, upkeepCost: 150000 } },
'defence_17': { id: 'defence_17', name: 'พล.อ.อ.วรนาถ อภิจารี', ministry: 'defence', description: 'ผู้เชี่ยวชาญด้านเทคโนโลยีการบินและยุทโธปกรณ์สมัยใหม่', effect: { techAdoptionModifier: 0.00004, upkeepCost: 220000 } },
'defence_18': { id: 'defence_18', name: 'พล.ร.อ.บรรณวิทย์ เกษมทรัพย์', ministry: 'defence', description: 'เน้นการปราบปรามการทุจริตในกองทัพเรือ', effect: { antiCorruptionModifier: 0.00003, upkeepCost: 170000 } },
'defence_19': { id: 'defence_19', name: 'พล.อ.อ.ประจิน จั่นตอง', ministry: 'defence', description: 'นักบริหารจัดการโครงสร้างพื้นฐานด้านความมั่นคง', effect: { infrastructureEfficiencyModifier: 0.00002, upkeepCost: 190000 } },
'defence_20': { id: 'defence_20', name: 'พล.อ.อุดมเดช สีตบุตร', ministry: 'defence', description: 'สายกำลังรบ เพิ่มประสิทธิภาพในการป้องกันชายแดน', effect: { borderSecurityModifier: 0.00003, upkeepCost: 200000 } },
'defence_21': { id: 'defence_21', name: 'พล.อ.อ.ชัยพฤกษ์ ดิษยะศริน', ministry: 'defence', description: 'เน้นการพัฒนาขีดความสามารถด้านไซเบอร์ของกองทัพ', effect: { cyberSecurityModifier: 0.00004, upkeepCost: 210000 } },
'defence_22': { id: 'defence_22', name: 'พล.ร.อ.ลือชัย รุดดิษฐ์', ministry: 'defence', description: 'นักพัฒนาองค์กร ปรับปรุงการบริหารจัดการภายในกองทัพเรือ', effect: { adminEfficiencyModifier: 0.00002, upkeepCost: 160000 } },
'defence_23': { id: 'defence_23', name: 'พล.อ.ชัยชาญ ช้างมงคล', ministry: 'defence', description: 'สายเสนาธิการ เน้นการวางแผนยุทธศาสตร์อย่างรอบด้าน', effect: { strategyModifier: 0.00003, upkeepCost: 180000 } },
'defence_24': { id: 'defence_24', name: 'พล.อ.ณรงค์พันธ์ จิตต์แก้วแท้', ministry: 'defence', description: 'เน้นการปรับปรุงและพัฒนากำลังพลทหารบก', effect: { armyModernizationModifier: 0.00004, upkeepCost: 230000 } },
'defence_25': { id: 'defence_25', name: 'พล.อ.เฉลิมพล ศรีสวัสดิ์', ministry: 'defence', description: 'ผู้บัญชาการทหารสูงสุด สร้างความร่วมมือระหว่างเหล่าทัพ', effect: { jointOperationModifier: 0.00003, upkeepCost: 200000 } },
'defence_26': { id: 'defence_26', name: 'พล.อ.อ.มานัต วงษ์วาทย์', ministry: 'defence', description: 'เน้นความมั่นคงทางอากาศและการป้องกันภัยทางอากาศ', effect: { airDefenseModifier: 0.00003, upkeepCost: 210000 } },
'defence_27': { id: 'defence_27', name: 'พล.ร.อ.ชาติชาย ศรีวรขาน', ministry: 'defence', description: 'เน้นการรักษาสิ่งแวดล้อมทางทะเลและทรัพยากร', effect: { marineConservationModifier: 0.00002, upkeepCost: 150000 } },
'defence_28': { id: 'defence_28', name: 'พล.อ.อ.อิทธพร ศุภวงศ์', ministry: 'defence', description: 'นักเจรจา จัดการความขัดแย้งทางการทหารอย่างมีประสิทธิภาพ', effect: { conflictResolutionModifier: 0.00003, upkeepCost: 170000 } },
'defence_29': { id: 'defence_29', name: 'พล.อ.อ.สักก์สกล แสงสิงแก้ว', ministry: 'defence', description: 'เน้นการสื่อสารมวลชนและประชาสัมพันธ์งานกลาโหม', effect: { publicRelationsModifier: 0.04, upkeepCost: 140000 } },
'defence_30': { id: 'defence_30', name: 'พล.อ.อ.เกษม อยู่สุข', ministry: 'defence', description: 'เน้นการจัดซื้อจัดจ้างที่เป็นธรรมและโปร่งใส', effect: { procurementEfficiencyModifier: 0.00003, upkeepCost: 160000 } },
'defence_31': { id: 'defence_31', name: 'พล.อ.สนธิ บุญยรัตกลิน', ministry: 'defence', description: 'เน้นการสร้างความปรองดองในสังคมและกองทัพ', effect: { stabilityModifier: 0.03, upkeepCost: 180000 } },
'defence_32': { id: 'defence_32', name: 'พล.อ.ยุทธศักดิ์ ศศิประภา', ministry: 'defence', description: 'นักการทูตทหาร เพิ่มความสัมพันธ์กับมหาอำนาจ', effect: { diplomacyModifier: 0.00002, upkeepCost: 170000 } },
'defence_33': { id: 'defence_33', name: 'พล.อ.ไพโรจน์ พานิชสมัย', ministry: 'defence', description: 'เน้นการพัฒนาเทคโนโลยีป้องกันประเทศและอุตสาหกรรมทหาร', effect: { defenseIndustryModifier: 0.00004, upkeepCost: 220000 } },
'defence_34': { id: 'defence_34', name: 'พล.ร.อ.กำธร พุ่มหิรัญ', ministry: 'defence', description: 'ผู้เชี่ยวชาญด้านความมั่นคงทางทะเลและผลประโยชน์แห่งชาติทางทะเล', effect: { marineSecurityModifier: 0.00003, upkeepCost: 190000 } },
'defence_35': { id: 'defence_35', name: 'พล.อ.ธีรชัย นาควานิช', ministry: 'defence', description: 'เน้นการรักษากฎหมายและควบคุมสถานการณ์ความไม่สงบภายใน', effect: { internalSecurityModifier: 0.00004, upkeepCost: 210000 } },
'defence_36': { id: 'defence_36', name: 'พล.อ.อ.ทรงศักดิ์ ทองแท่ง', ministry: 'defence', description: 'ผู้เชี่ยวชาญด้านการส่งกำลังบำรุงและโลจิสติกส์ทางทหาร', effect: { militaryLogisticsModifier: 0.00003, upkeepCost: 180000 } },
'defence_37': { id: 'defence_37', name: 'พล.อ.นภดล วรกิจผาสุข', ministry: 'defence', description: 'เน้นการบริหารจัดการกำลังพลสำรองและการเกณฑ์ทหาร', effect: { reserveForceModifier: 0.00002, upkeepCost: 150000 } },
'defence_38': { id: 'defence_38', name: 'พล.ร.อ.ณะ อารีนิจ', ministry: 'defence', description: 'นักปฏิรูปกองทัพเรือ เน้นการลดขั้นตอนการทำงาน', effect: { navalReformModifier: 0.00003, upkeepCost: 170000 } },
'defence_39': { id: 'defence_39', name: 'พล.อ.สมศักดิ์ นิลบรรเจิดกุล', ministry: 'defence', description: 'เน้นการแก้ไขปัญหาจังหวัดชายแดนใต้', effect: { southernConflictModifier: 0.00004, upkeepCost: 230000 } },
'defence_40': { id: 'defence_40', name: 'พล.อ.อ.ตรีทศ สนแจ้ง', ministry: 'defence', description: 'เน้นการพัฒนาและจัดหาอากาศยานไร้คนขับ (UAV)', effect: { droneTechModifier: 0.00004, upkeepCost: 220000 } },
'defence_41': { id: 'defence_41', name: 'พล.อ.อ.มานิตย์ ชนะ', ministry: 'defence', description: 'ผู้เชี่ยวชาญด้านการฝึกร่วมและปฏิบัติการทางทหารนานาชาติ', effect: { jointTrainingModifier: 0.00003, upkeepCost: 190000 } },
'defence_42': { id: 'defence_42', name: 'พล.ร.อ.ชุมพล ปัจจุสานนท์', ministry: 'defence', description: 'เน้นการพัฒนาอุตสาหกรรมต่อเรือและซ่อมบำรุง', effect: { shipbuildingModifier: 0.00003, upkeepCost: 200000 } },
'defence_43': { id: 'defence_43', name: 'พล.อ.พงษ์เทพ เทศา', ministry: 'defence', description: 'เน้นการใช้เทคโนโลยีสารสนเทศในการบริหารงานกองทัพ', effect: { militaryITModifier: 0.00003, upkeepCost: 180000 } },
'defence_44': { id: 'defence_44', name: 'พล.อ.ประเสริฐ ชนะ', ministry: 'defence', description: 'เน้นการสร้างความเข้าใจระหว่างทหารกับประชาชนในพื้นที่', effect: { civilMilitaryRelations: 0.04, upkeepCost: 160000 } },
'defence_45': { id: 'defence_45', name: 'พล.อ.วิชิต ยาทิพย์', ministry: 'defence', description: 'นักการทหารสายบูรณาการ เน้นการประสานงานทุกเหล่าทัพ', effect: { forceIntegrationModifier: 0.00003, upkeepCost: 190000 } },
'defence_46': { id: 'defence_46', name: 'พล.อ.สมหมาย เกาฏีระ', ministry: 'defence', description: 'ผู้บัญชาการทหารสูงสุด เน้นการปฏิรูปโครงสร้างกองบัญชาการ', effect: { supremeCommandReform: 0.00003, upkeepCost: 200000 } },
'defence_47': { id: 'defence_47', name: 'พล.อ.อ.จอม รุ่งสว่าง', ministry: 'defence', description: 'เน้นการพัฒนาบุคลากรด้านการบินและอวกาศ', effect: { aerospaceTechModifier: 0.00003, upkeepCost: 210000 } },
'defence_48': { id: 'defence_48', name: 'พล.ร.อ.นริส เทพคณู', ministry: 'defence', description: 'เน้นความร่วมมือกับชาติอาเซียนด้านความมั่นคงทางทะเล', effect: { aseanSecurityModifier: 0.00003, upkeepCost: 180000 } },
'defence_49': { id: 'defence_49', name: 'พล.อ.ปรีชา จันทร์โอชา', ministry: 'defence', description: 'สายกำลังพลและสวัสดิการ เพิ่มความเป็นอยู่ที่ดีของทหารชั้นผู้น้อย', effect: { troopWelfareModifier: 0.00004, upkeepCost: 240000 } },
'defence_50': { id: 'defence_50', name: 'พล.อ.ท.จันทร์ฉาย', ministry: 'defence', description: 'เน้นการบริหารจัดการทรัพย์สินและที่ราชพัสดุของกองทัพ', effect: { assetManagementEfficiency: 0.00003, upkeepCost: 170000 } },
'defence_51': { id: 'defence_51', name: 'พล.อ.อ.ไพศาล สีหเทพ', ministry: 'defence', description: 'เน้นความมั่นคงด้านสงครามอิเล็กทรอนิกส์ (EW)', effect: { electronicWarfareModifier: 0.00004, upkeepCost: 230000 } },
'defence_52': { id: 'defence_52', name: 'พล.อ.ชัยวัฒน์ เจริญสุข', ministry: 'defence', description: 'เน้นการปรับปรุงหลักสูตรการศึกษาในโรงเรียนทหาร', effect: { militaryEducationReform: 0.00003, upkeepCost: 160000 } },
'defence_53': { id: 'defence_53', name: 'พล.ร.อ.โสภณ วัฒนมงคล', ministry: 'defence', description: 'เน้นการป้องกันและปราบปรามการทำประมงผิดกฎหมาย (IUU)', effect: { fisheryRegulationModifier: 0.00003, upkeepCost: 190000 } },
'defence_54': { id: 'defence_54', name: 'พล.อ.ศิริชัย ดิษฐกุล', ministry: 'defence', description: 'เน้นงานกิจการพลเรือนและความช่วยเหลือประชาชนยามประสบภัย', effect: { disasterReliefModifier: 0.00004, upkeepCost: 200000 } },
'defence_55': { id: 'defence_55', name: 'พล.อ.อ.มนัส รูปขจร', ministry: 'defence', description: 'ผู้เชี่ยวชาญด้านยุทโธปกรณ์ทางอากาศ ลดความเสี่ยงการเกิดอุบัติเหตุ', effect: { flightSafetyModifier: 0.00003, upkeepCost: 180000 } },
'defence_56': { id: 'defence_56', name: 'พล.อ.สมชาย พรหมสุวรรณ', ministry: 'defence', description: 'เน้นการจัดทำแผนยุทธศาสตร์ด้านความมั่นคงระยะยาว', effect: { longTermStrategyModifier: 0.00003, upkeepCost: 170000 } },
'defence_57': { id: 'defence_57', name: 'พล.ร.อ.สมภพ สุมานวดี', ministry: 'defence', description: 'เน้นการพัฒนาท่าเรือและการขนส่งทางทะเลของกองทัพ', effect: { navalLogisticsModifier: 0.00003, upkeepCost: 190000 } },
'defence_58': { id: 'defence_58', name: 'พล.อ.อ.สมศักดิ์ สวัสดิ์', ministry: 'defence', description: 'เน้นการบริหารงานแบบโปร่งใสและตรวจสอบได้', effect: { transparencyModifier: 0.00003, upkeepCost: 160000 } },
'defence_59': { id: 'defence_59', name: 'พล.อ.สมหมาย ภัทรพงษ์', ministry: 'defence', description: 'เน้นการจัดการที่ดินของกองทัพเพื่อใช้ประโยชน์สาธารณะ', effect: { publicLandUseModifier: 0.00002, upkeepCost: 150000 } },
'defence_60': { id: 'defence_60', name: 'พล.อ.อ.ทรงพล สว่าง', ministry: 'defence', description: 'เน้นการพัฒนาระบบเตือนภัยและข่าวกรองทางทหาร', effect: { intelligenceModifier: 0.00004, upkeepCost: 220000 } },
'defence_61': { id: 'defence_61', name: 'พล.ร.อ.สิทธิพร เกษมทรัพย์', ministry: 'defence', description: 'เน้นการควบคุมอาวุธยุทโธปกรณ์และการไม่แพร่ขยายอาวุธ', effect: { armsControlModifier: 0.00003, upkeepCost: 180000 } },
'defence_62': { id: 'defence_62', name: 'พล.อ.อ.มนัส วงศ์วัฒนะ', ministry: 'defence', description: 'เน้นการแพทย์ทหารและการดูแลสุขภาพกำลังพล', effect: { militaryHealthModifier: 0.00003, upkeepCost: 170000 } },
'defence_63': { id: 'defence_63', name: 'พล.อ.สมภพ ชัยชำนาญ', ministry: 'defence', description: 'เน้นการตรวจสอบการเงินและบัญชีของหน่วยงานในกองทัพ', effect: { financialAuditModifier: 0.00003, upkeepCost: 160000 } },
'defence_64': { id: 'defence_64', name: 'พล.อ.อ.ถาวร วาสิกศิริ', ministry: 'defence', description: 'เน้นการใช้พลังงานทางเลือกและลดผลกระทบต่อสิ่งแวดล้อมจากกิจกรรมทางทหาร', effect: { greenMilitaryModifier: 0.00002, upkeepCost: 150000 } },
'defence_65': { id: 'defence_65', name: 'พล.ร.อ.โกวิท วิวัฒนกุล', ministry: 'defence', description: 'เน้นการพัฒนาระบบป้องกันชายฝั่งและเกาะแก่งต่างๆ', effect: { coastalDefenseModifier: 0.00003, upkeepCost: 200000 } },
'defence_66': { id: 'defence_66', name: 'พล.อ.อ.อภิชาติ เพชรวร', ministry: 'defence', description: 'เน้นการปฏิรูปสวัสดิการและกองทุนทหารผ่านศึก', effect: { veteranWelfareModifier: 0.00004, upkeepCost: 210000 } },
'defence_67': { id: 'defence_67', name: 'พล.อ.วิโรจน์ แสงสนิท', ministry: 'defence', description: 'เน้นการพัฒนาขีดความสามารถในการทำสงครามพิเศษ (Special Warfare)', effect: { specialOpsModifier: 0.00003, upkeepCost: 220000 } },
'defence_68': { id: 'defence_68', name: 'พล.อ.มงคล อัมพรพิสิฏฐ์', ministry: 'defence', description: 'เน้นการสร้างความเชื่อมั่นในนโยบายรัฐบาลต่อกำลังพล', effect: { troopTrustModifier: 0.05, upkeepCost: 180000 } },
'defence_69': { id: 'defence_69', name: 'พล.อ.สมชาย เถกิงเกียรติ', ministry: 'defence', description: 'เน้นการจัดการภัยพิบัติขนาดใหญ่ร่วมกับพลเรือน', effect: { civilDefenseCoopModifier: 0.00003, upkeepCost: 190000 } },
'defence_70': { id: 'defence_70', name: 'พล.ร.อ.ธีระ ห้าวเจริญ', ministry: 'defence', description: 'เน้นการปรับปรุงกองทัพเรือให้ทันสมัยและมีขีดความสามารถสูง', effect: { navyModernizationModifier: 0.00004, upkeepCost: 230000 } },
'defence_71': { id: 'defence_71', name: 'นายสมคิด จาตุศรีพิทักษ์', ministry: 'defence', description: 'พลเรือนด้านเศรษฐกิจ เน้นการลดงบประมาณที่ไม่จำเป็นและนำมาพัฒนาประเทศ', effect: { upkeepCostModifier: -0.1, gdpGrowthModifier: 0.00001, upkeepCost: 140000 } },
'defence_72': { id: 'defence_72', name: 'นายวิษณุ เครืองาม', ministry: 'defence', description: 'พลเรือนด้านกฎหมาย ปรับปรุงกฎหมายที่เกี่ยวข้องกับกองทัพและคดีทหาร', effect: { legalReformModifier: 0.00005, badEventChanceModifier: -0.05, upkeepCost: 160000 } },
'defence_73': { id: 'defence_73', name: 'นายชัชชาติ สิทธิพันธุ์', ministry: 'defence', description: 'ผู้เชี่ยวชาญด้านโครงสร้างพื้นฐาน ปรับปรุงที่ดินและโครงสร้างพื้นฐานของกองทัพให้เป็นประโยชน์สาธารณะ', effect: { publicLandUseModifier: 0.00005, publicOpinionModifier: 3, upkeepCost: 180000 } },
'defence_74': { id: 'defence_74', name: 'นายพิธา ลิ้มเจริญรัตน์', ministry: 'defence', description: 'พลเรือนผู้ผลักดันการปฏิรูป เน้นการปรับโครงสร้างองค์กรให้ทันสมัยและโปร่งใส', effect: { reformModifier: 0.00006, budgetTransparencyModifier: 0.05, upkeepCost: 200000 } },
'defence_75': { id: 'defence_75', name: 'นางสาวศิริกัญญา ตันสกุล', ministry: 'defence', description: 'ผู้เชี่ยวชาญด้านการคลัง เพิ่มความเข้มงวดในการตรวจสอบการใช้จ่ายงบประมาณกลาโหม', effect: { budgetTransparencyModifier: 0.1, corruptionRiskModifier: -0.05, upkeepCost: 180000 } },
'defence_76': { id: 'defence_76', name: 'นายสุรนันทน์ เวชชาชีวะ', ministry: 'defence', description: 'พลเรือนด้านสื่อสารมวลชน เพิ่มความเข้าใจระหว่างกองทัพกับประชาชน', effect: { civilMilitaryRelations: 0.07, publicRelationsModifier: 0.05, upkeepCost: 150000 } },
'defence_77': { id: 'defence_77', name: 'นายอภิสิทธิ์ เวชชาชีวะ', ministry: 'defence', description: 'พลเรือนด้านการต่างประเทศ สร้างความเชื่อมั่นในเวทีโลกต่อบทบาทของกองทัพไทย', effect: { diplomacyModifier: 0.00003, reputationModifier: 0.04, upkeepCost: 170000 } },
'defence_78': { id: 'defence_78', name: 'นายกรณ์ จาติกวณิช', ministry: 'defence', description: 'พลเรือนด้านการเงิน จัดการกองทุนและทรัพย์สินของกองทัพให้มีประสิทธิภาพ', effect: { assetManagementEfficiency: 0.00004, financeModifier: 0.00003, upkeepCost: 190000 } },
'defence_79': { id: 'defence_79', name: 'นายจาตุรนต์ ฉายแสง', ministry: 'defence', description: 'พลเรือนด้านการศึกษา ส่งเสริมหลักสูตรประชาธิปไตยในสถาบันการทหาร', effect: { educationModifier: 0.00003, publicOpinionModifier: 2, upkeepCost: 160000 } },
'defence_80': { id: 'defence_80', name: 'นางสาวแพทองธาร ชินวัตร', ministry: 'defence', description: 'พลเรือนด้านเทคโนโลยี นำเทคโนโลยีดิจิทัลมาใช้ในการบริหารงานด้านความมั่นคง', effect: { digitalInfraModifier: 0.00004, upkeepCost: 200000 } },
'defence_81': { id: 'defence_81', name: 'นายวราวุธ ศิลปอาชา', ministry: 'defence', description: 'พลเรือนด้านสิ่งแวดล้อม ส่งเสริมบทบาททหารในการดูแลทรัพยากรธรรมชาติและภัยพิบัติ', effect: { disasterReliefModifier: 0.00005, upkeepCost: 180000 } },
'defence_82': { id: 'defence_82', name: 'นายอนุทิน ชาญวีรกูล', ministry: 'defence', description: 'พลเรือนด้านสาธารณสุข เน้นการใช้กำลังพลทหารช่วยเหลืองานสาธารณสุขและฉุกเฉิน', effect: { healthModifier: 0.00003, upkeepCost: 190000 } },
'defence_83': { id: 'defence_83', name: 'นายวรวิทย์ สุขบุญ', ministry: 'defence', description: 'พลเรือนด้านตรวจสอบ (อดีต ป.ป.ช.) เพิ่มความเข้มแข็งในการตรวจสอบการใช้อำนาจของทหาร', effect: { antiCorruptionModifier: 0.00004, upkeepCost: 170000 } },
'defence_84': { id: 'defence_84', name: 'นายกอบศักดิ์ ภูตระกูล', ministry: 'defence', description: 'พลเรือนด้านการพัฒนา ลดภาระกิจทางธุรกิจของกองทัพ', effect: { businessCost_military: -0.05, upkeepCost: 160000 } },
'defence_85': { id: 'defence_85', name: 'นายณรงค์ศักดิ์ โอสถธนากร', ministry: 'defence', description: 'พลเรือนด้านการบริหารจัดการ (อดีต ผวจ.) เพิ่มประสิทธิภาพการประสานงานกับส่วนภูมิภาค', effect: { adminEfficiencyModifier: 0.00004, upkeepCost: 190000 } },
'defence_86': { id: 'defence_86', name: 'นายปิยบุตร แสงกนกกุล', ministry: 'defence', description: 'พลเรือนด้านรัฐธรรมนูญ ปรับปรุงกฎหมายที่จำกัดสิทธิพลเรือนโดยทหาร', effect: { humanRightsModifier: 0.00004, publicOpinionModifier: -1, upkeepCost: 180000 } },
'defence_87': { id: 'defence_87', name: 'นายสุเมธ ตันติเวชกุล', ministry: 'defence', description: 'พลเรือนด้านบริหารจัดการน้ำและการพัฒนา เน้นการใช้ทหารในภารกิจพัฒนา', effect: { waterManagementModifier: 0.00004, upkeepCost: 170000 } },
'defence_88': { id: 'defence_88', name: 'นางสาวรสนา โตสิตระกูล', ministry: 'defence', description: 'พลเรือนด้านพลังงานและตรวจสอบ ตรวจสอบสัญญาจัดซื้อด้านพลังงานของกองทัพ', effect: { energyAuditModifier: 0.00003, upkeepCost: 160000 } },
'defence_89': { id: 'defence_89', name: 'นายสุเทพ เทือกสุบรรณ', ministry: 'defence', description: 'นักการเมืองผู้มากบารมี สร้างความร่วมมือระหว่างรัฐบาลกับกองทัพ', effect: { stabilityModifier: 0.04, upkeepCost: 220000 } },
'defence_90': { id: 'defence_90', name: 'นายจุรินทร์ ลักษณวิศิษฏ์', ministry: 'defence', description: 'พลเรือนด้านการค้า ส่งเสริมอุตสาหกรรมป้องกันประเทศเพื่อการส่งออก', effect: { defenseIndustryExport: 0.00003, upkeepCost: 200000 } },
'defence_91': { id: 'defence_91', name: 'นายธนาธร จึงรุ่งเรืองกิจ', ministry: 'defence', description: 'นักธุรกิจรุ่นใหม่ ผลักดันการลดอำนาจทหารและใช้เทคโนโลยีใหม่ๆ แทนกำลังคน', effect: { techAdoptionModifier: 0.00004, troopReductionModifier: 0.05, upkeepCost: 210000 } },
'defence_92': { id: 'defence_92', name: 'นางสุดารัตน์ เกยุราพันธุ์', ministry: 'defence', description: 'พลเรือนด้านสวัสดิการ เน้นการดูแลสวัสดิการทหารผ่านศึกและครอบครัว', effect: { veteranWelfareModifier: 0.00005, upkeepCost: 230000 } },
'defence_93': { id: 'defence_93', name: 'นายธีรภัทร ประยูรสิทธิ', ministry: 'defence', description: 'พลเรือนด้านสิ่งแวดล้อมและสัตว์ป่า ใช้กำลังทหารในการปราบปรามการค้าสัตว์ป่าและตัดไม้ทำลายป่า', effect: { antiPoachingModifier: 0.00004, upkeepCost: 190000 } },
'defence_94': { id: 'defence_94', name: 'นายมิ่งขวัญ แสงสุวรรณ์', ministry: 'defence', description: 'พลเรือนด้านเศรษฐกิจ กระตุ้นเศรษฐกิจท้องถิ่นในเขตที่ตั้งหน่วยทหาร', effect: { localEconomyModifier: 0.00003, upkeepCost: 180000 } },
'defence_95': { id: 'defence_95', name: 'นายสมศักดิ์ เทพสุทิน', ministry: 'defence', description: 'นักการเมืองลายคราม ชำนาญการล็อบบี้ เพิ่มโอกาสสำเร็จของการเสนองบกลาโหม', effect: { legislativeSupport: 0.06, upkeepCost: 240000 } },
'defence_96': { id: 'defence_96', name: 'นายวรชัย เหมะ', ministry: 'defence', description: 'พลเรือนสายมวลชน เพิ่มการมีส่วนร่วมของประชาชนในการตรวจสอบการทำงานของทหาร', effect: { publicMonitoringModifier: 0.05, upkeepCost: 170000 } },
'defence_97': { id: 'defence_97', name: 'นายอภิรักษ์ โกษะโยธิน', ministry: 'defence', description: 'พลเรือนด้านการบริหารเมือง นำหลักการบริหารธุรกิจมาใช้ในหน่วยงานทหาร', effect: { managementEfficiencyModifier: 0.00004, upkeepCost: 200000 } },
'defence_98': { id: 'defence_98', name: 'นายไตรรงค์ สุวรรณคีรี', ministry: 'defence', description: 'พลเรือนด้านเศรษฐศาสตร์ ตรวจสอบความคุ้มค่าของการจัดซื้อยุทโธปกรณ์ขนาดใหญ่', effect: { procurementEfficiencyModifier: 0.00005, upkeepCost: 190000 } },
'defence_99': { id: 'defence_99', name: 'นายชัยธวัช ตุลาธน', ministry: 'defence', description: 'พลเรือนด้านยุทธศาสตร์ ผลักดันการปรับเปลี่ยนภารกิจทหารให้เข้ากับโลกยุคใหม่ (Digital/Green Army)', effect: { digitalTransitionModifier: 0.00004, upkeepCost: 210000 } },
'defence_100': { id: 'defence_100', name: 'นายเศรษฐา ทวีสิน', ministry: 'defence', description: 'พลเรือนด้านเศรษฐกิจ ใช้ศักยภาพของกองทัพในการส่งเสริมการค้าและโลจิสติกส์ระหว่างประเทศ', effect: { tradeLogisticsModifier: 0.00003, upkeepCost: 220000 } },
    // 3. กระทรวงการคลัง (finance)
'finance_01': { id: 'finance_01', name: 'นายเศรษฐา ทวีสิน', ministry: 'finance', description: 'เน้นกระตุ้นเศรษฐกิจระยะสั้น เพิ่ม GDP Growth แต่เพิ่มหนี้สาธารณะ', effect: { tempModifier: 0.01, debtPaymentModifier: 0.03, upkeepCost: 280000 } },
'finance_02': { id: 'finance_02', name: 'นายอาคม เติมพิทยาไพสิฐ', ministry: 'finance', description: 'เน้นวินัยการคลัง รักษาเสถียรภาพ แต่เศรษฐกิจอาจโตช้า', effect: { debtPaymentModifier: -0.08, gdpGrowthModifier: -0.000005, upkeepCost: 150000 } },
'finance_03': { id: 'finance_03', name: 'ม.ร.ว.ปรีดิยาธร เทวกุล', ministry: 'finance', description: 'เทคโนแครตมากประสบการณ์ เพิ่มความเชื่อมั่นนักลงทุน', effect: { gdpGrowthModifier: 0.00001, upkeepCost: 180000 } },
'finance_04': { id: 'finance_04', name: 'นายธารินทร์ นิมมานเหมินท์', ministry: 'finance', description: 'มือแก้ปัญหาวิกฤต ลดความเสี่ยงทางเศรษฐกิจ', effect: { badEventChanceModifier: -0.04, upkeepCost: 190000 } },
'finance_05': { id: 'finance_05', name: 'นายกิตติรัตน์ ณ ระนอง', ministry: 'finance', description: 'เน้นการลงทุนภาครัฐขนาดใหญ่ กระตุ้น GDP ได้ดี', effect: { gdpGrowthModifier: 0.000025, upkeepCost: 250000 } },
'finance_06': { id: 'finance_06', name: 'นายสมคิด จาตุศรีพิทักษ์', ministry: 'finance', description: 'ผู้เชี่ยวชาญเศรษฐกิจมหภาค เพิ่มการเติบโตอย่างยั่งยืน', effect: { gdpGrowthModifier: 0.00002, upkeepCost: 220000 } },
'finance_07': { id: 'finance_07', name: 'นายพิชัย ชุณหวชิร', ministry: 'finance', description: 'มาจากภาคเอกชน เพิ่มประสิทธิภาพการจัดเก็บภาษี', effect: { taxRevenueModifier: 0.03, upkeepCost: 160000 } },
'finance_08': { id: 'finance_08', name: 'นางสาวศิริกัญญา ตันสกุล', ministry: 'finance', description: 'นักวิเคราะห์รุ่นใหม่ เน้นความโปร่งใส เพิ่ม Public Opinion', effect: { publicOpinionModifier: 4, upkeepCost: 140000 } },
'finance_09': { id: 'finance_09', name: 'นายธีระชัย ภูวนาถนรานุบาล', ministry: 'finance', description: 'อดีตผู้ว่าแบงก์ชาติ คุมเข้มนโยบายการเงิน', effect: { debtPaymentModifier: -0.05, upkeepCost: 170000 } },
'finance_10': { id: 'finance_10', name: 'นายทนง พิทยะ', ministry: 'finance', description: 'นักเศรษฐศาสตร์อาวุโส เพิ่มความสุขประชาชนผ่านนโยบายการคลัง', effect: { happinessModifier: 2, upkeepCost: 150000 } },
'finance_11': { id: 'finance_11', name: 'นายกรณ์ จาติกวณิช', ministry: 'finance', description: 'ผู้เชี่ยวชาญด้านตลาดทุน เพิ่มประสิทธิภาพการลงทุนในประเทศ', effect: { investmentModifier: 0.00004, upkeepCost: 180000 } },
'finance_12': { id: 'finance_12', name: 'นายสมหมาย ภาษี', ministry: 'finance', description: 'เน้นการจัดเก็บภาษีและเพิ่มฐานภาษีอย่างเป็นธรรม', effect: { taxRevenueModifier: 0.02, upkeepCost: 160000 } },
'finance_13': { id: 'finance_13', name: 'นายอุตตม สาวนายน', ministry: 'finance', description: 'เน้นการเงินเพื่อ SMEs และสตาร์ทอัพ', effect: { smeGrowthModifier: 0.00003, upkeepCost: 170000 } },
'finance_14': { id: 'finance_14', name: 'นายสนธิรัตน์ สนธิจิรวงศ์', ministry: 'finance', description: 'เน้นเศรษฐกิจฐานรากและส่งเสริมร้านค้ารายย่อย', effect: { localEconomyModifier: 0.00003, upkeepCost: 150000 } },
'finance_15': { id: 'finance_15', name: 'นายกอบศักดิ์ ภูตระกูล', ministry: 'finance', description: 'นักวิชาการเศรษฐกิจ เพิ่มความแม่นยำในการคาดการณ์ทางเศรษฐกิจ', effect: { policyEfficiencyModifier: 0.00003, upkeepCost: 140000 } },
'finance_16': { id: 'finance_16', name: 'นายธีรภัทร ประยูรสิทธิ', ministry: 'finance', description: 'เน้นการคลังสีเขียว (Green Finance) และการลงทุนที่ยั่งยืน', effect: { greenEconomyModifier: 0.00002, upkeepCost: 160000 } },
'finance_17': { id: 'finance_17', name: 'นายสุริยะ จึงรุ่งเรืองกิจ', ministry: 'finance', description: 'เน้นการเงินเพื่ออุตสาหกรรมขนาดใหญ่และโครงสร้างพื้นฐาน', effect: { industrialGrowthModifier: 0.00003, upkeepCost: 200000 } },
'finance_18': { id: 'finance_18', name: 'นายสมศักดิ์ เทพสุทิน', ministry: 'finance', description: 'นักการเมืองลายคราม ผลักดันนโยบายการคลังเพื่อฐานเสียง', effect: { publicOpinionModifier: 3, budgetTransparencyModifier: -0.01, upkeepCost: 220000 } },
'finance_19': { id: 'finance_19', name: 'นายไตรรงค์ สุวรรณคีรี', ministry: 'finance', description: 'นักเศรษฐศาสตร์การเงิน เพิ่มวินัยการคลังระยะยาว', effect: { longTermStabilityModifier: 0.00004, upkeepCost: 160000 } },
'finance_20': { id: 'finance_20', name: 'นายปรีดี ดาวฉาย', ministry: 'finance', description: 'มาจากภาคธนาคารพาณิชย์ เพิ่มสภาพคล่องในระบบเศรษฐกิจ', effect: { financialLiquidityModifier: 0.00003, upkeepCost: 180000 } },
'finance_21': { id: 'finance_21', name: 'นายชัยวุฒิ ธนาคมานุสรณ์', ministry: 'finance', description: 'เน้นการคลังดิจิทัล (Digital Finance) และ e-Payment', effect: { fintechModifier: 0.00004, upkeepCost: 170000 } },
'finance_22': { id: 'finance_22', name: 'นายจุรินทร์ ลักษณวิศิษฏ์', ministry: 'finance', description: 'เน้นการคลังเพื่อส่งเสริมการค้าระหว่างประเทศและส่งออก', effect: { exportModifier: 0.00003, upkeepCost: 190000 } },
'finance_23': { id: 'finance_23', name: 'นายวราวุธ ศิลปอาชา', ministry: 'finance', description: 'เน้นการจัดเก็บภาษีสิ่งแวดล้อมและสนับสนุนการเงินด้านความยั่งยืน', effect: { environmentTaxModifier: 0.03, upkeepCost: 160000 } },
'finance_24': { id: 'finance_24', name: 'นายสุพัฒนพงษ์ พันธ์มีเชาว์', ministry: 'finance', description: 'เน้นการลงทุนในเขตเศรษฐกิจพิเศษ (EEC/SEZ)', effect: { regionalInvestmentModifier: 0.00004, upkeepCost: 210000 } },
'finance_25': { id: 'finance_25', name: 'นางสาวพิมพ์รดา วงศ์ประยูร', ministry: 'finance', description: 'เน้นการคลังเพื่อส่งเสริมเศรษฐกิจสร้างสรรค์และวัฒนธรรม', effect: { creativeEconomyModifier: 0.00003, upkeepCost: 150000 } },
'finance_26': { id: 'finance_26', name: 'นายวีรพงษ์ รามางกูร', ministry: 'finance', description: 'นักเศรษฐศาสตร์กูรู เพิ่มเสถียรภาพเศรษฐกิจมหภาค', effect: { macroEconomyModifier: 0.00003, upkeepCost: 170000 } },
'finance_27': { id: 'finance_27', name: 'นายวิรไท สันติประภพ', ministry: 'finance', description: 'อดีตผู้ว่าแบงก์ชาติ เน้นการปรับปรุงระบบธนาคารของรัฐ', effect: { stateBankEfficiency: 0.05, upkeepCost: 180000 } },
'finance_28': { id: 'finance_28', name: 'นายบรรหาร ศิลปอาชา', ministry: 'finance', description: 'เน้นโครงการเมกะโปรเจกต์ขนาดใหญ่ กระตุ้นการจ้างงาน', effect: { employmentModifier: 0.00003, infrastructureModifier: 0.00002, upkeepCost: 240000 } },
'finance_29': { id: 'finance_29', name: 'นายทักษิณ ชินวัตร', ministry: 'finance', description: 'เน้นนโยบายประชานิยมและเศรษฐกิจฐานราก เพิ่ม Public Opinion อย่างมาก', effect: { publicOpinionModifier: 7, debtPaymentModifier: 0.05, upkeepCost: 300000 } },
'finance_30': { id: 'finance_30', name: 'นายสุรพงษ์ สืบวงศ์ลี', ministry: 'finance', description: 'เน้นการคลังเพื่อสาธารณสุขและการรักษาพยาบาลถ้วนหน้า', effect: { healthSpendingEfficiency: 0.04, upkeepCost: 220000 } },
'finance_31': { id: 'finance_31', name: 'นายปั้น วรรณพินิจ', ministry: 'finance', description: 'ผู้เชี่ยวชาญด้านประกันสังคมและการคลังสวัสดิการ', effect: { welfareModifier: 0.00004, upkeepCost: 190000 } },
'finance_32': { id: 'finance_32', name: 'นายสมพล เกียรติไพบูลย์', ministry: 'finance', description: 'เน้นการคลังเพื่อสนับสนุนการส่งเสริมการลงทุน (BOI)', effect: { fdiModifier: 0.00004, upkeepCost: 200000 } },
'finance_33': { id: 'finance_33', name: 'นายชยันต์ พรหมมหา', ministry: 'finance', description: 'เน้นการปฏิรูปการจัดเก็บภาษีศุลกากรและการค้าระหว่างประเทศ', effect: { customTaxModifier: 0.03, upkeepCost: 160000 } },
'finance_34': { id: 'finance_34', name: 'นางเบญจา หลุยเจริญ', ministry: 'finance', description: 'ผู้เชี่ยวชาญกรมสรรพากร เพิ่มประสิทธิภาพการจัดเก็บภาษีบุคคลธรรมดา', effect: { incomeTaxModifier: 0.03, upkeepCost: 170000 } },
'finance_35': { id: 'finance_35', name: 'นายวิสุทธิ์ ศรีสุพรรณ', ministry: 'finance', description: 'ผู้เชี่ยวชาญด้านหนี้สาธารณะ ลดภาระการชำระหนี้ระยะยาว', effect: { debtRestructureModifier: 0.05, upkeepCost: 180000 } },
'finance_36': { id: 'finance_36', name: 'นายบัณฑูร ล่ำซำ', ministry: 'finance', description: 'มาจากภาคธนาคาร เพิ่มความร่วมมือระหว่างภาครัฐและเอกชนด้านการเงิน', effect: { privateSectorCoop: 0.04, upkeepCost: 200000 } },
'finance_37': { id: 'finance_37', name: 'นายทศพร ศิริสัมพันธ์', ministry: 'finance', description: 'นักปฏิรูประบบราชการ เพิ่มประสิทธิภาพการใช้งบประมาณของหน่วยงานรัฐ', effect: { adminEfficiencyModifier: 0.00003, upkeepCost: 150000 } },
'finance_38': { id: 'finance_38', name: 'นายบรรยง พงษ์พานิช', ministry: 'finance', description: 'นักการเงินสายตรวจสอบ เน้นความโปร่งใสและปราบปรามคอร์รัปชันทางการเงิน', effect: { antiCorruptionModifier: 0.00004, budgetTransparencyModifier: 0.03, upkeepCost: 190000 } },
'finance_39': { id: 'finance_39', name: 'นายชาญชัย อิสระเสนารักษ์', ministry: 'finance', description: 'เน้นการตรวจสอบการใช้จ่ายงบประมาณของรัฐวิสาหกิจ', effect: { stateEnterpriseAudit: 0.04, upkeepCost: 180000 } },
'finance_40': { id: 'finance_40', name: 'นายวรวิทย์ สุขบุญ', ministry: 'finance', description: 'อดีต ป.ป.ช. เพิ่มความน่าเชื่อถือในการตรวจสอบการคลัง', effect: { financialIntegrityModifier: 0.05, upkeepCost: 200000 } },
'finance_41': { id: 'finance_41', name: 'นายเทวัญ ลิปตพัลลภ', ministry: 'finance', description: 'เน้นการคลังเพื่อส่งเสริมการท่องเที่ยวและธุรกิจบริการ', effect: { tourismModifier: 0.00003, upkeepCost: 170000 } },
'finance_42': { id: 'finance_42', name: 'นายณัฏฐพล ทีปสุวรรณ', ministry: 'finance', description: 'เน้นการคลังเพื่อการศึกษาและพัฒนาทรัพยากรมนุษย์', effect: { educationSpendingEfficiency: 0.03, upkeepCost: 190000 } },
'finance_43': { id: 'finance_43', name: 'นายอภิรักษ์ โกษะโยธิน', ministry: 'finance', description: 'เน้นการบริหารจัดการการคลังเมือง (Urban Finance)', effect: { urbanDevelopmentModifier: 0.00003, upkeepCost: 180000 } },
'finance_44': { id: 'finance_44', name: 'นายพงศ์เทพ เทพกาญจนา', ministry: 'finance', description: 'เน้นกฎหมายการคลังและภาษีอากรที่ทันสมัย', effect: { taxLegalReformModifier: 0.03, upkeepCost: 160000 } },
'finance_45': { id: 'finance_45', name: 'นายวิโรจน์ ลักขณาอดิศร', ministry: 'finance', description: 'เน้นการคลังเพื่อสวัสดิการแรงงานและลดความเหลื่อมล้ำ', effect: { welfareEqualityModifier: 0.00004, upkeepCost: 210000 } },
'finance_46': { id: 'finance_46', name: 'นายก้องภพ วงศ์ภักดี', ministry: 'finance', description: 'เน้นการคลังเพื่อส่งเสริมทรัพย์สินทางปัญญาและนวัตกรรม', effect: { ipFinanceModifier: 0.00003, upkeepCost: 150000 } },
'finance_47': { id: 'finance_47', name: 'นายอรรถวิชช์ สุวรรณภักดี', ministry: 'finance', description: 'เน้นการคลังเพื่อการพัฒนาอสังหาริมทรัพย์และที่อยู่อาศัย', effect: { realEstateModifier: 0.00003, upkeepCost: 170000 } },
'finance_48': { id: 'finance_48', name: 'นายจุติ ไกรฤกษ์', ministry: 'finance', description: 'เน้นการคลังเพื่อการพัฒนาสังคมและความมั่นคงของมนุษย์', effect: { socialSecurityModifier: 0.00003, upkeepCost: 190000 } },
'finance_49': { id: 'finance_49', name: 'นายวีระศักดิ์ โควสุรัตน์', ministry: 'finance', description: 'เน้นการคลังเพื่อส่งเสริมเศรษฐกิจชุมชนและโอทอป', effect: { communityEconomyModifier: 0.00003, upkeepCost: 160000 } },
'finance_50': { id: 'finance_50', name: 'นายสุเทพ เทือกสุบรรณ', ministry: 'finance', description: 'นักการเมืองสายมวลชน ผลักดันนโยบายเร่งด่วนที่ใช้งบประมาณสูง', effect: { publicOpinionModifier: 5, debtPaymentModifier: 0.04, upkeepCost: 280000 } },
'finance_51': { id: 'finance_51', name: 'นายชวน หลีกภัย', ministry: 'finance', description: 'เน้นความประหยัดและวินัยการคลัง ลดรายจ่ายที่ไม่จำเป็น', effect: { upkeepCostModifier: -0.1, debtPaymentModifier: -0.03, upkeepCost: 120000 } },
'finance_52': { id: 'finance_52', name: 'นายอภิสิทธิ์ เวชชาชีวะ', ministry: 'finance', description: 'เน้นนโยบายการคลังที่สมดุลและสร้างความเชื่อมั่นในเวทีโลก', effect: { diplomacyModifier: 0.00003, reputationModifier: 0.04, upkeepCost: 180000 } },
'finance_53': { id: 'finance_53', name: 'นายธนาธร จึงรุ่งเรืองกิจ', ministry: 'finance', description: 'เน้นการคลังเพื่อปฏิรูปโครงสร้างภาษี ลดความเหลื่อมล้ำทางรายได้', effect: { reformTaxModifier: 0.04, equalityModifier: 0.00003, upkeepCost: 200000 } },
'finance_54': { id: 'finance_54', name: 'นายมิ่งขวัญ แสงสุวรรณ์', ministry: 'finance', description: 'เน้นการคลังเพื่ออุตสาหกรรมยานยนต์และส่งออก', effect: { automotiveIndustryModifier: 0.00004, upkeepCost: 190000 } },
'finance_55': { id: 'finance_55', name: 'นายบรรหาร ศิลปอาชา ', ministry: 'finance', description: 'เน้นการคลังเพื่อพัฒนาจังหวัดและโครงสร้างพื้นฐานท้องถิ่น', effect: { localInfrastructureModifier: 0.00003, upkeepCost: 230000 } },
'finance_56': { id: 'finance_56', name: 'นายปริญญ์ พานิชภักดิ์', ministry: 'finance', description: 'เน้นการคลังเพื่อส่งเสริมตลาดทุนและ Start-up', effect: { startupGrowthModifier: 0.00004, upkeepCost: 180000 } },
'finance_57': { id: 'finance_57', name: 'นายสมชาย วงศ์สวัสดิ์', ministry: 'finance', description: 'เน้นการบริหารจัดการหนี้สาธารณะอย่างมีระบบ', effect: { debtManagementEfficiency: 0.04, upkeepCost: 170000 } },
'finance_58': { id: 'finance_58', name: 'นายกิตติพงษ์ ณ ระนอง', ministry: 'finance', description: 'เน้นการคลังเพื่อส่งเสริมความร่วมมือทางเศรษฐกิจกับอาเซียน', effect: { aseanTradeModifier: 0.00003, upkeepCost: 160000 } },
'finance_59': { id: 'finance_59', name: 'นายเสรี ศุภราทิตย์', ministry: 'finance', description: 'เน้นการคลังเพื่อการบริหารจัดการภัยพิบัติและประกันภัยพืชผล', effect: { disasterInsuranceModifier: 0.04, upkeepCost: 190000 } },
'finance_60': { id: 'finance_60', name: 'นายสุทิน คลังแสง', ministry: 'finance', description: 'เน้นการลดงบประมาณกลาโหมและเพิ่มงบสวัสดิการ', effect: { defenseUpkeepModifier: -0.05, welfareModifier: 0.00003, upkeepCost: 150000 } },
'finance_61': { id: 'finance_61', name: 'นายจาตุรนต์ ฉายแสง', ministry: 'finance', description: 'เน้นการคลังเพื่อการศึกษาตลอดชีวิตและการพัฒนาทักษะ', effect: { skillDevelopmentModifier: 0.00003, upkeepCost: 180000 } },
'finance_62': { id: 'finance_62', name: 'นางสาวณัฐวดี สาระพันธ์', ministry: 'finance', description: 'เน้นการคลังเพื่อส่งเสริมบทบาททางเศรษฐกิจของสตรี', effect: { genderEqualityModifier: 0.00003, upkeepCost: 160000 } },
'finance_63': { id: 'finance_63', name: 'นายพิเชษฐ์ เชื้อเมืองพาน', ministry: 'finance', description: 'นักตรวจสอบ เพิ่มความเข้มงวดในการใช้จ่ายงบประมาณแผ่นดิน', effect: { budgetAuditModifier: 0.05, upkeepCost: 170000 } },
'finance_64': { id: 'finance_64', name: 'นายเจษฎา โชติรัตน์', ministry: 'finance', description: 'เน้นการคลังเพื่อดึงดูดการลงทุนโดยตรงจากต่างประเทศ (FDI)', effect: { fdiModifier: 0.00005, upkeepCost: 200000 } },
'finance_65': { id: 'finance_65', name: 'นายธนกร วังบุญคงชนะ', ministry: 'finance', description: 'เน้นการสื่อสารนโยบายการคลังให้ประชาชนเข้าใจง่าย', effect: { publicAwarenessModifier: 0.04, upkeepCost: 140000 } },
'finance_66': { id: 'finance_66', name: 'นายจุรินทร์ ลักษณวิศิษฏ์ ', ministry: 'finance', description: 'เน้นการคลังเพื่อส่งเสริมการเกษตรและสหกรณ์', effect: { agricultureFinanceModifier: 0.00003, upkeepCost: 190000 } },
'finance_67': { id: 'finance_67', name: 'นางสาวปิยะมาศ คงเจริญ', ministry: 'finance', description: 'เน้นการคลังเพื่อส่งเสริมสิทธิมนุษยชนและลดช่องว่างรายได้', effect: { equalityTaxModifier: 0.04, upkeepCost: 180000 } },
'finance_68': { id: 'finance_68', name: 'นายชัชชาติ สิทธิพันธุ์', ministry: 'finance', description: 'เน้นการจัดสรรงบประมาณเพื่อพัฒนาเมืองให้น่าอยู่และยั่งยืน', effect: { smartCityFinanceModifier: 0.00004, upkeepCost: 210000 } },
'finance_69': { id: 'finance_69', name: 'นายชัยธวัช ตุลาธน', ministry: 'finance', description: 'เน้นการคลังเพื่อการเปลี่ยนผ่านสู่พลังงานสะอาดและเทคโนโลยีดิจิทัล', effect: { digitalTransitionFinance: 0.00004, upkeepCost: 200000 } },
'finance_70': { id: 'finance_70', name: 'นายอานันท์ ปันยารชุน', ministry: 'finance', description: 'เทคโนแครตมืออาชีพ เพิ่มความเชื่อมั่นในนโยบายการคลังระยะยาว', effect: { reputationModifier: 0.05, longTermStabilityModifier: 0.00005, upkeepCost: 150000 } },

// 4. กระทรวงการต่างประเทศ (foreign_affairs)
'foreign_affairs_01': { id: 'foreign_affairs_01', name: 'นายปานปรีย์ พหิทธานุกร', ministry: 'foreign_affairs', description: 'นักการทูตมืออาชีพ เพิ่มโอกาสเจรจาการค้าสำเร็จ', effect: { eventChance_tradeDeal: 0.08, upkeepCost: 220000 } },
'foreign_affairs_02': { id: 'foreign_affairs_02', name: 'นายดอน ปรมัตถ์วินัย', ministry: 'foreign_affairs', description: 'เน้นการทูตเชิงรุก สร้างสมดุลอำนาจ', effect: { publicOpinionModifier: 2, upkeepCost: 180000 } },
'foreign_affairs_03': { id: 'foreign_affairs_03', name: 'นายจักรภพ เพ็ญแข', ministry: 'foreign_affairs', description: 'วาทศิลป์เป็นเลิศ สร้างภาพลักษณ์ที่ดีในเวทีโลก', effect: { publicOpinionModifier: 3, upkeepCost: 160000 } },
'foreign_affairs_04': { id: 'foreign_affairs_04', name: 'นายกษิต ภิรมย์', ministry: 'foreign_affairs', description: 'จุดยืนชัดเจน ได้รับความเชื่อมั่นจากชาติมหาอำนาจ', effect: { tempModifier: 0.005, upkeepCost: 190000 } },
'foreign_affairs_05': { id: 'foreign_affairs_05', name: 'นายสุรพงษ์ โตวิจักษณ์ชัยกุล', ministry: 'foreign_affairs', description: 'เน้นความสัมพันธ์กับประเทศเพื่อนบ้าน', effect: { gdpGrowthModifier: 0.000008, upkeepCost: 170000 } },
'foreign_affairs_06': { id: 'foreign_affairs_06', name: 'นายเตช บุนนาค', ministry: 'foreign_affairs', description: 'ข้าราชการอาวุโส การทูตราบรื่น ลดความขัดแย้ง', effect: { badEventChanceModifier: -0.03, upkeepCost: 150000 } },
'foreign_affairs_07': { id: 'foreign_affairs_07', name: 'นายพิธา ลิ้มเจริญรัตน์', ministry: 'foreign_affairs', description: 'สร้างภาพลักษณ์ใหม่ให้ประเทศ ดึงดูดนักลงทุนรุ่นใหม่', effect: { gdpGrowthModifier: 0.000012, upkeepCost: 200000 } },
'foreign_affairs_08': { id: 'foreign_affairs_08', name: 'น.ส.พรรณิการ์ วานิช', ministry: 'foreign_affairs', description: 'สื่อสารประเด็นสิทธิมนุษยชน เพิ่มความนิยมในเวทีสากล', effect: { publicOpinionModifier: 3, upkeepCost: 160000 } },
'foreign_affairs_09': { id: 'foreign_affairs_09', name: 'นายวีระศักดิ์ ฟูตระกูล', ministry: 'foreign_affairs', description: 'อดีตปลัดกระทรวง เน้นความต่อเนื่องของนโยบาย', effect: { policySuccessBonus: 0.03, upkeepCost: 140000 } },
'foreign_affairs_10': { id: 'foreign_affairs_10', name: 'นายกันตธีร์ ศุภมงคล', ministry: 'foreign_affairs', description: 'นักวิชาการด้านความสัมพันธ์ระหว่างประเทศ', effect: { research: 5, upkeepCost: 130000 } },
'foreign_affairs_11': { id: 'foreign_affairs_11', name: 'นายสุรเกียรติ์ เสถียรไทย', ministry: 'foreign_affairs', description: 'นักการทูตผู้ใหญ่ สร้างความเชื่อมั่นในเวทีโลกและภูมิภาค', effect: { diplomacyModifier: 0.00005, upkeepCost: 210000 } },
'foreign_affairs_12': { id: 'foreign_affairs_12', name: 'นายอภิสิทธิ์ เวชชาชีวะ', ministry: 'foreign_affairs', description: 'ภาพลักษณ์ดี เพิ่มความร่วมมือกับชาติตะวันตก', effect: { internationalCooperation: 0.06, upkeepCost: 180000 } },
'foreign_affairs_13': { id: 'foreign_affairs_13', name: 'นายทักษิณ ชินวัตร', ministry: 'foreign_affairs', description: 'เน้นการทูตเศรษฐกิจและการขยายตลาดการค้าใหม่', effect: { exportModifier: 0.00004, upkeepCost: 250000 } },
'foreign_affairs_14': { id: 'foreign_affairs_14', name: 'นายสุเทพ เทือกสุบรรณ', ministry: 'foreign_affairs', description: 'การทูตแบบสายแข็ง เน้นการปกป้องผลประโยชน์แห่งชาติ', effect: { nationalInterestModifier: 0.00003, upkeepCost: 220000 } },
'foreign_affairs_15': { id: 'foreign_affairs_15', name: 'นายสุริยะ จึงรุ่งเรืองกิจ', ministry: 'foreign_affairs', description: 'เน้นการทูตเพื่ออุตสาหกรรมและดึงดูด FDI', effect: { fdiModifier: 0.00004, upkeepCost: 200000 } },
'foreign_affairs_16': { id: 'foreign_affairs_16', name: 'นายอนุทิน ชาญวีรกูล', ministry: 'foreign_affairs', description: 'การทูตด้านสาธารณสุขและความร่วมมือด้านวัคซีน', effect: { healthCooperationModifier: 0.00003, upkeepCost: 190000 } },
'foreign_affairs_17': { id: 'foreign_affairs_17', name: 'นายจุรินทร์ ลักษณวิศิษฏ์', ministry: 'foreign_affairs', description: 'การทูตเพื่อการค้าและการเกษตร เพิ่มตลาดส่งออกสินค้าเกษตร', effect: { agricultureExportModifier: 0.00004, upkeepCost: 200000 } },
'foreign_affairs_18': { id: 'foreign_affairs_18', name: 'นายวราวุธ ศิลปอาชา', ministry: 'foreign_affairs', description: 'การทูตสิ่งแวดล้อมและแก้ไขปัญหาโลกร้อนร่วมกับนานาชาติ', effect: { environmentCooperationModifier: 0.00003, upkeepCost: 170000 } },
'foreign_affairs_19': { id: 'foreign_affairs_19', name: 'นายสมคิด จาตุศรีพิทักษ์', ministry: 'foreign_affairs', description: 'การทูตเศรษฐกิจระดับมหภาค เพิ่มความน่าเชื่อถือทางเศรษฐกิจ', effect: { macroEconomyModifier: 0.00002, upkeepCost: 230000 } },
'foreign_affairs_20': { id: 'foreign_affairs_20', name: 'นายชวน หลีกภัย', ministry: 'foreign_affairs', description: 'ภาพลักษณ์ซื่อสัตย์ เพิ่มความน่าเชื่อถือในเวทีประชาธิปไตย', effect: { governanceModifier: 0.00003, upkeepCost: 150000 } },
'foreign_affairs_21': { id: 'foreign_affairs_21', name: 'นายวีรชัย พลาศรัย', ministry: 'foreign_affairs', description: 'นักกฎหมายระหว่างประเทศ แก้ไขข้อพิพาทด้านพรมแดน', effect: { borderDisputeModifier: -0.04, upkeepCost: 180000 } },
'foreign_affairs_22': { id: 'foreign_affairs_22', name: 'นายสุรินทร์ พิศสุวรรณ', ministry: 'foreign_affairs', description: 'อดีตเลขาธิการอาเซียน สร้างบทบาทผู้นำในภูมิภาค', effect: { aseanLeadershipModifier: 0.05, upkeepCost: 210000 } },
'foreign_affairs_23': { id: 'foreign_affairs_23', name: 'นายกิตติพงษ์ ณ ระนอง', ministry: 'foreign_affairs', description: 'เน้นความสัมพันธ์กับจีนและญี่ปุ่น ดึงดูดการลงทุนเอเชีย', effect: { asianInvestmentModifier: 0.00004, upkeepCost: 190000 } },
'foreign_affairs_24': { id: 'foreign_affairs_24', name: 'นายบรรหาร ศิลปอาชา', ministry: 'foreign_affairs', description: 'การทูตเพื่อผลักดันโครงการโครงสร้างพื้นฐานข้ามพรมแดน', effect: { crossBorderInfraModifier: 0.00003, upkeepCost: 220000 } },
'foreign_affairs_25': { id: 'foreign_affairs_25', name: 'นายวีระศักดิ์ โควสุรัตน์', ministry: 'foreign_affairs', description: 'การทูตวัฒนธรรม ส่งเสริม Soft Power ไทยในต่างแดน', effect: { cultureModifier: 0.00004, upkeepCost: 180000 } },
'foreign_affairs_26': { id: 'foreign_affairs_26', name: 'นายวรวีร์ มะกูดี', ministry: 'foreign_affairs', description: 'การทูตกีฬา สร้างภาพลักษณ์ผ่านการแข่งขันกีฬาระดับโลก', effect: { reputationModifier: 0.03, upkeepCost: 160000 } },
'foreign_affairs_27': { id: 'foreign_affairs_27', name: 'นายสุริยา จินดาวงศ์', ministry: 'foreign_affairs', description: 'ข้าราชการสายตรง เน้นการทูตพหุภาคีและองค์การระหว่างประเทศ', effect: { multilateralCooperation: 0.04, upkeepCost: 150000 } },
'foreign_affairs_28': { id: 'foreign_affairs_28', name: 'นายชัชชาติ สิทธิพันธุ์', ministry: 'foreign_affairs', description: 'การทูตเมือง (City Diplomacy) สร้างเครือข่ายเมืองใหญ่ทั่วโลก', effect: { urbanNetworkModifier: 0.00003, upkeepCost: 190000 } },
'foreign_affairs_29': { id: 'foreign_affairs_29', name: 'นายธนาธร จึงรุ่งเรืองกิจ', ministry: 'foreign_affairs', description: 'เน้นการทูตภาคประชาชนและสิทธิมนุษยชน', effect: { humanRightsModifier: 0.00004, upkeepCost: 180000 } },
'foreign_affairs_30': { id: 'foreign_affairs_30', name: 'นายศุภชัย พานิชภักดิ์', ministry: 'foreign_affairs', description: 'อดีตเลขาธิการ UNCTAD เน้นการทูตเศรษฐกิจระดับโลกและการค้าที่เป็นธรรม', effect: { worldTradeModifier: 0.00005, upkeepCost: 220000 } },
'foreign_affairs_31': { id: 'foreign_affairs_31', name: 'นายอานันท์ ปันยารชุน', ministry: 'foreign_affairs', description: 'นักการทูตอาวุโสผู้ทรงอิทธิพล เพิ่มความเชื่อมั่นและความเป็นกลาง', effect: { stabilityModifier: 0.05, reputationModifier: 0.06, upkeepCost: 250000 } },
'foreign_affairs_32': { id: 'foreign_affairs_32', name: 'นายเฉลิมชัย ศรีอ่อน', ministry: 'foreign_affairs', description: 'การทูตเพื่อการเกษตรและการประมง เน้นการแก้ไขปัญหา IUU', effect: { fisheryDiplomacyModifier: 0.00004, upkeepCost: 200000 } },
'foreign_affairs_33': { id: 'foreign_affairs_33', name: 'นายเศรษฐา ทวีสิน', ministry: 'foreign_affairs', description: 'การทูตเพื่อการลงทุนอสังหาริมทรัพย์และดึงดูด Wealthy Tourists', effect: { tourismModifier: 0.00005, upkeepCost: 230000 } },
'foreign_affairs_34': { id: 'foreign_affairs_34', name: 'นายวุฒิสาร ตันไชย', ministry: 'foreign_affairs', description: 'เน้นการทูตเพื่อส่งเสริมธรรมาภิบาลและประชาธิปไตยในภูมิภาค', effect: { governanceCooperation: 0.00003, upkeepCost: 160000 } },
'foreign_affairs_35': { id: 'foreign_affairs_35', name: 'นายพงศ์เทพ เทพกาญจนา', ministry: 'foreign_affairs', description: 'การทูตด้านกฎหมายและยุติธรรมระหว่างประเทศ', effect: { internationalLawModifier: 0.00003, upkeepCost: 170000 } },
'foreign_affairs_36': { id: 'foreign_affairs_36', name: 'นายศุภชัย พิศาลบุตร', ministry: 'foreign_affairs', description: 'การทูตด้านดิจิทัลและเทคโนโลยีสารสนเทศ', effect: { digitalCooperationModifier: 0.00003, upkeepCost: 180000 } },
'foreign_affairs_37': { id: 'foreign_affairs_37', name: 'นายสุชาติ ชมกลิ่น', ministry: 'foreign_affairs', description: 'การทูตแรงงาน ดูแลสวัสดิภาพแรงงานไทยในต่างแดน', effect: { migrantWelfareModifier: 0.00004, upkeepCost: 200000 } },
'foreign_affairs_38': { id: 'foreign_affairs_38', name: 'นายพิเชษฐ์ เชื้อเมืองพาน', ministry: 'foreign_affairs', description: 'เน้นการตรวจสอบการใช้จ่ายของสถานทูต เพิ่มความโปร่งใส', effect: { budgetTransparencyModifier: 0.04, upkeepCost: 150000 } },
'foreign_affairs_39': { id: 'foreign_affairs_39', name: 'นางสาวศิริกัญญา ตันสกุล', ministry: 'foreign_affairs', description: 'การทูตการคลัง เพิ่มความน่าเชื่อถือด้านเศรษฐกิจการคลังในระดับโลก', effect: { financialReputationModifier: 0.00004, upkeepCost: 190000 } },
'foreign_affairs_40': { id: 'foreign_affairs_40', name: 'นายวิโรจน์ ลักขณาอดิศร', ministry: 'foreign_affairs', description: 'การทูตเพื่อสวัสดิการและการคุ้มครองผู้บริโภคข้ามชาติ', effect: { consumerProtectionModifier: 0.00003, upkeepCost: 180000 } },
'foreign_affairs_41': { id: 'foreign_affairs_41', name: 'นายมิ่งขวัญ แสงสุวรรณ์', ministry: 'foreign_affairs', description: 'การทูตเพื่อส่งเสริมการลงทุนอุตสาหกรรมรถยนต์และเทคโนโลยีพลังงาน', effect: { industrialFDIModifier: 0.00004, upkeepCost: 210000 } },
'foreign_affairs_42': { id: 'foreign_affairs_42', name: 'นายไตรรงค์ สุวรรณคีรี', ministry: 'foreign_affairs', description: 'การทูตด้านเศรษฐกิจและการเงินระยะยาว', effect: { longTermEconomyModifier: 0.00003, upkeepCost: 170000 } },
'foreign_affairs_43': { id: 'foreign_affairs_43', name: 'นายสมศักดิ์ เทพสุทิน', ministry: 'foreign_affairs', description: 'การทูตการเมืองและสายสัมพันธ์ระหว่างพรรคการเมืองต่างชาติ', effect: { politicalCooperation: 0.03, upkeepCost: 200000 } },
'foreign_affairs_44': { id: 'foreign_affairs_44', name: 'นายณัฏฐพล ทีปสุวรรณ', ministry: 'foreign_affairs', description: 'การทูตด้านการศึกษาและแลกเปลี่ยนนักเรียนนักศึกษา', effect: { educationExchangeModifier: 0.00003, upkeepCost: 180000 } },
'foreign_affairs_45': { id: 'foreign_affairs_45', name: 'นายอภิรักษ์ โกษะโยธิน', ministry: 'foreign_affairs', description: 'การทูตเมืองสร้างสรรค์ (Creative City Diplomacy)', effect: { creativeEconomyModifier: 0.00004, upkeepCost: 190000 } },
'foreign_affairs_46': { id: 'foreign_affairs_46', name: 'นายสุรเกียรติ์ เสถียรไทย ', ministry: 'foreign_affairs', description: 'เน้นความสัมพันธ์กับประเทศในเอเชียตะวันออกเฉียงใต้ (อาเซียน)', effect: { aseanCooperationModifier: 0.05, upkeepCost: 220000 } },
'foreign_affairs_47': { id: 'foreign_affairs_47', name: 'นายชัยธวัช ตุลาธน', ministry: 'foreign_affairs', description: 'การทูตเพื่อปฏิรูปและสร้างภาพลักษณ์ก้าวหน้าของประเทศ', effect: { reformReputationModifier: 0.04, upkeepCost: 200000 } },
'foreign_affairs_48': { id: 'foreign_affairs_48', name: 'นายเทวัญ ลิปตพัลลภ', ministry: 'foreign_affairs', description: 'การทูตด้านศาสนาและวัฒนธรรมไทยในโลกมุสลิม/เอเชีย', effect: { religiousDiplomacyModifier: 0.00003, upkeepCost: 160000 } },
'foreign_affairs_49': { id: 'foreign_affairs_49', name: 'นายจาตุรนต์ ฉายแสง', ministry: 'foreign_affairs', description: 'การทูตด้านการพัฒนาประชาธิปไตยและเสรีภาพ', effect: { democracyCooperationModifier: 0.00003, upkeepCost: 180000 } },
'foreign_affairs_50': { id: 'foreign_affairs_50', name: 'นายสมชาย วงศ์สวัสดิ์', ministry: 'foreign_affairs', description: 'เน้นการทูตเพื่อการบริหารราชการแผ่นดินและลดความขัดแย้งกับประเทศเพื่อนบ้าน', effect: { borderManagementModifier: 0.00004, upkeepCost: 190000 } },
'foreign_affairs_51': { id: 'foreign_affairs_51', name: 'นายปราโมทย์ นาคะสุวรรณ', ministry: 'foreign_affairs', description: 'การทูตเพื่อส่งเสริมการปกครองท้องถิ่นและความเข้มแข็งของชุมชนระหว่างประเทศ', effect: { localGovernanceCoop: 0.00003, upkeepCost: 170000 } },
'foreign_affairs_52': { id: 'foreign_affairs_52', name: 'นางสาวณัฐวดี สาระพันธ์', ministry: 'foreign_affairs', description: 'การทูตเพื่อความเท่าเทียมทางเพศและบทบาทสตรีในเวทีโลก', effect: { genderEqualityModifier: 0.00004, upkeepCost: 160000 } },
'foreign_affairs_53': { id: 'foreign_affairs_53', name: 'นายพิชัย นริพทะพันธุ์', ministry: 'foreign_affairs', description: 'การทูตด้านพลังงานและอุตสาหกรรมสีเขียว', effect: { greenEnergyCoopModifier: 0.00003, upkeepCost: 180000 } },
'foreign_affairs_54': { id: 'foreign_affairs_54', name: 'นายกอบศักดิ์ ภูตระกูล', ministry: 'foreign_affairs', description: 'การทูตด้านการค้าการลงทุนและข้อตกลงพหุภาคี', effect: { tradeAgreementSuccess: 0.05, upkeepCost: 200000 } },
'foreign_affairs_55': { id: 'foreign_affairs_55', name: 'นายบรรยง พงษ์พานิช', ministry: 'foreign_affairs', description: 'การทูตเพื่อความโปร่งใสและปราบปรามคอร์รัปชันข้ามชาติ', effect: { antiCorruptionCoopModifier: 0.00004, upkeepCost: 190000 } },
'foreign_affairs_56': { id: 'foreign_affairs_56', name: 'นายอรรถวิชช์ สุวรรณภักดี', ministry: 'foreign_affairs', description: 'การทูตเพื่อส่งเสริมการท่องเที่ยวเมืองและเศรษฐกิจท้องถิ่น', effect: { domesticTourismPromotion: 0.00003, upkeepCost: 170000 } },
'foreign_affairs_57': { id: 'foreign_affairs_57', name: 'นายสุริยัน สุจริตพลวงศ์', ministry: 'foreign_affairs', description: 'การทูตสายวัฒนธรรมและสถาบันพระมหากษัตริย์', effect: { culturalHeritageModifier: 0.00003, upkeepCost: 160000 } },
'foreign_affairs_58': { id: 'foreign_affairs_58', name: 'นายอภิชาติ เพชรวร', ministry: 'foreign_affairs', description: 'การทูตเพื่อสิทธิมนุษยชนและการคุ้มครองผู้ลี้ภัย', effect: { refugeePolicyModifier: 0.00003, upkeepCost: 180000 } },
'foreign_affairs_59': { id: 'foreign_affairs_59', name: 'นายเจษฎา โชติรัตน์', ministry: 'foreign_affairs', description: 'เน้นการทูตเพื่อดึงดูดการลงทุนในภาคอุตสาหกรรมไฮเทค', effect: { highTechFDIModifier: 0.00004, upkeepCost: 210000 } },
'foreign_affairs_60': { id: 'foreign_affairs_60', name: 'นายกิตติรัตน์ ณ ระนอง', ministry: 'foreign_affairs', description: 'การทูตเศรษฐกิจเชิงรุก เน้นการกู้ยืมและเงินทุนต่างประเทศ', effect: { foreignDebtModifier: 0.03, upkeepCost: 240000 } },
'foreign_affairs_61': { id: 'foreign_affairs_61', name: 'นายอาคม เติมพิทยาไพสิฐ', ministry: 'foreign_affairs', description: 'การทูตด้านโครงสร้างพื้นฐานและการเงินอย่างมีวินัย', effect: { fiscalDisciplineModifier: 0.04, upkeepCost: 170000 } },
'foreign_affairs_62': { id: 'foreign_affairs_62', name: 'ม.ร.ว.ปรีดิยาธร เทวกุล', ministry: 'foreign_affairs', description: 'การทูตการเงินระดับสูง เพิ่มความเชื่อมั่นในนโยบายการเงิน', effect: { financialStabilityModifier: 0.00003, upkeepCost: 190000 } },
'foreign_affairs_63': { id: 'foreign_affairs_63', name: 'นายทนง พิทยะ', ministry: 'foreign_affairs', description: 'การทูตเศรษฐกิจเพื่อสังคมและสวัสดิการ', effect: { welfareDiplomacyModifier: 0.00003, upkeepCost: 180000 } },
'foreign_affairs_64': { id: 'foreign_affairs_64', name: 'นายธีระชัย ภูวนาถนรานุบาล', ministry: 'foreign_affairs', description: 'การทูตเพื่อคุมเข้มนโยบายการเงินระหว่างประเทศ', effect: { monetaryPolicyCoop: 0.03, upkeepCost: 170000 } },
'foreign_affairs_65': { id: 'foreign_affairs_65', name: 'นายธารินทร์ นิมมานเหมินท์', ministry: 'foreign_affairs', description: 'การทูตเพื่อแก้ไขปัญหาวิกฤตเศรษฐกิจระดับภูมิภาค', effect: { regionalCrisisModifier: -0.04, upkeepCost: 200000 } },
'foreign_affairs_66': { id: 'foreign_affairs_66', name: 'นายวิรไท สันติประภพ', ministry: 'foreign_affairs', description: 'การทูตเพื่อการพัฒนาระบบธนาคารกลางและการกำกับดูแลการเงิน', effect: { bankingRegulationCoop: 0.00003, upkeepCost: 190000 } },
'foreign_affairs_67': { id: 'foreign_affairs_67', name: 'นายชัยวุฒิ ธนาคมานุสรณ์', ministry: 'foreign_affairs', description: 'การทูตด้านโทรคมนาคมและไซเบอร์ซีเคียวริตี้', effect: { cyberSecurityCoopModifier: 0.00004, upkeepCost: 210000 } },
'foreign_affairs_68': { id: 'foreign_affairs_68', name: 'นายปรีดี ดาวฉาย', ministry: 'foreign_affairs', description: 'การทูตเพื่อการเงินและการค้าขายระหว่างธนาคาร', effect: { tradeFinanceModifier: 0.00003, upkeepCost: 180000 } },
'foreign_affairs_69': { id: 'foreign_affairs_69', name: 'นายธนกร วังบุญคงชนะ', ministry: 'foreign_affairs', description: 'เน้นการสื่อสารนโยบายการต่างประเทศของรัฐบาลสู่ประชาคมโลก', effect: { foreignPRModifier: 0.05, upkeepCost: 160000 } },
'foreign_affairs_70': { id: 'foreign_affairs_70', name: 'นางสาวเบญจา หลุยเจริญ', ministry: 'foreign_affairs', description: 'การทูตเพื่อการจัดเก็บภาษีข้ามชาติและการต่อต้านการฟอกเงิน', effect: { antiMoneyLaunderingCoop: 0.00004, upkeepCost: 200000 } },

    // 5. กระทรวงการท่องเที่ยวและกีฬา (tourism_sports)
'tourism_sports_01': { id: 'tourism_sports_01', name: 'นางสาวสุดาวรรณ หวังศุภกิจโกศล', ministry: 'tourism_sports', description: 'จัดอีเวนต์ดึงดูดนักท่องเที่ยว เพิ่มรายได้ระยะสั้น', effect: { tempModifier: 0.012, upkeepCost: 220000 } },
'tourism_sports_02': { id: 'tourism_sports_02', name: 'นายพิพัฒน์ รัชกิจประการ', ministry: 'tourism_sports', description: 'เน้นการท่องเที่ยวเชิงกีฬา เพิ่มความสุข', effect: { happinessModifier: 3, upkeepCost: 180000 } },
'tourism_sports_03': { id: 'tourism_sports_03', name: 'นางกอบกาญจน์ วัฒนวรางกูร', ministry: 'tourism_sports', description: 'สร้างแบรนด์ Amazing Thailand เพิ่ม GDP', effect: { gdpGrowthModifier: 0.000015, upkeepCost: 250000 } },
'tourism_sports_04': { id: 'tourism_sports_04', name: 'นายวีระศักดิ์ โควสุรัตน์', ministry: 'tourism_sports', description: 'เน้นท่องเที่ยวเมืองรอง กระจายรายได้', effect: { publicOpinionModifier: 3, upkeepCost: 170000 } },
'tourism_sports_05': { id: 'tourism_sports_05', name: 'นายชุมพล ศิลปอาชา', ministry: 'tourism_sports', description: 'ส่งเสริมการท่องเที่ยวเชิงวัฒนธรรม', effect: { happinessModifier: 2, gdpGrowthModifier: 0.000005, upkeepCost: 160000 } },
'tourism_sports_06': { id: 'tourism_sports_06', name: 'นายสันติภาพ เตชะวณิช', ministry: 'tourism_sports', description: 'อดีตผู้ว่า ททท. รู้ลึกรู้จริงเรื่องการตลาดท่องเที่ยว', effect: { businessEfficiency_retail: 0.08, upkeepCost: 140000 } },
'tourism_sports_07': { id: 'tourism_sports_07', name: 'นางปวีณา หงสกุล', ministry: 'tourism_sports', description: 'เน้นความปลอดภัยของนักท่องเที่ยว ลด Event แย่ๆ', effect: { badEventChanceModifier: -0.04, upkeepCost: 190000 } },
'tourism_sports_08': { id: 'tourism_sports_08', name: 'นายสมศักดิ์ ภูรีศรีศักดิ์', ministry: 'tourism_sports', description: 'อดีตผู้ว่าฯ สุพรรณบุรี เน้นการท่องเที่ยวเชิงประวัติศาสตร์', effect: { publicOpinionModifier: 2, upkeepCost: 150000 } },
'tourism_sports_09': { id: 'tourism_sports_09', name: 'นายสิริพงศ์ อังคสกุลเกียรติ', ministry: 'tourism_sports', description: 'นักธุรกิจรุ่นใหม่ เน้น E-Sports ดึงดูดคนรุ่นใหม่', effect: { businessEfficiency_gamedev: 0.1, upkeepCost: 200000 } },
'tourism_sports_10': { id: 'tourism_sports_10', name: 'นายสนธยา คุณปลื้ม', ministry: 'tourism_sports', description: 'พัฒนา Sport City เพิ่มเม็ดเงินหมุนเวียน', effect: { tempModifier: 0.01, upkeepCost: 230000 } },
'tourism_sports_11': { id: 'tourism_sports_11', name: 'นายจุติ ไกรฤกษ์', ministry: 'tourism_sports', description: 'เน้นการท่องเที่ยวเพื่อผู้สูงอายุและคนพิการ', effect: { welfareModifier: 0.00003, upkeepCost: 160000 } },
'tourism_sports_12': { id: 'tourism_sports_12', name: 'นายวีระศักดิ์ ฟูตระกูล', ministry: 'tourism_sports', description: 'เน้นการทูตวัฒนธรรม ดึงดูดนักท่องเที่ยวคุณภาพ', effect: { qualityTourismModifier: 0.00004, upkeepCost: 180000 } },
'tourism_sports_13': { id: 'tourism_sports_13', name: 'นายสมศักดิ์ เทพสุทิน', ministry: 'tourism_sports', description: 'ผลักดันการจัดงานกีฬาและอีเวนต์ขนาดใหญ่ระดับภูมิภาค', effect: { regionalEventModifier: 0.04, upkeepCost: 240000 } },
'tourism_sports_14': { id: 'tourism_sports_14', name: 'นายสุวัจน์ ลิปตพัลลภ', ministry: 'tourism_sports', description: 'เน้นการท่องเที่ยวและกีฬาในภาคอีสานและสนามกอล์ฟ', effect: { localInvestmentModifier: 0.00003, upkeepCost: 210000 } },
'tourism_sports_15': { id: 'tourism_sports_15', name: 'นายพิธา ลิ้มเจริญรัตน์', ministry: 'tourism_sports', description: 'เน้น Soft Power ไทยสมัยใหม่ ดึงดูดคนรุ่นใหม่ทั่วโลก', effect: { creativeIndustryModifier: 0.00004, upkeepCost: 220000 } },
'tourism_sports_16': { id: 'tourism_sports_16', name: 'นายสุรเกียรติ์ เสถียรไทย', ministry: 'tourism_sports', description: 'ใช้ความสัมพันธ์ระหว่างประเทศโปรโมตการท่องเที่ยว', effect: { diplomacyModifier: 0.00003, upkeepCost: 190000 } },
'tourism_sports_17': { id: 'tourism_sports_17', name: 'นายธนาธร จึงรุ่งเรืองกิจ', ministry: 'tourism_sports', description: 'เน้นการท่องเที่ยวเชิงยั่งยืนและรักษาสิ่งแวดล้อม', effect: { greenEconomyModifier: 0.00003, upkeepCost: 180000 } },
'tourism_sports_18': { id: 'tourism_sports_18', name: 'นางสุดารัตน์ เกยุราพันธุ์', ministry: 'tourism_sports', description: 'เน้นการท่องเที่ยวชุมชนและเกษตรกรรม', effect: { agricultureTourismModifier: 0.00003, upkeepCost: 200000 } },
'tourism_sports_19': { id: 'tourism_sports_19', name: 'นายอภิสิทธิ์ เวชชาชีวะ', ministry: 'tourism_sports', description: 'สร้างภาพลักษณ์การท่องเที่ยวเชิงคุณภาพและมาตรฐานสากล', effect: { reputationModifier: 0.04, upkeepCost: 170000 } },
'tourism_sports_20': { id: 'tourism_sports_20', name: 'นายกรณ์ จาติกวณิช', ministry: 'tourism_sports', description: 'เน้นการท่องเที่ยวเชิงสุขภาพ (Wellness Tourism) และการเงิน', effect: { healthTourismModifier: 0.00004, upkeepCost: 210000 } },
'tourism_sports_21': { id: 'tourism_sports_21', name: 'นายบรรหาร ศิลปอาชา', ministry: 'tourism_sports', description: 'เน้นการลงทุนโครงสร้างพื้นฐานเพื่อรองรับการท่องเที่ยว', effect: { infrastructureModifier: 0.00003, upkeepCost: 250000 } },
'tourism_sports_22': { id: 'tourism_sports_22', name: 'นายเฉลิมชัย ศรีอ่อน', ministry: 'tourism_sports', description: 'เน้นการท่องเที่ยวเชิงเกษตรในภาคใต้และตลาดน้ำ', effect: { localEconomyModifier: 0.00003, upkeepCost: 190000 } },
'tourism_sports_23': { id: 'tourism_sports_23', name: 'นายวีรพงษ์ รามางกูร', ministry: 'tourism_sports', description: 'เน้นการวางแผนเศรษฐกิจการท่องเที่ยวระยะยาว', effect: { macroEconomyModifier: 0.00002, upkeepCost: 160000 } },
'tourism_sports_24': { id: 'tourism_sports_24', name: 'นายสมคิด จาตุศรีพิทักษ์', ministry: 'tourism_sports', description: 'เน้นการท่องเที่ยวเพื่อดึงดูดนักลงทุนและกลุ่ม MICE', effect: { miceTourismModifier: 0.00004, upkeepCost: 240000 } },
'tourism_sports_25': { id: 'tourism_sports_25', name: 'นายอุตตม สาวนายน', ministry: 'tourism_sports', description: 'เน้นการท่องเที่ยวเชิงเทคโนโลยีและนวัตกรรม', effect: { techInnovationModifier: 0.00003, upkeepCost: 200000 } },
'tourism_sports_26': { id: 'tourism_sports_26', name: 'นายสนธนา แสงนาค', ministry: 'tourism_sports', description: 'เน้นการพัฒนามาตรฐานบริการด้านการท่องเที่ยว', effect: { serviceQualityModifier: 0.05, upkeepCost: 150000 } },
'tourism_sports_27': { id: 'tourism_sports_27', name: 'นายสุรพงษ์ โตวิจักษณ์ชัยกุล', ministry: 'tourism_sports', description: 'เน้นการท่องเที่ยวแบบ Medical Tourism ดึงดูดชาวต่างชาติ', effect: { medicalTourismModifier: 0.00004, upkeepCost: 220000 } },
'tourism_sports_28': { id: 'tourism_sports_28', name: 'นายณัฏฐพล ทีปสุวรรณ', ministry: 'tourism_sports', description: 'ส่งเสริม E-Sports และการศึกษาด้านกีฬา', effect: { educationModifier: 0.00003, upkeepCost: 180000 } },
'tourism_sports_29': { id: 'tourism_sports_29', name: 'นายชัชชาติ สิทธิพันธุ์', ministry: 'tourism_sports', description: 'พัฒนาการท่องเที่ยวในเขตเมืองใหญ่และกรุงเทพฯ', effect: { urbanDevelopmentModifier: 0.00004, upkeepCost: 230000 } },
'tourism_sports_30': { id: 'tourism_sports_30', name: 'นายจุรินทร์ ลักษณวิศิษฏ์', ministry: 'tourism_sports', description: 'เน้นการท่องเที่ยวเชิงตลาดน้ำและผลิตภัณฑ์ชุมชน', effect: { localTradeModifier: 0.00003, upkeepCost: 190000 } },
'tourism_sports_31': { id: 'tourism_sports_31', name: 'นายวีระ โรจน์พจนรัตน์', ministry: 'tourism_sports', description: 'เน้นการท่องเที่ยวโบราณสถานและมรดกโลก', effect: { cultureHeritageModifier: 0.00004, upkeepCost: 200000 } },
'tourism_sports_32': { id: 'tourism_sports_32', name: 'นายอภิรักษ์ โกษะโยธิน', ministry: 'tourism_sports', description: 'เน้นการท่องเที่ยวเชิงสร้างสรรค์และศิลปะสมัยใหม่', effect: { artTourismModifier: 0.00003, upkeepCost: 180000 } },
'tourism_sports_33': { id: 'tourism_sports_33', name: 'นายปรีชา เร่งสมบูรณ์สุข', ministry: 'tourism_sports', description: 'เน้นการท่องเที่ยวในภาคอีสานและการพัฒนาเส้นทางคมนาคม', effect: { localInfrastructureModifier: 0.00003, upkeepCost: 170000 } },
'tourism_sports_34': { id: 'tourism_sports_34', name: 'นางสาวแพทองธาร ชินวัตร', ministry: 'tourism_sports', description: 'เน้นการท่องเที่ยวแบบซอฟต์พาวเวอร์และการตลาดดิจิทัล', effect: { digitalMarketingModifier: 0.05, upkeepCost: 240000 } },
'tourism_sports_35': { id: 'tourism_sports_35', name: 'นายสุเทพ เทือกสุบรรณ', ministry: 'tourism_sports', description: 'เน้นการท่องเที่ยวเชิงผจญภัยและการเดินป่าในพื้นที่ภาคใต้', effect: { adventureTourismModifier: 0.00003, upkeepCost: 190000 } },
'tourism_sports_36': { id: 'tourism_sports_36', name: 'นายศักดิ์สยาม ชิดชอบ', ministry: 'tourism_sports', description: 'ประสานงานคมนาคมเพื่อการท่องเที่ยว ลดต้นทุนการเดินทาง', effect: { logisticsModifier: -0.05, upkeepCost: 220000 } },
'tourism_sports_37': { id: 'tourism_sports_37', name: 'นายพงษ์เทพ เทพกาญจนา', ministry: 'tourism_sports', description: 'เน้นการท่องเที่ยวเชิงกฎหมายและความปลอดภัยในการเดินทาง', effect: { legalSafetyModifier: 0.00003, upkeepCost: 160000 } },
'tourism_sports_38': { id: 'tourism_sports_38', name: 'นายสมชาย วงศ์สวัสดิ์', ministry: 'tourism_sports', description: 'เน้นการท่องเที่ยวเชิงบริหารราชการแผ่นดินและเมืองประวัติศาสตร์', effect: { historyTourismModifier: 0.00003, upkeepCost: 170000 } },
'tourism_sports_39': { id: 'tourism_sports_39', name: 'นายมิ่งขวัญ แสงสุวรรณ์', ministry: 'tourism_sports', description: 'เน้นการท่องเที่ยวเพื่อกระตุ้นเศรษฐกิจฐานรากและ OTOP', effect: { smeSupportModifier: 0.00004, upkeepCost: 200000 } },
'tourism_sports_40': { id: 'tourism_sports_40', name: 'นายวรวิทย์ สุขบุญ', ministry: 'tourism_sports', description: 'เน้นความโปร่งใสและปราบปรามคอร์รัปชันในอุตสาหกรรมท่องเที่ยว', effect: { antiCorruptionModifier: 0.00004, upkeepCost: 180000 } },
'tourism_sports_41': { id: 'tourism_sports_41', name: 'นายวราวุธ ศิลปอาชา', ministry: 'tourism_sports', description: 'เน้นการท่องเที่ยวเชิงอนุรักษ์ธรรมชาติและอุทยานแห่งชาติ', effect: { ecoTourismModifier: 0.00005, upkeepCost: 210000 } },
'tourism_sports_42': { id: 'tourism_sports_42', name: 'นายสุทิน คลังแสง', ministry: 'tourism_sports', description: 'เน้นการท่องเที่ยวเชิงทหารและประวัติศาสตร์สงคราม', effect: { militaryTourismModifier: 0.00003, upkeepCost: 170000 } },
'tourism_sports_43': { id: 'tourism_sports_43', name: 'นายวิโรจน์ ลักขณาอดิศร', ministry: 'tourism_sports', description: 'เน้นการท่องเที่ยวเพื่อสิทธิแรงงานในอุตสาหกรรมบริการ', effect: { welfareEqualityModifier: 0.00003, upkeepCost: 190000 } },
'tourism_sports_44': { id: 'tourism_sports_44', name: 'นางสาวศิริกัญญา ตันสกุล', ministry: 'tourism_sports', description: 'เน้นการคลังเพื่อสนับสนุนการท่องเที่ยวและกีฬาอย่างยั่งยืน', effect: { fiscalSustainabilityModifier: 0.00003, upkeepCost: 180000 } },
'tourism_sports_45': { id: 'tourism_sports_45', name: 'นายชัยธวัช ตุลาธน', ministry: 'tourism_sports', description: 'เน้นการปฏิรูปโครงสร้างการท่องเที่ยวให้เป็นธรรมและยั่งยืน', effect: { reformModifier: 0.00004, upkeepCost: 200000 } },
'tourism_sports_46': { id: 'tourism_sports_46', name: 'นายเจษฎา โชติรัตน์', ministry: 'tourism_sports', description: 'เน้นการลงทุนจากต่างชาติในธุรกิจท่องเที่ยวและกีฬา', effect: { fdiModifier: 0.00004, upkeepCost: 220000 } },
'tourism_sports_47': { id: 'tourism_sports_47', name: 'นายธนกร วังบุญคงชนะ', ministry: 'tourism_sports', description: 'เน้นการสื่อสารและการตลาดผ่านสื่อออนไลน์เพื่อการท่องเที่ยว', effect: { publicRelationsModifier: 0.05, upkeepCost: 160000 } },
'tourism_sports_48': { id: 'tourism_sports_48', name: 'นายอรรถวิชช์ สุวรรณภักดี', ministry: 'tourism_sports', description: 'เน้นการพัฒนาแหล่งท่องเที่ยวใหม่ๆ ในเขตเมืองและชนบท', effect: { tourismDevelopmentModifier: 0.00004, upkeepCost: 190000 } },
'tourism_sports_49': { id: 'tourism_sports_49', name: 'นายไตรรงค์ สุวรรณคีรี', ministry: 'tourism_sports', description: 'เน้นการจัดทำงบประมาณเพื่อการท่องเที่ยวและกีฬาอย่างมีวินัย', effect: { budgetDisciplineModifier: 0.04, upkeepCost: 150000 } },
'tourism_sports_50': { id: 'tourism_sports_50', name: 'นายภูมิธรรม เวชยชัย', ministry: 'tourism_sports', description: 'เน้นการท่องเที่ยวเชิงธรรมาภิบาลและการมีส่วนร่วมของชุมชน', effect: { governanceModifier: 0.00003, upkeepCost: 170000 } },
'tourism_sports_51': { id: 'tourism_sports_51', name: 'นายพงษ์ศักดิ์ รักตระกูล', ministry: 'tourism_sports', description: 'เน้นการท่องเที่ยวภายในประเทศและตลาดนักท่องเที่ยวท้องถิ่น', effect: { domesticTourismModifier: 0.00004, upkeepCost: 180000 } },
'tourism_sports_52': { id: 'tourism_sports_52', name: 'นางสาวกมลชนก สุริยะ', ministry: 'tourism_sports', description: 'เน้นการท่องเที่ยวเชิง E-commerce และแพลตฟอร์มการจองออนไลน์', effect: { ecommerceModifier: 0.00004, upkeepCost: 200000 } },
'tourism_sports_53': { id: 'tourism_sports_53', name: 'นายอานันท์ ปันยารชุน', ministry: 'tourism_sports', description: 'เน้นการวางยุทธศาสตร์การท่องเที่ยวระยะยาวและยั่งยืน', effect: { longTermStrategyModifier: 0.00005, upkeepCost: 220000 } },
'tourism_sports_54': { id: 'tourism_sports_54', name: 'นายวิษณุ เครืองาม', ministry: 'tourism_sports', description: 'เน้นการปรับปรุงกฎหมายที่เกี่ยวข้องกับธุรกิจท่องเที่ยวและโรงแรม', effect: { legalReformModifier: 0.00004, upkeepCost: 190000 } },
'tourism_sports_55': { id: 'tourism_sports_55', name: 'นายประวิตร วงษ์สุวรรณ', ministry: 'tourism_sports', description: 'เน้นความมั่นคงปลอดภัยของการท่องเที่ยวในพื้นที่เสี่ยง', effect: { securityModifier: 0.00003, upkeepCost: 250000 } },
'tourism_sports_56': { id: 'tourism_sports_56', name: 'พล.ต.อ.เสรีพิศุทธ์ เตมียเวส', ministry: 'tourism_sports', description: 'เน้นการปราบปรามอาชญากรรมที่เกี่ยวข้องกับนักท่องเที่ยว', effect: { crimeReductionModifier: 0.04, upkeepCost: 210000 } },
'tourism_sports_57': { id: 'tourism_sports_57', name: 'นายณรงค์ศักดิ์ โอสถธนากร', ministry: 'tourism_sports', description: 'เน้นการบูรณาการระบบท่องเที่ยวกับภัยพิบัติ', effect: { crisisManagementModifier: 0.00004, upkeepCost: 200000 } },
'tourism_sports_58': { id: 'tourism_sports_58', name: 'นางเบญจา หลุยเจริญ', ministry: 'tourism_sports', description: 'เน้นการจัดเก็บภาษีและค่าธรรมเนียมจากธุรกิจท่องเที่ยวอย่างเป็นธรรม', effect: { taxRevenueModifier: 0.03, upkeepCost: 180000 } },
'tourism_sports_59': { id: 'tourism_sports_59', name: 'นายสุรนันทน์ เวชชาชีวะ', ministry: 'tourism_sports', description: 'เน้นการสื่อสารเชิงบวก สร้างภาพลักษณ์การท่องเที่ยวที่ดี', effect: { publicRelationsModifier: 0.04, upkeepCost: 160000 } },
'tourism_sports_60': { id: 'tourism_sports_60', name: 'นายอุตตม สาวนายน', ministry: 'tourism_sports', description: 'เน้นการใช้เทคโนโลยี AI ในการวิเคราะห์ข้อมูลนักท่องเที่ยว', effect: { bigDataModifier: 0.00004, upkeepCost: 220000 } },
'tourism_sports_61': { id: 'tourism_sports_61', name: 'นายปรีดี ดาวฉาย', ministry: 'tourism_sports', description: 'เน้นการเงินและการลงทุนในธุรกิจโรงแรมและบริการ', effect: { financeModifier: 0.00003, upkeepCost: 200000 } },
'tourism_sports_62': { id: 'tourism_sports_62', name: 'นายทนง พิทยะ', ministry: 'tourism_sports', description: 'เน้นการท่องเที่ยวเชิงการเงินและตลาดทุน', effect: { financeTourismModifier: 0.00003, upkeepCost: 190000 } },
'tourism_sports_63': { id: 'tourism_sports_63', name: 'นายธีระชัย ภูวนาถนรานุบาล', ministry: 'tourism_sports', description: 'เน้นวินัยการคลังในการใช้จ่ายงบประมาณส่งเสริมกีฬา', effect: { budgetDisciplineModifier: 0.03, upkeepCost: 170000 } },
'tourism_sports_64': { id: 'tourism_sports_64', name: 'นายอาคม เติมพิทยาไพสิฐ', ministry: 'tourism_sports', description: 'เน้นการบูรณาการแผนงานท่องเที่ยวกับแผนพัฒนาประเทศ', effect: { nationalStrategyModifier: 0.00003, upkeepCost: 180000 } },
'tourism_sports_65': { id: 'tourism_sports_65', name: 'นายธารินทร์ นิมมานเหมินท์', ministry: 'tourism_sports', description: 'เน้นการจัดการปัญหาวิกฤตเศรษฐกิจที่กระทบต่อการท่องเที่ยว', effect: { crisisEconomyModifier: 0.00004, upkeepCost: 210000 } },
'tourism_sports_66': { id: 'tourism_sports_66', name: 'นายกิตติรัตน์ ณ ระนอง', ministry: 'tourism_sports', description: 'เน้นการท่องเที่ยวเชิงอุตสาหกรรมและโครงการขนาดใหญ่', effect: { industrialTourismModifier: 0.00003, upkeepCost: 230000 } },
'tourism_sports_67': { id: 'tourism_sports_67', name: 'นายสมชาย พิชัย', ministry: 'tourism_sports', description: 'เน้นการท่องเที่ยวเชิงวิทยาศาสตร์และนวัตกรรม', effect: { scienceTourismModifier: 0.00003, upkeepCost: 190000 } },
'tourism_sports_68': { id: 'tourism_sports_68', name: 'นายก้องภพ วงศ์ภักดี', ministry: 'tourism_sports', description: 'เน้นการคุ้มครองทรัพย์สินทางปัญญาในอุตสาหกรรมกีฬาและบันเทิง', effect: { ipProtectionModifier: 0.00004, upkeepCost: 200000 } },
'tourism_sports_69': { id: 'tourism_sports_69', name: 'นางสาวนภัสสร ชัยชาญ', ministry: 'tourism_sports', description: 'เน้นการท่องเที่ยวเชิงอุตสาหกรรมบันเทิงและภาพยนตร์ (Film Tourism)', effect: { creativeIndustryModifier: 0.00005, upkeepCost: 220000 } },
'tourism_sports_70': { id: 'tourism_sports_70', name: 'นายจุรินทร์ ลักษณวิศิษฏ์ ', ministry: 'tourism_sports', description: 'เน้นการท่องเที่ยวเพื่อส่งเสริมผลิตภัณฑ์ท้องถิ่นและการตลาดภูมิภาค', effect: { regionalTradeModifier: 0.00003, upkeepCost: 200000 } },
// 6. กระทรวงการพัฒนาสังคมและความมั่นคงของมนุษย์ (social_development)
'social_development_01': { id: 'social_development_01', name: 'นายวราวุธ ศิลปอาชา', ministry: 'social_development', description: 'เน้นนโยบายครอบครัว เพิ่มความสุข', effect: { happinessModifier: 4, upkeepCost: 220000 } },
'social_development_02': { id: 'social_development_02', name: 'นายจุติ ไกรฤกษ์', ministry: 'social_development', description: 'ดูแลผู้สูงอายุและผู้พิการ เพิ่ม Public Opinion', effect: { publicOpinionModifier: 4, upkeepCost: 200000 } },
'social_development_03': { id: 'social_development_03', name: 'พล.ต.อ.อดุลย์ แสงสิงแก้ว', ministry: 'social_development', description: 'แก้ปัญหาค้ามนุษย์ สร้างชื่อเสียงให้ประเทศ', effect: { publicOpinionModifier: 3, upkeepCost: 180000 } },
'social_development_04': { id: 'social_development_04', name: 'นางปวีณา หงสกุล', ministry: 'social_development', description: 'ช่วยเหลือเด็กและสตรี ลด Event แย่ๆ', effect: { badEventChanceModifier: -0.05, upkeepCost: 190000 } },
'social_development_05': { id: 'social_development_05', name: 'นายอิสสระ สมชัย', ministry: 'social_development', description: 'พัฒนาชุมชนเมือง เพิ่มความสุขคนเมือง', effect: { happinessModifier: 2, upkeepCost: 160000 } },
'social_development_06': { id: 'social_development_06', name: 'นายอุดมเดช รัตนเสถียร', ministry: 'social_development', description: 'จัดระเบียบสังคม เพิ่มความปลอดภัย', effect: { publicOpinionModifier: 2, upkeepCost: 150000 } },
'social_development_07': { id: 'social_development_07', name: 'นายไพบูลย์ วัฒนศิริธรรม', ministry: 'social_development', description: 'ส่งเสริมองค์กรชุมชนให้เข้มแข็ง', effect: { happinessModifier: 3, upkeepCost: 170000 } },
'social_development_08': { id: 'social_development_08', name: 'นายวันมูหะมัดนอร์ มะทา', ministry: 'social_development', description: 'ดูแลกลุ่มชาติพันธุ์และผู้ด้อยโอกาส', effect: { publicOpinionModifier: 4, upkeepCost: 180000 } },
'social_development_09': { id: 'social_development_09', name: 'นายประชา ประสพดี', ministry: 'social_development', description: 'แก้ปัญหาหนี้นอกระบบ เพิ่มความสุขฐานราก', effect: { happinessModifier: 3, upkeepCost: 200000 } },
'social_development_10': { id: 'social_development_10', name: 'นายมงคล สุระสัจจะ', ministry: 'social_development', description: 'เน้นการเคหะแห่งชาติ ช่วยเหลือคนไม่มีบ้าน', effect: { publicOpinionModifier: 3, upkeepCostModifier: 0.01, upkeepCost: 210000 } },
'social_development_11': { id: 'social_development_11', name: 'นางสุดารัตน์ เกยุราพันธุ์', ministry: 'social_development', description: 'เน้นสวัสดิการสังคมถ้วนหน้า เพิ่มความเสมอภาค', effect: { equalityModifier: 0.00004, welfareModifier: 0.00003, upkeepCost: 250000 } },
'social_development_12': { id: 'social_development_12', name: 'นายชัชชาติ สิทธิพันธุ์', ministry: 'social_development', description: 'พัฒนาโครงสร้างพื้นฐานเพื่อสังคมเมืองให้น่าอยู่และปลอดภัย', effect: { urbanDevelopmentModifier: 0.00003, securityModifier: 0.00002, upkeepCost: 230000 } },
'social_development_13': { id: 'social_development_13', name: 'นายวิโรจน์ ลักขณาอดิศร', ministry: 'social_development', description: 'ปกป้องสิทธิผู้บริโภคและสวัสดิการแรงงาน ลดความเหลื่อมล้ำทางสังคม', effect: { welfareEqualityModifier: 0.00005, upkeepCost: 240000 } },
'social_development_14': { id: 'social_development_14', name: 'นายธนาธร จึงรุ่งเรืองกิจ', ministry: 'social_development', description: 'เน้นการปฏิรูปนโยบายสังคมให้ทันสมัยและเปิดกว้าง', effect: { reformModifier: 0.00004, publicOpinionModifier: 2, upkeepCost: 210000 } },
'social_development_15': { id: 'social_development_15', name: 'นางสาวแพทองธาร ชินวัตร', ministry: 'social_development', description: 'ส่งเสริมนโยบายดิจิทัลเพื่อการเข้าถึงสวัสดิการสังคม', effect: { digitalAccessModifier: 0.00003, upkeepCost: 190000 } },
'social_development_16': { id: 'social_development_16', name: 'นายอนุทิน ชาญวีรกูล', ministry: 'social_development', description: 'บูรณาการสวัสดิการสังคมเข้ากับระบบสาธารณสุข', effect: { healthModifier: 0.00003, upkeepCost: 220000 } },
'social_development_17': { id: 'social_development_17', name: 'นายสุชาติ ชมกลิ่น', ministry: 'social_development', description: 'เน้นการดูแลสวัสดิการแรงงานและที่อยู่อาศัยของแรงงาน', effect: { employmentModifier: 0.00003, upkeepCost: 200000 } },
'social_development_18': { id: 'social_development_18', name: 'นางมนัญญา ไทยเศรษฐ์', ministry: 'social_development', description: 'ดูแลด้านความเท่าเทียมทางสังคมและโอกาสในการเข้าถึงทรัพยากร', effect: { equalityModifier: 0.00003, upkeepCost: 180000 } },
'social_development_19': { id: 'social_development_19', name: 'นายสมศักดิ์ เทพสุทิน', ministry: 'social_development', description: 'ประสานงานกับเครือข่ายท้องถิ่นเพื่อส่งเสริมสวัสดิการชุมชน', effect: { localCooperationModifier: 0.04, upkeepCost: 230000 } },
'social_development_20': { id: 'social_development_20', name: 'นายอภิสิทธิ์ เวชชาชีวะ', ministry: 'social_development', description: 'เน้นความโปร่งใสและหลักธรรมาภิบาลในการบริหารจัดการกองทุนสวัสดิการ', effect: { budgetTransparencyModifier: 0.04, upkeepCost: 160000 } },
'social_development_21': { id: 'social_development_21', name: 'นายปรีดี ดาวฉาย', ministry: 'social_development', description: 'บริหารจัดการกองทุนและเงินกู้เพื่อที่อยู่อาศัยสำหรับผู้มีรายได้น้อย', effect: { financeModifier: 0.00003, upkeepCost: 190000 } },
'social_development_22': { id: 'social_development_22', name: 'นายมิ่งขวัญ แสงสุวรรณ์', ministry: 'social_development', description: 'เน้นการพัฒนาคุณภาพชีวิตและสวัสดิการในพื้นที่เศรษฐกิจฐานราก', effect: { localEconomyModifier: 0.00003, upkeepCost: 180000 } },
'social_development_23': { id: 'social_development_23', name: 'นายอรรถวิชช์ สุวรรณภักดี', ministry: 'social_development', description: 'เน้นการพัฒนาเศรษฐกิจสร้างสรรค์และที่อยู่อาศัยในเขตเมืองใหม่', effect: { urbanStartupModifier: 0.00003, upkeepCost: 170000 } },
'social_development_24': { id: 'social_development_24', name: 'นายวีระศักดิ์ โควสุรัตน์', ministry: 'social_development', description: 'ส่งเสริมสวัสดิการด้านวัฒนธรรมและภูมิปัญญาชุมชน', effect: { cultureModifier: 0.00003, upkeepCost: 150000 } },
'social_development_25': { id: 'social_development_25', name: 'นายชัยวุฒิ ธนาคมานุสรณ์', ministry: 'social_development', description: 'เน้นการใช้เทคโนโลยีดิจิทัลในการติดตามและช่วยเหลือกลุ่มเปราะบาง', effect: { govTechModifier: 0.00004, upkeepCost: 180000 } },
'social_development_26': { id: 'social_development_26', name: 'นางสาวศิริกัญญา ตันสกุล', ministry: 'social_development', description: 'เน้นการจัดสรรงบประมาณเพื่อสวัสดิการที่คุ้มค่าและโปร่งใส', effect: { budgetAuditModifier: 0.05, upkeepCost: 160000 } },
'social_development_27': { id: 'social_development_27', name: 'นายสุเทพ เทือกสุบรรณ', ministry: 'social_development', description: 'เน้นการจัดระเบียบและแก้ไขปัญหาผู้มีอิทธิพลที่เกี่ยวข้องกับสังคม', effect: { internalSecurityModifier: 0.00003, upkeepCost: 220000 } },
'social_development_28': { id: 'social_development_28', name: 'นายจาตุรนต์ ฉายแสง', ministry: 'social_development', description: 'เน้นสวัสดิการด้านการศึกษาและโอกาสในการเรียนรู้ตลอดชีวิต', effect: { educationModifier: 0.00003, upkeepCost: 190000 } },
'social_development_29': { id: 'social_development_29', name: 'นายกรณ์ จาติกวณิช', ministry: 'social_development', description: 'เน้นการพัฒนาเครื่องมือทางการเงินเพื่อช่วยเหลือคนจนและลดหนี้สิน', effect: { fintechModifier: 0.00003, upkeepCost: 180000 } },
'social_development_30': { id: 'social_development_30', name: 'นายเสรี ศุภราทิตย์', ministry: 'social_development', description: 'เน้นการจัดการภัยพิบัติและสวัสดิการสำหรับผู้ประสบภัย', effect: { disasterReliefModifier: 0.00004, upkeepCost: 200000 } },
'social_development_31': { id: 'social_development_31', name: 'นางสาวณัฐวดี สาระพันธ์', ministry: 'social_development', description: 'เน้นการส่งเสริมความเท่าเทียมทางเพศและบทบาทสตรีในทุกระดับ', effect: { genderEqualityModifier: 0.00004, upkeepCost: 170000 } },
'social_development_32': { id: 'social_development_32', name: 'นายพงษ์ศักดิ์ รักตระกูล', ministry: 'social_development', description: 'เน้นการพัฒนาและปรับปรุงคุณภาพชีวิตของคนในท้องถิ่น', effect: { communityEmpowermentModifier: 0.00003, upkeepCost: 160000 } },
'social_development_33': { id: 'social_development_33', name: 'นายปราโมทย์ นาคะสุวรรณ', ministry: 'social_development', description: 'เน้นการสนับสนุนการปกครองท้องถิ่นในการดูแลสวัสดิการชุมชน', effect: { localFinanceModifier: 0.00003, upkeepCost: 150000 } },
'social_development_34': { id: 'social_development_34', name: 'นางสาวเบญจา หลุยเจริญ', ministry: 'social_development', description: 'เน้นการจัดเก็บภาษีเพื่อนำมาใช้ในกองทุนสวัสดิการสังคม', effect: { taxRevenueModifier: 0.03, upkeepCost: 180000 } },
'social_development_35': { id: 'social_development_35', name: 'นายธีรภัทร ประยูรสิทธิ', ministry: 'social_development', description: 'เน้นการดูแลสิทธิมนุษยชนและที่ดินทำกินของกลุ่มชาติพันธุ์', effect: { humanRightsModifier: 0.00003, upkeepCost: 170000 } },
'social_development_36': { id: 'social_development_36', name: 'นายสุรนันทน์ เวชชาชีวะ', ministry: 'social_development', description: 'เน้นการสื่อสารนโยบายและสวัสดิการสังคมให้เข้าถึงประชาชนทุกกลุ่ม', effect: { publicRelationsModifier: 0.04, upkeepCost: 140000 } },
'social_development_37': { id: 'social_development_37', name: 'นายสมชาย วงศ์สวัสดิ์', ministry: 'social_development', description: 'เน้นการบริหารจัดการระบบราชการด้านสวัสดิการให้มีประสิทธิภาพ', effect: { adminEfficiencyModifier: 0.00003, upkeepCost: 160000 } },
'social_development_38': { id: 'social_development_38', name: 'นายอานันท์ ปันยารชุน', ministry: 'social_development', description: 'เน้นการวางยุทธศาสตร์สังคมระยะยาวและสิทธิมนุษยชนขั้นพื้นฐาน', effect: { longTermStrategyModifier: 0.00004, upkeepCost: 200000 } },
'social_development_39': { id: 'social_development_39', name: 'นายพิธา ลิ้มเจริญรัตน์', ministry: 'social_development', description: 'เน้นการปฏิรูปสวัสดิการเพื่อความเท่าเทียมและโอกาสในการเข้าถึง', effect: { reformEqualityModifier: 0.00005, upkeepCost: 230000 } },
'social_development_40': { id: 'social_development_40', name: 'นายเศรษฐา ทวีสิน', ministry: 'social_development', description: 'เน้นการคลังเพื่อสนับสนุนนโยบายสวัสดิการสังคมและที่อยู่อาศัย', effect: { domesticDemandModifier: 0.00003, upkeepCost: 250000 } },
'social_development_41': { id: 'social_development_41', name: 'นายสุรเกียรติ์ เสถียรไทย', ministry: 'social_development', description: 'เน้นความร่วมมือระหว่างประเทศในการแก้ปัญหาข้ามพรมแดน (ค้ามนุษย์/ผู้ลี้ภัย)', effect: { internationalCooperation: 0.04, upkeepCost: 210000 } },
'social_development_42': { id: 'social_development_42', name: 'นายวรวิทย์ สุขบุญ', ministry: 'social_development', description: 'เน้นการตรวจสอบการทุจริตในโครงการสวัสดิการและเงินสงเคราะห์', effect: { antiCorruptionModifier: 0.00004, upkeepCost: 190000 } },
'social_development_43': { id: 'social_development_43', name: 'นางสาวรสนา โตสิตระกูล', ministry: 'social_development', description: 'เน้นการตรวจสอบสิทธิในการเข้าถึงทรัพยากรและการคุ้มครองผู้บริโภค', effect: { consumerProtectionModifier: 0.00003, upkeepCost: 180000 } },
'social_development_44': { id: 'social_development_44', name: 'นายวิษณุ เครืองาม', ministry: 'social_development', description: 'ปรับปรุงกฎหมายที่เกี่ยวข้องกับสิทธิและสวัสดิการสังคมให้ทันสมัย', effect: { legalReformModifier: 0.00003, upkeepCost: 170000 } },
'social_development_45': { id: 'social_development_45', name: 'นายณรงค์ศักดิ์ โอสถธนากร', ministry: 'social_development', description: 'เน้นการบริหารจัดการโครงการช่วยเหลือทางสังคมในภาวะวิกฤต', effect: { crisisManagementModifier: 0.00004, upkeepCost: 220000 } },
'social_development_46': { id: 'social_development_46', name: 'นายอภิรักษ์ โกษะโยธิน', ministry: 'social_development', description: 'เน้นการใช้แนวคิด Creative City ในการพัฒนาชุมชนเมือง', effect: { creativeIndustryModifier: 0.00003, upkeepCost: 190000 } },
'social_development_47': { id: 'social_development_47', name: 'นายจุรินทร์ ลักษณวิศิษฏ์', ministry: 'social_development', description: 'เน้นการเชื่อมโยงงานพัฒนาสังคมกับนโยบายทางการค้าและเกษตร', effect: { agricultureWelfareModifier: 0.00003, upkeepCost: 200000 } },
'social_development_48': { id: 'social_development_48', name: 'นายกอบศักดิ์ ภูตระกูล', ministry: 'social_development', description: 'เน้นการวิเคราะห์เศรษฐกิจเพื่อออกแบบสวัสดิการสังคมที่ยั่งยืน', effect: { fiscalSustainabilityModifier: 0.00003, upkeepCost: 180000 } },
'social_development_49': { id: 'social_development_49', name: 'นายธนกร วังบุญคงชนะ', ministry: 'social_development', description: 'เน้นการสื่อสารและรับเรื่องราวร้องทุกข์จากประชาชนอย่างมีประสิทธิภาพ', effect: { citizenFeedbackModifier: 0.05, upkeepCost: 150000 } },
'social_development_50': { id: 'social_development_50', name: 'นายเทวัญ ลิปตพัลลภ', ministry: 'social_development', description: 'เน้นสวัสดิการสำหรับผู้ปฏิบัติศาสนกิจและกลุ่มศาสนาต่างๆ', effect: { religiousHarmonyModifier: 0.00002, upkeepCost: 140000 } },
'social_development_51': { id: 'social_development_51', name: 'นางสาวพิมพ์รดา วงศ์ประยูร', ministry: 'social_development', description: 'เน้นการส่งเสริมศิลปะและวัฒนธรรมเพื่อพัฒนาคุณภาพชีวิตเด็กและเยาวชน', effect: { youthDevelopmentModifier: 0.00003, upkeepCost: 160000 } },
'social_development_52': { id: 'social_development_52', name: 'นายสมคิด จาตุศรีพิทักษ์', ministry: 'social_development', description: 'เน้นการใช้เครื่องมือทางเศรษฐกิจเพื่อลดความเหลื่อมล้ำและหนี้สินครัวเรือน', effect: { debtReliefModifier: 0.04, upkeepCost: 240000 } },
'social_development_53': { id: 'social_development_53', name: 'นายปิยบุตร แสงกนกกุล', ministry: 'social_development', description: 'เน้นการคุ้มครองสิทธิเสรีภาพในการรวมกลุ่มทางสังคมและการเมือง', effect: { politicalRightsModifier: 0.00003, upkeepCost: 190000 } },
'social_development_54': { id: 'social_development_54', name: 'นายไตรรงค์ สุวรรณคีรี', ministry: 'social_development', description: 'เน้นการจัดการกองทุนและเงินสวัสดิการอย่างมีวินัยและยั่งยืน', effect: { budgetDisciplineModifier: 0.03, upkeepCost: 170000 } },
'social_development_55': { id: 'social_development_55', name: 'นายธีระชัย ภูวนาถนรานุบาล', ministry: 'social_development', description: 'เน้นการตรวจสอบการคลังและหนี้สินที่เกี่ยวข้องกับโครงการสวัสดิการ', effect: { financialAuditModifier: 0.04, upkeepCost: 180000 } },
'social_development_56': { id: 'social_development_56', name: 'นายทนง พิทยะ', ministry: 'social_development', description: 'เน้นนโยบายการเงินเพื่อส่งเสริมความมั่นคงทางสังคมและครอบครัว', effect: { familyFinanceModifier: 0.00003, upkeepCost: 170000 } },
'social_development_57': { id: 'social_development_57', name: 'นายอาคม เติมพิทยาไพสิฐ', ministry: 'social_development', description: 'เน้นการจัดทำงบประมาณเพื่อสวัสดิการตามกรอบวินัยการคลัง', effect: { fiscalDisciplineModifier: 0.04, upkeepCost: 160000 } },
'social_development_58': { id: 'social_development_58', name: 'นายธารินทร์ นิมมานเหมินท์', ministry: 'social_development', description: 'เน้นการจัดการสวัสดิการในภาวะวิกฤตเศรษฐกิจ', effect: { crisisWelfareModifier: 0.00004, upkeepCost: 210000 } },
'social_development_59': { id: 'social_development_59', name: 'ม.ร.ว.ปรีดิยาธร เทวกุล', ministry: 'social_development', description: 'เน้นการพัฒนาสังคมโดยยึดหลักเศรษฐกิจพอเพียง', effect: { sufficiencyEconomyModifier: 0.00003, upkeepCost: 190000 } },
'social_development_60': { id: 'social_development_60', name: 'นายกิตติรัตน์ ณ ระนอง', ministry: 'social_development', description: 'เน้นการใช้การคลังเชิงรุกเพื่อแก้ปัญหาสังคมเร่งด่วน', effect: { tempModifier: 0.01, upkeepCost: 260000 } },
'social_development_61': { id: 'social_development_61', name: 'นายพิชัย ชุณหวชิร', ministry: 'social_development', description: 'เน้นการใช้เทคโนโลยีและ AI ในการวิเคราะห์ข้อมูลความเหลื่อมล้ำ', effect: { bigDataModifier: 0.00003, upkeepCost: 180000 } },
'social_development_62': { id: 'social_development_62', name: 'นายวรชัย เหมะ', ministry: 'social_development', description: 'เน้นการมีส่วนร่วมของประชาชนและเครือข่ายภาคประชาสังคม', effect: { civilSocietyCoop: 0.05, upkeepCost: 170000 } },
'social_development_63': { id: 'social_development_63', name: 'นายเจษฎา โชติรัตน์', ministry: 'social_development', description: 'เน้นการลงทุนเพื่อพัฒนาที่อยู่อาศัยและสิ่งอำนวยความสะดวกสาธารณะ', effect: { investmentModifier: 0.00003, upkeepCost: 200000 } },
'social_development_64': { id: 'social_development_64', name: 'นายพงศ์เทพ เทพกาญจนา', ministry: 'social_development', description: 'เน้นการคุ้มครองสิทธิเด็กและเยาวชนตามกฎหมายสากล', effect: { childRightsModifier: 0.00003, upkeepCost: 180000 } },
'social_development_65': { id: 'social_development_65', name: 'นายสุเมธ ตันติเวชกุล', ministry: 'social_development', description: 'เน้นหลักปรัชญาเศรษฐกิจพอเพียงในการพัฒนาชีวิตความเป็นอยู่', effect: { philosophyAdoptionModifier: 0.00004, upkeepCost: 190000 } },
'social_development_66': { id: 'social_development_66', name: 'นายณัฏฐพล ทีปสุวรรณ', ministry: 'social_development', description: 'เน้นการศึกษาด้านสังคมสงเคราะห์และการพัฒนาทักษะชีวิต', effect: { skillDevelopmentModifier: 0.00003, upkeepCost: 170000 } },
'social_development_67': { id: 'social_development_67', name: 'นายอุดมเดช รัตนเสถียร ', ministry: 'social_development', description: 'เน้นการจัดการและพัฒนาที่ดินเพื่อการอยู่อาศัยของคนจนเมือง', effect: { landManagementModifier: 0.00003, upkeepCost: 200000 } },
'social_development_68': { id: 'social_development_68', name: 'นางสาวอรอนงค์ บุญสว่าง', ministry: 'social_development', description: 'เน้นสวัสดิการด้านความมั่นคงทางอาหารและโภชนาการสำหรับเด็ก', effect: { foodSecurityModifier: 0.00003, upkeepCost: 180000 } },
'social_development_69': { id: 'social_development_69', name: 'นายจุรินทร์ ลักษณวิศิษฏ์', ministry: 'social_development', description: 'เน้นการเชื่อมโยงงานพัฒนาสังคมกับนโยบายทางการค้าและเกษตร', effect: { agricultureWelfareModifier: 0.00003, upkeepCost: 210000 } },
'social_development_70': { id: 'social_development_70', name: 'นายวรวิทย์ สุขบุญ ', ministry: 'social_development', description: 'เน้นการสร้างกลไกตรวจสอบภายในเพื่อป้องกันการทุจริตในองค์กร', effect: { internalAuditModifier: 0.04, upkeepCost: 190000 } },
   
// 7. กระทรวงการอุดมศึกษาฯ (higher_education)
'higher_education_01': { id: 'higher_education_01', name: 'นางสาวศุภมาส อิศรภักดี', ministry: 'higher_education', description: 'สนับสนุนงานวิจัย เพิ่มประสิทธิภาพธุรกิจ Tech', effect: { businessEfficiency_tech: 0.1, upkeepCost: 220000 } },
'higher_education_02': { id: 'higher_education_02', name: 'นายสุวิทย์ เมษินทรีย์', ministry: 'higher_education', description: 'ผลักดันโมเดล BCG กระตุ้นเศรษฐกิจชีวภาพ', effect: { gdpGrowthModifier: 0.000018, upkeepCost: 200000 } },
'higher_education_03': { id: 'higher_education_03', name: 'นายเอนก เหล่าธรรมทัศน์', ministry: 'higher_education', description: 'ส่งเสริมยานอวกาศ สร้างแรงบันดาลใจ', effect: { happinessModifier: 3, publicOpinionModifier: 1, upkeepCost: 250000 } },
'higher_education_04': { id: 'higher_education_04', name: 'นายจาตุรนต์ ฉายแสง', ministry: 'higher_education', description: 'ปฏิรูปการเรียนรู้ ลดเวลาเรียน เพิ่มทักษะ', effect: { educationDurationModifier: -0.05, upkeepCost: 180000 } },
'higher_education_05': { id: 'higher_education_05', name: 'นายพงศ์เทพ เทพกาญจนา', ministry: 'higher_education', description: 'เน้นความร่วมมือกับมหาวิทยาลัยต่างชาติ', effect: { eventChance_tradeDeal: 0.04, upkeepCost: 170000 } },
'higher_education_06': { id: 'higher_education_06', name: 'นายแพทย์อุดม คชินทร', ministry: 'higher_education', description: 'เชื่อมโยงการแพทย์กับการศึกษา เพิ่มประสิทธิภาพ รพ.', effect: { businessEfficiency_hospital: 0.12, upkeepCost: 240000 } },
'higher_education_07': { id: 'higher_education_07', name: 'นายปิยบุตร แสงกนกกุล', ministry: 'higher_education', description: 'สนับสนุนเสรีภาพทางวิชาการ เพิ่มทักษะการวิจัย', effect: { research: 5, upkeepCost: 160000 } },
'higher_education_08': { id: 'higher_education_08', name: 'คุณหญิงกัลยา โสภณพนิช', ministry: 'higher_education', description: 'ส่งเสริม Coding และวิทยาศาสตร์คอมพิวเตอร์', effect: { businessEfficiency_gamedev: 0.1, businessEfficiency_tech: 0.05, upkeepCost: 190000 } },
'higher_education_09': { id: 'higher_education_09', name: 'นายสุจินต์ จินายน', ministry: 'higher_education', description: 'อดีตอธิการบดี เน้นคุณภาพบัณฑิต', effect: { employee_efficiency: 0.02, upkeepCost: 130000 } },
'higher_education_10': { id: 'higher_education_10', name: 'นายวิจิตร ศรีสอ้าน', ministry: 'higher_education', description: 'บิดาแห่งสหกิจศึกษา เพิ่มการจ้างงาน', effect: { gdpGrowthModifier: 0.00001, upkeepCost: 150000 } },
'higher_education_11': { id: 'higher_education_11', name: 'นายพิธา ลิ้มเจริญรัตน์', ministry: 'higher_education', description: 'เน้นการศึกษาเพื่อสร้างผู้ประกอบการ (Entrepreneurship Education)', effect: { startupGrowthModifier: 0.00004, upkeepCost: 210000 } },
'higher_education_12': { id: 'higher_education_12', name: 'นายวิโรจน์ ลักขณาอดิศร', ministry: 'higher_education', description: 'เน้นการศึกษาด้านสวัสดิการสังคมและสิทธิมนุษยชน', effect: { humanRightsModifier: 0.00003, upkeepCost: 180000 } },
'higher_education_13': { id: 'higher_education_13', name: 'นายณัฏฐพล ทีปสุวรรณ', ministry: 'higher_education', description: 'บูรณาการการศึกษาระดับพื้นฐานกับอุดมศึกษา', effect: { educationModifier: 0.00003, upkeepCost: 170000 } },
'higher_education_14': { id: 'higher_education_14', name: 'นายชัชชาติ สิทธิพันธุ์', ministry: 'higher_education', description: 'เน้นงานวิจัยเพื่อพัฒนาเมืองและสิ่งแวดล้อมอย่างยั่งยืน', effect: { urbanDevelopmentModifier: 0.00003, environmentModifier: 0.00002, upkeepCost: 220000 } },
'higher_education_15': { id: 'higher_education_15', name: 'นางสาวแพทองธาร ชินวัตร', ministry: 'higher_education', description: 'ส่งเสริมการวิจัยด้านเศรษฐกิจดิจิทัลและ AI', effect: { techInnovationModifier: 0.00004, upkeepCost: 230000 } },
'higher_education_16': { id: 'higher_education_16', name: 'นายกรณ์ จาติกวณิช', ministry: 'higher_education', description: 'เน้นการวิจัยด้าน FinTech และตลาดทุน', effect: { fintechModifier: 0.00004, upkeepCost: 200000 } },
'higher_education_17': { id: 'higher_education_17', name: 'นายสมคิด จาตุศรีพิทักษ์', ministry: 'higher_education', description: 'เน้นการวิจัยเพื่อเพิ่มขีดความสามารถในการแข่งขันของประเทศ', effect: { gdpGrowthModifier: 0.000015, upkeepCost: 240000 } },
'higher_education_18': { id: 'higher_education_18', name: 'นายอาคม เติมพิทยาไพสิฐ', ministry: 'higher_education', description: 'เน้นการจัดสรรงบประมาณวิจัยอย่างมีวินัยและคุ้มค่า', effect: { budgetDisciplineModifier: 0.04, upkeepCost: 160000 } },
'higher_education_19': { id: 'higher_education_19', name: 'นายวราวุธ ศิลปอาชา', ministry: 'higher_education', description: 'เน้นงานวิจัยเพื่อการอนุรักษ์ทรัพยากรธรรมชาติและลดมลพิษ', effect: { greenEconomyModifier: 0.00003, upkeepCost: 190000 } },
'higher_education_20': { id: 'higher_education_20', name: 'นายจุรินทร์ ลักษณวิศิษฏ์', ministry: 'higher_education', description: 'เน้นงานวิจัยด้านการค้า การเกษตร และนวัตกรรมอาหาร', effect: { agriInnovationModifier: 0.00004, upkeepCost: 200000 } },
'higher_education_21': { id: 'higher_education_21', name: 'นายวิษณุ เครืองาม', ministry: 'higher_education', description: 'ปรับปรุงกฎหมายและระเบียบที่เกี่ยวข้องกับงานวิจัยและสิทธิบัตร', effect: { legalReformModifier: 0.00004, ipProtectionModifier: 0.00003, upkeepCost: 180000 } },
'higher_education_22': { id: 'higher_education_22', name: 'นายสุวิทย์ มงคลกิติ', ministry: 'higher_education', description: 'เน้นการพัฒนาบุคลากรด้านอาชีวศึกษาให้สอดคล้องกับตลาดแรงงาน', effect: { employmentModifier: 0.00003, upkeepCost: 170000 } },
'higher_education_23': { id: 'higher_education_23', name: 'นายสุรเกียรติ์ เสถียรไทย', ministry: 'higher_education', description: 'ส่งเสริมการวิจัยร่วมกับสถาบันการศึกษาชั้นนำในต่างประเทศ', effect: { internationalResearchCoop: 0.05, upkeepCost: 210000 } },
'higher_education_24': { id: 'higher_education_24', name: 'นายทนง พิทยะ', ministry: 'higher_education', description: 'เน้นงานวิจัยด้านการเงินและการบริหารจัดการความเสี่ยง', effect: { financialStabilityModifier: 0.00003, upkeepCost: 160000 } },
'higher_education_25': { id: 'higher_education_25', name: 'นายธีระชัย ภูวนาถนรานุบาล', ministry: 'higher_education', description: 'เน้นการวิจัยด้านนโยบายการเงินและธนาคารกลาง', effect: { monetaryPolicyResearch: 0.00003, upkeepCost: 170000 } },
'higher_education_26': { id: 'higher_education_26', name: 'นายวีรพงษ์ รามางกูร', ministry: 'higher_education', description: 'เน้นงานวิจัยด้านเศรษฐกิจมหภาคและการพัฒนาประเทศ', effect: { macroEconomyModifier: 0.00003, upkeepCost: 180000 } },
'higher_education_27': { id: 'higher_education_27', name: 'นายสุรินทร์ พิศสุวรรณ', ministry: 'higher_education', description: 'เน้นงานวิจัยด้านอาเซียนศึกษาและความสัมพันธ์ระหว่างประเทศ', effect: { aseanCooperationModifier: 0.04, upkeepCost: 190000 } },
'higher_education_28': { id: 'higher_education_28', name: 'นายกอบศักดิ์ ภูตระกูล', ministry: 'higher_education', description: 'เน้นการวิจัยเพื่อส่งเสริม SMEs และ Start-up', effect: { smeGrowthModifier: 0.00003, upkeepCost: 200000 } },
'higher_education_29': { id: 'higher_education_29', name: 'นายสมศักดิ์ เทพสุทิน', ministry: 'higher_education', description: 'เน้นการศึกษาด้านกีฬาและนวัตกรรมการกีฬา', effect: { sportInnovationModifier: 0.00003, upkeepCost: 180000 } },
'higher_education_30': { id: 'higher_education_30', name: 'นายไตรรงค์ สุวรรณคีรี', ministry: 'higher_education', description: 'เน้นงานวิจัยด้านการคลังและประสิทธิภาพการจัดเก็บภาษี', effect: { taxRevenueModifier: 0.03, upkeepCost: 170000 } },
'higher_education_31': { id: 'higher_education_31', name: 'นายอภิสิทธิ์ เวชชาชีวะ', ministry: 'higher_education', description: 'เน้นการปฏิรูปโครงสร้างการอุดมศึกษาให้ยืดหยุ่นและมีมาตรฐานสากล', effect: { reformModifier: 0.00003, reputationModifier: 0.03, upkeepCost: 190000 } },
'higher_education_32': { id: 'higher_education_32', name: 'นางสุดารัตน์ เกยุราพันธุ์', ministry: 'higher_education', description: 'เน้นการวิจัยเพื่อพัฒนาคุณภาพชีวิตและสังคมสูงวัย', effect: { welfareModifier: 0.00003, upkeepCost: 210000 } },
'higher_education_33': { id: 'higher_education_33', name: 'นายธนาธร จึงรุ่งเรืองกิจ', ministry: 'higher_education', description: 'เน้นการวิจัยเพื่อการเปลี่ยนผ่านพลังงานและอุตสาหกรรมยั่งยืน', effect: { digitalTransitionModifier: 0.00003, upkeepCost: 220000 } },
'higher_education_34': { id: 'higher_education_34', name: 'นายสุเทพ เทือกสุบรรณ', ministry: 'higher_education', description: 'เน้นการจัดการศึกษาในพื้นที่ภาคใต้และชายแดน', effect: { localEducationModifier: 0.00002, upkeepCost: 200000 } },
'higher_education_35': { id: 'higher_education_35', name: 'นายวราวุธ สุธีธร', ministry: 'higher_education', description: 'ผู้เชี่ยวชาญด้านโบราณคดี เน้นงานวิจัยด้านประวัติศาสตร์และวัฒนธรรม', effect: { cultureModifier: 0.00003, upkeepCost: 150000 } },
'higher_education_36': { id: 'higher_education_36', name: 'นายแพทย์บุญ วนาสิน', ministry: 'higher_education', description: 'ส่งเสริมงานวิจัยด้านการแพทย์และเภสัชกรรม (Medical R&D)', effect: { healthModifier: 0.00004, upkeepCost: 260000 } },
'higher_education_37': { id: 'higher_education_37', name: 'นายอานันท์ ปันยารชุน', ministry: 'higher_education', description: 'วางยุทธศาสตร์การวิจัยและพัฒนาของประเทศให้เป็นไปตามหลักธรรมาภิบาล', effect: { governanceModifier: 0.00004, upkeepCost: 240000 } },
'higher_education_38': { id: 'higher_education_38', name: 'นายเศรษฐา ทวีสิน', ministry: 'higher_education', description: 'เน้นการวิจัยเพื่อกระตุ้นเศรษฐกิจและการลงทุนภาคเอกชน', effect: { domesticDemandModifier: 0.00003, upkeepCost: 230000 } },
'higher_education_39': { id: 'higher_education_39', name: 'นางสาวศิริกัญญา ตันสกุล', ministry: 'higher_education', description: 'เน้นความโปร่งใสและประสิทธิภาพในการใช้จ่ายงบประมาณวิจัย', effect: { budgetTransparencyModifier: 0.05, upkeepCost: 180000 } },
'higher_education_40': { id: 'higher_education_40', name: 'นายชัยวุฒิ ธนาคมานุสรณ์', ministry: 'higher_education', description: 'เน้นการวิจัยด้านโครงสร้างพื้นฐานดิจิทัลและ 5G/6G', effect: { digitalInfraModifier: 0.00004, upkeepCost: 250000 } },
'higher_education_41': { id: 'higher_education_41', name: 'นายอภิรักษ์ โกษะโยธิน', ministry: 'higher_education', description: 'เน้นการนำงานวิจัยไปใช้พัฒนาเมืองและนวัตกรรมท้องถิ่น', effect: { localInnovationModifier: 0.00003, upkeepCost: 200000 } },
'higher_education_42': { id: 'higher_education_42', name: 'นายปริญญ์ พานิชภักดิ์', ministry: 'higher_education', description: 'เน้นการวิจัยด้านตลาดทุนและการลงทุนต่างประเทศ', effect: { fdiModifier: 0.00003, upkeepCost: 190000 } },
'higher_education_43': { id: 'higher_education_43', name: 'นางสาวเบญจา หลุยเจริญ', ministry: 'higher_education', description: 'เน้นงานวิจัยด้านระบบภาษีและเศรษฐกิจนอกระบบ', effect: { taxReformModifier: 0.03, upkeepCost: 170000 } },
'higher_education_44': { id: 'higher_education_44', name: 'นายธนกร วังบุญคงชนะ', ministry: 'higher_education', description: 'เน้นการสื่อสารงานวิจัยและนวัตกรรมสู่สาธารณะ', effect: { publicRelationsModifier: 0.04, upkeepCost: 150000 } },
'higher_education_45': { id: 'higher_education_45', name: 'นายจุติ ไกรฤกษ์', ministry: 'higher_education', description: 'เน้นงานวิจัยเพื่อพัฒนาคุณภาพชีวิตผู้สูงอายุและผู้พิการ', effect: { accessibilityModifier: 0.00003, upkeepCost: 200000 } },
'higher_education_46': { id: 'higher_education_46', name: 'นายเสรี ศุภราทิตย์', ministry: 'higher_education', description: 'เน้นงานวิจัยด้านภัยพิบัติและการจัดการทรัพยากรน้ำ', effect: { waterManagementModifier: 0.00004, upkeepCost: 190000 } },
'higher_education_47': { id: 'higher_education_47', name: 'นายมิ่งขวัญ แสงสุวรรณ์', ministry: 'higher_education', description: 'เน้นงานวิจัยด้านอุตสาหกรรมยานยนต์และพลังงานทางเลือก', effect: { automotiveIndustryModifier: 0.00003, upkeepCost: 220000 } },
'higher_education_48': { id: 'higher_education_48', name: 'พล.ร.อ.บรรณวิทย์ เกษมทรัพย์', ministry: 'higher_education', description: 'เน้นงานวิจัยด้านความมั่นคงและอุตสาหกรรมป้องกันประเทศ', effect: { defenseIndustryModifier: 0.00003, upkeepCost: 240000 } },
'higher_education_49': { id: 'higher_education_49', name: 'นายพิชัย นริพทะพันธุ์', ministry: 'higher_education', description: 'เน้นการวิจัยด้านพลังงานและเสถียรภาพทางเศรษฐกิจ', effect: { energyModifier: 0.00003, upkeepCost: 180000 } },
'higher_education_50': { id: 'higher_education_50', name: 'นายสุชาติ ชมกลิ่น', ministry: 'higher_education', description: 'เน้นงานวิจัยด้านแรงงานและทักษะที่ต้องการในตลาดแรงงาน', effect: { skillDevelopmentModifier: 0.00004, upkeepCost: 200000 } },
'higher_education_51': { id: 'higher_education_51', name: 'นายวรวิทย์ สุขบุญ', ministry: 'higher_education', description: 'เน้นการตรวจสอบการทุจริตในโครงการวิจัยและจัดซื้อจัดจ้าง', effect: { antiCorruptionModifier: 0.00004, upkeepCost: 190000 } },
'higher_education_52': { id: 'higher_education_52', name: 'นางสาวรสนา โตสิตระกูล', ministry: 'higher_education', description: 'เน้นงานวิจัยด้านพลังงานทางเลือกและความเป็นธรรมทางสังคม', effect: { equalityModifier: 0.00003, upkeepCost: 170000 } },
'higher_education_53': { id: 'higher_education_53', name: 'นายเจษฎา โชติรัตน์', ministry: 'higher_education', description: 'เน้นการวิจัยเพื่อดึงดูดการลงทุนจากต่างประเทศในภาคเทคโนโลยี', effect: { highTechFDIModifier: 0.00004, upkeepCost: 230000 } },
'higher_education_54': { id: 'higher_education_54', name: 'นายพงษ์เทพ เทศา', ministry: 'higher_education', description: 'เน้นการวิจัยด้านโลจิสติกส์และการขนส่งระหว่างประเทศ', effect: { logisticsModifier: 0.00003, upkeepCost: 210000 } },
'higher_education_55': { id: 'higher_education_55', name: 'นายอรรถวิชช์ สุวรรณภักดี', ministry: 'higher_education', description: 'เน้นการศึกษาด้านเศรษฐกิจเมืองใหม่และอสังหาริมทรัพย์', effect: { realEstateModifier: 0.00003, upkeepCost: 190000 } },
'higher_education_56': { id: 'higher_education_56', name: 'นายวีระศักดิ์ โควสุรัตน์', ministry: 'higher_education', description: 'เน้นงานวิจัยด้านการท่องเที่ยวเชิงวัฒนธรรมและความยั่งยืน', effect: { ecoTourismModifier: 0.00003, upkeepCost: 180000 } },
'higher_education_57': { id: 'higher_education_57', name: 'นายสมชาย พิชัย', ministry: 'higher_education', description: 'เน้นการวิจัยและพัฒนาเพื่อเพิ่มขีดความสามารถทางวิทยาศาสตร์พื้นฐาน', effect: { fundamentalScienceModifier: 0.00005, upkeepCost: 200000 } },
'higher_education_58': { id: 'higher_education_58', name: 'นายก้องภพ วงศ์ภักดี', ministry: 'higher_education', description: 'เน้นงานวิจัยด้านทรัพย์สินทางปัญญาและการคุ้มครองนวัตกรรม', effect: { ipProtectionModifier: 0.00004, upkeepCost: 190000 } },
'higher_education_59': { id: 'higher_education_59', name: 'นางสาวนภัสสร ชัยชาญ', ministry: 'higher_education', description: 'เน้นงานวิจัยด้านอุตสาหกรรมบันเทิงและ Soft Power', effect: { creativeIndustryModifier: 0.00004, upkeepCost: 210000 } },
'higher_education_60': { id: 'higher_education_60', name: 'นายภูมิธรรม เวชยชัย', ministry: 'higher_education', description: 'เน้นการวิจัยด้านธรรมาภิบาลและการเมืองภาคประชาชน', effect: { governanceModifier: 0.00003, upkeepCost: 180000 } },
'higher_education_61': { id: 'higher_education_61', name: 'นายชัชวาลล์ คงอุดม', ministry: 'higher_education', description: 'เน้นการศึกษาในสถาบันเทคโนโลยีราชมงคล และเทคโนโลยีพื้นฐาน', effect: { practicalSkillModifier: 0.00003, upkeepCost: 160000 } },
'higher_education_62': { id: 'higher_education_62', name: 'นายแพทย์สุรพงษ์ สืบวงศ์ลี', ministry: 'higher_education', description: 'เน้นการวิจัยเพื่อพัฒนาระบบสาธารณสุขและการแพทย์ทางไกล (Telemedicine)', effect: { telemedicineModifier: 0.00004, upkeepCost: 240000 } },
'higher_education_63': { id: 'higher_education_63', name: 'นายชวน หลีกภัย', ministry: 'higher_education', description: 'เน้นการศึกษาเพื่อสร้างคนดีและมีคุณธรรม เพิ่มภาพลักษณ์ที่ดี', effect: { reputationModifier: 0.04, upkeepCost: 150000 } },
'higher_education_64': { id: 'higher_education_64', name: 'นายสมชาย วงศ์สวัสดิ์', ministry: 'higher_education', description: 'เน้นการบริหารจัดการมหาวิทยาลัยของรัฐให้มีประสิทธิภาพ', effect: { adminEfficiencyModifier: 0.00003, upkeepCost: 170000 } },
'higher_education_65': { id: 'higher_education_65', name: 'นายปรีดี ดาวฉาย', ministry: 'higher_education', description: 'เน้นการวิจัยด้านการเงินเพื่อการพัฒนาเศรษฐกิจและการลงทุน', effect: { investmentResearchModifier: 0.00004, upkeepCost: 200000 } },
'higher_education_66': { id: 'higher_education_66', name: 'นายธงทอง จันทรางศุ', ministry: 'higher_education', description: 'นักกฎหมาย เน้นการศึกษาด้านกฎหมายและระเบียบของรัฐ', effect: { legalResearchModifier: 0.00003, upkeepCost: 160000 } },
'higher_education_67': { id: 'higher_education_67', name: 'นายวุฒิสาร ตันไชย', ministry: 'higher_education', description: 'เน้นการวิจัยด้านรัฐศาสตร์ การปกครอง และประชาธิปไตย', effect: { politicalScienceResearch: 0.00003, upkeepCost: 180000 } },
'higher_education_68': { id: 'higher_education_68', name: 'นายณรงค์ศักดิ์ โอสถธนากร', ministry: 'higher_education', description: 'เน้นการวิจัยด้านการจัดการความเสี่ยงและภาวะวิกฤต', effect: { crisisManagementResearch: 0.00004, upkeepCost: 210000 } },
'higher_education_69': { id: 'higher_education_69', name: 'นายสุเมธ ตันติเวชกุล', ministry: 'higher_education', description: 'เน้นงานวิจัยที่ใช้หลักปรัชญาเศรษฐกิจพอเพียงและพัฒนาอย่างยั่งยืน', effect: { sufficiencyEconomyModifier: 0.00004, upkeepCost: 200000 } },
'higher_education_70': { id: 'higher_education_70', name: 'นายพิชัย ชุณหวชิร', ministry: 'higher_education', description: 'เน้นการจัดสรรเงินทุนวิจัยและพัฒนาร่วมกับภาคเอกชน', effect: { privateRDCopModifier: 0.05, upkeepCost: 230000 } },
'higher_education_71': { id: 'higher_education_71', name: 'ศ.ดร.ป๋วย อึ้งภากรณ์', ministry: 'higher_education', description: 'นักเศรษฐศาสตร์และอดีตผู้ว่าฯ ธปท. เน้นความโปร่งใสและการพัฒนาชนบท', effect: { upkeepCostModifier: -0.05, badEventChanceModifier: -0.05, upkeepCost: 150000 } },
'higher_education_72': { id: 'higher_education_72', name: 'ศ.สัญญา ธรรมศักดิ์', ministry: 'higher_education', description: 'อดีตอธิการบดีและนายกฯ เน้นหลักนิติรัฐและจริยธรรมของนักกฎหมาย', effect: { publicOpinionModifier: 5, policySuccessBonus: 0.07, upkeepCost: 160000 } },
'higher_education_73': { id: 'higher_education_73', name: 'ศ.ดร.วิจิตร ศรีสอ้าน', ministry: 'higher_education', description: 'บิดาแห่งสหกิจศึกษาไทย เน้นการเรียนรู้เชื่อมโยงภาคปฏิบัติกับภาคอุตสาหกรรม', effect: { employee_efficiency: 0.08, gdpGrowthModifier: 0.000015, upkeepCost: 180000 } },
'higher_education_74': { id: 'higher_education_74', name: 'ศ.ดร.เกษม สุวรรณกุล', ministry: 'higher_education', description: 'อดีตอธิการบดี เน้นการบริหารจัดการองค์กรท้องถิ่นอย่างมีประสิทธิภาพ', effect: { upkeepCostModifier: -0.06, upkeepCost: 140000 } },
'higher_education_75': { id: 'higher_education_75', name: 'ศ.ดร.เทียนฉาย กีระนันทน์', ministry: 'higher_education', description: 'นักเศรษฐศาสตร์ เน้นการวิเคราะห์ตลาดแรงงานและการปรับโครงสร้างเศรษฐกิจ', effect: { businessEfficiency_all: 0.04, gdpGrowthModifier: 0.00001, upkeepCost: 190000 } },
'higher_education_76': { id: 'higher_education_76', name: 'ศ.ดร.สมคิด เลิศไพฑูรย์', ministry: 'higher_education', description: 'อดีตอธิการบดีและนักกฎหมาย เน้นการปฏิรูปกฎหมายให้ทันสมัย', effect: { policySuccessBonus: 0.06, businessEfficiency_law_firm: 0.1, upkeepCost: 200000 } },
'higher_education_77': { id: 'higher_education_77', name: 'ศ.ดร.สุชัชวีร์ สุวรรณสวัสดิ์', ministry: 'higher_education', description: 'อดีตอธิการบดี เน้นการใช้เทคโนโลยีและวิศวกรรมในการพัฒนาโครงสร้างพื้นฐาน', effect: { businessEfficiency_tech: 0.07, constructionCostModifier: -0.02, upkeepCost: 220000 } },
'higher_education_78': { id: 'higher_education_78', name: 'ศ.ดร.สุรินทร์ พิศสุวรรณ', ministry: 'higher_education', description: 'อดีตเลขาธิการอาเซียน เน้นการทูตเชิงวัฒนธรรมและการเจรจาระหว่างประเทศ', effect: { eventChance_diplomacy: 0.07, publicOpinionModifier: 4, upkeepCost: 210000 } },
'higher_education_79': { id: 'higher_education_79', name: 'ศ.ดร.ชาญวิทย์ เกษตรศิริ', ministry: 'higher_education', description: 'นักประวัติศาสตร์ เน้นการส่งเสริมเสรีภาพทางวิชาการและวิจารณ์', effect: { publicOpinionModifier: 5, happinessModifier: 2, upkeepCost: 160000 } },
'higher_education_80': { id: 'higher_education_80', name: 'รศ.ดร.ธัชชัย สุมิตร', ministry: 'higher_education', description: 'นักวิทยาศาสตร์ เน้นการวิจัยและพัฒนาเทคโนโลยีพลังงานสะอาด', effect: { electricityCostModifier: -0.05, researchEfficiency: 0.08, upkeepCost: 230000 } },
'higher_education_81': { id: 'higher_education_81', name: 'รศ.ดร.จักรี ไชยพินิจ', ministry: 'higher_education', description: 'นักรัฐศาสตร์ เน้นการวิเคราะห์ความสัมพันธ์ระหว่างประเทศและภูมิรัฐศาสตร์', effect: { eventChance_diplomacy: 0.05, policySuccessBonus: 0.03, upkeepCost: 180000 } },
'higher_education_82': { id: 'higher_education_82', name: 'ดร.ณัฐวุฒิ วงศ์เนียม', ministry: 'higher_education', description: 'นักกฎหมายมหาชน เน้นการปฏิรูปรัฐธรรมนูญและกฎหมายปกครอง', effect: { publicOpinionModifier: 3, policySuccessBonus: 0.04, upkeepCost: 170000 } },
'higher_education_83': { id: 'higher_education_83', name: 'ผศ.ดร.ธนภัทร ชาตินักรบ', ministry: 'higher_education', description: 'นักกฎหมายระหว่างประเทศ เน้นการคุ้มครองสิทธิมนุษยชนตามหลักสากล', effect: { happinessModifier: 3, eventChance_tradeDeal: 0.02, upkeepCost: 190000 } },
'higher_education_84': { id: 'higher_education_84', name: 'รศ.ดร.อนุสรณ์ ธรรมใจ', ministry: 'higher_education', description: 'นักเศรษฐศาสตร์ เน้นการวิเคราะห์ตลาดเงินและนโยบายการคลังเพื่อแก้หนี้', effect: { debtPaymentModifier: -0.04, upkeepCostModifier: -0.02, upkeepCost: 160000 } },
'higher_education_85': { id: 'higher_education_85', name: 'รศ.ดร.ไชยันต์ ไชยพร', ministry: 'higher_education', description: 'นักรัฐศาสตร์ เน้นการพัฒนาการเมืองการปกครองท้องถิ่นตามหลักทฤษฎี', effect: { publicOpinionModifier: 4, upkeepCost: 150000 } },
'higher_education_86': { id: 'higher_education_86', name: 'ศ.ดร.บัณฑิต เอื้ออาภรณ์', ministry: 'higher_education', description: 'อดีตอธิการบดี เน้นการวิจัยด้านพลังงานและวิศวกรรมไฟฟ้า', effect: { electricityCostModifier: -0.04, researchEfficiency: 0.06, upkeepCost: 220000 } },
'higher_education_87': { id: 'higher_education_87', name: 'รศ.ดร.วิโรจ อิ่มพิทักษ์', ministry: 'higher_education', description: 'อดีตอธิการบดี มก. เน้นการเกษตรสมัยใหม่และการใช้เทคโนโลยีชีวภาพ', effect: { businessEfficiency_agriculture: 0.07, upkeepCost: 210000 } },
'higher_education_88': { id: 'higher_education_88', name: 'ศ.ดร.กิตติพงษ์ กิตยารักษ์', ministry: 'higher_education', description: 'ผู้เชี่ยวชาญด้านอาชญาวิทยา เน้นการปฏิรูปกระบวนการยุติธรรมทางอาญา', effect: { badEventChanceModifier: -0.04, businessEfficiency_law_firm: 0.12, upkeepCost: 230000 } },
'higher_education_89': { id: 'higher_education_89', name: 'ศ.ดร.สมหวัง พิธิยานุวัฒน์', ministry: 'higher_education', description: 'ผู้เชี่ยวชาญด้านการประเมินคุณภาพการศึกษา (สมศ.) เน้นการวัดผลที่เป็นรูปธรรม', effect: { policySuccessBonus: 0.05, employee_efficiency: 0.03, upkeepCost: 180000 } },
'higher_education_90': { id: 'higher_education_90', name: 'ศ.พิเศษ บวรศักดิ์ อุวรรณโณ', ministry: 'higher_education', description: 'นักกฎหมายมหาชน เน้นการปฏิรูปการบริหารรัฐกิจและวัฒนธรรมองค์กร', effect: { upkeepCostModifier: -0.03, publicOpinionModifier: 3, upkeepCost: 190000 } },

 // 8. กระทรวงเกษตรและสหกรณ์ (agriculture)
'agriculture_01': { id: 'agriculture_01', name: 'ร.อ.ธรรมนัส พรหมเผ่า', ministry: 'agriculture', description: 'แก้ปัญหาฉับไว เพิ่มความนิยมในหมู่เกษตรกรอย่างมาก แต่ใช้งบประมาณสูง', effect: { publicOpinionModifier: 5, upkeepCostModifier: 0.04, upkeepCost: 280000 } },
'agriculture_02': { id: 'agriculture_02', name: 'นายเฉลิมชัย ศรีอ่อน', ministry: 'agriculture', description: 'เน้นประกันรายได้เกษตรกร เพิ่มความสุข แต่เป็นภาระการคลัง', effect: { happinessModifier: 3, debtPaymentModifier: 0.02, upkeepCost: 300000 } },
'agriculture_03': { id: 'agriculture_03', name: 'นายประภัตร โพธสุธน', ministry: 'agriculture', description: 'ส่งเสริมปศุสัตว์ เพิ่มประสิทธิภาพให้ธุรกิจร้านอาหาร', effect: { businessEfficiency_restaurant: 0.1, upkeepCost: 180000 } },
'agriculture_04': { id: 'agriculture_04', name: 'นายกฤษฎา บุญราช', ministry: 'agriculture', description: 'เน้นปฏิรูปโครงสร้าง ลดต้นทุน เพิ่ม GDP ระยะยาว', effect: { gdpGrowthModifier: 0.000018, upkeepCost: 160000 } },
'agriculture_05': { id: 'agriculture_05', name: 'พล.อ.ฉัตรชัย สาริกัลยะ', ministry: 'agriculture', description: 'แก้ปัญหาประมงผิดกฎหมาย (IUU) เพิ่มโอกาสทางการค้า', effect: { eventChance_tradeDeal: 0.04, upkeepCost: 200000 } },
'agriculture_06': { id: 'agriculture_06', name: 'นายธีระ วงศ์สมุทร', ministry: 'agriculture', description: 'เชี่ยวชาญด้านชลประทาน ลดความเสี่ยงจากภัยแล้ง', effect: { badEventChanceModifier: -0.03, upkeepCost: 170000 } },
'agriculture_07': { id: 'agriculture_07', name: 'คุณหญิงสุดารัตน์ เกยุราพันธุ์', ministry: 'agriculture', description: 'ส่งเสริมเกษตรแปรรูป เพิ่มประสิทธิภาพให้ธุรกิจโรงงาน', effect: { businessEfficiency_factory: 0.08, upkeepCost: 220000 } },
'agriculture_08': { id: 'agriculture_08', name: 'นายปลอดประสพ สุรัสวดี', ministry: 'agriculture', description: 'เน้นเกษตรยั่งยืนและสิ่งแวดล้อม เพิ่มความสุข แต่ลด GDP เล็กน้อย', effect: { happinessModifier: 4, gdpGrowthModifier: -0.000004, upkeepCost: 190000 } },
'agriculture_09': { id: 'agriculture_09', name: 'นายเนวิน ชิดชอบ', ministry: 'agriculture', description: 'ผลักดันพืชเศรษฐกิจตัวใหม่ สร้างรายได้มหาศาล แต่มีความเสี่ยงสูง', effect: { tempModifier: 0.015, badEventChanceModifier: 0.01, upkeepCost: 260000 } },
'agriculture_10': { id: 'agriculture_10', name: 'นายบรรหาร ศิลปอาชา', ministry: 'agriculture', description: 'ตำนานการเมือง ช่วยเหลือเกษตรกรทุกระดับชั้น เพิ่ม Public Opinion ทั่วประเทศ', effect: { publicOpinionModifier: 4, upkeepCost: 240000 } },
'agriculture_11': { id: 'agriculture_11', name: 'นายอภิสิทธิ์ เวชชาชีวะ', ministry: 'agriculture', description: 'เน้นนโยบายเกษตรคุณภาพ มาตรฐานสากล เพิ่มราคาสินค้าเกษตร', effect: { exportQualityModifier: 0.05, upkeepCost: 180000 } },
'agriculture_12': { id: 'agriculture_12', name: 'นายจุรินทร์ ลักษณวิศิษฏ์', ministry: 'agriculture', description: 'เน้นการตลาดนำการผลิต เปิดตลาดใหม่ในภูมิภาค', effect: { regionalTradeModifier: 0.00003, upkeepCost: 200000 } },
'agriculture_13': { id: 'agriculture_13', name: 'นายพิธา ลิ้มเจริญรัตน์', ministry: 'agriculture', description: 'ปฏิรูปที่ดินทำกิน และส่งเสริมเกษตรกรรายย่อยให้ใช้เทคโนโลยี', effect: { landReformModifier: 0.04, techAdoptionModifier: 0.00003, upkeepCost: 230000 } },
'agriculture_14': { id: 'agriculture_14', name: 'นายวราวุธ ศิลปอาชา', ministry: 'agriculture', description: 'เน้นเกษตรอินทรีย์และการรักษาสิ่งแวดล้อมทางเกษตร', effect: { greenEconomyModifier: 0.00004, upkeepCost: 190000 } },
'agriculture_15': { id: 'agriculture_15', name: 'นายอนุทิน ชาญวีรกูล', ministry: 'agriculture', description: 'เน้นนโยบายพืชสมุนไพรและพืชเศรษฐกิจทางเลือก', effect: { specialCropModifier: 0.00005, upkeepCost: 220000 } },
'agriculture_16': { id: 'agriculture_16', name: 'นายเศรษฐา ทวีสิน', ministry: 'agriculture', description: 'เน้นการเงินและสินเชื่อเพื่อการเกษตรขนาดใหญ่ ลดภาระหนี้สิน', effect: { financeModifier: 0.00004, upkeepCost: 250000 } },
'agriculture_17': { id: 'agriculture_17', name: 'นายสมคิด จาตุศรีพิทักษ์', ministry: 'agriculture', description: 'เน้นเกษตร 4.0 และการแปรรูปสินค้าเกษตรมูลค่าสูง', effect: { agriInnovationModifier: 0.00004, upkeepCost: 240000 } },
'agriculture_18': { id: 'agriculture_18', name: 'นายสุเทพ เทือกสุบรรณ', ministry: 'agriculture', description: 'เน้นการจัดการที่ดินทำกินและการช่วยเหลือเกษตรกรในภาคใต้', effect: { localEconomyModifier: 0.00003, upkeepCost: 210000 } },
'agriculture_19': { id: 'agriculture_19', name: 'นายประวิตร วงษ์สุวรรณ', ministry: 'agriculture', description: 'แก้ปัญหาความมั่นคงด้านทรัพยากรน้ำเพื่อการเกษตร', effect: { waterSecurityModifier: 0.00004, upkeepCost: 260000 } },
'agriculture_20': { id: 'agriculture_20', name: 'นายสุพัฒนพงษ์ พันธ์มีเชาว์', ministry: 'agriculture', description: 'เน้นการใช้พลังงานสะอาดในภาคเกษตร ลดต้นทุนการผลิต', effect: { greenEnergyModifier: 0.00003, upkeepCost: 190000 } },
'agriculture_21': { id: 'agriculture_21', name: 'นายสุรพงษ์ โตวิจักษณ์ชัยกุล', ministry: 'agriculture', description: 'เน้นการทูตเพื่อการเกษตรและการเจรจามาตรฐานสินค้าเกษตร', effect: { diplomacyModifier: 0.00003, upkeepCost: 180000 } },
'agriculture_22': { id: 'agriculture_22', name: 'นายธีระชัย ภูวนาถนรานุบาล', ministry: 'agriculture', description: 'เน้นวินัยการคลังในโครงการจำนำสินค้าเกษตร', effect: { budgetDisciplineModifier: 0.04, upkeepCost: 160000 } },
'agriculture_23': { id: 'agriculture_23', name: 'นายมิ่งขวัญ แสงสุวรรณ์', ministry: 'agriculture', description: 'เน้นการตลาดเชิงรุกและสร้างแบรนด์สินค้าเกษตร', effect: { marketingEfficiency: 0.05, upkeepCost: 220000 } },
'agriculture_24': { id: 'agriculture_24', name: 'นางสาวแพทองธาร ชินวัตร', ministry: 'agriculture', description: 'ส่งเสริมการใช้แพลตฟอร์มดิจิทัลในการซื้อขายสินค้าเกษตร', effect: { digitalAgriModifier: 0.00004, upkeepCost: 230000 } },
'agriculture_25': { id: 'agriculture_25', name: 'นายชัชชาติ สิทธิพันธุ์', ministry: 'agriculture', description: 'เน้นการเกษตรในเขตเมือง (Urban Farming) และตลาดสีเขียว', effect: { urbanDevelopmentModifier: 0.00003, upkeepCost: 200000 } },
'agriculture_26': { id: 'agriculture_26', name: 'นายวิโรจน์ ลักขณาอดิศร', ministry: 'agriculture', description: 'ปกป้องสิทธิเกษตรกรรายย่อยและแก้ไขปัญหาการผูกขาด', effect: { antiMonopolyModifier: 0.04, upkeepCost: 210000 } },
'agriculture_27': { id: 'agriculture_27', name: 'นายณัฏฐพล ทีปสุวรรณ', ministry: 'agriculture', description: 'เน้นการศึกษาด้านเกษตรสมัยใหม่และการพัฒนาทักษะเกษตรกร', effect: { educationModifier: 0.00003, upkeepCost: 180000 } },
'agriculture_28': { id: 'agriculture_28', name: 'นายกฤษฎา ศรีพัชรินทร์', ministry: 'agriculture', description: 'ผู้เชี่ยวชาญด้านสหกรณ์ เพิ่มประสิทธิภาพการบริหารสหกรณ์', effect: { cooperativeEfficiency: 0.05, upkeepCost: 150000 } },
'agriculture_29': { id: 'agriculture_29', name: 'นายอภิรักษ์ โกษะโยธิน', ministry: 'agriculture', description: 'เน้นนวัตกรรมอาหารและการแปรรูปจากผลผลิตเกษตร', effect: { foodInnovationModifier: 0.00004, upkeepCost: 200000 } },
'agriculture_30': { id: 'agriculture_30', name: 'นายปรีดี ดาวฉาย', ministry: 'agriculture', description: 'เน้นสินเชื่อเกษตรปลอดดอกเบี้ยและจัดการหนี้สิน', effect: { debtReliefModifier: 0.05, upkeepCost: 240000 } },
'agriculture_31': { id: 'agriculture_31', name: 'นายสิริพงศ์ อังคสกุลเกียรติ', ministry: 'agriculture', description: 'ส่งเสริมการใช้ Big Data และ AI ในการวางแผนการผลิต', effect: { bigDataModifier: 0.00004, upkeepCost: 220000 } },
'agriculture_32': { id: 'agriculture_32', name: 'นายวรวิทย์ สุขบุญ', ministry: 'agriculture', description: 'เน้นการตรวจสอบการทุจริตในโครงการช่วยเหลือเกษตรกร', effect: { antiCorruptionModifier: 0.00004, upkeepCost: 190000 } },
'agriculture_33': { id: 'agriculture_33', name: 'นายธีรภัทร ประยูรสิทธิ', ministry: 'agriculture', description: 'เน้นการอนุรักษ์พันธุ์พืชและสัตว์ท้องถิ่นเพื่อความหลากหลายทางชีวภาพ', effect: { biodiversityModifier: 0.00003, upkeepCost: 170000 } },
'agriculture_34': { id: 'agriculture_34', name: 'นายปราโมทย์ นาคะสุวรรณ', ministry: 'agriculture', description: 'เน้นการเกษตรเชิงพื้นที่และการพัฒนาตลาดท้องถิ่น', effect: { localTradeModifier: 0.00003, upkeepCost: 160000 } },
'agriculture_35': { id: 'agriculture_35', name: 'นายสุเมธ ตันติเวชกุล', ministry: 'agriculture', description: 'เน้นหลักปรัชญาเศรษฐกิจพอเพียงในการทำเกษตรยั่งยืน', effect: { sufficiencyEconomyModifier: 0.00004, upkeepCost: 180000 } },
'agriculture_36': { id: 'agriculture_36', name: 'นายเสรี ศุภราทิตย์', ministry: 'agriculture', description: 'เน้นการจัดการความเสี่ยงจากน้ำท่วมและภัยแล้ง', effect: { disasterManagementModifier: 0.00004, upkeepCost: 210000 } },
'agriculture_37': { id: 'agriculture_37', name: 'นางสาวเบญจา หลุยเจริญ', ministry: 'agriculture', description: 'เน้นการจัดเก็บภาษีที่ดินและสนับสนุนการคลังเพื่อการเกษตร', effect: { landTaxReformModifier: 0.03, upkeepCost: 190000 } },
'agriculture_38': { id: 'agriculture_38', name: 'นายพงศ์เทพ เทพกาญจนา', ministry: 'agriculture', description: 'ปรับปรุงกฎหมายที่ดินและกฎหมายเกี่ยวกับการเกษตร', effect: { legalReformModifier: 0.00003, upkeepCost: 170000 } },
'agriculture_39': { id: 'agriculture_39', name: 'นายไตรรงค์ สุวรรณคีรี', ministry: 'agriculture', description: 'เน้นการบริหารจัดการกองทุนและเงินกู้เกษตรกรอย่างมีวินัย', effect: { debtManagementEfficiency: 0.04, upkeepCost: 160000 } },
'agriculture_40': { id: 'agriculture_40', name: 'นายวรชัย เหมะ', ministry: 'agriculture', description: 'เน้นการมีส่วนร่วมของเกษตรกรในการกำหนดนโยบาย', effect: { publicMonitoringModifier: 0.05, upkeepCost: 180000 } },
'agriculture_41': { id: 'agriculture_41', name: 'นายเจษฎา โชติรัตน์', ministry: 'agriculture', description: 'เน้นการดึงดูดการลงทุนจากต่างชาติในภาคเกษตรและอาหาร', effect: { fdiModifier: 0.00004, upkeepCost: 220000 } },
'agriculture_42': { id: 'agriculture_42', name: 'นางสาวอรอนงค์ บุญสว่าง', ministry: 'agriculture', description: 'เน้นความมั่นคงทางอาหารและคุณภาพของผลผลิต', effect: { foodSecurityModifier: 0.00005, upkeepCost: 200000 } },
'agriculture_43': { id: 'agriculture_43', name: 'นายสมชาย พิชัย', ministry: 'agriculture', description: 'เน้นงานวิจัยและเทคโนโลยีชีวภาพเพื่อการเกษตร', effect: { scienceModifier: 0.00004, upkeepCost: 190000 } },
'agriculture_44': { id: 'agriculture_44', name: 'นายก้องภพ วงศ์ภักดี', ministry: 'agriculture', description: 'เน้นการคุ้มครองพันธุ์พืชใหม่และทรัพย์สินทางปัญญาทางการเกษตร', effect: { ipProtectionModifier: 0.00004, upkeepCost: 180000 } },
'agriculture_45': { id: 'agriculture_45', name: 'นายอานันท์ ปันยารชุน', ministry: 'agriculture', description: 'วางยุทธศาสตร์เกษตรยั่งยืนและเป็นธรรมระยะยาว', effect: { longTermStrategyModifier: 0.00005, upkeepCost: 250000 } },
'agriculture_46': { id: 'agriculture_46', name: 'นายชวน หลีกภัย', ministry: 'agriculture', description: 'เน้นการเกษตรตามแนวทางในพระราชดำริและเศรษฐกิจพอเพียง', effect: { reputationModifier: 0.05, upkeepCost: 160000 } },
'agriculture_47': { id: 'agriculture_47', name: 'นายสุทิน คลังแสง', ministry: 'agriculture', description: 'เน้นการจัดสรรงบประมาณเพื่อเกษตรกรรายย่อยและลดการผูกขาด', effect: { welfareEqualityModifier: 0.00004, upkeepCost: 210000 } },
'agriculture_48': { id: 'agriculture_48', name: 'นายชัยธวัช ตุลาธน', ministry: 'agriculture', description: 'เน้นการปฏิรูปโครงสร้างเกษตรให้เป็นมิตรต่อสิ่งแวดล้อมและดิจิทัล', effect: { digitalTransitionModifier: 0.00003, upkeepCost: 220000 } },
'agriculture_49': { id: 'agriculture_49', name: 'นายธนกร วังบุญคงชนะ', ministry: 'agriculture', description: 'เน้นการสื่อสารนโยบายเกษตรและการประชาสัมพันธ์สินค้าเกษตรไทย', effect: { publicRelationsModifier: 0.04, upkeepCost: 150000 } },
'agriculture_50': { id: 'agriculture_50', name: 'นายภูมิธรรม เวชยชัย', ministry: 'agriculture', description: 'เน้นการทูตการค้าสินค้าเกษตรและเจรจา FTA', effect: { eventChance_tradeDeal: 0.05, upkeepCost: 230000 } },
'agriculture_51': { id: 'agriculture_51', name: 'นายแพทย์สุรพงษ์ สืบวงศ์ลี', ministry: 'agriculture', description: 'เน้นการเกษตรเพื่อสุขภาพและความปลอดภัยทางอาหาร', effect: { healthModifier: 0.00003, upkeepCost: 200000 } },
'agriculture_52': { id: 'agriculture_52', name: 'นายณรงค์ศักดิ์ โอสถธนากร', ministry: 'agriculture', description: 'เน้นการจัดการความเสี่ยงและวิกฤตที่กระทบต่อผลผลิตเกษตร', effect: { crisisManagementModifier: 0.00004, upkeepCost: 210000 } },
'agriculture_53': { id: 'agriculture_53', name: 'นายวิษณุ เครืองาม', ministry: 'agriculture', description: 'ปรับปรุงกฎหมายที่เกี่ยวข้องกับสหกรณ์และตลาดเกษตร', effect: { legalReformModifier: 0.00003, upkeepCost: 180000 } },
'agriculture_54': { id: 'agriculture_54', name: 'นายสุรนันทน์ เวชชาชีวะ', ministry: 'agriculture', description: 'เน้นการประชาสัมพันธ์สินค้าเกษตรไทยในตลาดโลก', effect: { brandReputationModifier: 0.05, upkeepCost: 170000 } },
'agriculture_55': { id: 'agriculture_55', name: 'นายทนง พิทยะ', ministry: 'agriculture', description: 'เน้นการจัดการการคลังและหนี้สินของเกษตรกรอย่างรอบด้าน', effect: { financialEfficiencyModifier: 0.00004, upkeepCost: 190000 } },
'agriculture_56': { id: 'agriculture_56', name: 'นายธารินทร์ นิมมานเหมินท์', ministry: 'agriculture', description: 'เน้นการจัดการปัญหาวิกฤตเศรษฐกิจที่กระทบต่อภาคเกษตร', effect: { crisisEconomyModifier: 0.00004, upkeepCost: 220000 } },
'agriculture_57': { id: 'agriculture_57', name: 'ม.ร.ว.ปรีดิยาธร เทวกุล', ministry: 'agriculture', description: 'เน้นการพัฒนาภาคเกษตรให้มีเสถียรภาพและยั่งยืน', effect: { longTermStabilityModifier: 0.00004, upkeepCost: 200000 } },
'agriculture_58': { id: 'agriculture_58', name: 'นายกิตติรัตน์ ณ ระนอง', ministry: 'agriculture', description: 'เน้นการลงทุนขนาดใหญ่ในโครงการชลประทานและระบบน้ำ', effect: { infrastructureModifier: 0.00004, upkeepCost: 250000 } },
'agriculture_59': { id: 'agriculture_59', name: 'นายพิชัย ชุณหวชิร', ministry: 'agriculture', description: 'เน้นการจัดหาเงินทุนและสินเชื่อดอกเบี้ยต่ำสำหรับเกษตรกร', effect: { financeModifier: 0.00005, upkeepCost: 240000 } },
'agriculture_60': { id: 'agriculture_60', name: 'นายสมชาย วงศ์สวัสดิ์', ministry: 'agriculture', description: 'เน้นการบริหารราชการแผ่นดินเพื่อสนับสนุนภาคเกษตรในระดับพื้นที่', effect: { adminEfficiencyModifier: 0.00003, upkeepCost: 180000 } },
'agriculture_61': { id: 'agriculture_61', name: 'นายวรวิทย์ สุขบุญ ', ministry: 'agriculture', description: 'เน้นการตรวจสอบการทุจริตที่ดินทำกินของเกษตรกรและสหกรณ์', effect: { landCorruptionModifier: -0.04, upkeepCost: 200000 } },
'agriculture_62': { id: 'agriculture_62', name: 'นายปิยบุตร แสงกนกกุล', ministry: 'agriculture', description: 'เน้นการปฏิรูปกฎหมายที่ดินและอำนาจของเกษตรกรรายย่อย', effect: { reformModifier: 0.00004, upkeepCost: 210000 } },
'agriculture_63': { id: 'agriculture_63', name: 'นางสาวรสนา โตสิตระกูล', ministry: 'agriculture', description: 'เน้นการตรวจสอบการผูกขาดธุรกิจเกษตรและอาหาร', effect: { antiMonopolyModifier: 0.05, upkeepCost: 190000 } },
'agriculture_64': { id: 'agriculture_64', name: 'นายอรรถวิชช์ สุวรรณภักดี', ministry: 'agriculture', description: 'เน้นการพัฒนาเกษตรกรเป็นผู้ประกอบการ (Agri-preneur)', effect: { startupGrowthModifier: 0.00004, upkeepCost: 180000 } },
'agriculture_65': { id: 'agriculture_65', name: 'นายจุติ ไกรฤกษ์', ministry: 'agriculture', description: 'เน้นการดูแลสวัสดิการและที่อยู่อาศัยของแรงงานภาคเกษตร', effect: { welfareModifier: 0.00003, upkeepCost: 170000 } },
'agriculture_66': { id: 'agriculture_66', name: 'นายจุรินทร์ ลักษณวิศิษฏ์ ', ministry: 'agriculture', description: 'เน้นการตลาดสินค้าเกษตรและเจรจาการค้ากับคู่ค้ารายใหญ่', effect: { exportModifier: 0.00004, upkeepCost: 220000 } },
'agriculture_67': { id: 'agriculture_67', name: 'นางสาวศิริกัญญา ตันสกุล', ministry: 'agriculture', description: 'เน้นความโปร่งใสในการจัดซื้อจัดจ้างเครื่องมือและอุปกรณ์เกษตร', effect: { budgetTransparencyModifier: 0.04, upkeepCost: 180000 } },
'agriculture_68': { id: 'agriculture_68', name: 'นายสุเมธ ตันติเวชกุล ', ministry: 'agriculture', description: 'เน้นการส่งเสริมการเกษตรตามศาสตร์พระราชาและภูมิปัญญาท้องถิ่น', effect: { localKnowledgeModifier: 0.00004, upkeepCost: 200000 } },
'agriculture_69': { id: 'agriculture_69', name: 'นายพงษ์เทพ เทพกาญจนา', ministry: 'agriculture', description: 'เน้นการสร้างความยุติธรรมด้านที่ดินและสิทธิเกษตรกร', effect: { humanRightsModifier: 0.00003, upkeepCost: 190000 } },
'agriculture_70': { id: 'agriculture_70', name: 'นายสมชาย แสวงการ', ministry: 'agriculture', description: 'เน้นยุทธศาสตร์ด้านความมั่นคงทางอาหารและการเกษตรในระยะยาว', effect: { nationalStrategyModifier: 0.00004, upkeepCost: 210000 } },
    
// 9. กระทรวงคมนาคม (transport)
'transport_01': { id: 'transport_01', name: 'นายสุริยะ จึงรุ่งเรืองกิจ', ministry: 'transport', description: 'ผลักดันเมกะโปรเจกต์ เพิ่ม GDP อย่างมาก แต่สร้างหนี้สาธารณะก้อนโต', effect: { gdpGrowthModifier: 0.00003, debtPaymentModifier: 0.05, upkeepCost: 350000 } },
'transport_02': { id: 'transport_02', name: 'นายศักดิ์สยาม ชิดชอบ', ministry: 'transport', description: 'พัฒนาระบบขนส่งสาธารณะ เพิ่มความสุขให้คนเมือง', effect: { happinessModifier: 3, upkeepCost: 280000 } },
'transport_03': { id: 'transport_03', name: 'นายอาคม เติมพิทยาไพสิฐ', ministry: 'transport', description: 'เน้นความคุ้มค่าในการลงทุน ลดค่าใช้จ่ายโครงการลง', effect: { upkeepCostModifier: -0.08, upkeepCost: 150000 } },
'transport_04': { id: 'transport_04', name: 'นายชัชชาติ สิทธิพันธุ์', ministry: 'transport', description: 'รัฐมนตรีที่แข็งแกร่งที่สุดในปฐพี เพิ่มประสิทธิภาพทุกโครงการ', effect: { gdpGrowthModifier: 0.000015, upkeepCostModifier: -0.05, upkeepCost: 300000 } },
'transport_05': { id: 'transport_05', name: 'พล.อ.อ.ประจิน จั่นตอง', ministry: 'transport', description: 'ดูแลความปลอดภัยการเดินทาง ลดโอกาสเกิดอุบัติเหตุ', effect: { badEventChanceModifier: -0.03, upkeepCost: 190000 } },
'transport_06': { id: 'transport_06', name: 'นายโสภณ ซารัมย์', ministry: 'transport', description: 'ขยายถนนสู่ภูมิภาค กระจายความเจริญ', effect: { publicOpinionModifier: 3, upkeepCost: 220000 } },
'transport_07': { id: 'transport_07', name: 'นายวันมูหะมัดนอร์ มะทา', ministry: 'transport', description: 'เชื่อมโยงการคมนาคมกับประเทศเพื่อนบ้าน', effect: { eventChance_tradeDeal: 0.05, upkeepCost: 200000 } },
'transport_08': { id: 'transport_08', name: 'นายมนตรี พงษ์พานิช', ministry: 'transport', description: 'ตำนานโครงการ "โฮปเวลล์" เพิ่มหนี้มหาศาลโดยไม่เพิ่ม GDP', effect: { debtPaymentModifier: 0.1, gdpGrowthModifier: -0.00001, upkeepCost: 400000 } },
'transport_09': { id: 'transport_09', name: 'นายสุเทพ เทือกสุบรรณ', ministry: 'transport', description: 'ผู้มีบารมีทางการเมือง ผลักดันโครงการได้รวดเร็ว', effect: { policySuccessBonus: 0.08, upkeepCost: 280000 } },
'transport_10': { id: 'transport_10', name: 'นายธนาธร จึงรุ่งเรืองกิจ', ministry: 'transport', description: 'เน้นขนส่งระบบราง ลดต้นทุนโลจิสติกส์ให้ภาคอุตสาหกรรม', effect: { businessCost_factory: -0.05, upkeepCost: 250000 } },
'transport_11': { id: 'transport_11', name: 'นายชวน หลีกภัย', ministry: 'transport', description: 'เน้นความโปร่งใสและตรวจสอบได้ในโครงการก่อสร้าง', effect: { budgetTransparencyModifier: 0.05, upkeepCost: 160000 } },
'transport_12': { id: 'transport_12', name: 'นายสมคิด จาตุศรีพิทักษ์', ministry: 'transport', description: 'เชื่อมโยงโครงสร้างพื้นฐานกับเขตเศรษฐกิจพิเศษ (EEC/SEZ)', effect: { regionalInvestmentModifier: 0.00004, upkeepCost: 260000 } },
'transport_13': { id: 'transport_13', name: 'นายอนุทิน ชาญวีรกูล', ministry: 'transport', description: 'เน้นการขนส่งทางอากาศและการพัฒนาสนามบินภูมิภาค', effect: { airTransportModifier: 0.00003, upkeepCost: 240000 } },
'transport_14': { id: 'transport_14', name: 'นายเฉลิมชัย ศรีอ่อน', ministry: 'transport', description: 'เน้นการคมนาคมเพื่อส่งเสริมการเกษตรและขนส่งผลผลิต', effect: { agricultureLogisticsModifier: 0.00003, upkeepCost: 210000 } },
'transport_15': { id: 'transport_15', name: 'นายพิธา ลิ้มเจริญรัตน์', ministry: 'transport', description: 'เน้นขนส่งสาธารณะที่เป็นมิตรต่อสิ่งแวดล้อม (Green Transport)', effect: { greenEconomyModifier: 0.00003, upkeepCost: 230000 } },
'transport_16': { id: 'transport_16', name: 'นายประวิตร วงษ์สุวรรณ', ministry: 'transport', description: 'เน้นความมั่นคงของโครงสร้างพื้นฐานและลดปัญหาการบุกรุกที่ดิน', effect: { securityModifier: 0.00003, upkeepCost: 270000 } },
'transport_17': { id: 'transport_17', name: 'นายจุรินทร์ ลักษณวิศิษฏ์', ministry: 'transport', description: 'เน้นการขนส่งเพื่อการค้าระหว่างประเทศและโลจิสติกส์การส่งออก', effect: { exportLogisticsModifier: 0.00004, upkeepCost: 220000 } },
'transport_18': { id: 'transport_18', name: 'นายสุพัฒนพงษ์ พันธ์มีเชาว์', ministry: 'transport', description: 'เน้นการขนส่งด้านพลังงานและการพัฒนาท่าเรืออุตสาหกรรม', effect: { industrialLogisticsModifier: 0.00004, upkeepCost: 240000 } },
'transport_19': { id: 'transport_19', name: 'นางสาวแพทองธาร ชินวัตร', ministry: 'transport', description: 'นำเทคโนโลยีดิจิทัลมาใช้ในการบริหารจัดการระบบขนส่ง (Smart Mobility)', effect: { digitalInfraModifier: 0.00004, upkeepCost: 250000 } },
'transport_20': { id: 'transport_20', name: 'นายวิษณุ เครืองาม', ministry: 'transport', description: 'ปรับปรุงกฎหมายและระเบียบที่เกี่ยวข้องกับสัมปทานและโครงการขนาดใหญ่', effect: { legalReformModifier: 0.00004, upkeepCost: 180000 } },
'transport_21': { id: 'transport_21', name: 'นายสุรนันทน์ เวชชาชีวะ', ministry: 'transport', description: 'สื่อสารและชี้แจงโครงการขนาดใหญ่ให้ประชาชนเข้าใจ', effect: { publicRelationsModifier: 0.04, upkeepCost: 150000 } },
'transport_22': { id: 'transport_22', name: 'นายวีระศักดิ์ โควสุรัตน์', ministry: 'transport', description: 'เน้นการคมนาคมเพื่อการท่องเที่ยวเชิงวัฒนธรรมและสิ่งแวดล้อม', effect: { ecoTourismModifier: 0.00003, upkeepCost: 200000 } },
'transport_23': { id: 'transport_23', name: 'นายปรีดี ดาวฉาย', ministry: 'transport', description: 'บริหารจัดการเงินกู้และหนี้สินสำหรับโครงการคมนาคม', effect: { debtManagementEfficiency: 0.04, upkeepCost: 190000 } },
'transport_24': { id: 'transport_24', name: 'นายสมชาย วงศ์สวัสดิ์', ministry: 'transport', description: 'เน้นการบริหารจัดการระบบขนส่งสาธารณะให้มีประสิทธิภาพในทุกภูมิภาค', effect: { adminEfficiencyModifier: 0.00003, upkeepCost: 170000 } },
'transport_25': { id: 'transport_25', name: 'นายอภิสิทธิ์ เวชชาชีวะ', ministry: 'transport', description: 'สร้างความโปร่งใสและหลักธรรมาภิบาลในโครงการสัมปทาน', effect: { antiCorruptionModifier: 0.00004, upkeepCost: 180000 } },
'transport_26': { id: 'transport_26', name: 'นายจุติ ไกรฤกษ์', ministry: 'transport', description: 'เน้นการคมนาคมเพื่อเข้าถึงสวัสดิการและสถานที่สาธารณะสำหรับผู้พิการ', effect: { accessibilityModifier: 0.00004, upkeepCost: 210000 } },
'transport_27': { id: 'transport_27', name: 'นายมิ่งขวัญ แสงสุวรรณ์', ministry: 'transport', description: 'เน้นการขนส่งเพื่อส่งเสริมอุตสาหกรรมยานยนต์และการส่งออก', effect: { automotiveIndustryModifier: 0.00004, upkeepCost: 230000 } },
'transport_28': { id: 'transport_28', name: 'นายอรรถวิชช์ สุวรรณภักดี', ministry: 'transport', description: 'เน้นการพัฒนาขนส่งมวลชนในเขตเมืองและปริมณฑล', effect: { urbanMobilityModifier: 0.00004, upkeepCost: 220000 } },
'transport_29': { id: 'transport_29', name: 'นายไตรรงค์ สุวรรณคีรี', ministry: 'transport', description: 'เน้นการจัดการการคลังโครงการคมนาคมอย่างมีวินัย', effect: { fiscalDisciplineModifier: 0.05, upkeepCost: 160000 } },
'transport_30': { id: 'transport_30', name: 'นายภูมิธรรม เวชยชัย', ministry: 'transport', description: 'เน้นการทูตโลจิสติกส์และการเชื่อมโยงการขนส่งกับนานาชาติ', effect: { diplomacyModifier: 0.00003, upkeepCost: 200000 } },
'transport_31': { id: 'transport_31', name: 'นายวราวุธ ศิลปอาชา', ministry: 'transport', description: 'เน้นการขนส่งที่เป็นมิตรต่อสิ่งแวดล้อมและลดมลพิษจากยานพาหนะ', effect: { environmentModifier: 0.00004, upkeepCost: 190000 } },
'transport_32': { id: 'transport_32', name: 'นายสุชาติ ชมกลิ่น', ministry: 'transport', description: 'เน้นสวัสดิการและคุณภาพชีวิตของแรงงานในภาคขนส่ง', effect: { employmentWelfareModifier: 0.00003, upkeepCost: 210000 } },
'transport_33': { id: 'transport_33', name: 'นายธนกร วังบุญคงชนะ', ministry: 'transport', description: 'เน้นการประชาสัมพันธ์โครงการคมนาคมและรับฟังความคิดเห็นประชาชน', effect: { citizenFeedbackModifier: 0.04, upkeepCost: 150000 } },
'transport_34': { id: 'transport_34', name: 'นายพิชัย นริพทะพันธุ์', ministry: 'transport', description: 'เน้นการขนส่งพลังงานและพัฒนาระบบพลังงานสำหรับยานยนต์ไฟฟ้า', effect: { greenEnergyModifier: 0.00004, upkeepCost: 240000 } },
'transport_35': { id: 'transport_35', name: 'นายเจษฎา โชติรัตน์', ministry: 'transport', description: 'ดึงดูดการลงทุนจากต่างประเทศในโครงการโครงสร้างพื้นฐาน', effect: { fdiModifier: 0.00005, upkeepCost: 260000 } },
'transport_36': { id: 'transport_36', name: 'นางสาวศิริกัญญา ตันสกุล', ministry: 'transport', description: 'เพิ่มความโปร่งใสในการจัดสรรงบประมาณโครงการคมนาคม', effect: { budgetTransparencyModifier: 0.05, upkeepCost: 180000 } },
'transport_37': { id: 'transport_37', name: 'นายชัยธวัช ตุลาธน', ministry: 'transport', description: 'เน้นการปฏิรูปโครงสร้างคมนาคมให้เป็นไปตามหลักการของรัฐบาลใหม่', effect: { reformModifier: 0.00005, upkeepCost: 220000 } },
'transport_38': { id: 'transport_38', name: 'นายวิโรจน์ ลักขณาอดิศร', ministry: 'transport', description: 'เน้นการเข้าถึงบริการขนส่งสาธารณะที่เป็นธรรมและทั่วถึง', effect: { welfareEqualityModifier: 0.00004, upkeepCost: 230000 } },
'transport_39': { id: 'transport_39', name: 'นายกรณ์ จาติกวณิช', ministry: 'transport', description: 'เน้นการเงินเพื่อการลงทุนในโครงการขนาดใหญ่และ PPP', effect: { financeModifier: 0.00004, upkeepCost: 210000 } },
'transport_40': { id: 'transport_40', name: 'นายอภิรักษ์ โกษะโยธิน', ministry: 'transport', description: 'เน้นการบริหารจัดการโครงการขนส่งในกรุงเทพฯ และปริมณฑล', effect: { urbanManagementModifier: 0.00003, upkeepCost: 200000 } },
'transport_41': { id: 'transport_41', name: 'นายธีระชัย ภูวนาถนรานุบาล', ministry: 'transport', description: 'เน้นการจัดการหนี้สาธารณะจากโครงการคมนาคมอย่างรอบคอบ', effect: { debtRestructureModifier: 0.05, upkeepCost: 170000 } },
'transport_42': { id: 'transport_42', name: 'นายทนง พิทยะ', ministry: 'transport', description: 'เน้นการคลังเพื่อสนับสนุนการพัฒนาโครงสร้างพื้นฐานอย่างต่อเนื่อง', effect: { investmentStabilityModifier: 0.00003, upkeepCost: 180000 } },
'transport_43': { id: 'transport_43', name: 'นายธารินทร์ นิมมานเหมินท์', ministry: 'transport', description: 'เน้นการจัดการวิกฤตเศรษฐกิจที่กระทบต่อการลงทุนโครงสร้างพื้นฐาน', effect: { crisisManagementModifier: 0.00005, upkeepCost: 220000 } },
'transport_44': { id: 'transport_44', name: 'นายกิตติรัตน์ ณ ระนอง', ministry: 'transport', description: 'ผลักดันโครงการขนาดใหญ่ที่กระตุ้น GDP อย่างรวดเร็ว', effect: { tempModifier: 0.015, upkeepCost: 280000 } },
'transport_45': { id: 'transport_45', name: 'ม.ร.ว.ปรีดิยาธร เทวกุล', ministry: 'transport', description: 'เน้นการวางแผนโครงสร้างพื้นฐานอย่างรอบคอบและยั่งยืน', effect: { longTermStrategyModifier: 0.00004, upkeepCost: 200000 } },
'transport_46': { id: 'transport_46', name: 'นายพิชัย ชุณหวชิร', ministry: 'transport', description: 'เน้นการจัดหาเงินทุนสำหรับโครงการโครงสร้างพื้นฐานขนาดใหญ่', effect: { projectFinanceModifier: 0.00005, upkeepCost: 250000 } },
'transport_47': { id: 'transport_47', name: 'นายปานปรีย์ พหิทธานุกร', ministry: 'transport', description: 'เน้นการขนส่งเพื่อส่งเสริมการค้าระหว่างประเทศและการส่งออก', effect: { tradeLogisticsModifier: 0.00004, upkeepCost: 230000 } },
'transport_48': { id: 'transport_48', name: 'นายสุรเกียรติ์ เสถียรไทย', ministry: 'transport', description: 'เน้นการเชื่อมโยงระบบขนส่งกับประเทศในกลุ่มอาเซียน', effect: { aseanCooperationModifier: 0.04, upkeepCost: 220000 } },
'transport_49': { id: 'transport_49', name: 'นายอานันท์ ปันยารชุน', ministry: 'transport', description: 'เน้นการวางแผนยุทธศาสตร์คมนาคมที่เป็นธรรมและยั่งยืน', effect: { reputationModifier: 0.05, upkeepCost: 260000 } },
'transport_50': { id: 'transport_50', name: 'นายวรวิทย์ สุขบุญ', ministry: 'transport', description: 'เน้นการตรวจสอบการทุจริตในโครงการจัดซื้อจัดจ้างด้านคมนาคม', effect: { antiCorruptionModifier: 0.00005, upkeepCost: 210000 } },
'transport_51': { id: 'transport_51', name: 'นางสาวรสนา โตสิตระกูล', ministry: 'transport', description: 'เน้นการตรวจสอบสัญญาสัมปทานที่เป็นธรรมต่อประชาชน', effect: { concessionAuditModifier: 0.05, upkeepCost: 200000 } },
'transport_52': { id: 'transport_52', name: 'นายปิยบุตร แสงกนกกุล', ministry: 'transport', description: 'เน้นกฎหมายที่ดินและเวนคืนที่ดินเพื่อโครงการสาธารณะที่เป็นธรรม', effect: { legalReformModifier: 0.00003, upkeepCost: 190000 } },
'transport_53': { id: 'transport_53', name: 'นายสุเมธ ตันติเวชกุล', ministry: 'transport', description: 'เน้นการวางแผนคมนาคมตามหลักเศรษฐกิจพอเพียงและสิ่งแวดล้อม', effect: { sufficiencyEconomyModifier: 0.00004, upkeepCost: 210000 } },
'transport_54': { id: 'transport_54', name: 'นายธีรภัทร ประยูรสิทธิ', ministry: 'transport', description: 'เน้นการขนส่งที่ปลอดภัยต่อสิ่งแวดล้อมและลดมลพิษทางเสียง', effect: { environmentalSafetyModifier: 0.00003, upkeepCost: 180000 } },
'transport_55': { id: 'transport_55', name: 'นายสุชาติ ชมกลิ่น ', ministry: 'transport', description: 'เน้นการพัฒนาทักษะและมาตรฐานความปลอดภัยของบุคลากรขนส่ง', effect: { skillDevelopmentModifier: 0.00004, upkeepCost: 220000 } },
'transport_56': { id: 'transport_56', name: 'นายณรงค์ศักดิ์ โอสถธนากร', ministry: 'transport', description: 'เน้นการบูรณาการระบบขนส่งในภูมิภาคเพื่อรับมือภัยพิบัติ', effect: { disasterLogisticsModifier: 0.00004, upkeepCost: 230000 } },
'transport_57': { id: 'transport_57', name: 'นายอุดมเดช รัตนเสถียร', ministry: 'transport', description: 'เน้นการขนส่งในเขตเมืองและลดปัญหาการจราจรติดขัด', effect: { trafficEfficiencyModifier: 0.04, upkeepCost: 210000 } },
'transport_58': { id: 'transport_58', name: 'นายกอบศักดิ์ ภูตระกูล', ministry: 'transport', description: 'เน้นการวิเคราะห์ความคุ้มค่าทางเศรษฐกิจของโครงการคมนาคม', effect: { economicAnalysisModifier: 0.00004, upkeepCost: 200000 } },
'transport_59': { id: 'transport_59', name: 'นางสาวเบญจา หลุยเจริญ', ministry: 'transport', description: 'เน้นการจัดเก็บภาษีและค่าธรรมเนียมการใช้โครงสร้างพื้นฐานอย่างเหมาะสม', effect: { taxRevenueModifier: 0.03, upkeepCost: 190000 } },
'transport_60': { id: 'transport_60', name: 'นายพงศ์เทพ เทพกาญจนา', ministry: 'transport', description: 'เน้นการปรับปรุงกฎระเบียบด้านความปลอดภัยและการขนส่งทางถนน', effect: { roadSafetyModifier: 0.00004, upkeepCost: 180000 } },
'transport_61': { id: 'transport_61', name: 'นายบรรหาร ศิลปอาชา ', ministry: 'transport', description: 'เน้นโครงการคมนาคมในเขตภาคกลางและจังหวัดสุพรรณบุรี', effect: { localInvestmentModifier: 0.00003, upkeepCost: 250000 } },
'transport_62': { id: 'transport_62', name: 'นายอภิรักษ์ โกษะโยธิน', ministry: 'transport', description: 'เน้นการบริหารจัดการระบบขนส่งมวลชนให้เชื่อมโยงและมีคุณภาพ', effect: { publicTransportQuality: 0.05, upkeepCost: 220000 } },
'transport_63': { id: 'transport_63', name: 'นายจุรินทร์ ลักษณวิศิษฏ์ ', ministry: 'transport', description: 'เน้นการขนส่งเพื่อสนับสนุนการท่องเที่ยวและเศรษฐกิจท้องถิ่น', effect: { tourismLogisticsModifier: 0.00004, upkeepCost: 210000 } },
'transport_64': { id: 'transport_64', name: 'นายสันติ พร้อมพัฒน์', ministry: 'transport', description: 'เน้นการจัดสรรงบประมาณเพื่อโครงการคมนาคมในภูมิภาคอย่างเป็นธรรม', effect: { localFinanceModifier: 0.00003, upkeepCost: 230000 } },
'transport_65': { id: 'transport_65', name: 'พล.ต.อ.เสรีพิศุทธ์ เตมียเวส', ministry: 'transport', description: 'เน้นการปราบปรามการทุจริตในวงการขนส่งและประมูลโครงการ', effect: { antiCorruptionModifier: 0.00005, upkeepCost: 240000 } },
'transport_66': { id: 'transport_66', name: 'นายพิเชษฐ์ เชื้อเมืองพาน', ministry: 'transport', description: 'เน้นการตรวจสอบงบประมาณและหนี้สาธารณะจากโครงการขนาดใหญ่', effect: { budgetAuditModifier: 0.04, upkeepCost: 200000 } },
'transport_67': { id: 'transport_67', name: 'นายสุทิน คลังแสง', ministry: 'transport', description: 'เน้นการลดงบประมาณที่ไม่จำเป็นและเพิ่มการเข้าถึงการขนส่งสาธารณะ', effect: { welfareModifier: 0.00003, upkeepCost: 180000 } },
'transport_68': { id: 'transport_68', name: 'นายชัชชาติ สิทธิพันธุ์ ', ministry: 'transport', description: 'เน้นการพัฒนาเมืองและระบบขนส่งให้สอดคล้องกับวิถีชีวิตคนเมือง', effect: { smartCityModifier: 0.00005, upkeepCost: 260000 } },
'transport_69': { id: 'transport_69', name: 'นายวรชัย เหมะ', ministry: 'transport', description: 'เน้นการรับฟังเสียงประชาชนในพื้นที่ที่ได้รับผลกระทบจากโครงการ', effect: { publicMonitoringModifier: 0.04, upkeepCost: 170000 } },
'transport_70': { id: 'transport_70', name: 'นายสมชาย พิชัย', ministry: 'transport', description: 'เน้นการวิจัยและพัฒนาเทคโนโลยีการขนส่งขั้นสูง (เช่น Hyperloop/EV)', effect: { scienceModifier: 0.00004, upkeepCost: 250000 } },

    
// 10. กระทรวงดิจิทัลเพื่อเศรษฐกิจและสังคม (digital_economy)
'digital_economy_01': { id: 'digital_economy_01', name: 'นายประเสริฐ จันทรรวงทอง', ministry: 'digital_economy', description: 'ปราบปรามอาชญากรรมออนไลน์ เพิ่มความปลอดภัย', effect: { badEventChanceModifier: -0.04, upkeepCost: 220000 } },
'digital_economy_02': { id: 'digital_economy_02', name: 'นายชัยวุฒิ ธนาคมานุสรณ์', ministry: 'digital_economy', description: 'ส่งเสริมการใช้เทคโนโลยีดิจิทัลในภาครัฐ', effect: { upkeepCostModifier: -0.03, upkeepCost: 180000 } },
'digital_economy_03': { id: 'digital_economy_03', name: 'นายพุทธิพงษ์ ปุณณกันต์', ministry: 'digital_economy', description: 'เน้นการสื่อสารกับประชาชน เพิ่ม Public Opinion', effect: { publicOpinionModifier: 3, upkeepCost: 160000 } },
'digital_economy_04': { id: 'digital_economy_04', name: 'นายพิเชฐ ดุรงคเวโรจน์', ministry: 'digital_economy', description: 'วางรากฐานเศรษฐกิจดิจิทัล เพิ่ม GDP ระยะยาว', effect: { gdpGrowthModifier: 0.00002, upkeepCost: 250000 } },
'digital_economy_05': { id: 'digital_economy_05', name: 'น.อ.อนุดิษฐ์ นาครทรรพ', ministry: 'digital_economy', description: 'ผู้เชี่ยวชาญ ICT เพิ่มประสิทธิภาพธุรกิจ Tech', effect: { businessEfficiency_tech: 0.12, upkeepCost: 230000 } },
'digital_economy_06': { id: 'digital_economy_06', name: 'นายอุตตม สาวนายน', ministry: 'digital_economy', description: 'ส่งเสริม Thailand 4.0 เพิ่มประสิทธิภาพโรงงาน', effect: { businessEfficiency_factory: 0.05, upkeepCost: 210000 } },
'digital_economy_07': { id: 'digital_economy_07', name: 'นายกรณ์ จาติกวณิช', ministry: 'digital_economy', description: 'ผลักดัน Fintech และ Startup ด้านการเงิน', effect: { businessEfficiency_financial: 0.1, businessEfficiency_tech: 0.08, upkeepCost: 240000 } },
'digital_economy_08': { id: 'digital_economy_08', name: 'นายสาทิตย์ วงศ์หนองเตย', ministry: 'digital_economy', description: 'ดูแลสื่อและโทรคมนาคม เพิ่มความสุขประชาชน', effect: { happinessModifier: 2, upkeepCost: 170000 } },
'digital_economy_09': { id: 'digital_economy_09', name: 'นางสาวศิริกัญญา ตันสกุล', ministry: 'digital_economy', description: 'เน้น Open Data และความโปร่งใส เพิ่มความน่าเชื่อถือ', effect: { publicOpinionModifier: 4, upkeepCost: 190000 } },
'digital_economy_10': { id: 'digital_economy_10', name: 'นายพานทองแท้ ชินวัตร', ministry: 'digital_economy', description: 'นักลงทุนรุ่นใหม่ ส่งเสริมวงการ E-Sports และ Game Dev', effect: { businessEfficiency_gamedev: 0.15, upkeepCost: 260000 } },
'digital_economy_11': { id: 'digital_economy_11', name: 'นางสาวแพทองธาร ชินวัตร', ministry: 'digital_economy', description: 'เน้นการเปลี่ยนผ่านสู่เศรษฐกิจดิจิทัลเต็มรูปแบบ', effect: { digitalTransitionModifier: 0.00004, gdpGrowthModifier: 0.000015, upkeepCost: 280000 } },
'digital_economy_12': { id: 'digital_economy_12', name: 'นายพิธา ลิ้มเจริญรัตน์', ministry: 'digital_economy', description: 'เน้นสิทธิเสรีภาพในการเข้าถึงและใช้ดิจิทัล (Digital Rights)', effect: { humanRightsModifier: 0.00003, publicOpinionModifier: 3, upkeepCost: 210000 } },
'digital_economy_13': { id: 'digital_economy_13', name: 'นายธนาธร จึงรุ่งเรืองกิจ', ministry: 'digital_economy', description: 'ส่งเสริมเทคโนโลยีดิจิทัลสำหรับ Start-up และ SMEs', effect: { startupGrowthModifier: 0.00004, upkeepCost: 240000 } },
'digital_economy_14': { id: 'digital_economy_14', name: 'นายสุพัฒนพงษ์ พันธ์มีเชาว์', ministry: 'digital_economy', description: 'เน้นโครงสร้างพื้นฐานดิจิทัลเพื่อรองรับอุตสาหกรรมแห่งอนาคต', effect: { industrialTechModifier: 0.00004, upkeepCost: 260000 } },
'digital_economy_15': { id: 'digital_economy_15', name: 'นายชัชชาติ สิทธิพันธุ์', ministry: 'digital_economy', description: 'พัฒนา Smart City และ GovTech ในเขตเมือง', effect: { smartCityModifier: 0.00005, upkeepCost: 270000 } },
'digital_economy_16': { id: 'digital_economy_16', name: 'นายวิโรจน์ ลักขณาอดิศร', ministry: 'digital_economy', description: 'ควบคุมแพลตฟอร์มออนไลน์และปกป้องข้อมูลส่วนบุคคล', effect: { consumerProtectionModifier: 0.04, upkeepCost: 200000 } },
'digital_economy_17': { id: 'digital_economy_17', name: 'นายสมคิด จาตุศรีพิทักษ์', ministry: 'digital_economy', description: 'เน้นการลงทุนในอุตสาหกรรมดิจิทัลดึงดูด FDI', effect: { fdiModifier: 0.00004, upkeepCost: 250000 } },
'digital_economy_18': { id: 'digital_economy_18', name: 'ผู้ช่วยศาสตราจารย์ ดร. โษฑศ์รัตต ธรรมบุษดี', ministry: 'digital_economy', description: 'เน้นความมั่นคงปลอดภัยทางไซเบอร์ของรัฐบาล', effect: { cyberSecurityModifier: 0.00005, upkeepCost: 220000 } },
'digital_economy_19': { id: 'digital_economy_19', name: 'นายวิษณุ เครืองาม', ministry: 'digital_economy', description: 'ปรับปรุงกฎหมายดิจิทัลให้เป็นสากลและทันสมัย', effect: { legalReformModifier: 0.00005, upkeepCost: 190000 } },
'digital_economy_20': { id: 'digital_economy_20', name: 'นายสุเทพ เทือกสุบรรณ', ministry: 'digital_economy', description: 'เน้นการสื่อสารมวลชนและการควบคุมสื่อออนไลน์ในภาวะวิกฤต', effect: { crisisCommunication: 0.04, upkeepCost: 230000 } },
'digital_economy_21': { id: 'digital_economy_21', name: 'นายอภิสิทธิ์ เวชชาชีวะ', ministry: 'digital_economy', description: 'เน้นการเข้าถึงอินเทอร์เน็ตความเร็วสูงอย่างเท่าเทียมทั่วประเทศ', effect: { digitalEqualityModifier: 0.00004, upkeepCost: 210000 } },
'digital_economy_22': { id: 'digital_economy_22', name: 'นายชวน หลีกภัย', ministry: 'digital_economy', description: 'เน้นการใช้เทคโนโลยีดิจิทัลเพื่อความโปร่งใสในภาครัฐ', effect: { antiCorruptionModifier: 0.00003, upkeepCost: 180000 } },
'digital_economy_23': { id: 'digital_economy_23', name: 'นายณัฏฐพล ทีปสุวรรณ', ministry: 'digital_economy', description: 'นำเทคโนโลยีดิจิทัลมาใช้ในการปฏิรูปการศึกษา (EdTech)', effect: { edTechModifier: 0.00005, upkeepCost: 200000 } },
'digital_economy_24': { id: 'digital_economy_24', name: 'นายวราวุธ ศิลปอาชา', ministry: 'digital_economy', description: 'เน้นการใช้ Big Data ในการบริหารจัดการสิ่งแวดล้อม', effect: { bigDataModifier: 0.00003, upkeepCost: 190000 } },
'digital_economy_25': { id: 'digital_economy_25', name: 'นายสุรเกียรติ์ เสถียรไทย', ministry: 'digital_economy', description: 'ส่งเสริมความร่วมมือด้านดิจิทัลกับต่างประเทศ', effect: { diplomacyModifier: 0.00004, upkeepCost: 220000 } },
'digital_economy_26': { id: 'digital_economy_26', name: 'นายพงศ์เทพ เทพกาญจนา', ministry: 'digital_economy', description: 'เน้นกฎหมายทรัพย์สินทางปัญญาดิจิทัลและลิขสิทธิ์', effect: { ipProtectionModifier: 0.00004, upkeepCost: 180000 } },
'digital_economy_27': { id: 'digital_economy_27', name: 'นายวิรไท สันติประภพ', ministry: 'digital_economy', description: 'เน้นการกำกับดูแล FinTech และความมั่นคงทางการเงินดิจิทัล', effect: { financeStabilityModifier: 0.00004, upkeepCost: 210000 } },
'digital_economy_28': { id: 'digital_economy_28', name: 'นายบรรยง พงษ์พานิช', ministry: 'digital_economy', description: 'เน้นการตรวจสอบโครงการดิจิทัลของรัฐวิสาหกิจ', effect: { stateEnterpriseAudit: 0.04, upkeepCost: 190000 } },
'digital_economy_29': { id: 'digital_economy_29', name: 'นายอภิรักษ์ โกษะโยธิน', ministry: 'digital_economy', description: 'ส่งเสริม Creative Economy และ Digital Content', effect: { creativeIndustryModifier: 0.00004, upkeepCost: 200000 } },
'digital_economy_30': { id: 'digital_economy_30', name: 'นายไตรรงค์ สุวรรณคีรี', ministry: 'digital_economy', description: 'เน้นการคลังเพื่อสนับสนุนการลงทุนด้านดิจิทัล', effect: { investmentModifier: 0.00003, upkeepCost: 180000 } },
'digital_economy_31': { id: 'digital_economy_31', name: 'นายสมหมาย ภาษี', ministry: 'digital_economy', description: 'เน้นการจัดเก็บภาษีดิจิทัลข้ามพรมแดน (Digital Tax)', effect: { taxRevenueModifier: 0.03, upkeepCost: 170000 } },
'digital_economy_32': { id: 'digital_economy_32', name: 'ดร. ธัชพล โปษยานนท์', ministry: 'digital_economy', description: 'เน้นการพัฒนาทักษะดิจิทัลให้กับแรงงานทุกระดับ', effect: { skillDevelopmentModifier: 0.00005, upkeepCost: 220000 } },
'digital_economy_33': { id: 'digital_economy_33', name: 'ผศ.(พิเศษ)ดร. สันติพัฒน์ อรุณธารี ', ministry: 'digital_economy', description: 'เน้น E-commerce และการค้าออนไลน์ระหว่างประเทศ', effect: { exportModifier: 0.00004, upkeepCost: 210000 } },
'digital_economy_34': { id: 'digital_economy_34', name: 'นายสมชาย พิชัย', ministry: 'digital_economy', description: 'ส่งเสริมการใช้เทคโนโลยีดิจิทัลในภาคอุตสาหกรรม (Industry 4.0)', effect: { industrialGrowthModifier: 0.00004, upkeepCost: 230000 } },
'digital_economy_35': { id: 'digital_economy_35', name: 'นายเจษฎา โชติรัตน์', ministry: 'digital_economy', description: 'ดึงดูดนักลงทุนต่างชาติในกลุ่มเทคโนโลยีและ Data Center', effect: { highTechFDIModifier: 0.00005, upkeepCost: 250000 } },
'digital_economy_36': { id: 'digital_economy_36', name: 'นายธนานนท์ ปฏิญญาศักดิกุล', ministry: 'digital_economy', description: 'วางยุทธศาสตร์ดิจิทัลเพื่อเศรษฐกิจมหภาคในระยะยาว', effect: { longTermStrategyModifier: 0.00004, upkeepCost: 200000 } },
'digital_economy_37': { id: 'digital_economy_37', name: 'นายอานันท์ ปันยารชุน', ministry: 'digital_economy', description: 'เน้นการกำกับดูแลสื่ออย่างเป็นธรรมและมีธรรมาภิบาล', effect: { governanceModifier: 0.00004, upkeepCost: 220000 } },
'digital_economy_38': { id: 'digital_economy_38', name: 'นายเศรษฐา ทวีสิน', ministry: 'digital_economy', description: 'ใช้เทคโนโลยีดิจิทัลในการกระตุ้นการบริโภคภายในประเทศ', effect: { domesticDemandModifier: 0.00004, upkeepCost: 260000 } },
'digital_economy_39': { id: 'digital_economy_39', name: 'นายพิชัย ชุณหวชิร', ministry: 'digital_economy', description: 'เน้นการจัดหาแหล่งเงินทุนเพื่อลงทุนในโครงสร้างพื้นฐานดิจิทัล', effect: { projectFinanceModifier: 0.00005, upkeepCost: 240000 } },
'digital_economy_40': { id: 'digital_economy_40', name: 'นายธีระชัย ภูวนาถนรานุบาล', ministry: 'digital_economy', description: 'เน้นความโปร่งใสและตรวจสอบได้ในการดำเนินโครงการดิจิทัลของรัฐ', effect: { budgetAuditModifier: 0.05, upkeepCost: 190000 } },
'digital_economy_41': { id: 'digital_economy_41', name: 'นายทนง พิทยะ', ministry: 'digital_economy', description: 'เน้นการเงินดิจิทัลเพื่อส่งเสริมความมั่นคงทางเศรษฐกิจฐานราก', effect: { localEconomyModifier: 0.00003, upkeepCost: 180000 } },
'digital_economy_42': { id: 'digital_economy_42', name: 'นายธารินทร์ นิมมานเหมินท์', ministry: 'digital_economy', description: 'เน้นการจัดการความเสี่ยงจากวิกฤตเศรษฐกิจดิจิทัล', effect: { crisisManagementModifier: 0.00004, upkeepCost: 220000 } },
'digital_economy_43': { id: 'digital_economy_43', name: 'นายกิตติรัตน์ ณ ระนอง', ministry: 'digital_economy', description: 'เน้นการลงทุนขนาดใหญ่ในโครงการโครงสร้างพื้นฐาน ICT', effect: { infrastructureModifier: 0.00004, upkeepCost: 250000 } },
'digital_economy_44': { id: 'digital_economy_44', name: 'ผศ.ดร. ปิยะบุตร บุญอร่ามเรือง', ministry: 'digital_economy', description: 'เน้นการกำกับดูแลด้านโทรคมนาคมและคลื่นความถี่อย่างเป็นกลาง', effect: { telecomRegulationModifier: 0.00003, upkeepCost: 170000 } },
'digital_economy_45': { id: 'digital_economy_45', name: 'นายอาคม เติมพิทยาไพสิฐ', ministry: 'digital_economy', description: 'เน้นวินัยการคลังในการใช้จ่ายงบประมาณดิจิทัลของรัฐ', effect: { fiscalDisciplineModifier: 0.04, upkeepCost: 160000 } },
'digital_economy_46': { id: 'digital_economy_46', name: 'นายวรวิทย์ สุขบุญ', ministry: 'digital_economy', description: 'เน้นการตรวจสอบการทุจริตในโครงการจัดซื้ออุปกรณ์ ICT', effect: { antiCorruptionModifier: 0.00005, upkeepCost: 200000 } },
'digital_economy_47': { id: 'digital_economy_47', name: 'นางสาวรสนา โตสิตระกูล', ministry: 'digital_economy', description: 'เน้นการตรวจสอบการผูกขาดในธุรกิจโทรคมนาคมและอินเทอร์เน็ต', effect: { antiMonopolyModifier: 0.05, upkeepCost: 190000 } },
'digital_economy_48': { id: 'digital_economy_48', name: 'นายปิยบุตร แสงกนกกุล', ministry: 'digital_economy', description: 'เน้นกฎหมายที่เกี่ยวข้องกับการแสดงออกและสิทธิเสรีภาพบนโลกดิจิทัล', effect: { politicalRightsModifier: 0.00004, upkeepCost: 210000 } },
'digital_economy_49': { id: 'digital_economy_49', name: 'นายสุเมธ ตันติเวชกุล', ministry: 'digital_economy', description: 'เน้นการใช้ดิจิทัลเพื่อพัฒนาตามหลักเศรษฐกิจพอเพียง', effect: { sufficiencyEconomyModifier: 0.00004, upkeepCost: 190000 } },
'digital_economy_50': { id: 'digital_economy_50', name: 'นายธีรภัทร ประยูรสิทธิ', ministry: 'digital_economy', description: 'เน้นการใช้ดิจิทัลในการอนุรักษ์ทรัพยากรและสิ่งแวดล้อม', effect: { environmentModifier: 0.00003, upkeepCost: 180000 } },
'digital_economy_51': { id: 'digital_economy_51', name: 'นายณรงค์ศักดิ์ โอสถธนากร', ministry: 'digital_economy', description: 'เน้นการใช้เทคโนโลยีในการรับมือและจัดการกับภัยพิบัติ', effect: { disasterTechModifier: 0.00004, upkeepCost: 220000 } },
'digital_economy_52': { id: 'digital_economy_52', name: 'นายจุติ ไกรฤกษ์', ministry: 'digital_economy', description: 'เน้นการใช้ดิจิทัลเพื่อพัฒนาสวัสดิการสังคมและกลุ่มเปราะบาง', effect: { welfareModifier: 0.00004, upkeepCost: 200000 } },
'digital_economy_53': { id: 'digital_economy_53', name: 'นายพงษ์เทพ เทพกาญจนา', ministry: 'digital_economy', description: 'เน้นการปรับปรุงกฎหมายที่เกี่ยวข้องกับอาชญากรรมทางเทคโนโลยี', effect: { cyberCrimeLawModifier: 0.00004, upkeepCost: 190000 } },
'digital_economy_54': { id: 'digital_economy_54', name: 'นายสุจาเต จันทรังษ์', ministry: 'digital_economy', description: 'เน้นการใช้ดิจิทัลเพื่อปกป้องสิทธิแรงงานและตรวจสอบการทุจริต', effect: { welfareEqualityModifier: 0.00003, upkeepCost: 180000 } },
'digital_economy_55': { id: 'digital_economy_55', name: 'นายสมชาย วงศ์สวัสดิ์', ministry: 'digital_economy', description: 'เน้นการบริหารจัดการองค์กรของรัฐด้าน ICT ให้มีประสิทธิภาพ', effect: { adminEfficiencyModifier: 0.00003, upkeepCost: 170000 } },
'digital_economy_56': { id: 'digital_economy_56', name: 'นายสมศักดิ์ เทพสุทิน', ministry: 'digital_economy', description: 'เน้นการสนับสนุนพรรคการเมืองและสื่อในเครือข่ายให้ทันสมัย', effect: { publicOpinionModifier: 2, upkeepCost: 230000 } },
'digital_economy_57': { id: 'digital_economy_57', name: 'นายวรพันธ์ คู่สกุลนิรันดร์', ministry: 'digital_economy', description: 'เน้นการพัฒนา Smart City Platform และนวัตกรรมเมือง', effect: { urbanInnovationModifier: 0.00004, upkeepCost: 220000 } },
'digital_economy_58': { id: 'digital_economy_58', name: 'นายภูมิธรรม เวชยชัย', ministry: 'digital_economy', description: 'เน้นการกำกับดูแลสื่อและแพลตฟอร์มให้มีธรรมาภิบาล', effect: { governanceModifier: 0.00003, upkeepCost: 200000 } },
'digital_economy_59': { id: 'digital_economy_59', name: 'นายธนกร วังบุญคงชนะ', ministry: 'digital_economy', description: 'เน้นการสื่อสารและสร้างความเข้าใจเกี่ยวกับเทคโนโลยีดิจิทัลในวงกว้าง', effect: { publicRelationsModifier: 0.04, upkeepCost: 160000 } },
'digital_economy_60': { id: 'digital_economy_60', name: 'นายชัยธวัช ตุลาธน', ministry: 'digital_economy', description: 'เน้นการปฏิรูปโครงสร้างโทรคมนาคมและสิทธิในการเข้าถึงข้อมูล', effect: { digitalReformModifier: 0.00005, upkeepCost: 240000 } },
'digital_economy_61': { id: 'digital_economy_61', name: 'นางสาวเบญจา หลุยเจริญ', ministry: 'digital_economy', description: 'เน้นการตรวจสอบการคลังและภาษีของบริษัทดิจิทัลข้ามชาติ', effect: { taxAuditModifier: 0.04, upkeepCost: 210000 } },
'digital_economy_62': { id: 'digital_economy_62', name: 'นายอรรถวิชช์ สุวรรณภักดี', ministry: 'digital_economy', description: 'เน้นการพัฒนา Digital Startup ในเขตเมืองและพื้นที่ EEC', effect: { regionalStartupModifier: 0.00004, upkeepCost: 230000 } },
'digital_economy_63': { id: 'digital_economy_63', name: 'นายชัย วุฒิวิวัฒน์ชัย', ministry: 'digital_economy', description: 'เน้นการใช้ดิจิทัลเพื่อพัฒนา E-commerce และการตลาดสินค้าเกษตร', effect: { agriTechModifier: 0.00003, upkeepCost: 200000 } },
'digital_economy_64': { id: 'digital_economy_64', name: 'ศ.ดร. ธนารักษ์ ธีระมั่นคง ', ministry: 'digital_economy', description: 'เน้นยุทธศาสตร์ด้าน Digital Governance และความโปร่งใส', effect: { reputationModifier: 0.05, govTransparencyModifier: 0.05, upkeepCost: 220000 } },
'digital_economy_65': { id: 'digital_economy_65', name: 'นายสันติ พร้อมพัฒน์', ministry: 'digital_economy', description: 'เน้นการจัดสรรงบประมาณเพื่อโครงการดิจิทัลในภูมิภาค', effect: { localFinanceModifier: 0.00003, upkeepCost: 240000 } },
'digital_economy_66': { id: 'digital_economy_66', name: 'นายกอบศักดิ์ ภูตระกูล', ministry: 'digital_economy', description: 'เน้นการวิเคราะห์เศรษฐกิจดิจิทัลเพื่อการเติบโตอย่างยั่งยืน', effect: { economicAnalysisModifier: 0.00004, upkeepCost: 210000 } },
'digital_economy_67': { id: 'digital_economy_67', name: 'นายอนงค์วรรณ เทพสุทิน', ministry: 'digital_economy', description: 'เน้นความมั่นคงไซเบอร์สำหรับโครงสร้างพื้นฐานสำคัญของชาติ', effect: { criticalInfraSecurity: 0.00005, upkeepCost: 260000 } },
'digital_economy_68': { id: 'digital_economy_68', name: 'นายก้องภพ วงศ์ภักดี', ministry: 'digital_economy', description: 'เน้นการคุ้มครองทรัพย์สินทางปัญญาและลิขสิทธิ์ดิจิทัล', effect: { ipProtectionModifier: 0.00005, upkeepCost: 230000 } },
'digital_economy_69': { id: 'digital_economy_69', name: 'นางสาวนภัสสร ชัยชาญ', ministry: 'digital_economy', description: 'เน้นการส่งเสริม Digital Content และอุตสาหกรรมบันเทิงดิจิทัล', effect: { creativeIndustryModifier: 0.00005, upkeepCost: 240000 } },
'digital_economy_70': { id: 'digital_economy_70', name: 'พล.ต.อ.พัชรวาท วงษ์สุวรรณ', ministry: 'digital_economy', description: 'เน้นการทูตและกฎหมายระหว่างประเทศที่เกี่ยวข้องกับข้อมูลข้ามพรมแดน', effect: { dataDiplomacyModifier: 0.00004, upkeepCost: 220000 } },
// 11. กระทรวงทรัพยากรธรรมชาติและสิ่งแวดล้อม (natural_resources)
'natural_resources_01': {id: 'natural_resources_01',name: 'พล.ต.อ.พัชรวาท วงษ์สุวรรณ',ministry: 'natural_resources',description: 'เน้นการแก้ปัญหาเร่งด่วน เพิ่มความนิยม แต่ใช้งบประมาณสูงในการจัดการ',effect: { publicOpinionModifier: 4, upkeepCostModifier: 0.03, upkeepCost: 220000 }},
'natural_resources_02': {id: 'natural_resources_02',    name: 'นายวราวุธ ศิลปอาชา',    ministry: 'natural_resources',    description: 'ผลักดันนโยบาย Carbon Neutrality เพิ่มความสุข แต่เพิ่มต้นทุนให้ภาคอุตสาหกรรม',    effect: { happinessModifier: 5, businessCost_factory: 0.04, upkeepCost: 250000 }},
'natural_resources_03': {id: 'natural_resources_03',    name: 'นายสุวิทย์ คุณกิตติ',    ministry: 'natural_resources',    description: 'จัดการปัญหาน้ำท่วมและภัยแล้ง ลดความเสี่ยงเกิดภัยพิบัติ',    effect: { badEventChanceModifier: -0.05, upkeepCost: 200000 }},
'natural_resources_04': {id: 'natural_resources_04',    name: 'นายยงยุทธ ติยะไพรัช',    ministry: 'natural_resources',    description: 'ส่งเสริมป่าชุมชน เพิ่มความสุขให้คนในพื้นที่',    effect: { happinessModifier: 3, upkeepCost: 180000 }},
'natural_resources_05': {id: 'natural_resources_05',    name: 'นายอนงค์วรรณ เทพสุทิน',    ministry: 'natural_resources',    description: 'เน้นการอนุรักษ์ความหลากหลายทางชีวภาพ',    effect: { publicOpinionModifier: 2, upkeepCost: 160000 }},
'natural_resources_06': {
    id: 'natural_resources_06',
    name: 'พล.อ.สุรศักดิ์ กาญจนรัตน์',
    ministry: 'natural_resources',
    description: 'ปราบปรามการบุกรุกป่าอย่างจริงจัง',
    effect: { publicOpinionModifier: 4, gdpGrowthModifier: -0.000005, upkeepCost: 230000 }
},
'natural_resources_07': {
    id: 'natural_resources_07',
    name: 'นายปลอดประสพ สุรัสวดี',
    ministry: 'natural_resources',
    description: 'บริหารจัดการน้ำเชิงรุก เพิ่มประสิทธิภาพการเกษตร',
    effect: { businessEfficiency_agriculture: 0.05, upkeepCost: 210000 }
},
'natural_resources_08': {
    id: 'natural_resources_08',
    name: 'นายเกษม สนิทวงศ์ ณ อยุธยา',
    ministry: 'natural_resources',
    description: 'นักวิชาการอาวุโส วางรากฐานนโยบายสิ่งแวดล้อมระยะยาว',
    effect: { policySuccessBonus: 0.06, upkeepCost: 150000 }
},
'natural_resources_09': {
    id: 'natural_resources_09',
    name: 'นายวิเชษฐ์ เกษมธงไชย',
    ministry: 'natural_resources',
    description: 'ส่งเสริมพลังงานทดแทนในพื้นที่ห่างไกล',
    effect: { happinessModifier: 2, upkeepCost: 190000 }
},
'natural_resources_10': {
    id: 'natural_resources_10',
    name: 'นายปรีชา เร่งสมบูรณ์สุข',
    ministry: 'natural_resources',
    description: 'ดูแลทรัพยากรธรณีและเหมืองแร่',
    effect: { gdpGrowthModifier: 0.00001, happinessModifier: -1, upkeepCost: 200000 }
},
'natural_resources_11': { id: 'natural_resources_11', name: 'นายจตุพร บุรุษพัฒน์', ministry: 'natural_resources', description: 'เน้นการจัดการขยะอิเล็กทรอนิกส์และกากอุตสาหกรรม', effect: { badEventChanceModifier: -0.02, businessCost_factory: 0.03, upkeepCost: 240000 } },
'natural_resources_12': { id: 'natural_resources_12', name: 'นายวิจารย์ สิมาฉายา', ministry: 'natural_resources', description: 'ผลักดันเศรษฐกิจหมุนเวียน (Circular Economy)', effect: { upkeepCostModifier: -0.03, publicOpinionModifier: 1, upkeepCost: 170000 } },
'natural_resources_13': { id: 'natural_resources_13', name: 'นายธเนศวร์ เพชรสุวรรณ', ministry: 'natural_resources', description: 'ส่งเสริมการท่องเที่ยวอุทยานแห่งชาติอย่างยั่งยืน', effect: { happinessModifier: 2, eventChance_tourist: 0.02, upkeepCost: 190000 } },
'natural_resources_14': { id: 'natural_resources_14', name: 'นายภาดร พรตระกูล', ministry: 'natural_resources', description: 'มุ่งเน้นการฟื้นฟูพื้นที่ป่าชายเลนและระบบนิเวศทางทะเล', effect: { badEventChanceModifier: -0.03, upkeepCost: 180000 } },
'natural_resources_15': { id: 'natural_resources_15', name: 'นางสาวอัจฉริยา เจริญชัย', ministry: 'natural_resources', description: 'สร้างความร่วมมือกับกลุ่ม NGO ด้านสิ่งแวดล้อม', effect: { publicOpinionModifier: 3, businessCost_mining: 0.01, upkeepCost: 160000 } },
'natural_resources_16': { id: 'natural_resources_16', name: 'นายบุญชอบ สุทธมนัสวงษ์', ministry: 'natural_resources', description: 'จัดการปัญหาความขัดแย้งเรื่องที่ดินทำกินกับป่า', effect: { happinessModifier: 3, businessCost_agriculture: -0.03, upkeepCost: 200000 } },
'natural_resources_17': { id: 'natural_resources_17', name: 'นายอำนวย ปะติเส', ministry: 'natural_resources', description: 'เน้นการลดก๊าซเรือนกระจกจากภาคเกษตร', effect: { tempModifier: -0.01, upkeepCost: 170000 } },
'natural_resources_18': { id: 'natural_resources_18', name: 'นายพรชัย จุฑามาศ', ministry: 'natural_resources', description: 'อนุรักษ์และใช้ประโยชน์จากความหลากหลายทางชีวภาพ', effect: { eventChance_tradeDeal: 0.02, happinessModifier: 1, upkeepCost: 150000 } },
'natural_resources_19': { id: 'natural_resources_19', name: 'นายปีติพงศ์ พึ่งบุญ ณ อยุธยา', ministry: 'natural_resources', description: 'ปรับปรุงกฎหมายสิ่งแวดล้อมให้ทันสมัยและบังคับใช้จริงจัง', effect: { publicOpinionModifier: 2, upkeepCostModifier: 0.02, upkeepCost: 210000 } },
'natural_resources_20': { id: 'natural_resources_20', name: 'นายวิจารณ์ ภัทรวิวัฒน์', ministry: 'natural_resources', description: 'ควบคุมคุณภาพอากาศและ PM 2.5 ในเมืองใหญ่', effect: { happinessModifier: 4, businessCost_factory: 0.02, upkeepCost: 230000 } },
'natural_resources_21': { id: 'natural_resources_21', name: 'นายสุเทพ น้อยไพโรจน์', ministry: 'natural_resources', description: 'พัฒนาระบบเตือนภัยพิบัติน้ำท่วมและภัยแล้งล่วงหน้า', effect: { badEventChanceModifier: -0.04, upkeepCost: 190000 } },
'natural_resources_22': { id: 'natural_resources_22', name: 'นายสมเกียรติ ประจำวงษ์', ministry: 'natural_resources', description: 'บริหารจัดการเขื่อนและอ่างเก็บน้ำให้มีประสิทธิภาพสูงสุด', effect: { badEventChanceModifier: -0.03, electricityCostModifier: -0.01, upkeepCost: 200000 } },
'natural_resources_23': { id: 'natural_resources_23', name: 'นายรอยล จิตรดอน', ministry: 'natural_resources', description: 'ใช้เทคโนโลยีสำรวจระยะไกลติดตามสถานการณ์น้ำและป่า', effect: { upkeepCostModifier: -0.02, publicOpinionModifier: 1, upkeepCost: 160000 } },
'natural_resources_24': { id: 'natural_resources_24', name: 'นายชวลิต ชูขจร', ministry: 'natural_resources', description: 'ส่งเสริมการขุดลอกคูคลองและแก้มลิงในพื้นที่เกษตรกรรม', effect: { happinessModifier: 2, businessCost_agriculture: -0.02, upkeepCost: 180000 } },
'natural_resources_25': { id: 'natural_resources_25', name: 'นายสมิทธ ธรรมสโรช', ministry: 'natural_resources', description: 'ผู้เชี่ยวชาญด้านธรณีวิทยาและการเตือนภัยสึนามิ', effect: { badEventChanceModifier: -0.015, upkeepCost: 170000 } },
'natural_resources_26': { id: 'natural_resources_26', name: 'นายมณฑล สุดประเสริฐ', ministry: 'natural_resources', description: 'เน้นการวางผังเมืองและควบคุมการใช้ที่ดินเพื่อสิ่งแวดล้อม', effect: { happinessModifier: 1, businessCost_housing: 0.03, upkeepCost: 220000 } },
'natural_resources_27': { id: 'natural_resources_27', name: 'นายชลิต ดำรงศักดิ์', ministry: 'natural_resources', description: 'พัฒนาและกระจายแหล่งน้ำสำรองเพื่อรับมือภัยแล้งระยะยาว', effect: { businessCost_agriculture: -0.05, upkeepCost: 240000 } },
'natural_resources_28': { id: 'natural_resources_28', name: 'นางสาวนันทวัน ศิริโภคพัฒน์', ministry: 'natural_resources', description: 'ส่งเสริมการวิจัยและพัฒนาสายพันธุ์พืชทนแล้ง', effect: { eventChance_research: 0.02, badEventChanceModifier: -0.01, upkeepCost: 150000 } },
'natural_resources_29': { id: 'natural_resources_29', name: 'นายภาณุเดช เกิดมะลิ', ministry: 'natural_resources', description: 'นักอนุรักษ์ที่มีชื่อเสียง เน้นการปกป้องสัตว์ป่าหายาก', effect: { publicOpinionModifier: 4, eventChance_hunting: -0.01, upkeepCost: 190000 } },
'natural_resources_30': { id: 'natural_resources_30', name: 'นายธีรภัทร ประยูรสิทธิ', ministry: 'natural_resources', description: 'เน้นการปราบปรามการบุกรุกป่าและตัดไม้ทำลายป่าอย่างเด็ดขาด', effect: { happinessModifier: -1, publicOpinionModifier: 3, upkeepCost: 250000 } },
'natural_resources_31': { id: 'natural_resources_31', name: 'นายทวารัฐ สูตะบุตร', ministry: 'natural_resources', description: 'ผลักดันนโยบายพลังงานแสงอาทิตย์และลมในภาคประชาชน', effect: { electricityCostModifier: -0.04, tempModifier: -0.005, upkeepCost: 230000 } },
'natural_resources_32': { id: 'natural_resources_32', name: 'นางกุลยา ตันติเตมิท', ministry: 'natural_resources', description: 'ใช้มาตรการทางภาษีเพื่อส่งเสริมสินค้าที่เป็นมิตรกับสิ่งแวดล้อม', effect: { businessCost_all: 0.01, publicOpinionModifier: 2, upkeepCost: 180000 } },
'natural_resources_33': { id: 'natural_resources_33', name: 'นายวิบูลย์ วงสกุล', ministry: 'natural_resources', description: 'ส่งเสริมการปลูกป่าเศรษฐกิจแบบยั่งยืนและมีมาตรฐาน', effect: { tempModifier: -0.008, businessCost_wood: -0.03, upkeepCost: 170000 } },
'natural_resources_34': { id: 'natural_resources_34', name: 'นายอดิศร นุชดำรงค์', ministry: 'natural_resources', description: 'แก้ปัญหาการทำประมงที่ผิดกฎหมาย (IUU Fishing) และฟื้นฟูทะเล', effect: { eventChance_tradeDeal: 0.03, happinessModifier: 1, upkeepCost: 210000 } },
'natural_resources_35': { id: 'natural_resources_35', name: 'นายอรรถพล เจริญชันษา', ministry: 'natural_resources', description: 'เร่งรัดการดำเนินคดีกับผู้ก่อมลพิษรายใหญ่', effect: { publicOpinionModifier: 3, businessCost_factory: 0.04, upkeepCost: 240000 } },
'natural_resources_36': { id: 'natural_resources_36', name: 'นายวุฒิชัย เจนวิริยะกุล', ministry: 'natural_resources', description: 'จัดทำแผนรองรับผลกระทบจากอุณหภูมิโลกที่เพิ่มขึ้น', effect: { badEventChanceModifier: -0.02, upkeepCostModifier: 0.01, upkeepCost: 200000 } },
'natural_resources_37': { id: 'natural_resources_37', name: 'นางประภาศรี สุฉันทบุตร', ministry: 'natural_resources', description: 'ส่งเสริมการใช้ปุ๋ยอินทรีย์และลดการใช้สารเคมีในภาคเกษตร', effect: { happinessModifier: 2, businessCost_agriculture: 0.01, upkeepCost: 180000 } },
'natural_resources_38': { id: 'natural_resources_38', name: 'นายธนา ชีรวินิจ', ministry: 'natural_resources', description: 'ประสานงานกับประเทศเพื่อนบ้านเพื่อแก้ปัญหาหมอกควันข้ามแดน', effect: { badEventChanceModifier: -0.03, eventChance_diplomacy: 0.01, upkeepCost: 190000 } },
'natural_resources_39': { id: 'natural_resources_39', name: 'นายสมพร อัศววิภาส', ministry: 'natural_resources', description: 'เน้นการให้ความรู้ด้านสิ่งแวดล้อมในสถานศึกษาและชุมชน', effect: { publicOpinionModifier: 2, eventChance_education: 0.02, upkeepCost: 150000 } },
'natural_resources_40': { id: 'natural_resources_40', name: 'นายกิตติ ณรงค์', ministry: 'natural_resources', description: 'ผู้ผลักดันการจัดทำบัญชีต้นทุนทรัพยากรธรรมชาติของประเทศ', effect: { publicOpinionModifier: 1, upkeepCostModifier: 0.01, upkeepCost: 160000 } },
'natural_resources_41': { id: 'natural_resources_41', name: 'นายสุรพล อุทินทุ', ministry: 'natural_resources', description: 'ส่งเสริมการสร้างงานด้านการดูแลและฟื้นฟูป่าชุมชน', effect: { happinessModifier: 3, eventChance_localEconomy: 0.02, upkeepCost: 180000 } },
'natural_resources_42': { id: 'natural_resources_42', name: 'นายสุวัฒน์ พรหมสุวรรณ', ministry: 'natural_resources', description: 'จัดทำเขตเศรษฐกิจพิเศษสำหรับผลิตภัณฑ์จากทรัพยากรธรรมชาติยั่งยืน', effect: { businessCost_all: -0.02, tempModifier: 0.005, upkeepCost: 200000 } },
'natural_resources_43': { id: 'natural_resources_43', name: 'นางวราภรณ์ หิรัญวัฒน์', ministry: 'natural_resources', description: 'พัฒนาแหล่งน้ำบาดาลและการอนุรักษ์น้ำใต้ดิน', effect: { badEventChanceModifier: -0.02, upkeepCost: 190000 } },
'natural_resources_44': { id: 'natural_resources_44', name: 'นายธัญญา เนติธรรมกุล', ministry: 'natural_resources', description: 'เน้นการจัดระเบียบและควบคุมสิ่งปลูกสร้างในพื้นที่อ่อนไหวทางธรรมชาติ', effect: { publicOpinionModifier: -1, happinessModifier: 2, upkeepCost: 220000 } },
'natural_resources_45': { id: 'natural_resources_45', name: 'นายวิเชียร จุ่งรุ่งเรือง', ministry: 'natural_resources', description: 'ผลักดันการผลิตและการใช้รถยนต์ไฟฟ้าเพื่อลดมลพิษในเมือง', effect: { electricityCostModifier: 0.03, happinessModifier: 3, upkeepCost: 240000 } },
'natural_resources_46': { id: 'natural_resources_46', name: 'นายสมบัติ ตรีสิทธิชัย', ministry: 'natural_resources', description: 'ฟื้นฟูลำน้ำและแหล่งน้ำธรรมชาติที่ถูกบุกรุก', effect: { badEventChanceModifier: -0.01, happinessModifier: 1, upkeepCost: 170000 } },
'natural_resources_47': { id: 'natural_resources_47', name: 'นางสาวสุภาภรณ์ ช้างจัน', ministry: 'natural_resources', description: 'สร้างแคมเปญลดการใช้ถุงพลาสติกและบรรจุภัณฑ์แบบใช้ครั้งเดียวทิ้ง', effect: { publicOpinionModifier: 2, upkeepCostModifier: -0.01, upkeepCost: 150000 } },
'natural_resources_48': { id: 'natural_resources_48', name: 'นายสัตวแพทย์เกษตร สุเตชะ', ministry: 'natural_resources', description: 'เน้นการป้องกันโรคระบาดจากสัตว์ป่าสู่คน', effect: { badEventChanceModifier: -0.02, upkeepCost: 190000 } },
'natural_resources_49': { id: 'natural_resources_49', name: 'นายเกรียงศักดิ์ ภิระ', ministry: 'natural_resources', description: 'ส่งเสริมการลงทุนในการบำบัดน้ำเสียภาคอุตสาหกรรม', effect: { businessCost_factory: 0.02, badEventChanceModifier: -0.01, upkeepCost: 210000 } },
'natural_resources_50': { id: 'natural_resources_50', name: 'นายสมศักดิ์ ขำประเสริฐ', ministry: 'natural_resources', description: 'สร้างแหล่งเรียนรู้เชิงอนุรักษ์ในพื้นที่ป่าและอุทยาน', effect: { publicOpinionModifier: 1, eventChance_education: 0.02, upkeepCost: 160000 } },
'natural_resources_51': { id: 'natural_resources_51', name: 'นายวีระพล สุวรรณนที', ministry: 'natural_resources', description: 'ริเริ่มโครงการปลูกป่าโดยเยาวชนทั่วประเทศ', effect: { happinessModifier: 2, tempModifier: -0.004, upkeepCost: 180000 } },
'natural_resources_52': { id: 'natural_resources_52', name: 'นายพรศักดิ์ แสงอร่าม', ministry: 'natural_resources', description: 'สร้างศูนย์นวัตกรรมด้านสิ่งแวดล้อมเพื่อธุรกิจ Start-up', effect: { businessCost_all: -0.01, eventChance_research: 0.03, upkeepCost: 200000 } },
'natural_resources_53': { id: 'natural_resources_53', name: 'นายกฤษฎา บุญราช', ministry: 'natural_resources', description: 'แก้ไขปัญหาการกัดเซาะชายฝั่งทะเลอย่างเร่งด่วน', effect: { badEventChanceModifier: -0.02, upkeepCost: 220000 } },
'natural_resources_54': { id: 'natural_resources_54', name: 'นางสาวดวงพร สุวรรณรักษ์', ministry: 'natural_resources', description: 'ส่งเสริมการทำเกษตรอินทรีย์และลดการพึ่งพาสารเคมีนำเข้า', effect: { businessCost_agriculture: -0.04, happinessModifier: 1, upkeepCost: 190000 } },
'natural_resources_55': { id: 'natural_resources_55', name: 'นายพิชัย รัตนพล', ministry: 'natural_resources', description: 'ผู้เชี่ยวชาญด้านพลังงานชีวมวลและเชื้อเพลิงจากขยะ', effect: { electricityCostModifier: -0.02, upkeepCostModifier: -0.01, upkeepCost: 170000 } },
'natural_resources_56': { id: 'natural_resources_56', name: 'นายธนาวุฒิ สุวรรณมณี', ministry: 'natural_resources', description: 'จัดทำระบบติดตามและรายงานสถานการณ์สิ่งแวดล้อมแบบเรียลไทม์', effect: { publicOpinionModifier: 2, upkeepCostModifier: 0.01, upkeepCost: 180000 } },
'natural_resources_57': { id: 'natural_resources_57', name: 'นายสมชาย ชาญณรงค์กุล', ministry: 'natural_resources', description: 'บูรณาการข้อมูลน้ำและป่าจากหลายหน่วยงาน', effect: { upkeepCostModifier: -0.03, upkeepCost: 150000 } },
'natural_resources_58': { id: 'natural_resources_58', name: 'นางพัชรินทร์ ซำศิริพงษ์', ministry: 'natural_resources', description: 'เน้นการสื่อสารให้ประชาชนเข้าใจผลกระทบจากการเปลี่ยนแปลงสภาพภูมิอากาศ', effect: { publicOpinionModifier: 3, upkeepCost: 140000 } },
'natural_resources_59': { id: 'natural_resources_59', name: 'นายศักดิ์ดา วิเชียรศิลป์', ministry: 'natural_resources', description: 'ปราบปรามการลักลอบค้าสัตว์ป่าและพืชป่าผิดกฎหมาย', effect: { eventChance_poaching: -0.02, happinessModifier: 1, upkeepCost: 210000 } },
'natural_resources_60': { id: 'natural_resources_60', name: 'นายสุรศักดิ์ สุรทิตย์', ministry: 'natural_resources', description: 'ผู้ผลักดันการจัดทำพื้นที่ป่าชุมชนขนาดใหญ่', effect: { happinessModifier: 2, tempModifier: -0.005, upkeepCost: 190000 } },
'natural_resources_61': { id: 'natural_resources_61', name: 'นายพงศ์ศักดิ์ อรุณแสงวิโรจน์', ministry: 'natural_resources', description: 'ส่งเสริมการปลูกพืชที่ช่วยฟื้นฟูดินและป้องกันการชะล้างพังทลาย', effect: { badEventChanceModifier: -0.01, businessCost_agriculture: -0.01, upkeepCost: 170000 } },
'natural_resources_62': { id: 'natural_resources_62', name: 'นายสุนทร รักษ์รงค์', ministry: 'natural_resources', description: 'สนับสนุนชาวสวนยางในการจัดการพื้นที่อย่างยั่งยืน', effect: { businessCost_agriculture: -0.02, publicOpinionModifier: 1, upkeepCost: 180000 } },
'natural_resources_63': { id: 'natural_resources_63', name: 'นายสุรพล โอภาสเสถียร', ministry: 'natural_resources', description: 'เน้นการใช้กลไกตลาดในการจัดการมลพิษ (เช่น ภาษีคาร์บอน)', effect: { businessCost_all: 0.02, tempModifier: -0.003, upkeepCost: 220000 } },
'natural_resources_64': { id: 'natural_resources_64', name: 'นายสมบูรณ์ อุทัยเวียนกุล', ministry: 'natural_resources', description: 'ส่งเสริมการทำประมงพื้นบ้านที่คำนึงถึงสิ่งแวดล้อม', effect: { happinessModifier: 2, eventChance_localEconomy: 0.01, upkeepCost: 160000 } },
'natural_resources_65': { id: 'natural_resources_65', name: 'นายไพศาล พืชมงคล', ministry: 'natural_resources', description: 'ผู้เชี่ยวชาญด้านกฎหมายทรัพยากรธรรมชาติและที่ดิน', effect: { publicOpinionModifier: 1, upkeepCostModifier: 0.01, upkeepCost: 190000 } },
'natural_resources_66': { id: 'natural_resources_66', name: 'นายวิชัย ล้ำสุทธิ', ministry: 'natural_resources', description: 'สนับสนุนการวิจัยเทคโนโลยีการบำบัดน้ำเสียจากโรงงานขนาดเล็ก', effect: { businessCost_factory: -0.02, badEventChanceModifier: -0.01, upkeepCost: 200000 } },
'natural_resources_67': { id: 'natural_resources_67', name: 'นายวันชัย วัฒนศัพท์', ministry: 'natural_resources', description: 'เน้นการเจรจาไกล่เกลี่ยความขัดแย้งด้านทรัพยากรน้ำระหว่างชุมชน', effect: { happinessModifier: 3, upkeepCost: 180000 } },
'natural_resources_68': { id: 'natural_resources_68', name: 'นายอารีย์ วงศ์อารยะ', ministry: 'natural_resources', description: 'จัดทำมาตรการเพื่อส่งเสริมอาคารสีเขียวและประหยัดพลังงาน', effect: { electricityCostModifier: -0.03, businessCost_housing: 0.01, upkeepCost: 210000 } },
'natural_resources_69': { id: 'natural_resources_69', name: 'นายบัญญัติ จันทน์เสนะ', ministry: 'natural_resources', description: 'รณรงค์ให้ทุกครัวเรือนมีการแยกขยะอินทรีย์เพื่อนำไปใช้ประโยชน์', effect: { publicOpinionModifier: 2, upkeepCostModifier: -0.02, upkeepCost: 170000 } },
'natural_resources_70': { id: 'natural_resources_70', name: 'นายประวิทย์ เคียงผล', ministry: 'natural_resources', description: 'เน้นการฝึกอบรมอาชีพที่เกี่ยวข้องกับการอนุรักษ์ทรัพยากร', effect: { happinessModifier: 1, eventChance_education: 0.02, upkeepCost: 160000 } },
    
// 12. กระทรวงพาณิชย์ (commerce)
'commerce_01': {
    id: 'commerce_01',
    name: 'นายภูมิธรรม เวชยชัย',
    ministry: 'commerce',
    description: 'เน้นเจรจาการค้า เพิ่ม GDP แต่ใช้งบประมาณสูงในการเดินทาง',
    effect: { gdpGrowthModifier: 0.000025, upkeepCost: 280000 }
},
'commerce_02': {
    id: 'commerce_02',
    name: 'นายจุรินทร์ ลักษณวิศิษฏ์',
    ministry: 'commerce',
    description: 'ประกันราคาสินค้าเกษตร เพิ่มความนิยม แต่เป็นภาระงบประมาณ',
    effect: { publicOpinionModifier: 4, upkeepCost: 300000 }
},
'commerce_03': {
    id: 'commerce_03',
    name: 'นางอภิรดี ตันตราภรณ์',
    ministry: 'commerce',
    description: 'ข้าราชการเก่า เน้นระเบียบ เพิ่มโอกาสสำเร็จของนโยบาย',
    effect: { policySuccessBonus: 0.05, upkeepCost: 160000 }
},
'commerce_04': {
    id: 'commerce_04',
    name: 'พล.อ.ฉัตรชัย สาริกัลยะ',
    ministry: 'commerce',
    description: 'เน้นการค้าชายแดน เพิ่ม GDP และความนิยมในพื้นที่',
    effect: { gdpGrowthModifier: 0.00001, publicOpinionModifier: 2, upkeepCost: 200000 }
},
'commerce_05': {
    id: 'commerce_05',
    name: 'นางพรทิวา นาคาศัย',
    ministry: 'commerce',
    description: 'ดูแลค่าครองชีพ เพิ่มความสุขให้ประชาชน',
    effect: { happinessModifier: 3, upkeepCost: 190000 }
},
'commerce_06': {
    id: 'commerce_06',
    name: 'นายบุญทรง เตริยาภิรมย์',
    ministry: 'commerce',
    description: 'โครงการรับจำนำข้าว เพิ่มความเสี่ยงด้านการคลังและ Event ทุจริต',
    effect: { badEventChanceModifier: 0.07, debtPaymentModifier: 0.05, upkeepCost: 350000 }
},
'commerce_07': {
    id: 'commerce_07',
    name: 'นายกิตติรัตน์ ณ ระนอง',
    ministry: 'commerce',
    description: 'เน้นการส่งออก กระตุ้น GDP แต่เพิ่มความเสี่ยงจากตลาดโลก',
    effect: { gdpGrowthModifier: 0.00002, upkeepCost: 240000 }
},
'commerce_08': {
    id: 'commerce_08',
    name: 'นายโอฬาร ไชยประวัติ',
    ministry: 'commerce',
    description: 'นักเศรษฐศาสตร์ วางยุทธศาสตร์การค้า',
    effect: { gdpGrowthModifier: 0.000015, upkeepCost: 180000 }
},
'commerce_09': {
    id: 'commerce_09',
    name: 'นายมิ่งขวัญ แสงสุวรรณ์',
    ministry: 'commerce',
    description: 'เน้นการตลาด สร้างแบรนด์ให้สินค้าไทย',
    effect: { publicOpinionModifier: 3, gdpGrowthModifier: 0.00001, upkeepCost: 220000 }
},
'commerce_10': {
    id: 'commerce_10',
    name: 'นายอดิศัย โพธารามิก',
    ministry: 'commerce',
    description: 'เน้นการค้าเสรี เพิ่มโอกาสทางการค้า',
    effect: { eventChance_tradeDeal: 0.05, upkeepCost: 210000 }
},
'commerce_11': { id: 'commerce_11', name: 'นายสนธิรัตน์ สนธิจิรวงศ์', ministry: 'commerce', description: 'เน้นการค้าฐานราก สร้างความเข้มแข็งให้เศรษฐกิจชุมชน', effect: { publicOpinionModifier: 3, gdpGrowthModifier: 0.000008, upkeepCost: 190000 } },
'commerce_12': { id: 'commerce_12', name: 'นายวีรศักดิ์ หวังศุภกิจโกศล', ministry: 'commerce', description: 'ผลักดันการค้าออนไลน์และอีคอมเมิร์ซให้เข้าถึงตลาดโลก', effect: { gdpGrowthModifier: 0.000018, businessEfficiency_logistics: -0.01, upkeepCost: 230000 } },
'commerce_13': { id: 'commerce_13', name: 'นายสุวิทย์ เมษินทรีย์', ministry: 'commerce', description: 'ส่งเสริมการสร้างแบรนด์นวัตกรรมและทรัพย์สินทางปัญญาเชิงพาณิชย์', effect: { businessEfficiency_gamedev: 0.05, eventChance_research: 0.02, upkeepCost: 200000 } },
'commerce_14': { id: 'commerce_14', name: 'นายกอบศักดิ์ ภูตระกูล', ministry: 'commerce', description: 'เจรจา FTA ฉบับใหม่ๆ อย่างรวดเร็ว', effect: { eventChance_tradeDeal: 0.06, happinessModifier: -1, upkeepCost: 250000 } },
'commerce_15': { id: 'commerce_15', name: 'นางสาวชุติมา บุณยประภัศร', ministry: 'commerce', description: 'ข้าราชการเก่า เน้นการตรวจสอบและควบคุมคุณภาพสินค้าส่งออก', effect: { gdpGrowthModifier: 0.00001, policySuccessBonus: 0.03, upkeepCost: 160000 } },
'commerce_16': { id: 'commerce_16', name: 'นายบรรหาร ศิลปอาชา', ministry: 'commerce', description: 'ผู้กว้างขวางในพื้นที่การเกษตร เน้นการเปิดตลาดสินค้าเกษตร', effect: { publicOpinionModifier: 2, eventChance_agriculture: 0.03, upkeepCost: 240000 } },
'commerce_17': { id: 'commerce_17', name: 'นายอนุสรณ์ แสงนิ่มนวล', ministry: 'commerce', description: 'เน้นการค้าพลังงานและเชื้อเพลิงชีวภาพ', effect: { businessCost_fuel: -0.02, upkeepCost: 180000 } },
'commerce_18': { id: 'commerce_18', name: 'นายวรงค์ เดชกิจวิกรม', ministry: 'commerce', description: 'ผู้เชี่ยวชาญด้านข้าว เน้นการสร้างเสถียรภาพราคาข้าว', effect: { publicOpinionModifier: 3, upkeepCost: 190000 } },
'commerce_19': { id: 'commerce_19', name: 'นายประวิทย์ เคียงผล', ministry: 'commerce', description: 'ยุทธศาสตร์การค้าแบบก้าวร้าว เพิ่มความขัดแย้งทางการค้า', effect: { gdpGrowthModifier: 0.00003, publicOpinionModifier: -2, upkeepCost: 260000 } },
'commerce_20': { id: 'commerce_20', name: 'นายพรชัย รุจิประภา', ministry: 'commerce', description: 'ส่งเสริมการลงทุนในเขตเศรษฐกิจพิเศษชายแดน', effect: { businessCost_all: -0.02, eventChance_localEconomy: 0.03, upkeepCost: 210000 } },
'commerce_21': { id: 'commerce_21', name: 'นายพิเชษฐ พันธุ์วิชาติกุล', ministry: 'commerce', description: 'ผลักดันสินค้า OTOP สู่ตลาดต่างประเทศ', effect: { publicOpinionModifier: 1, eventChance_tourist: 0.01, upkeepCost: 170000 } },
'commerce_22': { id: 'commerce_22', name: 'นายอลงกรณ์ พลบุตร', ministry: 'commerce', description: 'ปฏิรูปโครงสร้างการค้า เพิ่มความโปร่งใส', effect: { policySuccessBonus: 0.05, upkeepCost: 180000 } },
'commerce_23': { id: 'commerce_23', name: 'นางสาววัลยา วัฒนรัตน์', ministry: 'commerce', description: 'ควบคุมการนำเข้าสินค้าเกษตรที่ไม่มีมาตรฐานอย่างเข้มงวด', effect: { businessCost_agriculture: 0.02, happinessModifier: 2, upkeepCost: 200000 } },
'commerce_24': { id: 'commerce_24', name: 'นายสุพัฒนพงษ์ พันธ์มีเชาว์', ministry: 'commerce', description: 'ส่งเสริมอุตสาหกรรมเป้าหมาย S-Curve ให้เป็นผู้นำด้านการส่งออก', effect: { gdpGrowthModifier: 0.00002, upkeepCost: 250000 } },
'commerce_25': { id: 'commerce_25', name: 'นายเกริกไกร จีรแพทย์', ministry: 'commerce', description: 'ผู้เชี่ยวชาญกฎหมายการค้าระหว่างประเทศ', effect: { eventChance_tradeDeal: 0.04, upkeepCost: 160000 } },
'commerce_26': { id: 'commerce_26', name: 'นางสาวดวงพร รอดพยาธิ์', ministry: 'commerce', description: 'เน้นการกำกับดูแลราคาอย่างเข้มงวด ลดการค้ากำไรเกินควร', effect: { happinessModifier: 3, publicOpinionModifier: -1, upkeepCost: 220000 } },
'commerce_27': { id: 'commerce_27', name: 'นายวีระพงษ์ วงศ์แสงนาค', ministry: 'commerce', description: 'ผู้ประสานงานภาคเอกชนและหอการค้า เน้นการลดอุปสรรคทางการค้า', effect: { businessCost_all: -0.03, upkeepCost: 170000 } },
'commerce_28': { id: 'commerce_28', name: 'นายยรรยง พวงราช', ministry: 'commerce', description: 'เน้นการค้าแบบรัฐต่อรัฐ (G2G) สำหรับสินค้าเกษตรหลัก', effect: { gdpGrowthModifier: 0.000015, upkeepCost: 230000 } },
'commerce_29': { id: 'commerce_29', name: 'นายศักดิ์สยาม ชิดชอบ', ministry: 'commerce', description: 'เชื่อมโยงการค้ากับโครงสร้างพื้นฐานคมนาคม', effect: { businessEfficiency_logistics: -0.03, upkeepCost: 240000 } },
'commerce_30': { id: 'commerce_30', name: 'นายอุตตม สาวนายน', ministry: 'commerce', description: 'ผลักดันการค้าในกลุ่มประเทศ CLMV', effect: { gdpGrowthModifier: 0.000012, eventChance_diplomacy: 0.01, upkeepCost: 200000 } },
'commerce_31': { id: 'commerce_31', name: 'นางศิริรัตน์ ตันติพูลทรัพย์', ministry: 'commerce', description: 'ส่งเสริมการใช้เงินดิจิทัลเพื่อกระตุ้นการค้าภายในประเทศ', effect: { publicOpinionModifier: 3, upkeepCostModifier: 0.01, upkeepCost: 180000 } },
'commerce_32': { id: 'commerce_32', name: 'นายสรรเสริญ พลเจียก', ministry: 'commerce', description: 'จัดการปัญหาการละเมิดทรัพย์สินทางปัญญาบนอินเทอร์เน็ต', effect: { businessEfficiency_gamedev: 0.06, upkeepCost: 190000 } },
'commerce_33': { id: 'commerce_33', name: 'นายพงษ์ศักดิ์ รักตพงศ์ไพศาล', ministry: 'commerce', description: 'เน้นการเจรจาการค้ากับประเทศกำลังพัฒนาในแอฟริกาและละตินอเมริกา', effect: { eventChance_tradeDeal: 0.03, gdpGrowthModifier: 0.000005, upkeepCost: 210000 } },
'commerce_34': { id: 'commerce_34', name: 'นางปานทิพย์ ศรีพิมล', ministry: 'commerce', description: 'กำกับดูแลการค้าที่เป็นธรรมและคุ้มครองผู้บริโภค', effect: { happinessModifier: 2, upkeepCost: 170000 } },
'commerce_35': { id: 'commerce_35', name: 'นายศุภชัย พานิชภักดิ์', ministry: 'commerce', description: 'ผู้เชี่ยวชาญด้าน WTO และการค้าระดับโลก', effect: { eventChance_tradeDeal: 0.07, policySuccessBonus: 0.02, upkeepCost: 280000 } },
'commerce_36': { id: 'commerce_36', name: 'นายวิชัย ลักขณาพร', ministry: 'commerce', description: 'ผลักดันการสร้างมาตรฐานฮาลาลในอุตสาหกรรมอาหาร', effect: { gdpGrowthModifier: 0.00001, upkeepCost: 160000 } },
'commerce_37': { id: 'commerce_37', name: 'นายพิศิษฐ์ เสรีวิวัฒนา', ministry: 'commerce', description: 'ส่งเสริมสินเชื่อทางการค้าเพื่อผู้ประกอบการขนาดกลางและเล็ก (SMEs)', effect: { businessCost_all: -0.01, publicOpinionModifier: 1, upkeepCost: 190000 } },
'commerce_38': { id: 'commerce_38', name: 'นายเศรษฐา ทวีสิน', ministry: 'commerce', description: 'เน้นการเจรจาการค้าขนาดใหญ่และโครงการเมกะโปรเจกต์', effect: { gdpGrowthModifier: 0.000035, happinessModifier: -2, upkeepCost: 320000 } },
'commerce_39': { id: 'commerce_39', name: 'นางเบญจา หลุยเจริญ', ministry: 'commerce', description: 'ใช้มาตรการทางภาษีเพื่อส่งเสริมการส่งออกที่แข่งขันได้', effect: { businessCost_all: -0.015, upkeepCost: 180000 } },
'commerce_40': { id: 'commerce_40', name: 'นายสุรศักดิ์ สุพรรณคง', ministry: 'commerce', description: 'ส่งเสริมการจัดตั้งร้านค้าและตลาดท้องถิ่นที่เข้มแข็ง', effect: { happinessModifier: 1, eventChance_localEconomy: 0.02, upkeepCost: 170000 } },
'commerce_41': { id: 'commerce_41', name: 'นายกิตติรัตน์ ณ ระนอง', ministry: 'commerce', description: 'เน้นการอัดฉีดเม็ดเงินเข้าระบบการค้าเพื่อกระตุ้นกำลังซื้อ', effect: { gdpGrowthModifier: 0.000028, debtPaymentModifier: 0.05, upkeepCost: 290000 } },
'commerce_42': { id: 'commerce_42', name: 'นายสุวพันธุ์ ตันยุวรรธนะ', ministry: 'commerce', description: 'จัดทำระบบตรวจสอบย้อนกลับสินค้าเกษตร (Traceability)', effect: { policySuccessBonus: 0.03, upkeepCost: 160000 } },
'commerce_43': { id: 'commerce_43', name: 'นางมนัสวีร์ นิลบวร', ministry: 'commerce', description: 'เจรจาลดกำแพงภาษีสินค้าเทคโนโลยีและดิจิทัล', effect: { businessEfficiency_gamedev: 0.07, upkeepCost: 220000 } },
'commerce_44': { id: 'commerce_44', name: 'นายวิกรม กรมดิษฐ์', ministry: 'commerce', description: 'เน้นการค้ากับการลงทุนในเขตอุตสาหกรรมและนิคมฯ', effect: { gdpGrowthModifier: 0.000017, upkeepCost: 240000 } },
'commerce_45': { id: 'commerce_45', name: 'นายไตรรงค์ สุวรรณคีรี', ministry: 'commerce', description: 'ผู้เชี่ยวชาญด้านเศรษฐศาสตร์จุลภาคในการค้า', effect: { policySuccessBonus: 0.04, upkeepCost: 180000 } },
'commerce_46': { id: 'commerce_46', name: 'นายเกียรติ สิทธีอมร', ministry: 'commerce', description: 'ส่งเสริมการค้าพลังงานสะอาดและผลิตภัณฑ์สีเขียว', effect: { publicOpinionModifier: 2, upkeepCost: 190000 } },
'commerce_47': { id: 'commerce_47', name: 'นายจุติ ไกรฤกษ์', ministry: 'commerce', description: 'จัดการปัญหาการทุจริตและสวมสิทธิ์การค้า', effect: { publicOpinionModifier: 4, upkeepCostModifier: 0.02, upkeepCost: 210000 } },
'commerce_48': { id: 'commerce_48', name: 'นายวราเทพ รัตนากร', ministry: 'commerce', description: 'เจรจาข้อตกลงการค้าทวิภาคีกับประเทศคู่ค้าสำคัญ', effect: { eventChance_tradeDeal: 0.03, upkeepCost: 200000 } },
'commerce_49': { id: 'commerce_49', name: 'นายอภิรักษ์ โกษะโยธิน', ministry: 'commerce', description: 'ใช้เทคโนโลยีและ AI ในการวิเคราะห์และคาดการณ์ตลาดโลก', effect: { businessEfficiency_all: 0.01, upkeepCost: 230000 } },
'commerce_50': { id: 'commerce_50', name: 'นายสมชัย สัจจพงษ์', ministry: 'commerce', description: 'เน้นการบริหารความเสี่ยงทางการค้าและอัตราแลกเปลี่ยน', effect: { debtPaymentModifier: -0.03, upkeepCost: 170000 } },
'commerce_51': { id: 'commerce_51', name: 'นายอัชพร จารุจินดา', ministry: 'commerce', description: 'ปรับปรุงกฎระเบียบการค้าภายในให้ง่ายและรวดเร็ว', effect: { businessCost_all: -0.02, upkeepCost: 160000 } },
'commerce_52': { id: 'commerce_52', name: 'นายอนุชา นาคาศัย', ministry: 'commerce', description: 'สร้างเครือข่ายพ่อค้าคนกลางในภูมิภาคอย่างเข้มแข็ง', effect: { gdpGrowthModifier: 0.00001, upkeepCost: 190000 } },
'commerce_53': { id: 'commerce_53', name: 'นายองอาจ คล้ามไพบูลย์', ministry: 'commerce', description: 'เน้นการคุ้มครองผู้บริโภคจากสินค้าปลอมและอันตราย', effect: { happinessModifier: 2, upkeepCost: 180000 } },
'commerce_54': { id: 'commerce_54', name: 'นายกิตติพงษ์ ณ ระนอง', ministry: 'commerce', description: 'ส่งเสริมการค้าบริการ (Service Trade) เช่น การแพทย์และการศึกษา', effect: { gdpGrowthModifier: 0.000018, upkeepCost: 210000 } },
'commerce_55': { id: 'commerce_55', name: 'นายอารีย์ วงศ์อารยะ', ministry: 'commerce', description: 'จัดการปัญหาการผูกขาดทางการค้าบางประเภท', effect: { publicOpinionModifier: 3, businessCost_all: 0.01, upkeepCost: 230000 } },
'commerce_56': { id: 'commerce_56', name: 'นายอนุสรณ์ ธรรมใจ', ministry: 'commerce', description: 'นักวิชาการเศรษฐศาสตร์การค้า เน้นการเปิดเผยข้อมูลตลาด', effect: { policySuccessBonus: 0.02, upkeepCost: 150000 } },
'commerce_57': { id: 'commerce_57', name: 'นายประดิษฐ์ ภัทรประสิทธิ์', ministry: 'commerce', description: 'สนับสนุนการจัดงานแสดงสินค้าขนาดใหญ่ระดับโลกในประเทศ', effect: { gdpGrowthModifier: 0.00001, upkeepCost: 260000 } },
'commerce_58': { id: 'commerce_58', name: 'นายพิศิษฐ์ ลีลาวชิโรภาส', ministry: 'commerce', description: 'ตรวจสอบการใช้จ่ายงบประมาณของกระทรวงการค้าอย่างเข้มงวด', effect: { upkeepCostModifier: -0.04, upkeepCost: 140000 } },
'commerce_59': { id: 'commerce_59', name: 'นางสาวกัญจนา ศิลปอาชา', ministry: 'commerce', description: 'เน้นการค้าสินค้าเกษตรอินทรีย์และผลิตภัณฑ์ธรรมชาติ', effect: { publicOpinionModifier: 2, upkeepCost: 190000 } },
'commerce_60': { id: 'commerce_60', name: 'นายวรวิทย์ ชัยลิมปมนตรี', ministry: 'commerce', description: 'ส่งเสริมการใช้สกุลเงินท้องถิ่นในการค้าระหว่างชายแดน', effect: { eventChance_localEconomy: 0.03, upkeepCost: 180000 } },
'commerce_61': { id: 'commerce_61', name: 'นายพรเทพ เตชะไพบูลย์', ministry: 'commerce', description: 'ผู้ผลักดันการจัดทำสัญญาการค้าเสรีอาเซียน (AFTA)', effect: { eventChance_tradeDeal: 0.05, businessCost_all: -0.01, upkeepCost: 240000 } },
'commerce_62': { id: 'commerce_62', name: 'นายกิตติพงษ์ ณ ระนอง', ministry: 'commerce', description: 'ให้คำปรึกษาด้านการเงินและการค้าระหว่างประเทศ', effect: { policySuccessBonus: 0.03, upkeepCost: 190000 } },
'commerce_63': { id: 'commerce_63', name: 'นายสุชาติ ธาดาธำรงเวช', ministry: 'commerce', description: 'เน้นการปรับโครงสร้างภาษีการค้าให้ทันสมัย', effect: { gdpGrowthModifier: 0.000009, upkeepCost: 180000 } },
'commerce_64': { id: 'commerce_64', name: 'นายธีระชัย ภูวนาถนรานุบาล', ministry: 'commerce', description: 'ผู้เชี่ยวชาญด้านตลาดทุนและการค้าโลก', effect: { eventChance_tradeDeal: 0.04, upkeepCost: 200000 } },
'commerce_65': { id: 'commerce_65', name: 'นายปรีดี ดาวฉาย', ministry: 'commerce', description: 'เชื่อมโยงการค้ากับภาคการเงินและธนาคารเพื่อการส่งออก', effect: { businessCost_all: -0.02, upkeepCost: 220000 } },
'commerce_66': { id: 'commerce_66', name: 'นายวีระ โรจน์พจนรัตน์', ministry: 'commerce', description: 'ส่งเสริมการค้าสินค้าทางวัฒนธรรมและศิลปะ (Soft Power)', effect: { publicOpinionModifier: 2, eventChance_tourist: 0.02, upkeepCost: 190000 } },
'commerce_67': { id: 'commerce_67', name: 'นายไชยา พรหมา', ministry: 'commerce', description: 'เน้นการแก้ไขปัญหาสินค้าเกษตรล้นตลาดและราคาตกต่ำ', effect: { happinessModifier: 3, upkeepCost: 210000 } },
'commerce_68': { id: 'commerce_68', name: 'นายอัครเดช เป็นซา', ministry: 'commerce', description: 'ผลักดันกฎหมายต่อต้านการทุ่มตลาดและการอุดหนุน', effect: { gdpGrowthModifier: 0.000005, businessCost_all: 0.01, upkeepCost: 230000 } },
'commerce_69': { id: 'commerce_69', name: 'นายประเสริฐ จันทรรวงทอง', ministry: 'commerce', description: 'ส่งเสริมการค้าผลิตภัณฑ์ที่เกี่ยวข้องกับเทคโนโลยีดิจิทัล', effect: { businessEfficiency_gamedev: 0.04, upkeepCost: 200000 } },
'commerce_70': { id: 'commerce_70', name: 'นายพิชัย นริพทะพันธุ์', ministry: 'commerce', description: 'วิเคราะห์และสื่อสารภาวะเศรษฐกิจการค้าอย่างต่อเนื่อง', effect: { publicOpinionModifier: 1, policySuccessBonus: 0.01, upkeepCost: 170000 } },

// 13. กระทรวงมหาดไทย (interior)
'interior_01': {
    id: 'interior_01',
    name: 'นายอนุทิน ชาญวีรกูล',
    ministry: 'interior',
    description: 'เน้นการกระจายอำนาจ เพิ่มความนิยมในท้องถิ่น',
    effect: { publicOpinionModifier: 5, upkeepCost: 280000 }
},
'interior_02': {
    id: 'interior_02',
    name: 'พล.อ.อนุพงษ์ เผ่าจินดา',
    ministry: 'interior',
    description: 'เน้นความมั่นคงภายใน ลดโอกาสเกิด Event แย่ๆ',
    effect: { badEventChanceModifier: -0.04, upkeepCost: 250000 }
},
'interior_03': {
    id: 'interior_03',
    name: 'นายบัญญัติ บรรทัดฐาน',
    ministry: 'interior',
    description: 'นักการเมืองอาวุโส เพิ่มเสถียรภาพการเมืองท้องถิ่น',
    effect: { publicOpinionModifier: 2, upkeepCost: 180000 }
},
'interior_04': {
    id: 'interior_04',
    name: 'นายจารุพงศ์ เรืองสุวรรณ',
    ministry: 'interior',
    description: 'ดูแลองค์กรปกครองส่วนท้องถิ่น เพิ่มประสิทธิภาพ',
    effect: { upkeepCostModifier: -0.04, upkeepCost: 170000 }
},
'interior_05': {
    id: 'interior_05',
    name: 'ร.ต.อ.เฉลิม อยู่บำรุง',
    ministry: 'interior',
    description: 'สายแข็ง ปราบปรามผู้มีอิทธิพล เพิ่มความนิยม',
    effect: { publicOpinionModifier: 4, badEventChanceModifier: -0.02, upkeepCost: 260000 }
},
'interior_06': {
    id: 'interior_06',
    name: 'นายชวรัตน์ ชาญวีรกูล',
    ministry: 'interior',
    description: 'ส่งเสริม OTOP เพิ่มรายได้ให้ชุมชน',
    effect: { gdpGrowthModifier: 0.00001, happinessModifier: 1, upkeepCost: 200000 }
},
'interior_07': {
    id: 'interior_07',
    name: 'พล.อ.อ.คงศักดิ์ วันทนา',
    ministry: 'interior',
    description: 'ดูแลความสงบเรียบร้อย',
    effect: { publicOpinionModifier: 1, upkeepCost: 190000 }
},
'interior_08': {
    id: 'interior_08',
    name: 'นายอารีย์ วงศ์อารยะ',
    ministry: 'interior',
    description: 'เน้นธรรมาภิบาล เพิ่มความโปร่งใส',
    effect: { publicOpinionModifier: 3, upkeepCost: 160000 }
},
'interior_09': {
    id: 'interior_09',
    name: 'พล.อ.สุรยุทธ์ จุลานนท์',
    ministry: 'interior',
    description: 'นายทหารชั้นผู้ใหญ่ เพิ่มความมั่นคงภายในอย่างมาก',
    effect: { publicOpinionModifier: 5, upkeepCost: 300000 }
},
'interior_10': {
    id: 'interior_10',
    name: 'นายวันมูหะมัดนอร์ มะทา',
    ministry: 'interior',
    description: 'แก้ปัญหาชายแดนใต้ เพิ่มความนิยมในพื้นที่',
    effect: { publicOpinionModifier: 4, upkeepCost: 240000 }
},
'interior_11': { id: 'interior_11', name: 'นายทรงศักดิ์ ทองศรี', ministry: 'interior', description: 'เน้นการพัฒนาแหล่งน้ำและโครงสร้างพื้นฐานในท้องถิ่น', effect: { badEventChanceModifier: -0.01, happinessModifier: 2, upkeepCost: 220000 } },
'interior_12': { id: 'interior_12', name: 'นายนิพนธ์ บุญญามณี', ministry: 'interior', description: 'ส่งเสริมการจัดการภัยพิบัติและการเตือนภัยในพื้นที่เสี่ยง', effect: { badEventChanceModifier: -0.03, upkeepCost: 200000 } },
'interior_13': { id: 'interior_13', name: 'นายสุทธิพงษ์ จุลเจริญ', ministry: 'interior', description: 'ผลักดันโครงการผ้าไทย และเศรษฐกิจหมุนเวียนในชุมชน', effect: { publicOpinionModifier: 3, eventChance_localEconomy: 0.02, upkeepCost: 190000 } },
'interior_14': { id: 'interior_14', name: 'นายฉัตรชัย พรหมเลิศ', ministry: 'interior', description: 'อดีตปลัดกระทรวง เน้นความต่อเนื่องและประสิทธิภาพของระบบราชการ', effect: { upkeepCostModifier: -0.05, policySuccessBonus: 0.03, upkeepCost: 160000 } },
'interior_15': { id: 'interior_15', name: 'นายประยูร รัตนเสนีย์', ministry: 'interior', description: 'ผู้ว่าฯ รุ่นเก่า เน้นการดูแลความสงบเรียบร้อยและความมั่นคงชายแดน', effect: { badEventChanceModifier: -0.02, upkeepCost: 180000 } },
'interior_16': { id: 'interior_16', name: 'นายวิบูลย์ สงวนพงศ์', ministry: 'interior', description: 'ส่งเสริมการปกครองส่วนท้องถิ่นให้มีบทบาทมากขึ้น', effect: { publicOpinionModifier: 2, upkeepCost: 170000 } },
'interior_17': { id: 'interior_17', name: 'นายสุพร อัตถาวงศ์', ministry: 'interior', description: 'ผู้ประสานงานมวลชนในพื้นที่อีสานใต้', effect: { publicOpinionModifier: 3, upkeepCost: 210000 } },
'interior_18': { id: 'interior_18', name: 'นายสยาม ศิริมงคล', ministry: 'interior', description: 'ผู้ว่าฯ รุ่นใหม่ เน้นการใช้เทคโนโลยีดิจิทัลในการบริการประชาชน', effect: { happinessModifier: 2, upkeepCost: 190000 } },
'interior_19': { id: 'interior_19', name: 'นายวิษณุ เครืองาม', ministry: 'interior', description: 'ผู้เชี่ยวชาญด้านกฎหมายมหาชนและการบริหารราชการ', effect: { policySuccessBonus: 0.08, upkeepCost: 230000 } },
'interior_20': { id: 'interior_20', name: 'นายวิเชียร ชวลิต', ministry: 'interior', description: 'เน้นการแก้ไขปัญหาสถานะบุคคลและสิทธิการเป็นพลเมือง', effect: { publicOpinionModifier: 2, badEventChanceModifier: -0.01, upkeepCost: 180000 } },
'interior_21': { id: 'interior_21', name: 'นายเสรี สุวรรณภานนท์', ministry: 'interior', description: 'จัดการปัญหาการเลือกตั้งท้องถิ่นที่ทุจริต', effect: { publicOpinionModifier: 4, upkeepCost: 200000 } },
'interior_22': { id: 'interior_22', name: 'นายสุเทพ เทือกสุบรรณ', ministry: 'interior', description: 'นักการเมืองภาคใต้ เน้นการแก้ปัญหาความขัดแย้งในพื้นที่', effect: { publicOpinionModifier: 3, happinessModifier: -1, upkeepCost: 250000 } },
'interior_23': { id: 'interior_23', name: 'นายบัญชา สุขแก้ว', ministry: 'interior', description: 'ส่งเสริมการจัดทำผังเมืองและควบคุมการใช้ประโยชน์ที่ดิน', effect: { businessCost_housing: 0.03, upkeepCost: 220000 } },
'interior_24': { id: 'interior_24', name: 'นายสมศักดิ์ เทพสุทิน', ministry: 'interior', description: 'ผู้กว้างขวางภาคเหนือตอนล่าง เน้นการพัฒนาเศรษฐกิจในภูมิภาค', effect: { eventChance_localEconomy: 0.03, upkeepCost: 260000 } },
'interior_25': { id: 'interior_25', name: 'นายสุรชัย เลี้ยงบุญเลิศชัย', ministry: 'interior', description: 'เน้นการออกกฎหมายและระเบียบที่ส่งเสริมการปกครองท้องถิ่น', effect: { policySuccessBonus: 0.04, upkeepCost: 170000 } },
'interior_26': { id: 'interior_26', name: 'นายวราเทพ รัตนากร', ministry: 'interior', description: 'ผู้ประสานงานระหว่างรัฐบาลกลางและองค์การบริหารส่วนท้องถิ่น', effect: { upkeepCostModifier: -0.03, upkeepCost: 160000 } },
'interior_27': { id: 'interior_27', name: 'นายสุรเชษฐ์ แบงอ', ministry: 'interior', description: 'เน้นการแก้ไขปัญหาไฟป่าและหมอกควันในภาคเหนือ', effect: { badEventChanceModifier: -0.02, happinessModifier: 1, upkeepCost: 200000 } },
'interior_28': { id: 'interior_28', name: 'นายอารีย์ วงศ์อารยะ', ministry: 'interior', description: 'จัดทำโครงการหมู่บ้านเศรษฐกิจพอเพียงทั่วประเทศ', effect: { publicOpinionModifier: 2, happinessModifier: 2, upkeepCost: 190000 } },
'interior_29': { id: 'interior_29', name: 'นายพงศ์โพยม วาศภูติ', ministry: 'interior', description: 'ผู้เชี่ยวชาญด้านงบประมาณท้องถิ่นและการคลัง', effect: { upkeepCostModifier: -0.04, upkeepCost: 150000 } },
'interior_30': { id: 'interior_30', name: 'นายโภคิน พลกุล', ministry: 'interior', description: 'เน้นการปฏิรูปกฎหมายที่เกี่ยวข้องกับอำนาจท้องถิ่น', effect: { policySuccessBonus: 0.05, upkeepCost: 180000 } },
'interior_31': { id: 'interior_31', name: 'นายสมพงษ์ อมรวิวัฒน์', ministry: 'interior', description: 'ผู้กว้างขวางภาคเหนือ เน้นการลดความเหลื่อมล้ำระดับท้องถิ่น', effect: { publicOpinionModifier: 3, upkeepCost: 220000 } },
'interior_32': { id: 'interior_32', name: 'นายอนุรักษ์ จุรีมาศ', ministry: 'interior', description: 'ส่งเสริมการท่องเที่ยวเชิงวัฒนธรรมและประเพณีท้องถิ่น', effect: { eventChance_tourist: 0.03, upkeepCost: 200000 } },
'interior_33': { id: 'interior_33', name: 'นายสมบัติ ตรีสิทธิชัย', ministry: 'interior', description: 'กำกับดูแลการใช้จ่ายงบประมาณของ อปท. อย่างเข้มงวด', effect: { upkeepCostModifier: -0.06, upkeepCost: 170000 } },
'interior_34': { id: 'interior_34', name: 'นายสุริยะ จึงรุ่งเรืองกิจ (คนเก่า)', ministry: 'interior', description: 'เน้นการสร้างถนนและสาธารณูปโภคพื้นฐานขนาดใหญ่ในท้องถิ่น', effect: { gdpGrowthModifier: 0.00001, upkeepCost: 260000 } },
'interior_35': { id: 'interior_35', name: 'นางสาวพวงเพ็ชร ชุนละเอียด', ministry: 'interior', description: 'ผลักดันศูนย์ดำรงธรรมให้เป็นกลไกหลักในการแก้ปัญหาประชาชน', effect: { happinessModifier: 3, upkeepCost: 180000 } },
'interior_36': { id: 'interior_36', name: 'นายไตรรงค์ สุวรรณคีรี', ministry: 'interior', description: 'นักเศรษฐศาสตร์ เน้นการสร้างรายได้และอาชีพในชนบท', effect: { eventChance_localEconomy: 0.04, upkeepCost: 190000 } },
'interior_37': { id: 'interior_37', name: 'นายพีระพันธุ์ สาลีรัฐวิภาค', ministry: 'interior', description: 'เน้นการปฏิรูปกฎหมายและระเบียบที่ล้าสมัยของมหาดไทย', effect: { policySuccessBonus: 0.07, publicOpinionModifier: 1, upkeepCost: 210000 } },
'interior_38': { id: 'interior_38', name: 'นายสนธยา คุณปลื้ม', ministry: 'interior', description: 'ผู้กว้างขวางภาคตะวันออก เน้นการพัฒนาเมืองอุตสาหกรรม', effect: { gdpGrowthModifier: 0.000015, publicOpinionModifier: -1, upkeepCost: 250000 } },
'interior_39': { id: 'interior_39', name: 'นายยงยุทธ วิชัยดิษฐ์', ministry: 'interior', description: 'เน้นการจัดทำฐานข้อมูลประชากรและทะเบียนราษฎร์ให้เป็นระบบ', effect: { upkeepCostModifier: -0.02, upkeepCost: 160000 } },
'interior_40': { id: 'interior_40', name: 'นายวิโรจน์ แสงสว่าง', ministry: 'interior', description: 'ส่งเสริมการมีส่วนร่วมของประชาชนในการตรวจสอบโครงการท้องถิ่น', effect: { publicOpinionModifier: 4, upkeepCost: 180000 } },
'interior_41': { id: 'interior_41', name: 'นายสมชาย วงศ์สวัสดิ์', ministry: 'interior', description: 'ผู้เชี่ยวชาญด้านกฎหมายและคดีความปกครอง', effect: { policySuccessBonus: 0.05, upkeepCost: 170000 } },
'interior_42': { id: 'interior_42', name: 'นายสุชาติ ตันเจริญ', ministry: 'interior', description: 'ผู้กว้างขวางภาคกลาง เน้นการประสานงานกับนักการเมืองท้องถิ่น', effect: { policySuccessBonus: 0.04, upkeepCost: 230000 } },
'interior_43': { id: 'interior_43', name: 'นายชูวิทย์ กมลวิศิษฎ์', ministry: 'interior', description: 'ปราบปรามแหล่งอบายมุขและผู้มีอิทธิพลในพื้นที่สีเทา', effect: { badEventChanceModifier: -0.05, publicOpinionModifier: 5, upkeepCost: 260000 } },
'interior_44': { id: 'interior_44', name: 'นายภิรมย์ นิลทยา', ministry: 'interior', description: 'เน้นการฝึกอบรมบุคลากรท้องถิ่นด้านการบริหารจัดการสมัยใหม่', effect: { upkeepCostModifier: -0.03, upkeepCost: 150000 } },
'interior_45': { id: 'interior_45', name: 'นายมงคลกิตติ์ สุขสินธารานนท์', ministry: 'interior', description: 'ผู้ผลักดันการจัดทำเขตเศรษฐกิจพิเศษตามชายแดน', effect: { gdpGrowthModifier: 0.000008, happinessModifier: -1, upkeepCost: 220000 } },
'interior_46': { id: 'interior_46', name: 'นายวิลาศ จันทรพิทักษ์', ministry: 'interior', description: 'เปิดโปงการทุจริตในโครงการจัดซื้อจัดจ้างของ อปท.', effect: { badEventChanceModifier: -0.03, publicOpinionModifier: 4, upkeepCost: 190000 } },
'interior_47': { id: 'interior_47', name: 'นายอุดมเดช รัตนเสถียร', ministry: 'interior', description: 'ส่งเสริมบทบาทกำนันผู้ใหญ่บ้านในการเป็นกลไกหลักของรัฐ', effect: { publicOpinionModifier: 2, upkeepCost: 180000 } },
'interior_48': { id: 'interior_48', name: 'นายสุรพงษ์ โตวิจักษณ์ชัยกุล', ministry: 'interior', description: 'เน้นการทูตชายแดนและแก้ไขปัญหาบุคคลไร้สัญชาติ', effect: { badEventChanceModifier: -0.01, eventChance_diplomacy: 0.02, upkeepCost: 200000 } },
'interior_49': { id: 'interior_49', name: 'นายอภิรักษ์ โกษะโยธิน', ministry: 'interior', description: 'เน้นการพัฒนาเมืองให้ทันสมัยและเป็นมิตรกับสิ่งแวดล้อม', effect: { happinessModifier: 3, upkeepCost: 230000 } },
'interior_50': { id: 'interior_50', name: 'นายศุภชัย โพธิ์สุ', ministry: 'interior', description: 'ผู้กว้างขวางภาคอีสาน เน้นการจัดสรรงบประมาณสู่ชนบท', effect: { eventChance_localEconomy: 0.03, upkeepCost: 240000 } },
'interior_51': { id: 'interior_51', name: 'นายวิรัช รัตนเศรษฐ', ministry: 'interior', description: 'ผู้ประสานงานในสภาท้องถิ่นและรัฐสภา', effect: { policySuccessBonus: 0.05, upkeepCost: 220000 } },
'interior_52': { id: 'interior_52', name: 'นายชลน่าน ศรีแก้ว', ministry: 'interior', description: 'เน้นการดูแลสุขภาพของประชาชนในระดับท้องถิ่น', effect: { happinessModifier: 4, upkeepCost: 210000 } },
'interior_53': { id: 'interior_53', name: 'นายวราวุธ ชูธรรมธัช', ministry: 'interior', description: 'ส่งเสริมการใช้พลังงานทางเลือกและอนุรักษ์ในท้องถิ่น', effect: { publicOpinionModifier: 2, upkeepCost: 180000 } },
'interior_54': { id: 'interior_54', name: 'นายปรีชา เร่งสมบูรณ์สุข', ministry: 'interior', description: 'เน้นการพัฒนาโครงสร้างพื้นฐานในพื้นที่ชนบทห่างไกล', effect: { gdpGrowthModifier: 0.000007, upkeepCost: 250000 } },
'interior_55': { id: 'interior_55', name: 'นายอธิรัฐ รัตนเศรษฐ', ministry: 'interior', description: 'ผู้เชี่ยวชาญด้านการจัดการจราจรและขนส่งในเมืองใหญ่', effect: { happinessModifier: 1, upkeepCost: 200000 } },
'interior_56': { id: 'interior_56', name: 'นายชาญชัย อิสระเสนารักษ์', ministry: 'interior', description: 'ตรวจสอบการใช้จ่ายและโครงการพัฒนาของรัฐวิสาหกิจภายใต้การดูแล', effect: { upkeepCostModifier: -0.05, upkeepCost: 190000 } },
'interior_57': { id: 'interior_57', name: 'นายวิรัตน์ กัลยาศิริ', ministry: 'interior', description: 'เน้นการให้ความรู้ด้านกฎหมายแก่ประชาชนในท้องถิ่น', effect: { publicOpinionModifier: 1, upkeepCost: 160000 } },
'interior_58': { id: 'interior_58', name: 'นายธนา ชีรวินิจ', ministry: 'interior', description: 'ส่งเสริมการท่องเที่ยวเชิงกีฬาและสุขภาพในท้องถิ่น', effect: { eventChance_tourist: 0.02, upkeepCost: 180000 } },
'interior_59': { id: 'interior_59', name: 'นายอนุสิษฐ คุณากร', ministry: 'interior', description: 'เน้นการบริหารจัดการชายแดนเพื่อความมั่นคงและเศรษฐกิจ', effect: { badEventChanceModifier: -0.01, gdpGrowthModifier: 0.000005, upkeepCost: 230000 } },
'interior_60': { id: 'interior_60', name: 'นายไพโรจน์ โชติชัย', ministry: 'interior', description: 'ผลักดันการสร้างพิพิธภัณฑ์และหอจดหมายเหตุท้องถิ่น', effect: { happinessModifier: 2, upkeepCost: 170000 } },
'interior_61': { id: 'interior_61', name: 'นายปกรณ์ มหรรณพ', ministry: 'interior', description: 'ผู้เชี่ยวชาญด้านการจัดทำประชามติและกระบวนการประชาธิปไตยท้องถิ่น', effect: { publicOpinionModifier: 3, upkeepCost: 190000 } },
'interior_62': { id: 'interior_62', name: 'นายกฤษฎา บุญราช', ministry: 'interior', description: 'อดีตปลัดกระทรวง เน้นการทำงานแบบบูรณาการในพื้นที่', effect: { policySuccessBonus: 0.03, upkeepCost: 180000 } },
'interior_63': { id: 'interior_63', name: 'นายศุภชัย ใจสมุทร', ministry: 'interior', description: 'สนับสนุนการใช้ภูมิปัญญาท้องถิ่นในการพัฒนาชุมชน', effect: { eventChance_localEconomy: 0.01, upkeepCost: 160000 } },
'interior_64': { id: 'interior_64', name: 'นายศิริโชค โสภา', ministry: 'interior', description: 'เปิดโปงการใช้จ่ายงบประมาณที่ไม่โปร่งใสของ อปท. บางแห่ง', effect: { publicOpinionModifier: 4, upkeepCost: 200000 } },
'interior_65': { id: 'interior_65', name: 'นายพงษ์เทพ เทพกาญจนา', ministry: 'interior', description: 'ผู้เชี่ยวชาญด้านกฎหมายรัฐธรรมนูญและการปกครอง', effect: { policySuccessBonus: 0.06, upkeepCost: 220000 } },
'interior_66': { id: 'interior_66', name: 'นายอุตตม สาวนายน (คนเก่า)', ministry: 'interior', description: 'เน้นการใช้เทคโนโลยีเพื่อเชื่อมโยงข้อมูลท้องถิ่นกับรัฐบาลกลาง', effect: { upkeepCostModifier: -0.02, upkeepCost: 190000 } },
'interior_67': { id: 'interior_67', name: 'นายสมบัติ บุญงามอนงค์', ministry: 'interior', description: 'นักกิจกรรมสังคม เน้นการเรียกร้องสิทธิและการมีส่วนร่วมของเยาวชนในท้องถิ่น', effect: { publicOpinionModifier: 5, happinessModifier: -1, upkeepCost: 230000 } },
'interior_68': { id: 'interior_68', name: 'นางสาวกานต์กนิษฐ์ แห้วสันตติ', ministry: 'interior', description: 'ส่งเสริมโครงการพัฒนาศักยภาพผู้หญิงในชุมชนท้องถิ่น', effect: { happinessModifier: 3, upkeepCost: 180000 } },
'interior_69': { id: 'interior_69', name: 'นายยุทธศักดิ์ สุภสร', ministry: 'interior', description: 'เชื่อมโยงการพัฒนาท้องถิ่นกับการท่องเที่ยวแห่งประเทศไทย', effect: { eventChance_tourist: 0.04, upkeepCost: 250000 } },
'interior_70': { id: 'interior_70', name: 'นายบุญเลิศ บูรณุปกรณ์', ministry: 'interior', description: 'เจ้าพ่อการเมืองท้องถิ่นภาคเหนือ เน้นการบริหารแบบรวมศูนย์อำนาจ', effect: { policySuccessBonus: 0.03, publicOpinionModifier: -2, upkeepCost: 270000 } },

// 14. กระทรวงยุติธรรม (justice)
'justice_01': {
    id: 'justice_01',
    name: 'นายสมศักดิ์ เทพสุทิน',
    ministry: 'justice',
    description: 'เน้นการบำบัดฟื้นฟูผู้ต้องขัง เพิ่ม Public Opinion',
    effect: { publicOpinionModifier: 5, upkeepCost: 280000 }
},
'justice_02': {
    id: 'justice_02',
    name: 'พล.ต.อ.ประชา พรหมนอก',
    ministry: 'justice',
    description: 'อดีต ผบ.ตร. เน้นการประสานงานกับตำรวจ',
    effect: { policySuccessBonus: 0.04, upkeepCost: 240000 }
},
'justice_03': {
    id: 'justice_03',
    name: 'นายชัยเกษม นิติสิริ',
    ministry: 'justice',
    description: 'อดีตอัยการสูงสุด เชี่ยวชาญกฎหมายอาญา',
    effect: { badEventChanceModifier: -0.03, upkeepCost: 200000 }
},
'justice_04': {
    id: 'justice_04',
    name: 'พล.อ.ไพบูลย์ คุ้มฉายา',
    ministry: 'justice',
    description: 'มือปราบทุจริต เพิ่มความโปร่งใส',
    effect: { publicOpinionModifier: 4, badEventChanceModifier: -0.02, upkeepCost: 260000 }
},
'justice_05': {
    id: 'justice_05',
    name: 'นายสุวพันธุ์ ตันยุวรรธนะ',
    ministry: 'justice',
    description: 'เน้นการสร้างความปรองดองผ่านกระบวนการยุติธรรม',
    effect: { happinessModifier: 2, upkeepCost: 220000 }
},
'justice_06': {
    id: 'justice_06',
    name: 'นายพีระพันธุ์ สาลีรัฐวิภาค',
    ministry: 'justice',
    description: 'นักปฏิรูปกฎหมาย เพิ่มโอกาสสำเร็จของนโยบาย',
    effect: { policySuccessBonus: 0.06, upkeepCost: 250000 }
},
'justice_07': {
    id: 'justice_07',
    name: 'พล.ต.อ.ชิดชัย วรรณสถิตย์',
    ministry: 'justice',
    description: 'เน้นความมั่นคงและคดีพิเศษ',
    effect: { badEventChanceModifier: -0.02, upkeepCost: 230000 }
},
'justice_08': {
    id: 'justice_08',
    name: 'นายโภคิน พลกุล',
    ministry: 'justice',
    description: 'เน้นการปฏิรูปกฎหมายปกครอง',
    effect: { policySuccessBonus: 0.04, upkeepCost: 190000 }
},
'justice_09': {
    id: 'justice_09',
    name: 'นายจตุพร พรหมพันธุ์',
    ministry: 'justice',
    description: 'เน้นคดีการเมือง เพิ่มความนิยมในหมู่ผู้สนับสนุน',
    effect: { publicOpinionModifier: 5, happinessModifier: -2, upkeepCost: 270000 }
},
'justice_10': {
    id: 'justice_10',
    name: 'นายไพบูลย์ นิติตะวัน',
    ministry: 'justice',
    description: 'เน้นการปฏิรูปกฎหมายศาสนา',
    effect: { publicOpinionModifier: 1, upkeepCost: 180000 }
},
'justice_11': { id: 'justice_11', name: 'นายวิษณุ เครืองาม', ministry: 'justice', description: 'ผู้เชี่ยวชาญด้านกฎหมายรัฐธรรมนูญและมหาชน', effect: { policySuccessBonus: 0.08, businessEfficiency_law_firm: 0.05, upkeepCost: 300000 } },
'justice_12': { id: 'justice_12', name: 'นายเรวัต อารีรอบ', ministry: 'justice', description: 'เน้นการคุ้มครองพยานและเหยื่อในคดีสำคัญ', effect: { badEventChanceModifier: -0.02, happinessModifier: 2, upkeepCost: 190000 } },
'justice_13': { id: 'justice_13', name: 'นายชาญเชาวน์ ไชยานุกิจ', ministry: 'justice', description: 'อดีตปลัดกระทรวงฯ เน้นการปฏิรูปงานราชทัณฑ์', effect: { upkeepCostModifier: -0.05, publicOpinionModifier: 1, upkeepCost: 170000 } },
'justice_14': { id: 'justice_14', name: 'นายวันมูหะมัดนอร์ มะทา', ministry: 'justice', description: 'เน้นการใช้กฎหมายเพื่อแก้ปัญหาในพื้นที่จังหวัดชายแดนใต้', effect: { publicOpinionModifier: 3, badEventChanceModifier: -0.01, upkeepCost: 250000 } },
'justice_15': { id: 'justice_15', name: 'นายธวัชชัย ไทยเขียว', ministry: 'justice', description: 'ส่งเสริมการให้ความรู้ด้านกฎหมายแก่เยาวชนและประชาชน', effect: { happinessModifier: 2, eventChance_education: 0.02, upkeepCost: 150000 } },
'justice_16': { id: 'justice_16', name: 'นายสุรพงษ์ โตวิจักษณ์ชัยกุล', ministry: 'justice', description: 'เน้นการดูแลด้านกฎหมายระหว่างประเทศและการส่งผู้ร้ายข้ามแดน', effect: { eventChance_diplomacy: 0.03, upkeepCost: 210000 } },
'justice_17': { id: 'justice_17', name: 'นายไชยา พรหมา', ministry: 'justice', description: 'ดูแลเรื่องการเงินและทรัพย์สินที่ยึดมาจากการค้ายาเสพติด/ทุจริต', effect: { upkeepCostModifier: -0.04, upkeepCost: 200000 } },
'justice_18': { id: 'justice_18', name: 'นายสมบัติ ธำรงธัญวงศ์', ministry: 'justice', description: 'นักวิชาการกฎหมาย เน้นการร่างกฎหมายใหม่ที่ทันสมัย', effect: { policySuccessBonus: 0.06, upkeepCost: 180000 } },
'justice_19': { id: 'justice_19', name: 'นายวิชัย อัศรัสกร', ministry: 'justice', description: 'ผู้เชี่ยวชาญด้านกฎหมายป้องกันและปราบปรามการฟอกเงิน (ปปง.)', effect: { badEventChanceModifier: -0.04, upkeepCost: 230000 } },
'justice_20': { id: 'justice_20', name: 'นายชาญชัย ลิขิตจิตถะ', ministry: 'justice', description: 'ผู้พิพากษาอาวุโส เน้นการลดภาระคดีในศาล', effect: { businessEfficiency_law_firm: 0.1, upkeepCost: 190000 } },
'justice_21': { id: 'justice_21', name: 'นายวันชัย สอนศิริ', ministry: 'justice', description: 'ผู้เชี่ยวชาญด้านกฎหมายรัฐธรรมนูญและวินัยข้าราชการ', effect: { policySuccessBonus: 0.05, upkeepCost: 170000 } },
'justice_22': { id: 'justice_22', name: 'นายธงทอง จันทรางศุ', ministry: 'justice', description: 'ผู้เชี่ยวชาญกฎหมายปกครอง เน้นการลดข้อพิพาทภาครัฐ', effect: { upkeepCostModifier: -0.02, upkeepCost: 160000 } },
'justice_23': { id: 'justice_23', name: 'นายสรรเสริญ พลเจียก', ministry: 'justice', description: 'ส่งเสริมการคุ้มครองทรัพย์สินทางปัญญาและปราบปรามการละเมิด', effect: { businessEfficiency_gamedev: 0.09, upkeepCost: 210000 } },
'justice_24': { id: 'justice_24', name: 'นายณัฐวุฒิ ใสยเกื้อ', ministry: 'justice', description: 'เน้นการเยียวยาผู้ได้รับผลกระทบจากความรุนแรงทางการเมือง', effect: { publicOpinionModifier: 5, happinessModifier: 1, upkeepCost: 250000 } },
'justice_25': { id: 'justice_25', name: 'นางสาวสุภา ปิยะจิตติ', ministry: 'justice', description: 'ดูแลการตรวจสอบบัญชีทรัพย์สินและหนี้สินของนักการเมือง', effect: { badEventChanceModifier: -0.03, upkeepCost: 180000 } },
'justice_26': { id: 'justice_26', name: 'นายสมยศ ดีมาก', ministry: 'justice', description: 'เน้นการบำบัดฟื้นฟูผู้ต้องขังเพื่อคืนคนดีสู่สังคม', effect: { happinessModifier: 3, upkeepCostModifier: 0.01, upkeepCost: 200000 } },
'justice_27': { id: 'justice_27', name: 'นายพงษ์ศักดิ์ รักตพงศ์ไพศาล', ministry: 'justice', description: 'เน้นการบังคับใช้กฎหมายเกี่ยวกับธุรกิจพลังงานและสิ่งแวดล้อม', effect: { businessCost_fuel: 0.02, upkeepCost: 220000 } },
'justice_28': { id: 'justice_28', name: 'นายสุรชัย เลี้ยงบุญเลิศชัย', ministry: 'justice', description: 'ผู้พิพากษา เน้นการปฏิรูประบบศาลยุติธรรม', effect: { publicOpinionModifier: 2, policySuccessBonus: 0.04, upkeepCost: 190000 } },
'justice_29': { id: 'justice_29', name: 'นายโสภณ ซารัมย์', ministry: 'justice', description: 'เน้นการไกล่เกลี่ยข้อพิพาทในคดีแพ่งและคดีเล็กน้อย', effect: { businessEfficiency_law_firm: -0.05, happinessModifier: 2, upkeepCost: 160000 } },
'justice_30': { id: 'justice_30', name: 'นายธาริต เพ็งดิษฐ์', ministry: 'justice', description: 'เน้นการสืบสวนคดีพิเศษของ DSI อย่างเข้มข้น', effect: { badEventChanceModifier: -0.03, publicOpinionModifier: -1, upkeepCost: 280000 } },
'justice_31': { id: 'justice_31', name: 'นายกิตติพงษ์ กิตยารักษ์', ministry: 'justice', description: 'ผู้เชี่ยวชาญด้านอาชญาวิทยาและกระบวนการยุติธรรมทางอาญา', effect: { policySuccessBonus: 0.07, upkeepCost: 180000 } },
'justice_32': { id: 'justice_32', name: 'นางเบญจา หลุยเจริญ', ministry: 'justice', description: 'เน้นการบังคับใช้กฎหมายภาษีและปราบปรามการเลี่ยงภาษี', effect: { upkeepCostModifier: -0.02, upkeepCost: 190000 } },
'justice_33': { id: 'justice_33', name: 'นายสุรชัย เลิศวิทย์', ministry: 'justice', description: 'ส่งเสริมการนำเทคโนโลยีดิจิทัลมาใช้ในงานยุติธรรม', effect: { businessEfficiency_law_firm: 0.08, upkeepCost: 210000 } },
'justice_34': { id: 'justice_34', name: 'นายถาวร เสนเนียม', ministry: 'justice', description: 'เน้นการปราบปรามยาเสพติดในพื้นที่ภาคใต้', effect: { badEventChanceModifier: -0.03, upkeepCost: 240000 } },
'justice_35': { id: 'justice_35', name: 'นายอัครเดช วรภมรินทร์', ministry: 'justice', description: 'เน้นการคุ้มครองสิทธิของผู้ต้องหาและจำเลย', effect: { publicOpinionModifier: 4, upkeepCost: 170000 } },
'justice_36': { id: 'justice_36', name: 'นายจุติ ไกรฤกษ์', ministry: 'justice', description: 'จัดการปัญหาที่ดินและทรัพยากรที่เกิดจากการยึดครองโดยมิชอบ', effect: { happinessModifier: 2, upkeepCost: 180000 } },
'justice_37': { id: 'justice_37', name: 'นายวิบูลย์ แสงพานิชย์', ministry: 'justice', 'description': 'เน้นการให้ความช่วยเหลือทางกฎหมายแก่คนยากจนและผู้ด้อยโอกาส', effect: { publicOpinionModifier: 3, upkeepCost: 200000 } },
'justice_38': { id: 'justice_38', name: 'นายวัชระ เพชรทอง', ministry: 'justice', description: 'เน้นการตรวจสอบการทุจริตในกระบวนการยุติธรรม', effect: { badEventChanceModifier: -0.05, publicOpinionModifier: 2, upkeepCost: 220000 } },
'justice_39': { id: 'justice_39', name: 'นางพรทิพย์ โรจนสุนันท์', ministry: 'justice', description: 'ผู้เชี่ยวชาญด้านนิติวิทยาศาสตร์และพิสูจน์หลักฐาน', effect: { policySuccessBonus: 0.04, upkeepCost: 210000 } },
'justice_40': { id: 'justice_40', name: 'นายวิรัช ชินวินิจกุล', ministry: 'justice', description: 'ผู้เชี่ยวชาญด้านกฎหมายอาญาและคดีความมั่นคง', effect: { badEventChanceModifier: -0.01, upkeepCost: 190000 } },
'justice_41': { id: 'justice_41', name: 'นายสรรเสริญ แก้วกำเนิด', ministry: 'justice', description: 'โฆษกกระทรวง เน้นการสร้างความเข้าใจแก่สาธารณะ', effect: { publicOpinionModifier: 2, upkeepCost: 150000 } },
'justice_42': { id: 'justice_42', name: 'นายพชร ยุติธรรมดำรง', ministry: 'justice', description: 'อดีตอัยการสูงสุด เน้นการปราบปรามอาชญากรรมข้ามชาติ', effect: { eventChance_diplomacy: 0.02, upkeepCost: 230000 } },
'justice_43': { id: 'justice_43', name: 'นายเฉลิมพล เพ็ญสูตร', ministry: 'justice', description: 'เน้นการจัดสรรงบประมาณเพื่อปฏิรูปเรือนจำและสถานพินิจ', effect: { upkeepCostModifier: 0.03, happinessModifier: 1, upkeepCost: 250000 } },
'justice_44': { id: 'justice_44', name: 'นายสุเทพ สุริยะ', ministry: 'justice', description: 'ส่งเสริมการใช้การแพทย์แผนไทยในการบำบัดผู้ติดยาเสพติด', effect: { happinessModifier: 2, upkeepCost: 170000 } },
'justice_45': { id: 'justice_45', name: 'นางสาวรสนา โตสิตระกูล', ministry: 'justice', description: 'นักเคลื่อนไหวสังคม เน้นการตรวจสอบสัญญาและโครงการขนาดใหญ่', effect: { publicOpinionModifier: 5, businessCost_all: 0.01, upkeepCost: 220000 } },
'justice_46': { id: 'justice_46', name: 'นายสมบัติ บุญงามอนงค์', ministry: 'justice', description: 'เน้นการผลักดันสิทธิเสรีภาพในการแสดงออกและการชุมนุม', effect: { publicOpinionModifier: 6, happinessModifier: -1, upkeepCost: 240000 } },
'justice_47': { id: 'justice_47', name: 'นายมานะ นิมิตรมงคล', ministry: 'justice', description: 'เลขาธิการองค์กรต่อต้านคอรัปชั่น เน้นการเฝ้าระวังการทุจริต', effect: { badEventChanceModifier: -0.06, upkeepCost: 200000 } },
'justice_48': { id: 'justice_48', name: 'นายดิเรก อิงคนินันท์', ministry: 'justice', description: 'อดีตประธานศาลฎีกา เน้นความโปร่งใสในกระบวนการศาล', effect: { publicOpinionModifier: 3, policySuccessBonus: 0.05, upkeepCost: 190000 } },
'justice_49': { id: 'justice_49', name: 'นายยุทธศักดิ์ สุภสร', ministry: 'justice', description: 'เน้นการบังคับใช้กฎหมายที่เกี่ยวข้องกับการท่องเที่ยวและบริการ', effect: { eventChance_tourist: -0.01, upkeepCost: 180000 } },
'justice_50': { id: 'justice_50', name: 'นายวสันต์ สร้อยพิสุทธิ์', ministry: 'justice', description: 'อดีตประธานศาลรัฐธรรมนูญ เน้นการตีความกฎหมายที่ซับซ้อน', effect: { policySuccessBonus: 0.04, upkeepCost: 170000 } },
'justice_51': { id: 'justice_51', name: 'นายปกรณ์ มหรรณพ', ministry: 'justice', description: 'ผู้เชี่ยวชาญด้านสิทธิมนุษยชนและการเลือกตั้ง', effect: { publicOpinionModifier: 2, upkeepCost: 160000 } },
'justice_52': { id: 'justice_52', name: 'นายวัชรพล ประสารราชกิจ', ministry: 'justice', description: 'เน้นการตรวจสอบการใช้อำนาจของเจ้าหน้าที่รัฐ', effect: { badEventChanceModifier: -0.02, upkeepCost: 210000 } },
'justice_53': { id: 'justice_53', name: 'นายวิรัช รัตนเศรษฐ', ministry: 'justice', description: 'เน้นการผลักดันกฎหมายจัดตั้งศาลพิเศษสำหรับคดีสำคัญ', effect: { policySuccessBonus: 0.03, publicOpinionModifier: -1, upkeepCost: 250000 } },
'justice_54': { id: 'justice_54', name: 'นางสาวพะเยาว์ อัคฮาด', ministry: 'justice', description: 'นักเคลื่อนไหว เน้นการเรียกร้องความยุติธรรมให้ผู้เสียชีวิตจากการชุมนุม', effect: { publicOpinionModifier: 5, upkeepCost: 230000 } },
'justice_55': { id: 'justice_55', name: 'นายสุรพงษ์ กองจันทึก', ministry: 'justice', description: 'ผู้เชี่ยวชาญด้านสิทธิชนเผ่าและคนไร้สัญชาติ', effect: { happinessModifier: 2, upkeepCost: 190000 } },
'justice_56': { id: 'justice_56', name: 'นายสุนทร ทิมวัน', ministry: 'justice', description: 'เน้นการใช้เทคโนโลยีในการสืบสวนคดีอาชญากรรมทางเทคโนโลยี', effect: { businessEfficiency_gamedev: 0.07, upkeepCost: 220000 } },
'justice_57': { id: 'justice_57', name: 'นายสุริยะ จึงรุ่งเรืองกิจ ', ministry: 'justice', description: 'เน้นการใช้กฎหมายเพื่อควบคุมบริษัทขนาดใหญ่และลดการผูกขาด', effect: { businessCost_all: 0.02, publicOpinionModifier: 1, upkeepCost: 260000 } },
'justice_58': { id: 'justice_58', name: 'นายไพศาล พืชมงคล', ministry: 'justice', description: 'นักกฎหมายอาวุโส เน้นการตีความกฎหมายอย่างเคร่งครัด', effect: { policySuccessBonus: 0.02, upkeepCost: 180000 } },
'justice_59': { id: 'justice_59', name: 'นายชูวิทย์ กมลวิศิษฎ์', ministry: 'justice', description: 'เปิดโปงขบวนการทุจริตและอาชญากรรมขนาดใหญ่', effect: { badEventChanceModifier: -0.07, publicOpinionModifier: 6, upkeepCost: 280000 } },
'justice_60': { id: 'justice_60', name: 'นายอานันท์ ปันยารชุน', ministry: 'justice', description: 'ผู้ทรงคุณวุฒิ เน้นการวางรากฐานการบริหารงานยุติธรรมที่เป็นกลาง', effect: { publicOpinionModifier: 4, policySuccessBonus: 0.07, upkeepCost: 250000 } },
'justice_61': { id: 'justice_61', name: 'นายประดิษฐ์ ภัทรประสิทธิ์', ministry: 'justice', description: 'เน้นการใช้กฎหมายเพื่อส่งเสริมการลงทุนและธุรกิจ', effect: { gdpGrowthModifier: 0.00001, businessEfficiency_law_firm: -0.05, upkeepCost: 170000 } },
'justice_62': { id: 'justice_62', name: 'นางสาวกัญจนา ศิลปอาชา', ministry: 'justice', description: 'เน้นการคุ้มครองสัตว์และสิ่งแวดล้อมภายใต้กรอบกฎหมาย', effect: { happinessModifier: 2, upkeepCost: 190000 } },
'justice_63': { id: 'justice_63', name: 'นายอุตตม สาวนายน', ministry: 'justice', description: 'เน้นกฎหมายที่เกี่ยวข้องกับเศรษฐกิจและเทคโนโลยีทางการเงิน', effect: { businessEfficiency_all: 0.02, upkeepCost: 210000 } },
'justice_64': { id: 'justice_64', name: 'นายอภิชาติ โตดิลกเวชช์', ministry: 'justice', description: 'เน้นการปฏิรูปที่ดินและปัญหาการบุกรุกป่าตามกฎหมาย', effect: { badEventChanceModifier: -0.01, upkeepCost: 200000 } },
'justice_65': { id: 'justice_65', name: 'นายสุวพันธุ์ ตันยุวรรธนะ ', ministry: 'justice', description: 'เน้นการปราบปรามการทุจริตที่เกี่ยวข้องกับความมั่นคงของรัฐ', effect: { badEventChanceModifier: -0.04, upkeepCost: 240000 } },
'justice_66': { id: 'justice_66', name: 'นายธวัชชัย รัตนกุล', ministry: 'justice', description: 'เน้นการปรับปรุงกฎหมายที่เกี่ยวข้องกับอาวุธปืนและสิ่งผิดกฎหมาย', effect: { badEventChanceModifier: -0.03, upkeepCost: 220000 } },
'justice_67': { id: 'justice_67', name: 'นายอนุรักษ์ นิยมเวช', ministry: 'justice', description: 'ส่งเสริมการใช้กลไกการไกล่เกลี่ยแบบใหม่ในการยุติข้อพิพาท', effect: { businessEfficiency_law_firm: -0.03, happinessModifier: 1, upkeepCost: 180000 } },
'justice_68': { id: 'justice_68', name: 'นายสุนัย จุลพงศธร', ministry: 'justice', description: 'เน้นการตรวจสอบการใช้อำนาจตามกฎหมายพิเศษและกฎอัยการศึก', effect: { publicOpinionModifier: 4, upkeepCost: 230000 } },
'justice_69': { id: 'justice_69', name: 'นายบรรหาร ศิลปอาชา ', ministry: 'justice', description: 'เน้นการดูแลด้านกฎหมายที่เกี่ยวข้องกับโครงการพัฒนาขนาดใหญ่ของท้องถิ่น', effect: { policySuccessBonus: 0.02, upkeepCost: 250000 } },
'justice_70': { id: 'justice_70', name: 'นายสมบัติ พรมมา', ministry: 'justice', description: 'เน้นการสร้างหลักสูตรกฎหมายและยุติธรรมสำหรับเจ้าหน้าที่ อปท.', effect: { upkeepCostModifier: -0.01, eventChance_education: 0.01, upkeepCost: 170000 } },

// 15. กระทรวงแรงงาน (labour)
'labour_01': { id: 'labour_01', name: 'นายพิพัฒน์ รัชกิจประการ', ministry: 'labour', description: 'ขึ้นค่าแรงขั้นต่ำ เพิ่มความสุข แต่เพิ่มต้นทุนธุรกิจ', effect: { happinessModifier: 4, businessCost_factory: 0.05, businessCost_retail: 0.05, upkeepCost: 280000 } },
'labour_02': { id: 'labour_02', name: 'นายสุชาติ ชมกลิ่น', ministry: 'labour', description: 'ดูแลแรงงานนอกระบบ เพิ่มความนิยม', effect: { publicOpinionModifier: 4, upkeepCost: 250000 } },
'labour_03': { id: 'labour_03', name: 'ม.ร.ว.จัตุมงคล โสณกุล', ministry: 'labour', description: 'พัฒนาฝีมือแรงงาน เพิ่มประสิทธิภาพภาคอุตสาหกรรม', effect: { businessEfficiency_factory: 0.1, upkeepCost: 220000 } },
'labour_04': { id: 'labour_04', name: 'พล.อ.ศิริชัย ดิษฐกุล', ministry: 'labour', description: 'จัดระเบียบแรงงานต่างด้าว', effect: { gdpGrowthModifier: 0.00001, upkeepCost: 200000 } },
'labour_05': { id: 'labour_05', name: 'ร.ต.อ.เฉลิม อยู่บำรุง', ministry: 'labour', description: 'ดูแลสวัสดิภาพแรงงาน เพิ่มความสุข', effect: { happinessModifier: 3, upkeepCost: 190000 } },
'labour_06': { id: 'labour_06', name: 'นายเผดิมชัย สะสมทรัพย์', ministry: 'labour', description: 'เพิ่มสิทธิประโยชน์ประกันสังคม', effect: { publicOpinionModifier: 3, upkeepCostModifier: 0.01, upkeepCost: 210000 } },
'labour_07': { id: 'labour_07', name: 'นายไพฑูรย์ แก้วทอง', ministry: 'labour', description: 'เจรจาส่งออกแรงงาน สร้างรายได้เข้าประเทศ', effect: { gdpGrowthModifier: 0.000012, upkeepCost: 180000 } },
'labour_08': { id: 'labour_08', name: 'นายสุรศักดิ์ เทียนทอง', ministry: 'labour', description: 'เน้นความปลอดภัยในโรงงาน ลดอุบัติเหตุ', effect: { badEventChanceModifier: -0.03, upkeepCost: 170000 } },
'labour_09': { id: 'labour_09', name: 'นางอุไรวรรณ เทียนทอง', ministry: 'labour', description: 'ส่งเสริมความเท่าเทียมในที่ทำงาน', effect: { happinessModifier: 2, upkeepCost: 160000 } },
'labour_10': { id: 'labour_10', name: 'นายสมพงษ์ อมรวิวัฒน์', ministry: 'labour', description: 'นักการเมืองอาวุโส ประสานงานสหภาพแรงงาน', effect: { publicOpinionModifier: 2, upkeepCost: 230000 } },
'labour_11': { id: 'labour_11', name: 'นายบุญชอบ สุทธมนัสวงษ์', ministry: 'labour', description: 'เน้นการจัดเก็บข้อมูลแรงงานให้เป็นระบบดิจิทัล', effect: { upkeepCostModifier: -0.03, upkeepCost: 150000 } },
'labour_12': { id: 'labour_12', name: 'นายอารักษ์ พรหมณี', ministry: 'labour', description: 'พัฒนาระบบสิทธิประโยชน์และสวัสดิการของแรงงาน', effect: { happinessModifier: 3, upkeepCostModifier: 0.02, upkeepCost: 240000 } },
'labour_13': { id: 'labour_13', name: 'นายธนิต โสรัตน์', ministry: 'labour', description: 'ส่งเสริมการจ้างงานผู้สูงอายุและผู้พิการ', effect: { publicOpinionModifier: 2, upkeepCost: 180000 } },
'labour_14': { id: 'labour_14', name: 'นายสมบัติ บุญงามอนงค์', ministry: 'labour', description: 'เรียกร้องสิทธิแรงงานนอกระบบและลูกจ้างชั่วคราว', effect: { publicOpinionModifier: 5, businessCost_retail: 0.02, upkeepCost: 260000 } },
'labour_15': { id: 'labour_15', name: 'นายอภิชาติ สุขจิรวัฒน์', ministry: 'labour', description: 'จัดการปัญหาการค้ามนุษย์และแรงงานบังคับ', effect: { badEventChanceModifier: -0.04, eventChance_tradeDeal: 0.03, upkeepCost: 250000 } },
'labour_16': { id: 'labour_16', name: 'นายสุเทพ เทือกสุบรรณ', ministry: 'labour', description: 'ผู้ประสานงานระหว่างกลุ่มธุรกิจขนาดใหญ่กับแรงงาน', effect: { policySuccessBonus: 0.03, publicOpinionModifier: -1, upkeepCost: 220000 } },
'labour_17': { id: 'labour_17', name: 'นายกรณ์ จาติกวณิช', ministry: 'labour', description: 'ส่งเสริมการลงทุนในการฝึกอบรมทักษะดิจิทัลให้แรงงาน', effect: { businessEfficiency_all: 0.02, gdpGrowthModifier: 0.000015, upkeepCost: 230000 } },
'labour_18': { id: 'labour_18', name: 'นายชัชชาติ สิทธิพันธุ์', ministry: 'labour', description: 'เน้นการปรับปรุงสภาพแวดล้อมและที่พักอาศัยของแรงงานในเมือง', effect: { happinessModifier: 4, upkeepCost: 270000 } },
'labour_19': { id: 'labour_19', name: 'นางลดาวัลลิ์ วงศ์ศรีวงศ์', ministry: 'labour', description: 'ส่งเสริมสิทธิลาคลอดและสวัสดิการสำหรับแรงงานหญิง', effect: { happinessModifier: 3, businessCost_all: 0.01, upkeepCost: 210000 } },
'labour_20': { id: 'labour_20', name: 'นายมงคลกิตติ์ สุขสินธารานนท์', ministry: 'labour', description: 'เน้นการตรวจสอบการทำงานล่วงเวลาและการเอาเปรียบแรงงาน', effect: { publicOpinionModifier: 3, businessCost_factory: 0.03, upkeepCost: 240000 } },
'labour_21': { id: 'labour_21', name: 'นายวีระ โรจน์พจนรัตน์', ministry: 'labour', description: 'ส่งเสริมการจ้างงานในอุตสาหกรรมสร้างสรรค์และวัฒนธรรม', effect: { gdpGrowthModifier: 0.000008, eventChance_tourist: 0.01, upkeepCost: 190000 } },
'labour_22': { id: 'labour_22', name: 'นายสุรชัย เลี้ยงบุญเลิศชัย', ministry: 'labour', description: 'พัฒนากฎหมายแรงงานให้ครอบคลุมอาชีพใหม่ๆ และฟรีแลนซ์', effect: { policySuccessBonus: 0.04, upkeepCost: 180000 } },
'labour_23': { id: 'labour_23', name: 'นายพีระพันธุ์ สาลีรัฐวิภาค', ministry: 'labour', description: 'จัดการปัญหาการจ่ายค่าจ้างล่าช้าและการเลิกจ้างที่ไม่เป็นธรรม', effect: { publicOpinionModifier: 4, upkeepCost: 220000 } },
'labour_24': { id: 'labour_24', name: 'นายอุตตม สาวนายน', ministry: 'labour', description: 'เชื่อมโยงการพัฒนาแรงงานเข้ากับนโยบายเขตเศรษฐกิจพิเศษ (EEC)', effect: { businessEfficiency_factory: 0.05, gdpGrowthModifier: 0.00001, upkeepCost: 250000 } },
'labour_25': { id: 'labour_25', name: 'นายกอบศักดิ์ ภูตระกูล', ministry: 'labour', description: 'เน้นการจัดทำฐานข้อมูลความต้องการแรงงานของภาคอุตสาหกรรม', effect: { policySuccessBonus: 0.02, upkeepCost: 160000 } },
'labour_26': { id: 'labour_26', name: 'นายโภคิน พลกุล', ministry: 'labour', description: 'นักกฎหมาย เน้นการแก้ไขข้อพิพาทด้านแรงงานอย่างรวดเร็ว', effect: { happinessModifier: 2, businessCost_all: -0.01, upkeepCost: 170000 } },
'labour_27': { id: 'labour_27', name: 'นายสมศักดิ์ เทพสุทิน', ministry: 'labour', description: 'ผู้กว้างขวาง เน้นการสร้างงานในพื้นที่ภาคเหนือตอนล่าง', effect: { eventChance_localEconomy: 0.03, upkeepCost: 260000 } },
'labour_28': { id: 'labour_28', name: 'นายจตุพร พรหมพันธุ์', ministry: 'labour', description: 'นักปราศรัย เน้นการสร้างความตระหนักด้านสิทธิและค่าจ้างที่เป็นธรรม', effect: { publicOpinionModifier: 5, upkeepCost: 280000 } },
'labour_29': { id: 'labour_29', name: 'นายสุวพันธุ์ ตันยุวรรธนะ', ministry: 'labour', description: 'ประสานงานกับหน่วยงานความมั่นคงในการดูแลแรงงานต่างด้าว', effect: { badEventChanceModifier: -0.02, upkeepCost: 210000 } },
'labour_30': { id: 'labour_30', name: 'นายสมคิด จาตุศรีพิทักษ์', ministry: 'labour', description: 'วางยุทธศาสตร์การพัฒนาทรัพยากรมนุษย์ระดับชาติ', effect: { businessEfficiency_all: 0.03, upkeepCost: 250000 } },
'labour_31': { id: 'labour_31', name: 'นายสุรชัย ชัยวัฒน์', ministry: 'labour', description: 'เน้นการพัฒนาฝีมือแรงงานด้านเทคโนโลยีขั้นสูง', effect: { businessEfficiency_gamedev: 0.08, upkeepCost: 230000 } },
'labour_32': { id: 'labour_32', name: 'นายอนุรักษ์ นิยมเวช', ministry: 'labour', description: 'ส่งเสริมการใช้กลไกไตรภาคี (นายจ้าง-ลูกจ้าง-รัฐ) ในการเจรจา', effect: { publicOpinionModifier: 3, upkeepCost: 190000 } },
'labour_33': { id: 'labour_33', name: 'นายไพศาล พืชมงคล', ministry: 'labour', description: 'นักกฎหมาย เน้นการตรวจสอบสัญญาจ้างที่ไม่เป็นธรรม', effect: { badEventChanceModifier: -0.01, happinessModifier: 1, upkeepCost: 180000 } },
'labour_34': { id: 'labour_34', name: 'นายอภิสิทธิ์ เวชชาชีวะ', ministry: 'labour', description: 'ผู้ผลักดันโครงการประกันการว่างงานและการฝึกอาชีพ', effect: { publicOpinionModifier: 4, upkeepCostModifier: 0.03, upkeepCost: 260000 } },
'labour_35': { id: 'labour_35', name: 'นายบรรหาร ศิลปอาชา', ministry: 'labour', description: 'ผู้กว้างขวาง เน้นการสร้างงานในพื้นที่ภาคกลางและตะวันตก', effect: { gdpGrowthModifier: 0.00001, upkeepCost: 240000 } },
'labour_36': { id: 'labour_36', name: 'นายสุรินทร์ พิศสุวรรณ', ministry: 'labour', description: 'เน้นการพัฒนาแรงงานให้เป็นที่ยอมรับในตลาดโลก', effect: { eventChance_diplomacy: 0.02, gdpGrowthModifier: 0.00001, upkeepCost: 220000 } },
'labour_37': { id: 'labour_37', name: 'นายจาตุรนต์ ฉายแสง', ministry: 'labour', description: 'นักการเมืองภาคตะวันออก เน้นสวัสดิการแรงงานในอุตสาหกรรม', effect: { happinessModifier: 2, upkeepCost: 200000 } },
'labour_38': { id: 'labour_38', name: 'นายปรีดี ดาวฉาย', ministry: 'labour', description: 'เน้นการสร้างเสถียรภาพทางการเงินของกองทุนประกันสังคม', effect: { upkeepCostModifier: -0.04, upkeepCost: 180000 } },
'labour_39': { id: 'labour_39', name: 'นางสาวกัญจนา ศิลปอาชา', ministry: 'labour', description: 'ส่งเสริมการทำงานในภาคเกษตรที่ใช้แรงงานอย่างเหมาะสม', effect: { businessCost_agriculture: -0.02, publicOpinionModifier: 1, upkeepCost: 190000 } },
'labour_40': { id: 'labour_40', name: 'นายวิรัช รัตนเศรษฐ', ministry: 'labour', description: 'ผู้ประสานงานระหว่างรัฐสภากับกลุ่มสหภาพแรงงาน', effect: { policySuccessBonus: 0.05, upkeepCost: 230000 } },
'labour_41': { id: 'labour_41', name: 'นายไตรรงค์ สุวรรณคีรี', ministry: 'labour', description: 'นักเศรษฐศาสตร์ เน้นการคำนวณค่าแรงขั้นต่ำให้สมดุล', effect: { gdpGrowthModifier: 0.000005, businessCost_all: 0.01, upkeepCost: 200000 } },
'labour_42': { id: 'labour_42', name: 'นายศุภชัย พานิชภักดิ์', ministry: 'labour', description: 'ผู้เชี่ยวชาญด้านเศรษฐกิจโลก เน้นการปรับโครงสร้างแรงงานให้แข่งขันได้', effect: { businessEfficiency_all: 0.04, upkeepCost: 260000 } },
'labour_43': { id: 'labour_43', name: 'นายสุวิทย์ เมษินทรีย์', ministry: 'labour', description: 'เน้นการปรับตัวของแรงงานให้เข้ากับยุค AI และออโตเมชั่น', effect: { businessEfficiency_factory: 0.07, upkeepCost: 250000 } },
'labour_44': { id: 'labour_44', name: 'นางสาวดวงพร สุวรรณรักษ์', ministry: 'labour', description: 'ส่งเสริมการมีงานทำของผู้จบการศึกษาใหม่', effect: { happinessModifier: 2, eventChance_education: 0.02, upkeepCost: 180000 } },
'labour_45': { id: 'labour_45', name: 'นายพีระศักดิ์ พอจิต', ministry: 'labour', description: 'ส่งเสริมการจัดตั้งองค์กรแรงงานและสหภาพในท้องถิ่น', effect: { publicOpinionModifier: 3, upkeepCost: 190000 } },
'labour_46': { id: 'labour_46', name: 'นายวิเชียร ชวลิต', ministry: 'labour', description: 'เน้นการลดขั้นตอนและเอกสารในการขึ้นทะเบียนแรงงานต่างด้าว', effect: { businessCost_all: -0.02, upkeepCost: 170000 } },
'labour_47': { id: 'labour_47', name: 'นายชวน หลีกภัย', ministry: 'labour', description: 'นักการเมืองอาวุโส เน้นการสร้างวินัยและความรับผิดชอบในภาคแรงงาน', effect: { policySuccessBonus: 0.03, upkeepCost: 160000 } },
'labour_48': { id: 'labour_48', name: 'นายอัครเดช วรภมรินทร์', ministry: 'labour', description: 'เน้นการดูแลสวัสดิการแรงงานในพื้นที่ชนบทห่างไกล', effect: { happinessModifier: 3, upkeepCost: 200000 } },
'labour_49': { id: 'labour_49', name: 'นายสมชาย วงศ์สวัสดิ์', ministry: 'labour', description: 'ผู้เชี่ยวชาญด้านกฎหมายปกครอง เน้นการกำกับดูแลเจ้าหน้าที่ที่เกี่ยวข้อง', effect: { upkeepCostModifier: -0.02, upkeepCost: 180000 } },
'labour_50': { id: 'labour_50', name: 'นายชลน่าน ศรีแก้ว', ministry: 'labour', description: 'เน้นการขยายสิทธิประกันสังคมให้ครอบคลุมการรักษาพยาบาลที่ดีขึ้น', effect: { happinessModifier: 4, upkeepCostModifier: 0.04, upkeepCost: 280000 } },
'labour_51': { id: 'labour_51', name: 'นายอนุทิน ชาญวีรกูล', ministry: 'labour', description: 'เน้นการแก้ปัญหาหนี้สินและคุณภาพชีวิตของแรงงาน', effect: { publicOpinionModifier: 5, happinessModifier: 1, upkeepCost: 260000 } },
'labour_52': { id: 'labour_52', name: 'นายสมศักดิ์ ปริศนานันทกุล', ministry: 'labour', description: 'ผู้กว้างขวางภาคกลาง เน้นการจัดสรรงบประมาณพัฒนาฝีมือแรงงานท้องถิ่น', effect: { eventChance_localEconomy: 0.02, upkeepCost: 230000 } },
'labour_53': { id: 'labour_53', name: 'นางสาวสุดารัตน์ เกยุราพันธุ์', ministry: 'labour', description: 'ผู้ผลักดันโครงการพัฒนาสตรีและแม่บ้านเข้าสู่ระบบแรงงาน', effect: { publicOpinionModifier: 4, upkeepCost: 240000 } },
'labour_54': { id: 'labour_54', name: 'นายเฉลิมชัย ศรีอ่อน', ministry: 'labour', description: 'เน้นการจัดการแรงงานภาคเกษตรและประมงอย่างถูกกฎหมาย', effect: { badEventChanceModifier: -0.02, upkeepCost: 220000 } },
'labour_55': { id: 'labour_55', name: 'นายวราเทพ รัตนากร', ministry: 'labour', description: 'ผู้ประสานงานระหว่างนักการเมืองและเจ้าหน้าที่รัฐในกระทรวง', effect: { policySuccessBonus: 0.04, upkeepCost: 200000 } },
'labour_56': { id: 'labour_56', name: 'นายสมพร เทพสุทิน', ministry: 'labour', description: 'ส่งเสริมการสร้างอาชีพที่เกี่ยวข้องกับการดูแลผู้สูงอายุ', effect: { happinessModifier: 2, upkeepCost: 190000 } },
'labour_57': { id: 'labour_57', name: 'นายธีรภัทร ประยูรสิทธิ', ministry: 'labour', description: 'เน้นการบังคับใช้กฎหมายแรงงานในพื้นที่ป่าไม้และทรัพยากร', effect: { businessCost_wood: 0.02, upkeepCost: 210000 } },
'labour_58': { id: 'labour_58', name: 'นายกฤษฎา บุญราช', ministry: 'labour', description: 'อดีตปลัดกระทรวง เน้นการทำงานแบบบูรณาการกับท้องถิ่นเพื่อสร้างงาน', effect: { eventChance_localEconomy: 0.03, upkeepCost: 180000 } },
'labour_59': { id: 'labour_59', name: 'นายวิลาศ จันทรพิทักษ์', ministry: 'labour', description: 'เปิดโปงการทุจริตในโครงการฝึกอาชีพและจัดซื้อจัดจ้าง', effect: { publicOpinionModifier: 4, badEventChanceModifier: -0.03, upkeepCost: 230000 } },
'labour_60': { id: 'labour_60', name: 'นายศุภชัย โพธิ์สุ', ministry: 'labour', description: 'ผู้กว้างขวางภาคอีสาน เน้นการส่งเสริมการจ้างงานในพื้นที่อีสาน', effect: { gdpGrowthModifier: 0.000007, upkeepCost: 250000 } },
'labour_61': { id: 'labour_61', name: 'นายบัญญัติ บรรทัดฐาน', ministry: 'labour', description: 'นักการเมืองอาวุโส เน้นการสร้างความเชื่อมั่นในระบบประกันสังคม', effect: { publicOpinionModifier: 3, upkeepCost: 170000 } },
'labour_62': { id: 'labour_62', name: 'นายอานันท์ ปันยารชุน', ministry: 'labour', description: 'ผู้ทรงคุณวุฒิ เน้นการวางรากฐานนโยบายแรงงานที่เป็นธรรมและยั่งยืน', effect: { policySuccessBonus: 0.06, upkeepCost: 260000 } },
'labour_63': { id: 'labour_63', name: 'นายสมบัติ พรมมา', ministry: 'labour', description: 'เน้นการให้ความรู้ด้านสิทธิแรงงานและกฎหมายแก่แรงงานต่างด้าว', effect: { publicOpinionModifier: 2, upkeepCost: 160000 } },
'labour_64': { id: 'labour_64', name: 'นายวิรัช ชินวินิจกุล', ministry: 'labour', description: 'เน้นการบังคับใช้กฎหมายแรงงานในคดีความมั่นคงและอาชญากรรม', effect: { badEventChanceModifier: -0.01, upkeepCost: 220000 } },
'labour_65': { id: 'labour_65', name: 'นายปรีชา เร่งสมบูรณ์สุข', ministry: 'labour', description: 'เน้นการจัดตั้งศูนย์บริการแรงงานในพื้นที่ห่างไกลและชายแดน', effect: { happinessModifier: 2, upkeepCost: 200000 } },
'labour_66': { id: 'labour_66', name: 'นายสุริยะ จึงรุ่งเรืองกิจ (คนเก่า)', ministry: 'labour', description: 'เน้นการใช้กฎหมายเพื่อควบคุมการเคลื่อนย้ายแรงงานในภาคอุตสาหกรรม', effect: { businessCost_factory: 0.02, upkeepCost: 240000 } },
'labour_67': { id: 'labour_67', name: 'นายสมพงษ์ เทียนทอง', ministry: 'labour', description: 'เน้นการจัดระเบียบและขึ้นทะเบียนแรงงานภาคประมง', effect: { badEventChanceModifier: -0.02, eventChance_tradeDeal: 0.01, upkeepCost: 230000 } },
'labour_68': { id: 'labour_68', name: 'นายชัยวุฒิ บรรณวัฒน์', ministry: 'labour', description: 'ส่งเสริมการให้สิทธิลาพักร้อนและการหยุดยาวแก่แรงงาน', effect: { happinessModifier: 3, upkeepCost: 210000 } },
'labour_69': { id: 'labour_69', name: 'นายพิชัย รัตนพล', ministry: 'labour', description: 'ผู้เชี่ยวชาญด้านพลังงาน เน้นการฝึกอบรมแรงงานในอุตสาหกรรมพลังงานสะอาด', effect: { businessEfficiency_all: 0.01, upkeepCost: 190000 } },
'labour_70': { id: 'labour_70', name: 'นายพงษ์ศักดิ์ อรุณแสงวิโรจน์', ministry: 'labour', description: 'เน้นการสร้างศูนย์ไกล่เกลี่ยข้อพิพาทแรงงานในพื้นที่อุตสาหกรรม', effect: { businessCost_all: -0.01, publicOpinionModifier: 1, upkeepCost: 180000 } },
   
// 16. กระทรวงวัฒนธรรม (culture)
'culture_01': { id: 'culture_01', name: 'นายเสริมศักดิ์ พงษ์พานิช', ministry: 'culture', description: 'ส่งเสริม Soft Power ผ่านภาพยนตร์และดนตรี', effect: { happinessModifier: 3, gdpGrowthModifier: 0.000008, upkeepCost: 220000 } },
'culture_02': { id: 'culture_02', name: 'นายอิทธิพล คุณปลื้ม', ministry: 'culture', description: 'จัดเทศกาลระดับนานาชาติ กระตุ้นการท่องเที่ยว', effect: { tempModifier: 0.008, upkeepCost: 250000 } },
'culture_03': { id: 'culture_03', name: 'นายวีระ โรจน์พจนรัตน์', ministry: 'culture', description: 'บูรณะโบราณสถาน เพิ่มความนิยม', effect: { publicOpinionModifier: 3, upkeepCost: 180000 } },
'culture_04': { id: 'culture_04', name: 'นายสนธยา คุณปลื้ม', ministry: 'culture', description: 'เน้นวัฒนธรรมท้องถิ่น เพิ่มความสุข', effect: { happinessModifier: 4, upkeepCost: 190000 } },
'culture_05': { id: 'culture_05', name: 'นางสุกุมล คุณปลื้ม', ministry: 'culture', description: 'ส่งเสริมศิลปะร่วมสมัย', effect: { happinessModifier: 2, upkeepCost: 150000 } },
'culture_06': { id: 'culture_06', name: 'นายนิพิฏฐ์ อินทรสมบัติ', ministry: 'culture', description: 'ดูแลศาสนาและประเพณี', effect: { publicOpinionModifier: 2, upkeepCost: 170000 } },
'culture_07': { id: 'culture_07', name: 'คุณหญิงไขศรี ศรีอรุณ', ministry: 'culture', description: 'อนุรักษ์มรดกทางวัฒนธรรม', effect: { happinessModifier: 1, upkeepCost: 140000 } },
'culture_08': { id: 'culture_08', name: 'นายอนุสรณ์ วงศ์วรรณ', ministry: 'culture', description: 'ส่งเสริมสินค้าวัฒนธรรม (OTOP)', effect: { gdpGrowthModifier: 0.000005, upkeepCost: 160000 } },
'culture_09': { id: 'culture_09', name: 'นายอารักษ์ ชลธาร์นนท์', ministry: 'culture', description: 'เชื่อมวัฒนธรรมกับการค้า', effect: { eventChance_tradeDeal: 0.02, upkeepCost: 180000 } },
'culture_10': { id: 'culture_10', name: 'นายธีรเดช มีเพียร', ministry: 'culture', description: 'ศิลปินแห่งชาติ บริหารงานศิลป์', effect: { happinessModifier: 2, upkeepCost: 130000 } },
'culture_11': { id: 'culture_11', name: 'นายชาย นครชัย', ministry: 'culture', description: 'ส่งเสริมการขึ้นทะเบียนมรดกโลกและภูมิปัญญาไทย', effect: { publicOpinionModifier: 4, upkeepCost: 200000 } },
'culture_12': { id: 'culture_12', name: 'นายโกวิท ผกามาศ', ministry: 'culture', description: 'ผลักดันการจัดทำหอจดหมายเหตุและพิพิธภัณฑ์แห่งชาติ', effect: { happinessModifier: 2, upkeepCost: 190000 } },
'culture_13': { id: 'culture_13', name: 'นายอิทธิพร บุญประคอง', ministry: 'culture', description: 'เน้นการสื่อสารวัฒนธรรมไทยผ่านสื่อดิจิทัล', effect: { gdpGrowthModifier: 0.000007, upkeepCost: 210000 } },
'culture_14': { id: 'culture_14', name: 'นายยุทธศักดิ์ สุภสร', ministry: 'culture', description: 'เชื่อมโยงวัฒนธรรมกับภาคการท่องเที่ยวให้แน่นแฟ้น', effect: { tempModifier: 0.012, upkeepCost: 260000 } },
'culture_15': { id: 'culture_15', name: 'นายอานันท์ ปันยารชุน', ministry: 'culture', description: 'ผู้ทรงคุณวุฒิ เน้นการสนับสนุนเสรีภาพทางศิลปะและการแสดงออก', effect: { publicOpinionModifier: 5, happinessModifier: 1, upkeepCost: 240000 } },
'culture_16': { id: 'culture_16', name: 'นายปกรณ์ พรหมสาขา ณ สกลนคร', ministry: 'culture', description: 'เน้นการพัฒนาบุคลากรด้านศิลปะและวัฒนธรรม', effect: { policySuccessBonus: 0.03, upkeepCost: 170000 } },
'culture_17': { id: 'culture_17', name: 'นางสาวดวงพร สุวรรณรักษ์', ministry: 'culture', description: 'ส่งเสริมการอ่านและการจัดตั้งห้องสมุดชุมชน', effect: { happinessModifier: 3, eventChance_education: 0.02, upkeepCost: 180000 } },
'culture_18': { id: 'culture_18', name: 'นายสมบัติ พลายน้อย', ministry: 'culture', description: 'นักประวัติศาสตร์ เน้นการฟื้นฟูประวัติศาสตร์ท้องถิ่น', effect: { publicOpinionModifier: 3, upkeepCost: 160000 } },
'culture_19': { id: 'culture_19', name: 'นายสมศักดิ์ เจียมธีรสกุล', ministry: 'culture', description: 'นักวิชาการ เน้นการวิจารณ์และการเปิดพื้นที่ทางความคิดเชิงวัฒนธรรม', effect: { publicOpinionModifier: -1, happinessModifier: 1, upkeepCost: 190000 } },
'culture_20': { id: 'culture_20', name: 'นายสมบัติ บุญงามอนงค์', ministry: 'culture', description: 'นักกิจกรรม เน้นการใช้ศิลปะเป็นเครื่องมือสื่อสารประเด็นทางสังคม', effect: { happinessModifier: 5, upkeepCost: 220000 } },
'culture_21': { id: 'culture_21', name: 'นายประภัสร์ จงสงวน', ministry: 'culture', description: 'ส่งเสริมการใช้พื้นที่สาธารณะเพื่อการแสดงออกทางวัฒนธรรม', effect: { happinessModifier: 4, upkeepCost: 200000 } },
'culture_22': { id: 'culture_22', name: 'นายชัยเกษม นิติสิริ', ministry: 'culture', description: 'เน้นการดูแลด้านกฎหมายทรัพย์สินทางปัญญาที่เกี่ยวข้องกับวัฒนธรรม', effect: { eventChance_tradeDeal: 0.03, upkeepCost: 210000 } },
'culture_23': { id: 'culture_23', name: 'นายวิษณุ เครืองาม', ministry: 'culture', description: 'ผู้เชี่ยวชาญด้านกฎหมายที่เกี่ยวข้องกับการศาสนาและวัดวาอาราม', effect: { policySuccessBonus: 0.05, upkeepCost: 230000 } },
'culture_24': { id: 'culture_24', name: 'นายชวน หลีกภัย', ministry: 'culture', description: 'ผู้รักศิลปะ เน้นการสนับสนุนศิลปินพื้นบ้านภาคใต้', effect: { publicOpinionModifier: 2, upkeepCost: 170000 } },
'culture_25': { id: 'culture_25', name: 'นายสุเทพ เทือกสุบรรณ', ministry: 'culture', description: 'ผู้ประสานงาน เน้นการจัดกิจกรรมทางศาสนาขนาดใหญ่ในพื้นที่', effect: { publicOpinionModifier: 3, upkeepCost: 240000 } },
'culture_26': { id: 'culture_26', name: 'นายวราเทพ รัตนากร', ministry: 'culture', description: 'เน้นการจัดสรรงบประมาณเพื่อสนับสนุนศิลปินและสมาคมศิลปะ', effect: { upkeepCostModifier: 0.02, upkeepCost: 260000 } },
'culture_27': { id: 'culture_27', name: 'นายอภิรักษ์ โกษะโยธิน', ministry: 'culture', description: 'ส่งเสริมการออกแบบเชิงวัฒนธรรมในสินค้าและบริการ', effect: { gdpGrowthModifier: 0.00001, upkeepCost: 200000 } },
'culture_28': { id: 'culture_28', name: 'นายสุวิทย์ เมษินทรีย์', ministry: 'culture', description: 'ใช้เทคโนโลยี AR/VR ในการนำเสนอแหล่งวัฒนธรรม', effect: { happinessModifier: 2, businessEfficiency_gamedev: 0.05, upkeepCost: 220000 } },
'culture_29': { id: 'culture_29', name: 'นายพีระพันธุ์ สาลีรัฐวิภาค', ministry: 'culture', description: 'เน้นการปฏิรูปกฎหมายให้ทันสมัยเพื่อรองรับ Soft Power', effect: { policySuccessBonus: 0.04, upkeepCost: 210000 } },
'culture_30': { id: 'culture_30', name: 'นายสมคิด จาตุศรีพิทักษ์', ministry: 'culture', description: 'วางยุทธศาสตร์เศรษฐกิจสร้างสรรค์ระดับประเทศ', effect: { gdpGrowthModifier: 0.000015, upkeepCost: 250000 } },
'culture_31': { id: 'culture_31', name: 'นายบวรศักดิ์ อุวรรณโณ', ministry: 'culture', description: 'นักกฎหมาย เน้นการดูแลด้านกฎหมายลิขสิทธิ์และสิทธิชุมชนทางวัฒนธรรม', effect: { policySuccessBonus: 0.06, upkeepCost: 190000 } },
'culture_32': { id: 'culture_32', name: 'นายจตุพร พรหมพันธุ์', ministry: 'culture', description: 'นักปราศรัย เน้นการปลุกจิตสำนึกรักชาติและวัฒนธรรม', effect: { publicOpinionModifier: 4, upkeepCost: 230000 } },
'culture_33': { id: 'culture_33', name: 'นายปรีดี ดาวฉาย', ministry: 'culture', description: 'เน้นการจัดหาแหล่งทุนสนับสนุนงานวัฒนธรรมและศิลปะ', effect: { upkeepCostModifier: -0.01, upkeepCost: 180000 } },
'culture_34': { id: 'culture_34', name: 'นางสาวพะเยาว์ อัคฮาด', ministry: 'culture', description: 'เน้นการใช้ศิลปะและวัฒนธรรมเพื่อสะท้อนความจริงทางสังคม', effect: { publicOpinionModifier: 3, upkeepCost: 200000 } },
'culture_35': { id: 'culture_35', name: 'นายสมศักดิ์ เกียรติสุรนนท์', ministry: 'culture', description: 'เน้นการดูแลและจัดระเบียบองค์กรทางศาสนา', effect: { publicOpinionModifier: -1, happinessModifier: 1, upkeepCost: 220000 } },
'culture_36': { id: 'culture_36', name: 'นายสุรินทร์ พิศสุวรรณ', ministry: 'culture', description: 'ผู้เชี่ยวชาญด้านความสัมพันธ์ระหว่างประเทศ เน้นการเผยแพร่วัฒนธรรมสู่โลก', effect: { eventChance_diplomacy: 0.04, gdpGrowthModifier: 0.00001, upkeepCost: 240000 } },
'culture_37': { id: 'culture_37', name: 'นายชลน่าน ศรีแก้ว', ministry: 'culture', description: 'ส่งเสริมวัฒนธรรมด้านสุขภาพและการแพทย์แผนไทย', effect: { happinessModifier: 3, upkeepCost: 190000 } },
'culture_38': { id: 'culture_38', name: 'นายสมชาย วงศ์สวัสดิ์', ministry: 'culture', description: 'เน้นการสนับสนุนศิลปะและวัฒนธรรมในภูมิภาคเหนือ', effect: { eventChance_localEconomy: 0.01, upkeepCost: 200000 } },
'culture_39': { id: 'culture_39', name: 'นายไตรรงค์ สุวรรณคีรี', ministry: 'culture', description: 'นักเศรษฐศาสตร์ เน้นการคำนวณมูลค่าทางเศรษฐกิจของวัฒนธรรม', effect: { gdpGrowthModifier: 0.000009, upkeepCost: 180000 } },
'culture_40': { id: 'culture_40', name: 'นายโภคิน พลกุล', ministry: 'culture', description: 'เน้นการสร้างสรรค์วัฒนธรรมทางการเมืองที่เป็นประชาธิปไตย', effect: { publicOpinionModifier: 4, upkeepCost: 210000 } },
'culture_41': { id: 'culture_41', name: 'นายบรรหาร ศิลปอาชา', ministry: 'culture', description: 'ผู้กว้างขวาง เน้นการสนับสนุนงานวัฒนธรรมและประเพณีท้องถิ่นภาคกลาง', effect: { publicOpinionModifier: 3, upkeepCost: 250000 } },
'culture_42': { id: 'culture_42', name: 'นายสมบัติ ตรีสิทธิชัย', ministry: 'culture', description: 'เน้นการตรวจสอบการใช้จ่ายงบประมาณในโครงการบูรณะ', effect: { upkeepCostModifier: -0.03, upkeepCost: 170000 } },
'culture_43': { id: 'culture_43', name: 'นายจุรินทร์ ลักษณวิศิษฏ์', ministry: 'culture', description: 'เน้นการเชื่อมโยงสินค้าเกษตรกับวัฒนธรรมอาหารไทย', effect: { eventChance_tradeDeal: 0.02, upkeepCost: 220000 } },
'culture_44': { id: 'culture_44', name: 'นายอนุทิน ชาญวีรกูล', ministry: 'culture', description: 'ส่งเสริมวัฒนธรรมเสรีภาพในการใช้สมุนไพรและกัญชา', effect: { happinessModifier: 5, upkeepCost: 260000 } },
'culture_45': { id: 'culture_45', name: 'นายพิพัฒน์ รัชกิจประการ', ministry: 'culture', description: 'เน้นการส่งเสริม Soft Power ที่เกี่ยวข้องกับการท่องเที่ยว', effect: { gdpGrowthModifier: 0.000012, upkeepCost: 240000 } },
'culture_46': { id: 'culture_46', name: 'นายไพฑูรย์ แก้วทอง', ministry: 'culture', description: 'เน้นการสนับสนุนงานวัฒนธรรมและประเพณีท้องถิ่นภาคใต้', effect: { publicOpinionModifier: 2, upkeepCost: 200000 } },
'culture_47': { id: 'culture_47', name: 'นายวิเชียร ชวลิต', ministry: 'culture', description: 'เน้นการบริหารจัดการพิพิธภัณฑ์และหอศิลป์ให้มีประสิทธิภาพ', effect: { upkeepCostModifier: -0.02, upkeepCost: 160000 } },
'culture_48': { id: 'culture_48', name: 'นายกฤษฎา บุญราช', ministry: 'culture', description: 'อดีตปลัดกระทรวงฯ เน้นการทำงานเชิงพื้นที่เพื่อส่งเสริมวัฒนธรรม', effect: { policySuccessBonus: 0.03, upkeepCost: 180000 } },
'culture_49': { id: 'culture_49', name: 'นายสุรพงษ์ โตวิจักษณ์ชัยกุล', ministry: 'culture', description: 'เน้นการเชื่อมโยงวัฒนธรรมไทยกับชาวต่างชาติที่พำนักในประเทศ', effect: { publicOpinionModifier: 1, upkeepCost: 170000 } },
'culture_50': { id: 'culture_50', name: 'นายวิรัช รัตนเศรษฐ', ministry: 'culture', description: 'ผู้ประสานงาน เน้นการจัดสรรงบประมาณสำหรับโครงการวัฒนธรรมขนาดใหญ่', effect: { policySuccessBonus: 0.04, upkeepCost: 250000 } },
'culture_51': { id: 'culture_51', name: 'นายสุชาติ ชมกลิ่น', ministry: 'culture', description: 'เน้นการส่งเสริม Soft Power ที่สร้างรายได้ให้แรงงานและผู้ประกอบอาชีพอิสระ', effect: { gdpGrowthModifier: 0.000008, happinessModifier: 1, upkeepCost: 230000 } },
'culture_52': { id: 'culture_52', name: 'นายพงษ์ศักดิ์ อรุณแสงวิโรจน์', ministry: 'culture', description: 'เน้นการสร้าง Creative Economy ด้วยการออกแบบและนวัตกรรม', effect: { businessEfficiency_all: 0.02, upkeepCost: 210000 } },
'culture_53': { id: 'culture_53', name: 'นายธัญญา เนติธรรมกุล', ministry: 'culture', description: 'เน้นการอนุรักษ์พื้นที่ป่าและธรรมชาติที่เป็นมรดกทางวัฒนธรรม', effect: { badEventChanceModifier: -0.01, upkeepCost: 200000 } },
'culture_54': { id: 'culture_54', name: 'นายอัครเดช วรภมรินทร์', ministry: 'culture', description: 'เน้นการส่งเสริมวัฒนธรรมและการท่องเที่ยวในพื้นที่ภาคตะวันตก', effect: { tempModifier: 0.007, upkeepCost: 190000 } },
'culture_55': { id: 'culture_55', name: 'นางสาวกัญจนา ศิลปอาชา', ministry: 'culture', description: 'เน้นการส่งเสริมวัฒนธรรมและประเพณีท้องถิ่นภาคตะวันตก', effect: { publicOpinionModifier: 3, upkeepCost: 180000 } },
'culture_56': { id: 'culture_56', name: 'นายจตุพร บุรุษพัฒน์', ministry: 'culture', description: 'เน้นการเชื่อมโยงวัฒนธรรมกับการอนุรักษ์สิ่งแวดล้อม', effect: { happinessModifier: 2, upkeepCost: 170000 } },
'culture_57': { id: 'culture_57', name: 'นายศุภชัย โพธิ์สุ', ministry: 'culture', description: 'ผู้กว้างขวางภาคอีสาน เน้นการส่งเสริมวัฒนธรรมและประเพณีภาคอีสาน', effect: { publicOpinionModifier: 3, upkeepCost: 240000 } },
'culture_58': { id: 'culture_58', name: 'นายสุรพงษ์ กองจันทึก', ministry: 'culture', description: 'ผู้เชี่ยวชาญด้านสิทธิชนเผ่า เน้นการส่งเสริมวัฒนธรรมกลุ่มชาติพันธุ์', effect: { happinessModifier: 4, upkeepCost: 200000 } },
'culture_59': { id: 'culture_59', name: 'นายชาญชัย อิสระเสนารักษ์', ministry: 'culture', description: 'ตรวจสอบโครงการจัดซื้อจัดจ้างที่เกี่ยวข้องกับการบูรณะโบราณสถาน', effect: { upkeepCostModifier: -0.04, upkeepCost: 180000 } },
'culture_60': { id: 'culture_60', name: 'นายวราวุธ ศิลปอาชา', ministry: 'culture', description: 'เน้นการใช้การตลาดเชิงวัฒนธรรมเพื่อดึงดูดนักท่องเที่ยวคุณภาพ', effect: { gdpGrowthModifier: 0.00001, upkeepCost: 230000 } },
'culture_61': { id: 'culture_61', name: 'นายบรรยงค์ สุวรรณผ่อง', ministry: 'culture', description: 'นักสื่อสารมวลชน เน้นการใช้สื่อเพื่อเผยแพร่วัฒนธรรม', effect: { publicOpinionModifier: 2, upkeepCost: 160000 } },
'culture_62': { id: 'culture_62', name: 'นายสุรชัย เลี้ยงบุญเลิศชัย', ministry: 'culture', description: 'เน้นการสร้างกฎหมายเพื่อคุ้มครองศิลปินและบุคลากรทางวัฒนธรรม', effect: { policySuccessBonus: 0.03, upkeepCost: 190000 } },
'culture_63': { id: 'culture_63', name: 'นายสมพร อัศววิภาส', ministry: 'culture', description: 'เน้นการสร้างหลักสูตรและกิจกรรมวัฒนธรรมในโรงเรียนและมหาวิทยาลัย', effect: { eventChance_education: 0.03, upkeepCost: 180000 } },
'culture_64': { id: 'culture_64', name: 'นายวิชัย ล้ำสุทธิ', ministry: 'culture', description: 'ส่งเสริมการลงทุนในการจัดตั้งศูนย์วัฒนธรรมในต่างประเทศ', effect: { eventChance_diplomacy: 0.03, upkeepCost: 250000 } },
'culture_65': { id: 'culture_65', name: 'นายสมบัติ เทพสุทิน', ministry: 'culture', description: 'ผู้กว้างขวาง เน้นการจัดงานประเพณีและเทศกาลขนาดใหญ่ในพื้นที่', effect: { tempModifier: 0.01, upkeepCost: 260000 } },
'culture_66': { id: 'culture_66', name: 'นายชูวิทย์ กมลวิศิษฎ์', ministry: 'culture', description: 'นักกิจกรรม เน้นการเรียกร้องให้เปิดพื้นที่สาธารณะเพื่อการแสดงออกทางศิลปะ', effect: { publicOpinionModifier: 5, upkeepCost: 240000 } },
'culture_67': { id: 'culture_67', name: 'นายธีรภัทร ประยูรสิทธิ', ministry: 'culture', description: 'เน้นการใช้กฎหมายเพื่อควบคุมการบุกรุกแหล่งโบราณสถานและวัฒนธรรม', effect: { badEventChanceModifier: -0.02, upkeepCost: 210000 } },
'culture_68': { id: 'culture_68', name: 'นายพิชัย นริพทะพันธุ์', ministry: 'culture', description: 'เน้นการวิเคราะห์และนำเสนอข้อมูลเชิงเศรษฐกิจของ Soft Power', effect: { gdpGrowthModifier: 0.000007, upkeepCost: 200000 } },
'culture_69': { id: 'culture_69', name: 'นายประเสริฐ จันทรรวงทอง', ministry: 'culture', description: 'เน้นการเชื่อมโยงวัฒนธรรมไทยกับตลาดดิจิทัลและ NFT', effect: { businessEfficiency_gamedev: 0.06, upkeepCost: 230000 } },
'culture_70': { id: 'culture_70', name: 'นายสุรพงษ์ อึ้งอัมพรวิไล', ministry: 'culture', description: 'ส่งเสริมวัฒนธรรมองค์กรที่สนับสนุนความคิดสร้างสรรค์และนวัตกรรม', effect: { policySuccessBonus: 0.02, happinessModifier: 1, upkeepCost: 180000 } },

// 17. กระทรวงศึกษาธิการ (education)
'education_01': { id: 'education_01', name: 'พล.ต.อ.เพิ่มพูน ชิดชอบ', ministry: 'education', description: 'ลดภาระครูและนักเรียน เพิ่มความสุขในโรงเรียน', effect: { happinessModifier: 4, upkeepCost: 220000 } },
'education_02': { id: 'education_02', name: 'นางสาวตรีนุช เทียนทอง', ministry: 'education', description: 'เน้นความปลอดภัยในสถานศึกษา', effect: { badEventChanceModifier: -0.03, upkeepCost: 190000 } },
'education_03': { id: 'education_03', name: 'นายณัฏฐพล ทีปสุวรรณ', ministry: 'education', description: 'ปฏิรูปหลักสูตร เพิ่มทักษะที่จำเป็น', effect: { educationDurationModifier: -0.05, educationCostModifier: 0.05, upkeepCost: 250000 } },
'education_04': { id: 'education_04', name: 'นพ.ธีระเกียรติ เจริญเศรษฐศิลป์', ministry: 'education', description: 'ส่งเสริมการเรียนภาษาอังกฤษ', effect: { gdpGrowthModifier: 0.00001, upkeepCost: 180000 } },
'education_05': { id: 'education_05', name: 'พล.อ.ดาว์พงษ์ รัตนสุวรรณ', ministry: 'education', description: 'ปราบทุจริตในวงการศึกษา เพิ่ม Public Opinion', effect: { publicOpinionModifier: 3, upkeepCost: 200000 } },
'education_06': { id: 'education_06', name: 'นายจาตุรนต์ ฉายแสง', ministry: 'education', description: 'ปฏิรูปการศึกษาทั้งระบบ ส่งผลดีระยะยาว', effect: { gdpGrowthModifier: 0.000015, upkeepCost: 260000 } },
'education_07': { id: 'education_07', name: 'นายพงศ์เทพ เทพกาญจนา', ministry: 'education', description: 'เน้นการศึกษาทางเลือกและตลอดชีวิต', effect: { happinessModifier: 2, upkeepCost: 170000 } },
'education_08': { id: 'education_08', name: 'นายชินวรณ์ บุณยเกียรติ', ministry: 'education', description: 'ดูแลสวัสดิการครู เพิ่มประสิทธิภาพการสอน', effect: { employee_efficiency: 0.03, upkeepCost: 210000 } },
'education_09': { id: 'education_09', name: 'นายอดิศัย โพธารามิก', ministry: 'education', description: 'นำเทคโนโลยีมาใช้ในการศึกษา', effect: { businessEfficiency_tech: 0.05, upkeepCost: 230000 } },
'education_10': { id: 'education_10', name: 'นายสมชาย วงศ์สวัสดิ์', ministry: 'education', description: 'กระจายโอกาสทางการศึกษา ลดความเหลื่อมล้ำ', effect: { publicOpinionModifier: 3, upkeepCost: 240000 } },
'education_11': { id: 'education_11', name: 'นายวราวุธ ศิลปอาชา', ministry: 'education', description: 'เน้นการเรียนรู้ด้านสิ่งแวดล้อมและความยั่งยืน', effect: { happinessModifier: 3, publicOpinionModifier: 2, upkeepCost: 200000 } },
'education_12': { id: 'education_12', name: 'นายชัชชาติ สิทธิพันธุ์', ministry: 'education', description: 'ส่งเสริมการเรียนรู้เชิงปฏิบัติ (Learning by Doing) และทักษะชีวิต', effect: { educationDurationModifier: -0.03, employee_efficiency: 0.05, upkeepCost: 280000 } },
'education_13': { id: 'education_13', name: 'นายวิษณุ เครืองาม', ministry: 'education', description: 'ผู้เชี่ยวชาญกฎหมาย เน้นการแก้ไขระเบียบที่ล้าสมัยของกระทรวง', effect: { policySuccessBonus: 0.07, upkeepCostModifier: -0.02, upkeepCost: 190000 } },
'education_14': { id: 'education_14', name: 'นายสุเทพ เทือกสุบรรณ', ministry: 'education', description: 'เน้นการจัดตั้งโรงเรียนคุณภาพในพื้นที่ภาคใต้', effect: { publicOpinionModifier: 2, upkeepCost: 260000 } },
'education_15': { id: 'education_15', name: 'นายกรณ์ จาติกวณิช', ministry: 'education', description: 'ส่งเสริมการเงินการคลังสำหรับเยาวชน', effect: { gdpGrowthModifier: 0.000008, upkeepCost: 180000 } },
'education_16': { id: 'education_16', name: 'นายอภิสิทธิ์ เวชชาชีวะ', ministry: 'education', description: 'ผลักดันการจัดทำแท็บเล็ตเพื่อการศึกษา (Tablet for Education)', effect: { businessEfficiency_tech: 0.04, educationCostModifier: 0.03, upkeepCost: 250000 } },
'education_17': { id: 'education_17', name: 'นายบรรหาร ศิลปอาชา', ministry: 'education', description: 'เน้นการพัฒนาโรงเรียนในพื้นที่ภาคกลางและสุพรรณบุรี', effect: { eventChance_localEconomy: 0.02, upkeepCost: 240000 } },
'education_18': { id: 'education_18', name: 'นายวีระ โรจน์พจนรัตน์', ministry: 'education', description: 'ส่งเสริมหลักสูตรด้านศิลปะและวัฒนธรรม', effect: { happinessModifier: 3, upkeepCost: 170000 } },
'education_19': { id: 'education_19', name: 'นายสมคิด จาตุศรีพิทักษ์', ministry: 'education', description: 'วางยุทธศาสตร์การศึกษาเพื่อรองรับอุตสาหกรรมแห่งอนาคต', effect: { gdpGrowthModifier: 0.000018, businessEfficiency_all: 0.02, upkeepCost: 290000 } },
'education_20': { id: 'education_20', name: 'นายอุตตม สาวนายน', ministry: 'education', description: 'เชื่อมโยงสถาบันการศึกษากับ EEC และเขตเศรษฐกิจพิเศษ', effect: { employee_efficiency: 0.04, gdpGrowthModifier: 0.00001, upkeepCost: 260000 } },
'education_21': { id: 'education_21', name: 'นายจุรินทร์ ลักษณวิศิษฏ์', ministry: 'education', description: 'เน้นการพัฒนาการศึกษาในสายอาชีวะให้มีคุณภาพ', effect: { employee_efficiency: 0.06, upkeepCost: 230000 } },
'education_22': { id: 'education_22', name: 'นายชวน หลีกภัย', ministry: 'education', description: 'ส่งเสริมคุณธรรมและจริยธรรมในสถานศึกษา', effect: { publicOpinionModifier: 4, upkeepCost: 150000 } },
'education_23': { id: 'education_23', name: 'นายธีระชัย ภูวนาถนรานุบาล', ministry: 'education', description: 'เน้นการศึกษาด้านเศรษฐศาสตร์และการเงิน', effect: { gdpGrowthModifier: 0.000012, upkeepCost: 190000 } },
'education_24': { id: 'education_24', name: 'นายสุวพันธุ์ ตันยุวรรธนะ', ministry: 'education', description: 'ดูแลและจัดการปัญหาสถาบันการศึกษาในพื้นที่ชายแดนใต้', effect: { badEventChanceModifier: -0.01, publicOpinionModifier: 1, upkeepCost: 220000 } },
'education_25': { id: 'education_25', name: 'นายโภคิน พลกุล', ministry: 'education', description: 'เน้นการเรียนรู้ด้านกฎหมายและประชาธิปไตย', effect: { publicOpinionModifier: 3, upkeepCost: 180000 } },
'education_26': { id: 'education_26', name: 'นายสุรพงษ์ โตวิจักษณ์ชัยกุล', ministry: 'education', description: 'เน้นการศึกษาด้านภาษาและวัฒนธรรมต่างประเทศ', effect: { eventChance_diplomacy: 0.03, upkeepCost: 200000 } },
'education_27': { id: 'education_27', name: 'นายอนุทิน ชาญวีรกูล', ministry: 'education', description: 'ส่งเสริมหลักสูตรด้านการแพทย์แผนไทยและสมุนไพร', effect: { happinessModifier: 3, upkeepCost: 210000 } },
'education_28': { id: 'education_28', name: 'นายกฤษฎา บุญราช', ministry: 'education', description: 'เน้นการพัฒนาโรงเรียนในพื้นที่ชนบทและท้องถิ่น', effect: { publicOpinionModifier: 2, upkeepCost: 190000 } },
'education_29': { id: 'education_29', name: 'นายสมศักดิ์ เทพสุทิน', ministry: 'education', description: 'ผู้กว้างขวาง เน้นการจัดสรรงบประมาณพัฒนาโครงสร้างพื้นฐานโรงเรียน', effect: { upkeepCostModifier: 0.02, upkeepCost: 270000 } },
'education_30': { id: 'education_30', name: 'นายพีระพันธุ์ สาลีรัฐวิภาค', ministry: 'education', description: 'ปฏิรูประบบการคัดเลือกและประเมินครู', effect: { employee_efficiency: 0.05, policySuccessBonus: 0.04, upkeepCost: 240000 } },
'education_31': { id: 'education_31', name: 'นายอานันท์ ปันยารชุน', ministry: 'education', description: 'ผู้ทรงคุณวุฒิ เน้นการวางรากฐานการศึกษาที่เป็นอิสระและยืดหยุ่น', effect: { publicOpinionModifier: 5, policySuccessBonus: 0.06, upkeepCost: 280000 } },
'education_32': { id: 'education_32', name: 'นายสมบัติ บุญงามอนงค์', ministry: 'education', description: 'นักกิจกรรม เน้นการเรียกร้องสิทธิเสรีภาพในโรงเรียน', effect: { publicOpinionModifier: 5, happinessModifier: -1, upkeepCost: 260000 } },
'education_33': { id: 'education_33', name: 'นายสุวิทย์ เมษินทรีย์', ministry: 'education', description: 'ส่งเสริมการสร้างโรงเรียนนวัตกรรมและแหล่งเรียนรู้ตลอดชีวิต', effect: { businessEfficiency_tech: 0.06, upkeepCost: 250000 } },
'education_34': { id: 'education_34', name: 'นายไตรรงค์ สุวรรณคีรี', ministry: 'education', description: 'นักเศรษฐศาสตร์ เน้นการคำนวณความคุ้มค่าของการลงทุนทางการศึกษา', effect: { upkeepCostModifier: -0.04, upkeepCost: 170000 } },
'education_35': { id: 'education_35', name: 'นายจตุพร พรหมพันธุ์', ministry: 'education', description: 'เน้นการให้ความรู้ด้านประวัติศาสตร์และการเมืองแก่เยาวชน', effect: { publicOpinionModifier: 4, upkeepCost: 230000 } },
'education_36': { id: 'education_36', name: 'นายไพฑูรย์ แก้วทอง', ministry: 'education', description: 'เน้นการพัฒนาการศึกษาในพื้นที่ภาคใต้และปัญหาครูไม่ครบชั้น', effect: { employee_efficiency: 0.03, upkeepCost: 220000 } },
'education_37': { id: 'education_37', name: 'นายวีระพงษ์ วงศ์แสงนาค', ministry: 'education', description: 'ส่งเสริมความร่วมมือระหว่างภาคเอกชนและสถาบันอาชีวะ', effect: { employee_efficiency: 0.05, upkeepCost: 210000 } },
'education_38': { id: 'education_38', name: 'นายวิเชียร ชวลิต', ministry: 'education', description: 'จัดการปัญหาการทุจริตสอบและการรับนักเรียนที่มีเส้นสาย', effect: { publicOpinionModifier: 4, badEventChanceModifier: -0.02, upkeepCost: 240000 } },
'education_39': { id: 'education_39', name: 'นายสุรินทร์ พิศสุวรรณ', ministry: 'education', description: 'เน้นการเชื่อมโยงการศึกษาไทยกับมาตรฐานสากลและอาเซียน', effect: { gdpGrowthModifier: 0.00001, eventChance_diplomacy: 0.04, upkeepCost: 260000 } },
'education_40': { id: 'education_40', name: 'นายจุติ ไกรฤกษ์', ministry: 'education', description: 'เน้นการจัดทำหลักสูตรการศึกษาด้านการป้องกันและปราบปรามการทุจริต', effect: { badEventChanceModifier: -0.03, upkeepCost: 200000 } },
'education_41': { id: 'education_41', name: 'นายชินภัทร ภูมิรัตน', ministry: 'education', description: 'อดีตปลัดกระทรวงฯ เน้นความต่อเนื่องของแผนงานการศึกษา', effect: { policySuccessBonus: 0.03, upkeepCost: 160000 } },
'education_42': { id: 'education_42', name: 'นายอภิชาติ จีระวุฒิ', ministry: 'education', description: 'เน้นการจัดทำหลักสูตรสำหรับโรงเรียนขนาดเล็กและพื้นที่ห่างไกล', effect: { happinessModifier: 2, upkeepCost: 180000 } },
'education_43': { id: 'education_43', name: 'นายพงษ์เทพ เทพกาญจนา ', ministry: 'education', description: 'ผู้เชี่ยวชาญด้านกฎหมาย เน้นการแก้ไขข้อพิพาทในวงการศึกษา', effect: { policySuccessBonus: 0.05, upkeepCost: 190000 } },
'education_44': { id: 'education_44', name: 'นายศุภชัย พานิชภักดิ์', ministry: 'education', description: 'ผู้เชี่ยวชาญด้านเศรษฐกิจโลก เน้นการสร้างหลักสูตรเพื่อการแข่งขันทางการค้า', effect: { gdpGrowthModifier: 0.000015, upkeepCost: 270000 } },
'education_45': { id: 'education_45', name: 'นายสมบัติ เทพสุทิน', ministry: 'education', description: 'เน้นการจัดสรรที่ดินราชพัสดุเพื่อใช้ประโยชน์ทางการศึกษา', effect: { eventChance_localEconomy: 0.01, upkeepCost: 250000 } },
'education_46': { id: 'education_46', name: 'นายสุริยะ จึงรุ่งเรืองกิจ', ministry: 'education', description: 'ส่งเสริมการศึกษาด้านวิศวกรรมและอุตสาหกรรมหนัก', effect: { businessEfficiency_factory: 0.08, upkeepCost: 260000 } },
'education_47': { id: 'education_47', name: 'นายชลน่าน ศรีแก้ว', ministry: 'education', description: 'เน้นการศึกษาด้านสาธารณสุขและการดูแลสุขภาพในโรงเรียน', effect: { happinessModifier: 3, upkeepCost: 220000 } },
'education_48': { id: 'education_48', name: 'นายปรีดี ดาวฉาย', ministry: 'education', description: 'เน้นการสร้างวินัยทางการเงินให้บุคลากรทางการศึกษา (ครู)', effect: { upkeepCostModifier: -0.03, upkeepCost: 180000 } },
'education_49': { id: 'education_49', name: 'นางสาวสุดารัตน์ เกยุราพันธุ์', ministry: 'education', description: 'เน้นการกระจายอำนาจให้โรงเรียนบริหารจัดการตัวเองได้', effect: { publicOpinionModifier: 3, upkeepCost: 230000 } },
'education_50': { id: 'education_50', name: 'นายสมพร อัศววิภาส', ministry: 'education', description: 'เน้นการพัฒนาสื่อและอุปกรณ์การเรียนการสอนที่ทันสมัย', effect: { businessEfficiency_tech: 0.03, upkeepCost: 210000 } },
'education_51': { id: 'education_51', name: 'นายอัครเดช วรภมรินทร์', ministry: 'education', description: 'เน้นการส่งเสริมการศึกษาในพื้นที่ภาคตะวันตกและชายแดน', effect: { publicOpinionModifier: 2, upkeepCost: 200000 } },
'education_52': { id: 'education_52', name: 'นายวีระยุทธ ดิษยะศริน', ministry: 'education', description: 'ส่งเสริมการศึกษาด้านการบินและอวกาศ', effect: { gdpGrowthModifier: 0.000005, upkeepCost: 240000 } },
'education_53': { id: 'education_53', name: 'นายอานนท์ นำภา', ministry: 'education', description: 'นักกิจกรรม เน้นการเรียกร้องสิทธิการแต่งกายและทรงผมนักเรียน', effect: { publicOpinionModifier: 6, happinessModifier: 2, upkeepCost: 250000 } },
'education_54': { id: 'education_54', name: 'นายวิรัช รัตนเศรษฐ', ministry: 'education', description: 'ผู้ประสานงาน เน้นการจัดสรรงบประมาณพัฒนาด้านการศึกษาในภูมิภาค', effect: { policySuccessBonus: 0.04, upkeepCost: 260000 } },
'education_55': { id: 'education_55', name: 'นายบรรยงค์ สุวรรณผ่อง', ministry: 'education', description: 'เน้นการใช้สื่อสารมวลชนเพื่อสร้างความตระหนักด้านการศึกษา', effect: { publicOpinionModifier: 3, upkeepCost: 170000 } },
'education_56': { id: 'education_56', name: 'นายอภิรักษ์ โกษะโยธิน', ministry: 'education', description: 'ส่งเสริมการเรียนรู้ด้านการจัดการเมืองและสิ่งแวดล้อมในเมือง', effect: { happinessModifier: 2, upkeepCost: 220000 } },
'education_57': { id: 'education_57', name: 'นายเฉลิมชัย ศรีอ่อน', ministry: 'education', description: 'เน้นการศึกษาด้านเกษตรกรรมสมัยใหม่และเทคโนโลยีชีวภาพ', effect: { employee_efficiency: 0.04, upkeepCost: 230000 } },
'education_58': { id: 'education_58', name: 'นายศุภชัย โพธิ์สุ', ministry: 'education', description: 'ผู้กว้างขวางภาคอีสาน เน้นการจัดสรรงบประมาณเพื่อศูนย์การเรียนรู้ชุมชน', effect: { eventChance_localEconomy: 0.03, upkeepCost: 240000 } },
'education_59': { id: 'education_59', name: 'นายณัฐพล นิมมานพัชรินทร์', ministry: 'education', description: 'ส่งเสริมการศึกษาด้านดิจิทัลและการพัฒนาซอฟต์แวร์', effect: { businessEfficiency_gamedev: 0.1, upkeepCost: 260000 } },
'education_60': { id: 'education_60', name: 'นายพรชัย รุจิประภา', ministry: 'education', description: 'เน้นการศึกษาที่เชื่อมโยงกับเขตพัฒนาเศรษฐกิจชายแดน', effect: { gdpGrowthModifier: 0.000009, upkeepCost: 210000 } },
'education_61': { id: 'education_61', name: 'นายสมบัติ ธำรงธัญวงศ์', ministry: 'education', description: 'นักวิชาการ เน้นการจัดทำดัชนีชี้วัดคุณภาพการศึกษาที่โปร่งใส', effect: { publicOpinionModifier: 3, policySuccessBonus: 0.04, upkeepCost: 190000 } },
'education_62': { id: 'education_62', name: 'นายพชร ยุติธรรมดำรง', ministry: 'education', description: 'เน้นการสอนด้านกฎหมายและธรรมาภิบาลในสถาบันอุดมศึกษา', effect: { badEventChanceModifier: -0.02, upkeepCost: 180000 } },
'education_63': { id: 'education_63', name: 'นายธีรภัทร ประยูรสิทธิ', ministry: 'education', description: 'เน้นการศึกษาด้านป่าไม้ การอนุรักษ์ และทรัพยากรธรรมชาติ', effect: { happinessModifier: 2, upkeepCost: 170000 } },
'education_64': { id: 'education_64', name: 'นายสุนทร ทิมวัน', ministry: 'education', description: 'ส่งเสริมการศึกษาด้านเทคโนโลยีสารสนเทศและการสื่อสาร (ICT)', effect: { businessEfficiency_tech: 0.05, upkeepCost: 220000 } },
'education_65': { id: 'education_65', name: 'นายวิลาศ จันทรพิทักษ์', ministry: 'education', description: 'เปิดโปงการทุจริตในโครงการจัดซื้อตำราและอุปกรณ์การศึกษา', effect: { publicOpinionModifier: 5, upkeepCostModifier: -0.05, upkeepCost: 230000 } },
'education_66': { id: 'education_66', name: 'นางสาวพะเยาว์ อัคฮาด', ministry: 'education', description: 'นักกิจกรรม เน้นการให้ความรู้ด้านสิทธิและกฎหมายในโรงเรียน', effect: { publicOpinionModifier: 4, upkeepCost: 210000 } },
'education_67': { id: 'education_67', name: 'นายชูวิทย์ กมลวิศิษฎ์', ministry: 'education', description: 'เน้นการปราบปรามการพนันและยาเสพติดในสถานศึกษา', effect: { badEventChanceModifier: -0.04, upkeepCost: 250000 } },
'education_68': { id: 'education_68', name: 'นายพิชัย นริพทะพันธุ์', ministry: 'education', description: 'เน้นการวิเคราะห์เศรษฐกิจและการลงทุนในการศึกษา', effect: { gdpGrowthModifier: 0.00001, upkeepCost: 200000 } },
'education_69': { id: 'education_69', name: 'นายประเสริฐ จันทรรวงทอง', ministry: 'education', description: 'ส่งเสริมการใช้แพลตฟอร์มดิจิทัลเพื่อการเรียนรู้แบบเปิด', effect: { businessEfficiency_tech: 0.04, happinessModifier: 1, upkeepCost: 220000 } },
'education_70': { id: 'education_70', name: 'นายอนุรักษ์ นิยมเวช', ministry: 'education', description: 'เน้นการไกล่เกลี่ยข้อพิพาทระหว่างครู ผู้ปกครอง และนักเรียน', effect: { happinessModifier: 3, upkeepCost: 180000 } },
'education_71': { id: 'education_71', name: 'ศ.ดร.ป๋วย อึ้งภากรณ์', ministry: 'education', description: 'นักเศรษฐศาสตร์และอดีตผู้ว่าฯ ธปท. เน้นความโปร่งใสและการพัฒนาชนบท', effect: { upkeepCostModifier: -0.05, badEventChanceModifier: -0.05, upkeepCost: 170000 } },
'education_72': { id: 'education_72', name: 'ศ.สัญญา ธรรมศักดิ์', ministry: 'education', description: 'อดีตอธิการบดีและนายกฯ เน้นหลักนิติรัฐและจริยธรรมของนักกฎหมาย', effect: { publicOpinionModifier: 5, policySuccessBonus: 0.07, upkeepCost: 190000 } },
'education_73': { id: 'education_73', name: 'ศ.ดร.วิจิตร ศรีสอ้าน', ministry: 'education', description: 'บิดาแห่งสหกิจศึกษาไทย เน้นการเรียนรู้เชื่อมโยงภาคปฏิบัติกับภาคอุตสาหกรรม', effect: { employee_efficiency: 0.08, gdpGrowthModifier: 0.000015, upkeepCost: 240000 } },
'education_74': { id: 'education_74', name: 'ศ.ดร.เกษม สุวรรณกุล', ministry: 'education', description: 'อดีตอธิการบดี เน้นการบริหารจัดการองค์กรท้องถิ่นอย่างมีประสิทธิภาพ', effect: { upkeepCostModifier: -0.06, upkeepCost: 160000 } },
'education_75': { id: 'education_75', name: 'ศ.ดร.เทียนฉาย กีระนันทน์', ministry: 'education', description: 'นักเศรษฐศาสตร์ เน้นการวิเคราะห์ตลาดแรงงานและการปรับโครงสร้างเศรษฐกิจ', effect: { businessEfficiency_all: 0.04, gdpGrowthModifier: 0.00001, upkeepCost: 220000 } },
'education_76': { id: 'education_76', name: 'ศ.ดร.สมคิด เลิศไพฑูรย์', ministry: 'education', description: 'อดีตอธิการบดีและนักกฎหมาย เน้นการปฏิรูปกฎหมายให้ทันสมัย', effect: { policySuccessBonus: 0.06, businessEfficiency_law_firm: 0.1, upkeepCost: 230000 } },
'education_77': { id: 'education_77', name: 'ศ.ดร.สุชัชวีร์ สุวรรณสวัสดิ์', ministry: 'education', description: 'อดีตอธิการบดี เน้นการใช้เทคโนโลยีและวิศวกรรมในการพัฒนาโครงสร้างพื้นฐาน', effect: { businessEfficiency_tech: 0.07, constructionCostModifier: -0.02, upkeepCost: 260000 } },
'education_78': { id: 'education_78', name: 'ศ.ดร.สุรินทร์ พิศสุวรรณ', ministry: 'education', description: 'อดีตเลขาธิการอาเซียน เน้นการทูตเชิงวัฒนธรรมและการเจรจาระหว่างประเทศ', effect: { eventChance_diplomacy: 0.07, publicOpinionModifier: 4, upkeepCost: 250000 } },
'education_79': { id: 'education_79', name: 'ศ.ดร.ชาญวิทย์ เกษตรศิริ', ministry: 'education', description: 'นักประวัติศาสตร์ เน้นการส่งเสริมเสรีภาพทางวิชาการและวิจารณ์', effect: { publicOpinionModifier: 5, happinessModifier: 2, upkeepCost: 190000 } },
'education_80': { id: 'education_80', name: 'รศ.ดร.ธัชชัย สุมิตร', ministry: 'education', description: 'นักวิทยาศาสตร์ เน้นการวิจัยและพัฒนาเทคโนโลยีพลังงานสะอาด', effect: { electricityCostModifier: -0.05, researchEfficiency: 0.08, upkeepCost: 270000 } },
'education_81': { id: 'education_81', name: 'รศ.ดร.จักรี ไชยพินิจ', ministry: 'education', description: 'นักรัฐศาสตร์ เน้นการวิเคราะห์ความสัมพันธ์ระหว่างประเทศและภูมิรัฐศาสตร์', effect: { eventChance_diplomacy: 0.05, policySuccessBonus: 0.03, upkeepCost: 200000 } },
'education_82': { id: 'education_82', name: 'ดร.ณัฐวุฒิ วงศ์เนียม', ministry: 'education', description: 'นักกฎหมายมหาชน เน้นการปฏิรูปรัฐธรรมนูญและกฎหมายปกครอง', effect: { publicOpinionModifier: 3, policySuccessBonus: 0.04, upkeepCost: 190000 } },
'education_83': { id: 'education_83', name: 'ผศ.ดร.ธนภัทร ชาตินักรบ', ministry: 'education', description: 'นักกฎหมายระหว่างประเทศ เน้นการคุ้มครองสิทธิมนุษยชนตามหลักสากล', effect: { happinessModifier: 3, eventChance_tradeDeal: 0.02, upkeepCost: 210000 } },
'education_84': { id: 'education_84', name: 'รศ.ดร.อนุสรณ์ ธรรมใจ', ministry: 'education', description: 'นักเศรษฐศาสตร์ เน้นการวิเคราะห์ตลาดเงินและนโยบายการคลังเพื่อแก้หนี้', effect: { debtPaymentModifier: -0.04, upkeepCostModifier: -0.02, upkeepCost: 180000 } },
'education_85': { id: 'education_85', name: 'รศ.ดร.ไชยันต์ ไชยพร', ministry: 'education', description: 'นักรัฐศาสตร์ เน้นการพัฒนาการเมืองการปกครองท้องถิ่นตามหลักทฤษฎี', effect: { publicOpinionModifier: 4, upkeepCost: 170000 } },
'education_86': { id: 'education_86', name: 'ศ.ดร.บัณฑิต เอื้ออาภรณ์', ministry: 'education', description: 'อดีตอธิการบดี เน้นการวิจัยด้านพลังงานและวิศวกรรมไฟฟ้า', effect: { electricityCostModifier: -0.04, researchEfficiency: 0.06, upkeepCost: 260000 } },
'education_87': { id: 'education_87', name: 'รศ.ดร.วิโรจ อิ่มพิทักษ์', ministry: 'education', description: 'อดีตอธิการบดี มก. เน้นการเกษตรสมัยใหม่และการใช้เทคโนโลยีชีวภาพ', effect: { businessEfficiency_agriculture: 0.07, upkeepCost: 250000 } },
'education_88': { id: 'education_88', name: 'ศ.ดร.กิตติพงษ์ กิตยารักษ์', ministry: 'education', description: 'ผู้เชี่ยวชาญด้านอาชญาวิทยา เน้นการปฏิรูปกระบวนการยุติธรรมทางอาญา', effect: { badEventChanceModifier: -0.04, businessEfficiency_law_firm: 0.12, upkeepCost: 270000 } },
'education_89': { id: 'education_89', name: 'ศ.ดร.สมหวัง พิธิยานุวัฒน์', ministry: 'education', description: 'ผู้เชี่ยวชาญด้านการประเมินคุณภาพการศึกษา (สมศ.) เน้นการวัดผลที่เป็นรูปธรรม', effect: { policySuccessBonus: 0.05, employee_efficiency: 0.03, upkeepCost: 210000 } },
'education_90': { id: 'education_90', name: 'ศ.พิเศษ บวรศักดิ์ อุวรรณโณ', ministry: 'education', description: 'นักกฎหมายมหาชน เน้นการปฏิรูปการบริหารรัฐกิจและวัฒนธรรมองค์กร', effect: { upkeepCostModifier: -0.03, publicOpinionModifier: 3, upkeepCost: 220000 } },


// 18. กระทรวงสาธารณสุข (public_health)
'public_health_01': { id: 'public_health_01', name: 'นพ.ชลน่าน ศรีแก้ว', ministry: 'public_health', description: 'ผลักดันบัตรประชาชนใบเดียวรักษาทุกที่ เพิ่มความสุข', effect: { happinessModifier: 5, upkeepCostModifier: 0.03, upkeepCost: 320000 } },
'public_health_02': { id: 'public_health_02', name: 'นายอนุทิน ชาญวีรกูล', ministry: 'public_health', description: 'เน้นนโยบายกัญชา เพิ่ม GDP แต่มีความเสี่ยง', effect: { gdpGrowthModifier: 0.00002, badEventChanceModifier: 0.02, upkeepCost: 280000 } },
'public_health_03': { id: 'public_health_03', name: 'นพ.ปิยะสกล สกลสัตยาทร', ministry: 'public_health', description: 'คณบดีแพทย์ผู้เชี่ยวชาญ เพิ่มประสิทธิภาพ รพ.', effect: { businessEfficiency_hospital: 0.15, upkeepCost: 250000 } },
'public_health_04': { id: 'public_health_04', name: 'นพ.ประดิษฐ สินธวณรงค์', ministry: 'public_health', description: 'บริหารจัดการงบประมาณ สธ. ได้ดีเยี่ยม', effect: { upkeepCostModifier: -0.1, upkeepCost: 180000 } },
'public_health_05': { id: 'public_health_05', name: 'นายวิทยา บุรณศิริ', ministry: 'public_health', description: 'ส่งเสริมสุขภาพเชิงรุก ลดค่าใช้จ่ายระยะยาว', effect: { upkeepCostModifier: -0.05, happinessModifier: 1, upkeepCost: 190000 } },
'public_health_06': { id: 'public_health_06', name: 'นายจุรินทร์ ลักษณวิศิษฏ์', ministry: 'public_health', description: 'เน้นการเข้าถึงยาและเวชภัณฑ์', effect: { publicOpinionModifier: 3, upkeepCost: 210000 } },
'public_health_07': { id: 'public_health_07', name: 'คุณหญิงสุดารัตน์ เกยุราพันธุ์', ministry: 'public_health', description: 'ผู้ริเริ่ม 30 บาทรักษาทุกโรค เพิ่มความนิยมมหาศาล', effect: { publicOpinionModifier: 6, upkeepCostModifier: 0.05, upkeepCost: 350000 } },
'public_health_08': { id: 'public_health_08', name: 'นายรักเกียรติ สุขธนะ', ministry: 'public_health', description: 'คดีทุจริตยา เพิ่ม Event คอรัปชั่น', effect: { badEventChanceModifier: 0.08, publicOpinionModifier: -5, upkeepCost: 400000 } },
'public_health_09': { id: 'public_health_09', name: 'นายมนตรี พงษ์พานิช', ministry: 'public_health', description: 'ดูแล อสม. เพิ่มประสิทธิภาพสาธารณสุขชุมชน', effect: { happinessModifier: 2, upkeepCost: 170000 } },
'public_health_10': { id: 'public_health_10', name: 'นพ.สุรวิทย์ คนสมบูรณ์', ministry: 'public_health', description: 'ควบคุมโรคระบาดได้ดี ลดความเสี่ยง', effect: { badEventChanceModifier: -0.05, upkeepCost: 230000 } },
'public_health_11': { id: 'public_health_11', name: 'ศ.นพ.ภิรมย์ กมลรัตนกุล', ministry: 'public_health', description: 'อดีตอธิการบดี จุฬาฯ เน้นการวิจัยและนวัตกรรมทางการแพทย์', effect: { researchEfficiency: 0.1, businessEfficiency_hospital: 0.05, upkeepCost: 280000 } },
'public_health_12': { id: 'public_health_12', name: 'ศ.นพ.ยงยุทธ สัจจวาณิชย์', ministry: 'public_health', description: 'อดีตผู้บริหาร มช. เน้นการกระจายบุคลากรแพทย์สู่ภูมิภาค', effect: { employee_efficiency: 0.08, publicOpinionModifier: 2, upkeepCost: 240000 } },
'public_health_13': { id: 'public_health_13', name: 'ศ.ดร.นพ.ประสิทธิ์ วัฒนาภา', ministry: 'public_health', description: 'ผู้บริหาร รพ.ศิริราช เน้นการจัดการโรคอุบัติใหม่และการแพทย์เฉพาะทาง', effect: { badEventChanceModifier: -0.05, businessEfficiency_hospital: 0.12, upkeepCost: 300000 } },
'public_health_14': { id: 'public_health_14', name: 'รศ.นพ.ฉันชาย สิทธิพันธุ์', ministry: 'public_health', description: 'ผู้บริหาร รพ.จุฬาฯ เน้นการพัฒนาบุคลากรและการบริการสู่สากล', effect: { publicOpinionModifier: 3, employee_efficiency: 0.07, upkeepCost: 270000 } },
'public_health_15': { id: 'public_health_15', name: 'นพ.สุภัทร ฮาสุวรรณกิจ', ministry: 'public_health', description: 'ผู้อำนวยการ รพ.ชุมชน เน้นการสนับสนุนโรงพยาบาลระดับอำเภอ', effect: { happinessModifier: 4, upkeepCostModifier: 0.02, upkeepCost: 220000 } },
'public_health_16': { id: 'public_health_16', name: 'นพ.สมศักดิ์ ชุณหรัศมิ์', ministry: 'public_health', description: 'อดีต รมช.สธ. เน้นการปฏิรูประบบสุขภาพภาคประชาชน', effect: { policySuccessBonus: 0.05, publicOpinionModifier: 3, upkeepCost: 200000 } },
'public_health_17': { id: 'public_health_17', name: 'นพ.ปราชญ์ บุณยวงศ์วิโรจน์', ministry: 'public_health', description: 'อดีตปลัด สธ. เน้นความโปร่งใสในการจัดซื้อจัดจ้างยาและเวชภัณฑ์', effect: { upkeepCostModifier: -0.06, badEventChanceModifier: -0.04, upkeepCost: 180000 } },
'public_health_18': { id: 'public_health_18', name: 'นพ.โสภณ เมฆธน', ministry: 'public_health', description: 'อดีตปลัด สธ. เน้นการบูรณาการระบบสุขภาพทุกระดับ', effect: { businessEfficiency_hospital: 0.08, upkeepCost: 190000 } },
'public_health_19': { id: 'public_health_19', name: 'นพ.โอภาส การย์กวินพงศ์', ministry: 'public_health', description: 'ผู้เชี่ยวชาญด้านระบาดวิทยา เน้นการรับมือโรคอุบัติใหม่ได้รวดเร็ว', effect: { badEventChanceModifier: -0.07, upkeepCost: 250000 } },
'public_health_20': { id: 'public_health_20', name: 'นพ.ไพศาล ดั่นคุ้ม', ministry: 'public_health', description: 'อดีตเลขาธิการ อย. เน้นการกำกับดูแลผลิตภัณฑ์สุขภาพและอาหารให้ปลอดภัย', effect: { badEventChanceModifier: -0.03, publicOpinionModifier: 2, upkeepCost: 210000 } },
'public_health_21': { id: 'public_health_21', name: 'นพ.วรงค์ เดชกิจวิกรม', ministry: 'public_health', description: 'แพทย์ชนบท เน้นการดูแลสุขภาพและปราบปรามยาเสพติดในชุมชน', effect: { badEventChanceModifier: -0.04, upkeepCost: 230000 } },
'public_health_22': { id: 'public_health_22', name: 'นพ.วิชัย ลิ้มไพบูลย์', ministry: 'public_health', description: 'แพทย์ผู้เชี่ยวชาญด้านนโยบายสาธารณสุข เน้นสิทธิผู้ป่วยและการคุ้มครองผู้บริโภค', effect: { happinessModifier: 3, policySuccessBonus: 0.03, upkeepCost: 190000 } },
'public_health_23': { id: 'public_health_23', name: 'นพ.พลเดช ปิ่นประทีป', ministry: 'public_health', description: 'เน้นการส่งเสริมสุขภาพเชิงป้องกันและการสร้างความเข้มแข็งของชุมชน', effect: { upkeepCostModifier: -0.05, happinessModifier: 2, upkeepCost: 180000 } },
'public_health_24': { id: 'public_health_24', name: 'นพ.ประเวศ วะสี', ministry: 'public_health', description: 'ปราชญ์ด้านสาธารณสุข เน้นการปฏิรูปโครงสร้างสังคมและสุขภาพ', effect: { publicOpinionModifier: 6, policySuccessBonus: 0.06, upkeepCost: 260000 } },
'public_health_25': { id: 'public_health_25', name: 'นพ.มงคล ณ สงขลา', ministry: 'public_health', description: 'อดีต รมต. เน้นการคุ้มครองสิทธิบัตรยาเพื่อการเข้าถึงยาที่ราคาถูก', effect: { publicOpinionModifier: 4, upkeepCostModifier: -0.03, upkeepCost: 220000 } },
'public_health_26': { id: 'public_health_26', name: 'นพ.ธีระวัฒน์ เหมะจุฑา', ministry: 'public_health', description: 'อาจารย์แพทย์ผู้เชี่ยวชาญด้านโรคสมอง เน้นการวิจัยรักษาโรคยาก', effect: { researchEfficiency: 0.07, badEventChanceModifier: -0.02, upkeepCost: 250000 } },
'public_health_27': { id: 'public_health_27', name: 'รศ.นพ.กำจร ตติยกวี', ministry: 'public_health', description: 'เน้นการพัฒนาการแพทย์ในเขตชนบทและโครงการแพทย์เพิ่มพูนทักษะ', effect: { employee_efficiency: 0.06, upkeepCost: 200000 } },
'public_health_28': { id: 'public_health_28', name: 'นพ.สุรพงษ์ สืบวงศ์ลี', ministry: 'public_health', description: 'ผู้เชี่ยวชาญด้าน IT สุขภาพ เน้นการใช้ข้อมูลดิจิทัลในระบบโรงพยาบาล', effect: { businessEfficiency_tech: 0.08, businessEfficiency_hospital: 0.1, upkeepCost: 280000 } },
'public_health_29': { id: 'public_health_29', name: 'นพ.ธนรักษ์ ผลิพัฒน์', ministry: 'public_health', description: 'ผู้เชี่ยวชาญด้านระบาดวิทยา เน้นการป้องกันและควบคุมโรคติดต่อในระดับประเทศ', effect: { badEventChanceModifier: -0.05, upkeepCost: 240000 } },
'public_health_30': { id: 'public_health_30', name: 'นพ.วิทิต อรรถเวชกุล', ministry: 'public_health', description: 'อดีตผู้บริหารองค์การเภสัชกรรม เน้นการผลิตยาและวัคซีนภายในประเทศ', effect: { gdpGrowthModifier: 0.000015, researchEfficiency: 0.05, upkeepCost: 260000 } },
'public_health_31': { id: 'public_health_31', name: 'ศ.นพ.เกียรติคุณ อมร ลีลารัศมี', ministry: 'public_health', description: 'อดีตนายกแพทยสภา เน้นการควบคุมมาตรฐานวิชาชีพแพทย์', effect: { policySuccessBonus: 0.04, upkeepCost: 190000 } },
'public_health_32': { id: 'public_health_32', name: 'รศ.นพ.ฉันทป สุวรรณรัตน์', ministry: 'public_health', description: 'อาจารย์แพทย์ เน้นการพัฒนาหลักสูตรและการเรียนการสอนทางการแพทย์', effect: { employee_efficiency: 0.07, upkeepCost: 210000 } },
'public_health_33': { id: 'public_health_33', name: 'นพ.เฉลิมชัย บุญยะลีพรรณ', ministry: 'public_health', description: 'อดีต ส.ว. และแพทย์ เน้นการตรวจสอบนโยบายสุขภาพในสภา', effect: { publicOpinionModifier: 2, upkeepCost: 180000 } },
'public_health_34': { id: 'public_health_34', name: 'นพ.พรชัย สิทธิศรัณย์', ministry: 'public_health', description: 'เน้นการจัดการสุขภาพของผู้สูงอายุและโรคเรื้อรัง (NCDs)', effect: { upkeepCostModifier: -0.07, upkeepCost: 170000 } },
'public_health_35': { id: 'public_health_35', name: 'นพ.บุญชัย โชควัฒนา', ministry: 'public_health', description: 'นักธุรกิจและแพทย์ เน้นการส่งเสริมธุรกิจผลิตภัณฑ์เพื่อสุขภาพและเวลเนสส์', effect: { gdpGrowthModifier: 0.00001, businessCost_all: -0.01, upkeepCost: 200000 } },
'public_health_36': { id: 'public_health_36', name: 'นพ.สมชาย ตั้งบุญญาทิพย์', ministry: 'public_health', description: 'เน้นการดูแลสุขภาพแรงงานและสิทธิประกันสังคม', effect: { publicOpinionModifier: 3, upkeepCost: 220000 } },
'public_health_37': { id: 'public_health_37', name: 'นพ.ศุภชัย ศรีศุภอักษร', ministry: 'public_health', description: 'เน้นการพัฒนาและบริหารจัดการระบบการเงินการคลังในระบบ 30 บาท', effect: { upkeepCostModifier: 0.01, policySuccessBonus: 0.03, upkeepCost: 250000 } },
'public_health_38': { id: 'public_health_38', name: 'นพ.จเด็จ ธรรมธัชอารี', ministry: 'public_health', description: 'ผู้บริหาร สปสช. เน้นการขยายสิทธิประโยชน์หลักประกันสุขภาพ', effect: { happinessModifier: 4, upkeepCostModifier: 0.04, upkeepCost: 290000 } },
'public_health_39': { id: 'public_health_39', name: 'นพ.ธเรศ กรัษนัยรวิวงค์', ministry: 'public_health', description: 'เน้นการควบคุมสถานพยาบาลเอกชนและการแพทย์ทางเลือก', effect: { badEventChanceModifier: -0.02, gdpGrowthModifier: 0.000005, upkeepCost: 230000 } },
'public_health_40': { id: 'public_health_40', name: 'นพ.โชคชัย เมธาพัธนะ', ministry: 'public_health', description: 'ผู้เชี่ยวชาญด้านการแพทย์ฉุกเฉิน เน้นการพัฒนาระบบกู้ชีพและ EMS', effect: { badEventChanceModifier: -0.03, upkeepCost: 210000 } },
'public_health_41': { id: 'public_health_41', name: 'รศ.นพ.อดุลย์ วิริยเวชกุล', ministry: 'public_health', description: 'เน้นการวิจัยทางคลินิกและสร้างองค์ความรู้ใหม่', effect: { researchEfficiency: 0.08, upkeepCost: 260000 } },
'public_health_42': { id: 'public_health_42', name: 'นพ.อุดม คชินทร', ministry: 'public_health', description: 'อดีต รมช.ศธ. เน้นการปฏิรูประบบการศึกษาแพทย์และพยาบาล', effect: { employee_efficiency: 0.06, policySuccessBonus: 0.04, upkeepCost: 240000 } },
'public_health_43': { id: 'public_health_43', name: 'ศ.นพ.ภิรมย์ กมลรัตนกุล (คนเก่า)', ministry: 'public_health', description: 'เน้นการสร้างความร่วมมือด้านสาธารณสุขกับประเทศเพื่อนบ้าน', effect: { eventChance_diplomacy: 0.03, upkeepCost: 220000 } },
'public_health_44': { id: 'public_health_44', name: 'นพ.วิวัฒน์ โรจนพิทยากร', ministry: 'public_health', description: 'ผู้เชี่ยวชาญด้านโรคเอดส์ เน้นการป้องกันและบำบัดผู้ติดเชื้อ/ติดยาเสพติด', effect: { happinessModifier: 3, badEventChanceModifier: -0.03, upkeepCost: 230000 } },
'public_health_45': { id: 'public_health_45', name: 'นพ.ม.ล.สมชาย จาตุรงคกุล', ministry: 'public_health', description: 'เน้นการจัดทำบัญชีต้นทุนสุขภาพและวิเคราะห์ความยั่งยืนทางการเงิน', effect: { upkeepCostModifier: -0.04, upkeepCost: 180000 } },
'public_health_46': { id: 'public_health_46', name: 'นพ.ณรงค์ สหเมธาพัฒน์', ministry: 'public_health', description: 'อดีตปลัด สธ. เน้นการส่งเสริมคุณธรรมและธรรมาภิบาลในระบบสุขภาพ', effect: { publicOpinionModifier: 4, upkeepCost: 190000 } },
'public_health_47': { id: 'public_health_47', name: 'นพ.วิชัย เทียนถาวร', ministry: 'public_health', description: 'อดีต รมช.สธ. เน้นการพัฒนาโรงพยาบาลในพื้นที่ชนบทและห่างไกล', effect: { happinessModifier: 2, upkeepCost: 200000 } },
'public_health_48': { id: 'public_health_48', name: 'นพ.ธงชัย เลิศวิไลรัตนพงศ์', ministry: 'public_health', description: 'เน้นการดูแลสุขภาพของกลุ่มชาติพันธุ์และคนไร้สัญชาติ', effect: { publicOpinionModifier: 3, upkeepCost: 210000 } },
'public_health_49': { id: 'public_health_49', name: 'นพ.สุพรรณ ศรีธรรมมา', ministry: 'public_health', description: 'เน้นการสร้างเครือข่ายโรงพยาบาลในเขตสุขภาพให้มีประสิทธิภาพ', effect: { businessEfficiency_hospital: 0.06, upkeepCost: 230000 } },
'public_health_50': { id: 'public_health_50', name: 'นพ.ไพจิตร์ วราชิต', ministry: 'public_health', description: 'อดีตปลัด สธ. เน้นการจัดสรรทรัพยากรด้านสุขภาพอย่างเป็นธรรม', effect: { policySuccessBonus: 0.04, upkeepCost: 180000 } },
'public_health_51': { id: 'public_health_51', name: 'นพ.สุรพร ลีลาพรพิสิฐ', ministry: 'public_health', description: 'ผู้เชี่ยวชาญด้านสุขภาพภาคใต้ เน้นการแก้ปัญหาสุขภาพในพื้นที่ 3 จังหวัด', effect: { badEventChanceModifier: -0.02, upkeepCost: 240000 } },
'public_health_52': { id: 'public_health_52', name: 'นพ.วิชัย ตันไพจิตร', ministry: 'public_health', description: 'เน้นการพัฒนาระบบห้องปฏิบัติการทางการแพทย์และมาตรฐานการตรวจวินิจฉัย', effect: { researchEfficiency: 0.05, upkeepCost: 220000 } },
'public_health_53': { id: 'public_health_53', name: 'นพ.อำนวย กาจีนะ (คนเก่า)', ministry: 'public_health', description: 'เน้นการควบคุมโรคที่มาจากการประกอบอาชีพและสิ่งแวดล้อม', effect: { badEventChanceModifier: -0.03, happinessModifier: 1, upkeepCost: 200000 } },
'public_health_54': { id: 'public_health_54', name: 'นพ.เฉลิมชัย กิตติสาร', ministry: 'public_health', description: 'เน้นการพัฒนาเทคโนโลยีการแพทย์และอุปกรณ์ทางการแพทย์ภายในประเทศ', effect: { gdpGrowthModifier: 0.00001, upkeepCost: 250000 } },
'public_health_55': { id: 'public_health_55', name: 'นพ.ยง ภู่วรวรรณ', ministry: 'public_health', description: 'ศ.ผู้เชี่ยวชาญด้านไวรัสวิทยา เน้นการวิจัยและให้ความรู้ด้านโรคติดต่อทางเดินหายใจ', effect: { researchEfficiency: 0.12, publicOpinionModifier: 4, upkeepCost: 290000 } },
'public_health_56': { id: 'public_health_56', name: 'นพ.ธีระเกียรติ เจริญเศรษฐศิลป์', ministry: 'public_health', description: 'อดีต รมว.ศธ. เน้นการสร้างทัศนคติที่ดีต่อวิทยาศาสตร์และสุขภาพในเยาวชน', effect: { happinessModifier: 2, upkeepCost: 180000 } },
'public_health_57': { id: 'public_health_57', name: 'นพ.อภิชาติ สุคนธา', ministry: 'public_health', description: 'เน้นการสร้างความเข้มแข็งของระบบหลักประกันสุขภาพแรงงานต่างด้าว', effect: { badEventChanceModifier: -0.01, upkeepCostModifier: 0.01, upkeepCost: 220000 } },
'public_health_58': { id: 'public_health_58', name: 'นพ.สุขุม กาญจนพิมาย', ministry: 'public_health', description: 'อดีตปลัด สธ. เน้นการบริหารจัดการสาธารณสุขในเขตเมืองและ กทม.', effect: { businessEfficiency_hospital: 0.07, upkeepCost: 240000 } },
'public_health_59': { id: 'public_health_59', name: 'นพ.สมชาย ตั้งบุญญาทิพย์ (คนเก่า)', ministry: 'public_health', description: 'เน้นการดูแลสุขภาพช่องปากและทันตกรรมในระบบหลักประกันสุขภาพ', effect: { happinessModifier: 2, upkeepCost: 200000 } },
'public_health_60': { id: 'public_health_60', name: 'นพ.ประพนธ์ ตั้งศรีสวัสดิ์', ministry: 'public_health', description: 'เน้นการพัฒนาระบบบริการผู้ป่วยนอกและลดความแออัดของโรงพยาบาล', effect: { businessEfficiency_hospital: 0.08, upkeepCostModifier: -0.03, upkeepCost: 190000 } },
'public_health_61': { id: 'public_health_61', name: 'นพ.พิสนธิ์ อัครวิมุต', ministry: 'public_health', description: 'ผู้เชี่ยวชาญด้านการแพทย์ปฐมภูมิ เน้นการดูแลสุขภาพตั้งแต่บ้าน', effect: { publicOpinionModifier: 3, upkeepCost: 180000 } },
'public_health_62': { id: 'public_health_62', name: 'นพ.ภักดี โป่งเทียม', ministry: 'public_health', description: 'เน้นการตรวจสอบการทุจริตในระบบประกันสุขภาพของข้าราชการ', effect: { badEventChanceModifier: -0.04, publicOpinionModifier: 3, upkeepCost: 230000 } },
'public_health_63': { id: 'public_health_63', name: 'นพ.ธวัช สุนทราจารย์', ministry: 'public_health', description: 'เน้นการบริหารจัดการระบบยาให้มีประสิทธิภาพและเพียงพอต่อความต้องการ', effect: { upkeepCostModifier: -0.05, upkeepCost: 200000 } },
'public_health_64': { id: 'public_health_64', name: 'นพ.อภิชาติ พิศวาส', ministry: 'public_health', description: 'เน้นการสร้างความร่วมมือกับองค์การอนามัยโลก (WHO) และองค์กรนานาชาติ', effect: { eventChance_diplomacy: 0.04, upkeepCost: 220000 } },
'public_health_65': { id: 'public_health_65', name: 'นพ.สุวรรณชัย วัฒนายิ่งเจริญชัย', ministry: 'public_health', description: 'เน้นการส่งเสริมสุขภาพและป้องกันโรคในระดับพื้นที่และชุมชน', effect: { happinessModifier: 3, upkeepCost: 190000 } },
'public_health_66': { id: 'public_health_66', name: 'นพ.ณรงค์ สายวงศ์', ministry: 'public_health', description: 'เน้นการพัฒนาระบบข้อมูลสุขภาพอิเล็กทรอนิกส์ของประชาชน', effect: { businessEfficiency_tech: 0.06, upkeepCost: 240000 } },
'public_health_67': { id: 'public_health_67', name: 'นพ.สุรพร ลีลาพรพิสิฐ (คนเก่า)', ministry: 'public_health', description: 'เน้นการดูแลสุขภาพของประชาชนในพื้นที่เกษตรกรรมและชนบท', effect: { publicOpinionModifier: 2, upkeepCost: 180000 } },
'public_health_68': { id: 'public_health_68', name: 'นพ.ธีระเกียรติ เจริญเศรษฐศิลป์ (คนเก่า)', ministry: 'public_health', description: 'เน้นการสร้างวินัยด้านสุขภาพในโรงเรียน', effect: { badEventChanceModifier: -0.01, upkeepCost: 170000 } },
'public_health_69': { id: 'public_health_69', name: 'นพ.ปรีชา มุสิกุล', ministry: 'public_health', description: 'แพทย์ชนบท เน้นการสร้างระบบการดูแลสุขภาพที่เข้าถึงได้ง่ายในพื้นที่ห่างไกล', effect: { happinessModifier: 4, upkeepCost: 220000 } },
'public_health_70': { id: 'public_health_70', name: 'นพ.ปิยะสกล สกลสัตยาทร (คนใหม่)', ministry: 'public_health', description: 'ศ.ผู้บริหาร รพ. เน้นการลงทุนในเทคโนโลยีการแพทย์ขั้นสูงเพื่อเป็น Medical Hub', effect: { gdpGrowthModifier: 0.000018, businessEfficiency_hospital: 0.15, upkeepCost: 320000 } },

// 19. กระทรวงอุตสาหกรรม (industry)
'industry_01': { id: 'industry_01', name: 'นางสาวพิมพ์ภัทรา วิชัยกุล', ministry: 'industry', description: 'ส่งเสริม SME เพิ่มการเติบโตของเศรษฐกิจฐานราก', effect: { gdpGrowthModifier: 0.000015, upkeepCost: 220000 } },
'industry_02': { id: 'industry_02', name: 'นายสุริยะ จึงรุ่งเรืองกิจ', ministry: 'industry', description: 'ผลักดัน EEC ดึงดูดการลงทุน เพิ่ม GDP ก้าวกระโดด', effect: { gdpGrowthModifier: 0.00003, upkeepCost: 350000 } },
'industry_03': { id: 'industry_03', name: 'นายอุตตม สาวนายน', ministry: 'industry', description: 'ส่งเสริมอุตสาหกรรม S-Curve เพิ่มประสิทธิภาพ Tech', effect: { businessEfficiency_tech: 0.1, upkeepCost: 280000 } },
'industry_04': { id: 'industry_04', name: 'นางอรรชกา สีบุญเรือง', ministry: 'industry', description: 'ข้าราชการเก่า เน้นวางมาตรฐานอุตสาหกรรม', effect: { businessEfficiency_factory: 0.08, upkeepCost: 180000 } },
'industry_05': { id: 'industry_05', name: 'นายจักรมณฑ์ ผาสุกวนิช', ministry: 'industry', description: 'ผ่อนคลายกฎระเบียบโรงงาน ลดต้นทุน แต่เสี่ยงปัญหาสิ่งแวดล้อม', effect: { businessCost_factory: -0.08, badEventChanceModifier: 0.02, upkeepCost: 250000 } },
'industry_06': { id: 'industry_06', name: 'นายประเสริฐ บุญชัยสุข', ministry: 'industry', description: 'ดูแลผู้ประกอบการรายย่อย เพิ่มความนิยม', effect: { publicOpinionModifier: 3, upkeepCost: 190000 } },
'industry_07': { id: 'industry_07', name: 'นพ.วรรณรัตน์ ชาญนุกูล', ministry: 'industry', description: 'เน้นอุตสาหกรรมชีวภาพและการแพทย์', effect: { businessEfficiency_hospital: 0.08, upkeepCost: 260000 } },
'industry_08': { id: 'industry_08', name: 'นายโฆสิต ปั้นเปี่ยมรัษฎ์', ministry: 'industry', description: 'นักเศรษฐศาสตร์ เน้นการพัฒนาที่ยั่งยืน', effect: { gdpGrowthModifier: 0.00001, upkeepCost: 170000 } },
'industry_09': { id: 'industry_09', name: 'นายสุวัจน์ ลิปตพัลลภ', ministry: 'industry', description: 'ส่งเสริมอุตสาหกรรมในพื้นที่โคราช', effect: { tempModifier: 0.005, upkeepCost: 240000 } },
'industry_10': { id: 'industry_10', name: 'นายสมศักดิ์ เทพสุทิน', ministry: 'industry', description: 'สนับสนุนอุตสาหกรรมก่อสร้าง', effect: { businessEfficiency_construction: 0.1, upkeepCost: 270000 } },
'industry_11': { id: 'industry_11', name: 'นายกอบศักดิ์ ภูตระกูล', ministry: 'industry', description: 'ส่งเสริมการใช้สินเชื่อและแหล่งทุนดอกเบี้ยต่ำสำหรับ SMEs', effect: { businessCost_factory: -0.05, gdpGrowthModifier: 0.000018, upkeepCost: 230000 } },
'industry_12': { id: 'industry_12', name: 'นางสาวดวงพร สุวรรณรักษ์', ministry: 'industry', description: 'เน้นการพัฒนาผู้ประกอบการรุ่นใหม่ (Start-ups) ให้เชื่อมโยงกับอุตสาหกรรมเดิม', effect: { businessEfficiency_tech: 0.07, gdpGrowthModifier: 0.000012, upkeepCost: 210000 } },
'industry_13': { id: 'industry_13', name: 'นายสุวิทย์ เมษินทรีย์', ministry: 'industry', description: 'ผลักดันนโยบายเศรษฐกิจหมุนเวียน (Circular Economy) ในภาคอุตสาหกรรม', effect: { businessCost_factory: -0.03, publicOpinionModifier: 2, upkeepCost: 200000 } },
'industry_14': { id: 'industry_14', name: 'นายสมคิด จาตุศรีพิทักษ์', ministry: 'industry', description: 'วางยุทธศาสตร์พัฒนาอุตสาหกรรมครบวงจร 4.0 เน้นการส่งออก', effect: { gdpGrowthModifier: 0.000025, businessEfficiency_factory: 0.05, upkeepCost: 320000 } },
'industry_15': { id: 'industry_15', name: 'นายไพรินทร์ ชูโชติถาวร', ministry: 'industry', description: 'ผู้เชี่ยวชาญด้านพลังงาน เน้นการส่งเสริมอุตสาหกรรมยานยนต์ไฟฟ้า (EV)', effect: { businessEfficiency_tech: 0.12, electricityCostModifier: 0.03, upkeepCost: 290000 } },
'industry_16': { id: 'industry_16', name: 'นายวีรศักดิ์ หวังศุภกิจโกศล', ministry: 'industry', description: 'ส่งเสริมอุตสาหกรรมเกษตรแปรรูปและอาหารฮาลาลในภูมิภาค', effect: { gdpGrowthModifier: 0.00001, eventChance_tradeDeal: 0.02, upkeepCost: 220000 } },
'industry_17': { id: 'industry_17', name: 'นางสาวกุลยา ตันติเตมิท', ministry: 'industry', description: 'ใช้มาตรการทางภาษีเพื่อส่งเสริมอุตสาหกรรมสีเขียวและเป็นมิตรกับสิ่งแวดล้อม', effect: { businessCost_factory: 0.04, publicOpinionModifier: 3, upkeepCost: 240000 } },
'industry_18': { id: 'industry_18', name: 'นายกฤษฎา บุญราช', ministry: 'industry', description: 'เน้นการดูแลด้านกฎหมายและลดความขัดแย้งเรื่องโรงงานกับชุมชน', effect: { happinessModifier: 2, upkeepCost: 180000 } },
'industry_19': { id: 'industry_19', name: 'นายจาตุรนต์ ฉายแสง', ministry: 'industry', description: 'เน้นการพัฒนาอุตสาหกรรมในภาคตะวันออกให้เชื่อมโยงกับการศึกษาและแรงงาน', effect: { employee_efficiency: 0.05, upkeepCost: 210000 } },
'industry_20': { id: 'industry_20', name: 'นายสนธิรัตน์ สนธิจิรวงศ์', ministry: 'industry', description: 'ผลักดันอุตสาหกรรมขนาดกลางและเล็กให้เข้าถึงตลาดค้าปลีกขนาดใหญ่', effect: { businessCost_retail: -0.04, gdpGrowthModifier: 0.00001, upkeepCost: 200000 } },
'industry_21': { id: 'industry_21', name: 'นายสนั่น อังอุบลกุล', ministry: 'industry', description: 'นักธุรกิจ เน้นการเปิดเสรีและการลดขั้นตอนการขออนุญาตโรงงาน', effect: { businessCost_factory: -0.04, policySuccessBonus: 0.03, upkeepCost: 230000 } },
'industry_22': { id: 'industry_22', name: 'นายศุภชัย พานิชภักดิ์', ministry: 'industry', description: 'ผู้เชี่ยวชาญด้าน WTO เน้นการกำหนดนโยบายอุตสาหกรรมที่สอดคล้องกับกฎหมายโลก', effect: { policySuccessBonus: 0.06, upkeepCost: 260000 } },
'industry_23': { id: 'industry_23', name: 'นายบัญญัติ บรรทัดฐาน', ministry: 'industry', description: 'นักการเมืองอาวุโส เน้นการสร้างความเชื่อมั่นในอุตสาหกรรมภาคใต้', effect: { publicOpinionModifier: 2, upkeepCost: 190000 } },
'industry_24': { id: 'industry_24', name: 'นายอานันท์ ปันยารชุน', ministry: 'industry', description: 'ผู้ทรงคุณวุฒิ เน้นการพัฒนาอุตสาหกรรมที่ยั่งยืนและรับผิดชอบต่อสังคม', effect: { publicOpinionModifier: 5, upkeepCost: 280000 } },
'industry_25': { id: 'industry_25', name: 'นายไตรรงค์ สุวรรณคีรี', ministry: 'industry', description: 'นักเศรษฐศาสตร์ เน้นการคำนวณผลตอบแทนการลงทุนในอุตสาหกรรมเป้าหมาย', effect: { gdpGrowthModifier: 0.000013, upkeepCost: 180000 } },
'industry_26': { id: 'industry_26', name: 'นายวิเชียร ชวลิต', ministry: 'industry', description: 'เน้นการตรวจสอบการออกใบอนุญาตโรงงานที่ไม่โปร่งใส', effect: { badEventChanceModifier: -0.03, publicOpinionModifier: 4, upkeepCost: 210000 } },
'industry_27': { id: 'industry_27', name: 'นายประเสริฐ จันทรรวงทอง', ministry: 'industry', description: 'ส่งเสริมอุตสาหกรรมดิจิทัลและการประยุกต์ใช้ในภาคการผลิต', effect: { businessEfficiency_tech: 0.08, upkeepCost: 240000 } },
'industry_28': { id: 'industry_28', name: 'นายอนุรักษ์ นิยมเวช', ministry: 'industry', description: 'เน้นการจัดการข้อพิพาทระหว่างโรงงานกับสหภาพแรงงาน', effect: { businessCost_factory: -0.02, happinessModifier: 1, upkeepCost: 170000 } },
'industry_29': { id: 'industry_29', name: 'นายวีระ โรจน์พจนรัตน์', ministry: 'industry', description: 'ส่งเสริมอุตสาหกรรมสร้างสรรค์ (Creative Industry) และ Soft Power', effect: { gdpGrowthModifier: 0.000008, upkeepCost: 200000 } },
'industry_30': { id: 'industry_30', name: 'นายเฉลิมชัย ศรีอ่อน', ministry: 'industry', description: 'เน้นการเชื่อมโยงอุตสาหกรรมอาหารและเกษตรแปรรูปกับตลาดโลก', effect: { eventChance_tradeDeal: 0.03, upkeepCost: 230000 } },
'industry_31': { id: 'industry_31', name: 'นายชูวิทย์ กมลวิศิษฎ์', ministry: 'industry', description: 'เปิดโปงการทุจริตในโครงการลงทุนอุตสาหกรรมขนาดใหญ่', effect: { badEventChanceModifier: -0.05, publicOpinionModifier: 6, upkeepCost: 290000 } },
'industry_32': { id: 'industry_32', name: 'นายวราวุธ ศิลปอาชา', ministry: 'industry', description: 'ควบคุมมลพิษโรงงานอย่างเข้มงวด ลดประสิทธิภาพโรงงาน แต่เพิ่มความสุข', effect: { businessCost_factory: 0.05, happinessModifier: 4, upkeepCost: 270000 } },
'industry_33': { id: 'industry_33', name: 'นายยงยุทธ วิชัยดิษฐ์', ministry: 'industry', description: 'เน้นการจัดตั้งนิคมอุตสาหกรรมในพื้นที่ภาคใต้และภาคอีสาน', effect: { gdpGrowthModifier: 0.000007, upkeepCost: 220000 } },
'industry_34': { id: 'industry_34', name: 'นางสาวตรีนุช เทียนทอง', ministry: 'industry', description: 'เน้นการพัฒนาบุคลากรสายอาชีวะให้ตรงกับความต้องการของภาคอุตสาหกรรม', effect: { employee_efficiency: 0.07, upkeepCost: 200000 } },
'industry_35': { id: 'industry_35', name: 'นายวิษณุ เครืองาม', ministry: 'industry', description: 'ผู้เชี่ยวชาญด้านกฎหมายโรงงานและเขตอุตสาหกรรม', effect: { policySuccessBonus: 0.07, upkeepCost: 210000 } },
'industry_36': { id: 'industry_36', name: 'นายสมบัติ เทพสุทิน', ministry: 'industry', description: 'เน้นการสนับสนุนอุตสาหกรรมที่เกี่ยวข้องกับพลังงานทดแทน', effect: { electricityCostModifier: -0.03, gdpGrowthModifier: 0.000009, upkeepCost: 240000 } },
'industry_37': { id: 'industry_37', name: 'นายไพรินทร์ ชูโชติถาวร (คนเก่า)', ministry: 'industry', description: 'ส่งเสริมการใช้เทคโนโลยีและนวัตกรรมในอุตสาหกรรมปิโตรเคมี', effect: { businessEfficiency_factory: 0.06, upkeepCost: 260000 } },
'industry_38': { id: 'industry_38', name: 'นายพีระพันธุ์ สาลีรัฐวิภาค', ministry: 'industry', description: 'เน้นการปฏิรูปกฎหมายให้ลดขั้นตอนการลงทุนในภาคอุตสาหกรรม', effect: { businessCost_factory: -0.06, policySuccessBonus: 0.04, upkeepCost: 230000 } },
'industry_39': { id: 'industry_39', name: 'นายชัชชาติ สิทธิพันธุ์', ministry: 'industry', description: 'เน้นการพัฒนาอุตสาหกรรมในเมืองให้เป็นมิตรกับสิ่งแวดล้อมและชุมชน', effect: { happinessModifier: 3, upkeepCost: 250000 } },
'industry_40': { id: 'industry_40', name: 'นายชลน่าน ศรีแก้ว', ministry: 'industry', description: 'เน้นการผลิตยาและอุปกรณ์การแพทย์ภายในประเทศเพื่อลดการพึ่งพาต่างชาติ', effect: { businessEfficiency_hospital: 0.1, gdpGrowthModifier: 0.000015, upkeepCost: 290000 } },
'industry_41': { id: 'industry_41', name: 'นายปรีดี ดาวฉาย', ministry: 'industry', description: 'เน้นการเข้าถึงแหล่งทุนและสินเชื่อเพื่อการขยายโรงงานและการผลิต', effect: { businessCost_factory: -0.05, upkeepCost: 210000 } },
'industry_42': { id: 'industry_42', name: 'นายวิรัช รัตนเศรษฐ', ministry: 'industry', description: 'ผู้ประสานงาน เน้นการจัดสรรงบประมาณเพื่อสร้างความร่วมมืออุตสาหกรรมกับท้องถิ่น', effect: { eventChance_localEconomy: 0.03, upkeepCost: 260000 } },
'industry_43': { id: 'industry_43', name: 'นายสุรพงษ์ โตวิจักษณ์ชัยกุล', ministry: 'industry', description: 'เน้นการเจรจาการค้าเพื่อส่งเสริมอุตสาหกรรมชิ้นส่วนอิเล็กทรอนิกส์', effect: { gdpGrowthModifier: 0.00001, upkeepCost: 220000 } },
'industry_44': { id: 'industry_44', name: 'นายอภิรักษ์ โกษะโยธิน', ministry: 'industry', description: 'ส่งเสริมอุตสาหกรรมบรรจุภัณฑ์และการออกแบบผลิตภัณฑ์', effect: { businessEfficiency_retail: 0.04, upkeepCost: 200000 } },
'industry_45': { id: 'industry_45', name: 'นายพงษ์เทพ เทพกาญจนา', ministry: 'industry', description: 'เน้นการใช้กฎหมายเพื่อควบคุมการทิ้งกากอุตสาหกรรมและการบำบัดน้ำเสีย', effect: { badEventChanceModifier: -0.03, businessCost_factory: 0.03, upkeepCost: 240000 } },
'industry_46': { id: 'industry_46', name: 'นายศุภชัย โพธิ์สุ', ministry: 'industry', description: 'ผู้กว้างขวางภาคอีสาน เน้นการส่งเสริมอุตสาหกรรมขนาดเล็กในภาคอีสาน', effect: { publicOpinionModifier: 2, upkeepCost: 250000 } },
'industry_47': { id: 'industry_47', name: 'นายไพฑูรย์ แก้วทอง', ministry: 'industry', description: 'เน้นการแก้ปัญหาแรงงานต่างด้าวในภาคอุตสาหกรรมและโรงงาน', effect: { businessCost_factory: -0.02, happinessModifier: 1, upkeepCost: 210000 } },
'industry_48': { id: 'industry_48', name: 'นายธีรภัทร ประยูรสิทธิ', ministry: 'industry', description: 'เน้นการตรวจสอบโรงงานแปรรูปไม้และอุตสาหกรรมที่เกี่ยวข้องกับป่าไม้', effect: { badEventChanceModifier: -0.02, upkeepCost: 190000 } },
'industry_49': { id: 'industry_49', name: 'นางอรรชกา สีบุญเรือง (คนเก่า)', ministry: 'industry', description: 'เน้นการพัฒนามาตรฐาน ISO และมาตรฐานสากลให้โรงงานไทย', effect: { businessEfficiency_factory: 0.05, eventChance_tradeDeal: 0.02, upkeepCost: 180000 } },
'industry_50': { id: 'industry_50', name: 'นายสมบัติ บุญงามอนงค์', ministry: 'industry', description: 'นักกิจกรรม เน้นการตรวจสอบการละเมิดสิทธิแรงงานในโรงงานอุตสาหกรรม', effect: { publicOpinionModifier: 5, businessCost_factory: 0.04, upkeepCost: 270000 } },
'industry_51': { id: 'industry_51', name: 'นายเฉลิมชัย กิตติสาร', ministry: 'industry', description: 'ส่งเสริมการใช้เทคโนโลยีเซนเซอร์และการควบคุมคุณภาพในโรงงาน', effect: { businessEfficiency_tech: 0.06, upkeepCost: 240000 } },
'industry_52': { id: 'industry_52', name: 'นายอัครเดช วรภมรินทร์', ministry: 'industry', description: 'เน้นการสนับสนุนอุตสาหกรรมท่องเที่ยวและบริการที่เชื่อมโยงกับภาคการผลิต', effect: { gdpGrowthModifier: 0.000005, tempModifier: 0.003, upkeepCost: 220000 } },
'industry_53': { id: 'industry_53', name: 'นายวิลาศ จันทรพิทักษ์', ministry: 'industry', description: 'เปิดโปงการทุจริตในการประมูลโครงการพัฒนาอุตสาหกรรม', effect: { badEventChanceModifier: -0.04, publicOpinionModifier: 4, upkeepCost: 230000 } },
'industry_54': { id: 'industry_54', name: 'นายสมพงษ์ อมรวิวัฒน์', ministry: 'industry', description: 'นักการเมืองอาวุโส เน้นการสร้างความเชื่อมั่นในการลงทุนในภูมิภาคเหนือ', effect: { publicOpinionModifier: 3, upkeepCost: 210000 } },
'industry_55': { id: 'industry_55', name: 'นายธัญญา เนติธรรมกุล', ministry: 'industry', description: 'เน้นการย้ายโรงงานออกจากพื้นที่ต้นน้ำและแหล่งทรัพยากรธรรมชาติ', effect: { businessCost_factory: 0.02, badEventChanceModifier: -0.01, upkeepCost: 250000 } },
'industry_56': { id: 'industry_56', name: 'นายสุเทพ เทือกสุบรรณ', ministry: 'industry', description: 'ผู้ประสานงานภาคใต้ เน้นการสนับสนุนอุตสาหกรรมในพื้นที่ภาคใต้', effect: { gdpGrowthModifier: 0.000008, upkeepCost: 260000 } },
'industry_57': { id: 'industry_57', name: 'นางสาวกัญจนา ศิลปอาชา', ministry: 'industry', description: 'ส่งเสริมอุตสาหกรรมอาหารสัตว์เลี้ยงและเกษตรแปรรูปคุณภาพสูง', effect: { businessEfficiency_agriculture: 0.05, upkeepCost: 220000 } },
'industry_58': { id: 'industry_58', name: 'นายสมชาย วงศ์สวัสดิ์', ministry: 'industry', description: 'เน้นการใช้กฎหมายเพื่อคุ้มครองอุตสาหกรรมในประเทศจากการทุ่มตลาด', effect: { gdpGrowthModifier: 0.000007, upkeepCost: 200000 } },
'industry_59': { id: 'industry_59', name: 'นายอนุทิน ชาญวีรกูล', ministry: 'industry', description: 'เน้นการเชื่อมโยงอุตสาหกรรมก่อสร้างกับนโยบายเมกะโปรเจกต์ของรัฐบาล', effect: { businessEfficiency_construction: 0.12, upkeepCost: 280000 } },
'industry_60': { id: 'industry_60', name: 'นายยงยุทธ ติยะไพรัช', ministry: 'industry', description: 'ผู้กว้างขวาง เน้นการสนับสนุนอุตสาหกรรมสิ่งทอและเครื่องนุ่งห่มในภาคเหนือ', effect: { eventChance_localEconomy: 0.02, upkeepCost: 230000 } },
'industry_61': { id: 'industry_61', name: 'นายวิเชียร จุ่งรุ่งเรือง', ministry: 'industry', description: 'เน้นการประเมินผลกระทบสิ่งแวดล้อม (EIA) ของโครงการอุตสาหกรรมอย่างเข้มงวด', effect: { businessCost_factory: 0.04, badEventChanceModifier: -0.02, upkeepCost: 250000 } },
'industry_62': { id: 'industry_62', name: 'นายกิตติรัตน์ ณ ระนอง', ministry: 'industry', description: 'เน้นการกระตุ้นการผลิตและการลงทุนผ่านนโยบายการเงินและการคลัง', effect: { gdpGrowthModifier: 0.00002, upkeepCost: 270000 } },
'industry_63': { id: 'industry_63', name: 'นายวราเทพ รัตนากร', ministry: 'industry', description: 'ผู้ประสานงาน เน้นการลดความขัดแย้งระหว่างโรงงานและกลุ่มการเมืองท้องถิ่น', effect: { policySuccessBonus: 0.03, upkeepCost: 220000 } },
'industry_64': { id: 'industry_64', name: 'นายสุรพงษ์ อึ้งอัมพรวิไล', ministry: 'industry', description: 'ส่งเสริมอุตสาหกรรมในพื้นที่ภาคกลางและรอยต่อเมือง', effect: { tempModifier: 0.004, upkeepCost: 210000 } },
'industry_65': { id: 'industry_65', name: 'นายสุชาติ ชมกลิ่น', ministry: 'industry', description: 'เน้นการดูแลสวัสดิการแรงงานและคุณภาพชีวิตของลูกจ้างในโรงงาน', effect: { publicOpinionModifier: 3, happinessModifier: 2, upkeepCost: 240000 } },
'industry_66': { id: 'industry_66', name: 'นายไตรรงค์ สุวรรณคีรี (คนเก่า)', ministry: 'industry', description: 'เน้นการปรับโครงสร้างอุตสาหกรรมแบบดั้งเดิมให้แข่งขันได้ในตลาดโลก', effect: { businessEfficiency_factory: 0.04, upkeepCost: 200000 } },
'industry_67': { id: 'industry_67', name: 'นพ.ธีระเกียรติ เจริญเศรษฐศิลป์', ministry: 'industry', description: 'เน้นการพัฒนานวัตกรรมและวิจัยเชิงอุตสาหกรรมในสถาบันการศึกษา', effect: { researchEfficiency: 0.05, upkeepCost: 230000 } },
'industry_68': { id: 'industry_68', name: 'นายพิชัย นริพทะพันธุ์', ministry: 'industry', description: 'เน้นการวิเคราะห์เศรษฐกิจและการลงทุนในอุตสาหกรรมที่กำลังเติบโต', effect: { gdpGrowthModifier: 0.00001, upkeepCost: 210000 } },
'industry_69': { id: 'industry_69', name: 'นายพรชัย รุจิประภา', ministry: 'industry', description: 'ส่งเสริมการลงทุนในเขตเศรษฐกิจพิเศษชายแดนเพื่อดึงดูดอุตสาหกรรมเบา', effect: { businessCost_factory: -0.03, gdpGrowthModifier: 0.000006, upkeepCost: 220000 } },
'industry_70': { id: 'industry_70', name: 'นายอรรถพล เจริญชันษา', ministry: 'industry', description: 'เน้นการบังคับใช้กฎหมายโรงงานและลดปัญหาสิ่งแวดล้อมอย่างจริงจัง', effect: { badEventChanceModifier: -0.03, publicOpinionModifier: 3, upkeepCost: 260000 } },

// 20. กระทรวงพลังงาน (energy)
'energy_01': { id: 'energy_01', name: 'นายพีระพันธุ์ สาลีรัฐวิภาค', ministry: 'energy', description: 'ลดราคาพลังงาน เพิ่มความสุขประชาชน แต่ลดรายได้รัฐวิสาหกิจ', effect: { happinessModifier: 4, taxRevenueModifier: -0.02, upkeepCost: 280000 } },
'energy_02': { id: 'energy_02', name: 'นายสุพัฒนพงษ์ พันธ์มีเชาว์', ministry: 'energy', description: 'ส่งเสริมพลังงานสะอาด เพิ่มการลงทุน', effect: { gdpGrowthModifier: 0.000015, happinessModifier: 1, upkeepCost: 250000 } },
'energy_03': { id: 'energy_03', name: 'นายสนธิรัตน์ สนธิจิรวงศ์', ministry: 'energy', description: 'สร้างเสถียรภาพด้านพลังงาน ลดความเสี่ยงขาดแคลน', effect: { badEventChanceModifier: -0.04, upkeepCost: 220000 } },
'energy_04': { id: 'energy_04', name: 'พล.อ.อนันตพร กาญจนรัตน์', ministry: 'energy', description: 'บริหารจัดการ ปตท. ได้อย่างมีประสิทธิภาพ', effect: { taxRevenueModifier: 0.01, upkeepCost: 190000 } },
'energy_05': { id: 'energy_05', name: 'นายณรงค์ชัย อัครเศรณี', ministry: 'energy', description: 'เปิดเสรีธุรกิจพลังงาน เพิ่มการแข่งขัน', effect: { gdpGrowthModifier: 0.00001, upkeepCost: 210000 } },
'energy_06': { id: 'energy_06', name: 'นายพงษ์ศักดิ์ รักตพงศ์ไพศาล', ministry: 'energy', description: 'เจรจาแหล่งพลังงานกับต่างประเทศ', effect: { eventChance_tradeDeal: 0.04, upkeepCost: 230000 } },
'energy_07': { id: 'energy_07', name: 'นพ.วรรณรัตน์ ชาญนุกูล', ministry: 'energy', description: 'เน้นการใช้พลังงานอย่างประหยัด', effect: { upkeepCostModifier: -0.06, upkeepCost: 160000 } },
'energy_08': { id: 'energy_08', name: 'นายปิยสวัสดิ์ อัมระนันทน์', ministry: 'energy', description: 'มืออาชีพด้านพลังงาน เพิ่มประสิทธิภาพการผลิต', effect: { businessEfficiency_factory: 0.05, upkeepCost: 260000 } },
'energy_09': { id: 'energy_09', name: 'นายพิชัย นริพทะพันธุ์', ministry: 'energy', description: 'วิเคราะห์ทิศทางราคาพลังงานโลก', effect: { policySuccessBonus: 0.03, upkeepCost: 180000 } },
'energy_10': { id: 'energy_10', name: 'นายแพทย์พรหมินทร์ เลิศสุริย์เดช', ministry: 'energy', description: 'วางโครงสร้างราคาพลังงานที่เป็นธรรม', effect: { publicOpinionModifier: 3, happinessModifier: 1, upkeepCost: 240000 } },
'energy_11': { id: 'energy_11', name: 'นายไพรินทร์ ชูโชติถาวร', ministry: 'energy', description: 'ผู้บริหาร ปตท. เน้นการขยายการลงทุนในธุรกิจพลังงานทางเลือก', effect: { gdpGrowthModifier: 0.000018, businessEfficiency_factory: 0.03, upkeepCost: 270000 } },
'energy_12': { id: 'energy_12', name: 'นายสมคิด จาตุศรีพิทักษ์', ministry: 'energy', description: 'วางยุทธศาสตร์พลังงานเพื่อรองรับอุตสาหกรรมแห่งอนาคต (S-Curve)', effect: { gdpGrowthModifier: 0.000022, policySuccessBonus: 0.05, upkeepCost: 300000 } },
'energy_13': { id: 'energy_13', name: 'นายอารักษ์ ชลธาร์นนท์', ministry: 'energy', description: 'เน้นการนำเข้า LNG เพื่อสร้างความมั่นคงด้านเชื้อเพลิง', effect: { badEventChanceModifier: -0.03, taxRevenueModifier: 0.01, upkeepCost: 220000 } },
'energy_14': { id: 'energy_14', name: 'นายวราเทพ รัตนากร', ministry: 'energy', description: 'ผู้ประสานงาน เน้นการจัดสรรผลประโยชน์จากพลังงานสู่ท้องถิ่น', effect: { publicOpinionModifier: 2, eventChance_localEconomy: 0.02, upkeepCost: 210000 } },
'energy_15': { id: 'energy_15', name: 'นายพงษ์ศักดิ์ รัตนสุวรรณ', ministry: 'energy', description: 'ส่งเสริมการใช้พลังงานชีวมวลและขยะเพื่อผลิตไฟฟ้าในท้องถิ่น', effect: { electricityCostModifier: -0.04, upkeepCost: 190000 } },
'energy_16': { id: 'energy_16', name: 'นายวีระ โรจน์พจนรัตน์', ministry: 'energy', description: 'ส่งเสริมการใช้พลังงานเพื่อการท่องเที่ยวที่เป็นมิตรต่อสิ่งแวดล้อม', effect: { happinessModifier: 2, upkeepCost: 180000 } },
'energy_17': { id: 'energy_17', name: 'นายวิษณุ เครืองาม', ministry: 'energy', description: 'ผู้เชี่ยวชาญด้านกฎหมายพลังงาน เน้นการแก้ไข พ.ร.บ. ที่เกี่ยวข้อง', effect: { policySuccessBonus: 0.07, upkeepCost: 240000 } },
'energy_18': { id: 'energy_18', name: 'นายกรณ์ จาติกวณิช', ministry: 'energy', description: 'นักการเงิน เน้นการลงทุนในโครงสร้างพื้นฐานพลังงานขนาดใหญ่', effect: { gdpGrowthModifier: 0.00001, upkeepCost: 260000 } },
'energy_19': { id: 'energy_19', name: 'นายอนุรักษ์ นิยมเวช', ministry: 'energy', description: 'เน้นการไกล่เกลี่ยข้อพิพาทเรื่องโรงไฟฟ้ากับชุมชน', effect: { happinessModifier: 3, upkeepCost: 170000 } },
'energy_20': { id: 'energy_20', name: 'นายจุรินทร์ ลักษณวิศิษฏ์', ministry: 'energy', description: 'เน้นการกำกับดูแลราคาก๊าซหุงต้ม (LPG) และน้ำมันเพื่อประชาชน', effect: { publicOpinionModifier: 4, upkeepCost: 250000 } },
'energy_21': { id: 'energy_21', name: 'นายธีระชัย ภูวนาถนรานุบาล', ministry: 'energy', description: 'นักการเงิน เน้นการตรวจสอบสัญญาและผลประโยชน์ในสัมปทานพลังงาน', effect: { taxRevenueModifier: 0.02, badEventChanceModifier: -0.03, upkeepCost: 220000 } },
'energy_22': { id: 'energy_22', name: 'นางสาวตรีนุช เทียนทอง', ministry: 'energy', description: 'ส่งเสริมการให้ความรู้ด้านพลังงานและพลังงานทางเลือกในสถานศึกษา', effect: { educationDurationModifier: -0.02, upkeepCost: 160000 } },
'energy_23': { id: 'energy_23', name: 'นายประเสริฐ จันทรรวงทอง', ministry: 'energy', description: 'ส่งเสริมการใช้เทคโนโลยีและดิจิทัลในการบริหารจัดการกริดไฟฟ้าอัจฉริยะ', effect: { businessEfficiency_tech: 0.08, upkeepCost: 240000 } },
'energy_24': { id: 'energy_24', name: 'นายอนุทิน ชาญวีรกูล', ministry: 'energy', description: 'เน้นการผ่อนปรนกฎหมายเพื่อส่งเสริมการปลูกพืชพลังงาน', effect: { gdpGrowthModifier: 0.000008, happinessModifier: 2, upkeepCost: 230000 } },
'energy_25': { id: 'energy_25', name: 'นายพีระพันธุ์ สาลีรัฐวิภาค (คนเก่า)', ministry: 'energy', description: 'เน้นการปฏิรูปโครงสร้างราคาก๊าซธรรมชาติ (Gas Price Reform)', effect: { publicOpinionModifier: 3, upkeepCostModifier: -0.02, upkeepCost: 200000 } },
'energy_26': { id: 'energy_26', name: 'นายสุเทพ เทือกสุบรรณ', ministry: 'energy', description: 'ผู้ประสานงาน เน้นการสร้างโรงไฟฟ้าฐานขนาดใหญ่ในพื้นที่ภาคใต้', effect: { gdpGrowthModifier: 0.000012, publicOpinionModifier: -1, upkeepCost: 290000 } },
'energy_27': { id: 'energy_27', name: 'นายไตรรงค์ สุวรรณคีรี', ministry: 'energy', description: 'นักเศรษฐศาสตร์ เน้นการคำนวณผลกระทบของราคาพลังงานต่ออัตราเงินเฟ้อ', effect: { policySuccessBonus: 0.04, upkeepCost: 190000 } },
'energy_28': { id: 'energy_28', name: 'นายสุริยะ จึงรุ่งเรืองกิจ', ministry: 'energy', description: 'เน้นการส่งเสริมอุตสาหกรรมรถยนต์ไฟฟ้าและสถานีชาร์จ', effect: { electricityCostModifier: 0.03, businessEfficiency_tech: 0.1, upkeepCost: 280000 } },
'energy_29': { id: 'energy_29', name: 'นายสมพงษ์ อมรวิวัฒน์', ministry: 'energy', description: 'นักการเมืองอาวุโส เน้นการสร้างความเชื่อมั่นในการลงทุนด้านพลังงานในภูมิภาคเหนือ', effect: { publicOpinionModifier: 2, upkeepCost: 210000 } },
'energy_30': { id: 'energy_30', name: 'นายชูวิทย์ กมลวิศิษฎ์', ministry: 'energy', description: 'เปิดโปงการทุจริตในโครงการจัดซื้อพลังงานและโรงไฟฟ้า', effect: { badEventChanceModifier: -0.06, publicOpinionModifier: 6, upkeepCost: 320000 } },
'energy_31': { id: 'energy_31', name: 'นายอุตตม สาวนายน', ministry: 'energy', description: 'เน้นการใช้กองทุนพลังงานเพื่อส่งเสริมการลงทุนและวิจัยด้านนวัตกรรม', effect: { researchEfficiency: 0.07, gdpGrowthModifier: 0.00001, upkeepCost: 240000 } },
'energy_32': { id: 'energy_32', name: 'นายกฤษฎา บุญราช', ministry: 'energy', description: 'เน้นการแก้ปัญหาความขัดแย้งเรื่องโรงไฟฟ้ากับชุมชนอย่างยั่งยืน', effect: { happinessModifier: 3, upkeepCost: 190000 } },
'energy_33': { id: 'energy_33', name: 'นายสุชาติ ชมกลิ่น', ministry: 'energy', description: 'เน้นการดูแลสวัสดิการของแรงงานในอุตสาหกรรมพลังงาน', effect: { publicOpinionModifier: 3, upkeepCost: 220000 } },
'energy_34': { id: 'energy_34', name: 'นายสมบัติ เทพสุทิน', ministry: 'energy', description: 'เน้นการส่งเสริมพลังงานแสงอาทิตย์บนหลังคา (Solar Rooftop) ในภาคประชาชน', effect: { electricityCostModifier: -0.05, happinessModifier: 2, upkeepCost: 250000 } },
'energy_35': { id: 'energy_35', name: 'นางสาวสุดารัตน์ เกยุราพันธุ์', ministry: 'energy', description: 'เน้นการจัดตั้งกองทุนช่วยเหลือประชาชนจากราคาพลังงานที่สูงขึ้น', effect: { publicOpinionModifier: 5, upkeepCostModifier: 0.02, upkeepCost: 280000 } },
'energy_36': { id: 'energy_36', name: 'นายวิเชียร ชวลิต', ministry: 'energy', description: 'เน้นการตรวจสอบการสำรองน้ำมันและเชื้อเพลิงของประเทศ', effect: { badEventChanceModifier: -0.02, upkeepCost: 180000 } },
'energy_37': { id: 'energy_37', name: 'นายสมชาย วงศ์สวัสดิ์', ministry: 'energy', description: 'ผู้เชี่ยวชาญด้านกฎหมาย เน้นการดูแลสัญญาพลังงานให้เป็นธรรม', effect: { policySuccessBonus: 0.04, upkeepCost: 200000 } },
'energy_38': { id: 'energy_38', name: 'นายศุภชัย โพธิ์สุ', ministry: 'energy', description: 'ผู้กว้างขวางภาคอีสาน เน้นการจัดตั้งโรงไฟฟ้าขนาดเล็กในพื้นที่', effect: { eventChance_localEconomy: 0.02, upkeepCost: 230000 } },
'energy_39': { id: 'energy_39', name: 'นายวราวุธ ศิลปอาชา', ministry: 'energy', description: 'เน้นการใช้พลังงานสะอาดและลดการพึ่งพาเชื้อเพลิงฟอสซิล', effect: { publicOpinionModifier: 3, tempModifier: -0.005, upkeepCost: 260000 } },
'energy_40': { id: 'energy_40', name: 'นายวิลาศ จันทรพิทักษ์', ministry: 'energy', description: 'เปิดโปงการทุจริตในกองทุนน้ำมันและโครงการรับซื้อไฟฟ้า', effect: { publicOpinionModifier: 4, upkeepCostModifier: -0.05, upkeepCost: 220000 } },
'energy_41': { id: 'energy_41', name: 'นายณอคุณ สิทธิพงศ์', ministry: 'energy', description: 'อดีตปลัดกระทรวง เน้นความต่อเนื่องของแผนพัฒนากำลังผลิตไฟฟ้า (PDP)', effect: { businessEfficiency_factory: 0.04, upkeepCost: 190000 } },
'energy_42': { id: 'energy_42', name: 'นายนพดล ปัทมะ', ministry: 'energy', description: 'เจรจาการค้าพลังงานข้ามชาติและปัญหาพื้นที่ทับซ้อนทางทะเล', effect: { eventChance_diplomacy: 0.03, gdpGrowthModifier: 0.000007, upkeepCost: 240000 } },
'energy_43': { id: 'energy_43', name: 'นายประเสริฐ บุญชัยสุข', ministry: 'energy', description: 'เน้นการสนับสนุนอุตสาหกรรมที่ใช้พลังงานอย่างมีประสิทธิภาพ', effect: { businessEfficiency_all: 0.03, upkeepCost: 210000 } },
'energy_44': { id: 'energy_44', name: 'นายสุวพันธุ์ ตันยุวรรธนะ', ministry: 'energy', description: 'เน้นความมั่นคงด้านพลังงานในพื้นที่ชายแดนและเขตพัฒนาพิเศษ', effect: { badEventChanceModifier: -0.01, upkeepCost: 230000 } },
'energy_45': { id: 'energy_45', name: 'นายโฆสิต ปั้นเปี่ยมรัษฎ์ (คนเก่า)', ministry: 'energy', description: 'เน้นการปรับโครงสร้างราคาพลังงานให้เป็นไปตามกลไกตลาด', effect: { taxRevenueModifier: 0.02, upkeepCost: 180000 } },
'energy_46': { id: 'energy_46', name: 'นายชวน หลีกภัย', ministry: 'energy', description: 'นักการเมืองอาวุโส เน้นการสร้างความโปร่งใสในโครงการพลังงานขนาดใหญ่', effect: { publicOpinionModifier: 3, upkeepCost: 170000 } },
'energy_47': { id: 'energy_47', name: 'นายวีระ โรจน์พจนรัตน์ (คนเก่า)', ministry: 'energy', description: 'ส่งเสริมการใช้พลังงานทางเลือกในอาคารและหน่วยงานราชการ', effect: { upkeepCostModifier: -0.03, upkeepCost: 160000 } },
'energy_48': { id: 'energy_48', name: 'นายสมบัติ บุญงามอนงค์', ministry: 'energy', description: 'นักกิจกรรม เน้นการเรียกร้องให้รัฐเปิดเผยข้อมูลแหล่งกำเนิดพลังงาน', effect: { publicOpinionModifier: 5, upkeepCost: 250000 } },
'energy_49': { id: 'energy_49', name: 'นายสมคิด จาตุศรีพิทักษ์ (คนเก่า)', ministry: 'energy', description: 'เน้นการดึงดูดการลงทุนจากต่างประเทศในอุตสาหกรรมพลังงานสะอาด', effect: { gdpGrowthModifier: 0.000015, upkeepCost: 280000 } },
'energy_50': { id: 'energy_50', name: 'นายอานันท์ ปันยารชุน', ministry: 'energy', description: 'ผู้ทรงคุณวุฒิ เน้นการวางรากฐานนโยบายพลังงานเพื่อความยั่งยืนของชาติ', effect: { policySuccessBonus: 0.08, publicOpinionModifier: 4, upkeepCost: 270000 } },
'energy_51': { id: 'energy_51', name: 'นายอนุชา นาคาศัย', ministry: 'energy', description: 'เน้นการสนับสนุนสถานีบริการน้ำมันและก๊าซในท้องถิ่น', effect: { eventChance_localEconomy: 0.01, upkeepCost: 220000 } },
'energy_52': { id: 'energy_52', name: 'นายไตรรงค์ สุวรรณคีรี (คนเก่า)', ministry: 'energy', description: 'เน้นการสร้างเสถียรภาพทางการเงินของกองทุนน้ำมันเชื้อเพลิง', effect: { upkeepCostModifier: -0.04, upkeepCost: 180000 } },
'energy_53': { id: 'energy_53', name: 'นายสมพงษ์ เทียนทอง', ministry: 'energy', description: 'เน้นการส่งเสริมการใช้ก๊าซธรรมชาติ (NGV/CNG) ในการขนส่งสาธารณะ', effect: { businessCost_fuel: -0.03, publicOpinionModifier: 1, upkeepCost: 200000 } },
'energy_54': { id: 'energy_54', name: 'นายสุรพงษ์ โตวิจักษณ์ชัยกุล', ministry: 'energy', description: 'เน้นการร่วมทุนกับต่างประเทศเพื่อพัฒนาแหล่งพลังงานใหม่ๆ', effect: { eventChance_tradeDeal: 0.05, upkeepCost: 260000 } },
'energy_55': { id: 'energy_55', name: 'นพ.โสภณ เมฆธน', ministry: 'energy', description: 'เน้นการสร้างโรงไฟฟ้าที่คำนึงถึงผลกระทบต่อสุขภาพและสิ่งแวดล้อม', effect: { happinessModifier: 3, badEventChanceModifier: -0.01, upkeepCost: 240000 } },
'energy_56': { id: 'energy_56', name: 'นายยงยุทธ วิชัยดิษฐ์', ministry: 'energy', description: 'เน้นการจัดสรรที่ดินเพื่อรองรับโครงการพลังงานขนาดใหญ่', effect: { tempModifier: 0.005, upkeepCost: 230000 } },
'energy_57': { id: 'energy_57', name: 'นายจตุพร พรหมพันธุ์', ministry: 'energy', description: 'นักปราศรัย เน้นการเรียกร้องให้ลดราคาน้ำมันและก๊าซสำหรับประชาชน', effect: { publicOpinionModifier: 5, taxRevenueModifier: -0.01, upkeepCost: 290000 } },
'energy_58': { id: 'energy_58', name: 'นายสมบัติ ตรีสิทธิชัย', ministry: 'energy', description: 'เน้นการตรวจสอบการใช้จ่ายงบประมาณของ กฟผ. และ กฟภ.', effect: { upkeepCostModifier: -0.06, upkeepCost: 180000 } },
'energy_59': { id: 'energy_59', name: 'นายบรรหาร ศิลปอาชา', ministry: 'energy', description: 'ผู้กว้างขวาง เน้นการสนับสนุนโครงการพลังงานในพื้นที่ภาคกลางและสุพรรณบุรี', effect: { gdpGrowthModifier: 0.000006, upkeepCost: 260000 } },
'energy_60': { id: 'energy_60', name: 'นายวีระพงษ์ วงศ์แสงนาค', ministry: 'energy', description: 'ส่งเสริมการใช้มาตรการทางตลาดเพื่อลดการใช้พลังงานอย่างสิ้นเปลือง', effect: { upkeepCostModifier: -0.03, upkeepCost: 170000 } },
'energy_61': { id: 'energy_61', name: 'นพ.ธีระเกียรติ เจริญเศรษฐศิลป์', ministry: 'energy', description: 'เน้นการใช้ข้อมูลทางวิชาการและงานวิจัยในการกำหนดนโยบายพลังงาน', effect: { researchEfficiency: 0.06, upkeepCost: 210000 } },
'energy_62': { id: 'energy_62', name: 'นายวิรัช รัตนเศรษฐ', ministry: 'energy', description: 'ผู้ประสานงาน เน้นการผลักดันกฎหมายพลังงานผ่านรัฐสภา', effect: { policySuccessBonus: 0.04, upkeepCost: 240000 } },
'energy_63': { id: 'energy_63', name: 'นายไตรรงค์ สุวรรณคีรี (คนใหม่)', ministry: 'energy', description: 'เน้นการสร้างความสมดุลระหว่างความมั่นคงทางพลังงานกับผลกระทบต่อสิ่งแวดล้อม', effect: { publicOpinionModifier: 3, tempModifier: 0.002, upkeepCost: 200000 } },
'energy_64': { id: 'energy_64', name: 'นายเฉลิมชัย ศรีอ่อน', ministry: 'energy', description: 'เน้นการส่งเสริมพลังงานชีวภาพจากภาคเกษตร', effect: { businessEfficiency_agriculture: 0.03, gdpGrowthModifier: 0.000005, upkeepCost: 220000 } },
'energy_65': { id: 'energy_65', name: 'นายบุญชอบ สุทธมนัสวงษ์', ministry: 'energy', description: 'เน้นการพัฒนาทักษะแรงงานในอุตสาหกรรมพลังงานสะอาด', effect: { employee_efficiency: 0.05, upkeepCost: 190000 } },
'energy_66': { id: 'energy_66', name: 'นายศุภชัย โพธิ์สุ', ministry: 'energy', description: 'ผู้กว้างขวางภาคอีสาน เน้นการจัดสรรพลังงานไฟฟ้าในพื้นที่ห่างไกล', effect: { happinessModifier: 2, upkeepCost: 230000 } },
'energy_67': { id: 'energy_67', name: 'นายปรีดี ดาวฉาย', ministry: 'energy', description: 'เน้นการดูแลด้านการเงินและการลงทุนของรัฐวิสาหกิจพลังงาน', effect: { taxRevenueModifier: 0.015, upkeepCost: 200000 } },
'energy_68': { id: 'energy_68', name: 'นพ.ชลน่าน ศรีแก้ว', ministry: 'energy', description: 'เน้นการลดภาระค่าไฟฟ้าของโรงพยาบาลและสถานพยาบาล', effect: { businessEfficiency_hospital: 0.03, upkeepCostModifier: -0.01, upkeepCost: 180000 } },
'energy_69': { id: 'energy_69', name: 'นายอัครเดช วรภมรินทร์', ministry: 'energy', description: 'เน้นการจัดตั้งโรงไฟฟ้าขนาดเล็กในพื้นที่ภาคตะวันตก', effect: { eventChance_localEconomy: 0.01, upkeepCost: 210000 } },
'energy_70': { id: 'energy_70', name: 'นายธีรภัทร ประยูรสิทธิ', ministry: 'energy', description: 'เน้นการตรวจสอบการบุกรุกป่าเพื่อสร้างโครงการพลังงานขนาดใหญ่', effect: { badEventChanceModifier: -0.02, publicOpinionModifier: 2, upkeepCost: 240000 } },
'energy_71': { id: 'energy_71', name: 'ศ.ดร.บัณฑิต เอื้ออาภรณ์', ministry: 'energy', description: 'อดีตอธิการบดี จุฬาฯ เน้นการวิจัยด้านพลังงานและการบริหารจัดการกริดไฟฟ้าอัจฉริยะ', effect: { researchEfficiency: 0.08, electricityCostModifier: -0.05, upkeepCost: 290000 } },
'energy_72': { id: 'energy_72', name: 'รศ.ดร.พรายพล คุ้มทรัพย์', ministry: 'energy', description: 'นักเศรษฐศาสตร์พลังงาน เน้นการออกแบบโครงสร้างราคาและภาษีพลังงานที่เป็นธรรม', effect: { taxRevenueModifier: 0.01, publicOpinionModifier: 3, upkeepCost: 200000 } },
'energy_73': { id: 'energy_73', name: 'ศ.พิเศษ ชัยสิริ อนะมาน', ministry: 'energy', description: 'ผู้เชี่ยวชาญด้านกฎหมายพลังงาน เน้นการดูแลสัญญาสัมปทานที่ซับซ้อน', effect: { policySuccessBonus: 0.07, upkeepCost: 220000 } },
'energy_74': { id: 'energy_74', name: 'รศ.ดร.วิโรจ อิ่มพิทักษ์', ministry: 'energy', description: 'ผู้เชี่ยวชาญด้านชีวมวลและพลังงานจากภาคเกษตร เน้นการแปรรูปวัสดุเหลือใช้', effect: { businessEfficiency_agriculture: 0.05, electricityCostModifier: -0.03, upkeepCost: 240000 } },
'energy_75': { id: 'energy_75', name: 'ศ.ดร.ปิยบุตร แสงกนกกุล', ministry: 'energy', description: 'นักกฎหมาย เน้นการตรวจสอบการใช้อำนาจของรัฐวิสาหกิจพลังงานและผลประโยชน์ทับซ้อน', effect: { publicOpinionModifier: 5, badEventChanceModifier: -0.03, upkeepCost: 260000 } },
'energy_76': { id: 'energy_76', name: 'รศ.ดร.ยศพงษ์ ลออนวล', ministry: 'energy', description: 'ผู้เชี่ยวชาญด้านยานยนต์ไฟฟ้า (EV) และการวางแผนสถานีชาร์จทั่วประเทศ', effect: { businessEfficiency_tech: 0.1, gdpGrowthModifier: 0.00001, upkeepCost: 280000 } },
'energy_77': { id: 'energy_77', name: 'ศ.ดร.สมบัติ ธำรงธัญวงศ์', ministry: 'energy', description: 'อดีตอธิการบดี เน้นการตรวจสอบความโปร่งใสของโครงการลงทุนพลังงานท้องถิ่น', effect: { upkeepCostModifier: -0.04, upkeepCost: 190000 } },
'energy_78': { id: 'energy_78', name: 'รศ.ดร.ธีรพงษ์ จันทร์วิวัฒนา', ministry: 'energy', description: 'นักวิชาการด้านเทคโนโลยีสารสนเทศ เน้นการบริหารจัดการข้อมูลการใช้พลังงาน', effect: { businessEfficiency_tech: 0.06, upkeepCost: 210000 } },
'energy_79': { id: 'energy_79', name: 'ศ.ดร.ยงยุทธ ยุทธวงศ์', ministry: 'energy', description: 'ผู้เชี่ยวชาญด้านเคมีและเทคโนโลยี เน้นการวิจัยเชื้อเพลิงทางเลือกและชีวภาพ', effect: { researchEfficiency: 0.08, tempModifier: -0.003, upkeepCost: 250000 } },
'energy_80': { id: 'energy_80', name: 'รศ.ดร.สมภพ มานะรังสรรค์', ministry: 'energy', description: 'นักเศรษฐศาสตร์ เน้นการประเมินผลกระทบของราคาพลังงานต่อเศรษฐกิจมหภาค', effect: { gdpGrowthModifier: 0.000015, upkeepCost: 200000 } },
'energy_81': { id: 'energy_81', name: 'ศ.ดร.สุชัชวีร์ สุวรรณสวัสดิ์', ministry: 'energy', description: 'อดีตอธิการบดี เน้นการใช้หลักวิศวกรรมเพื่อเพิ่มประสิทธิภาพโรงไฟฟ้าและโครงข่าย', effect: { businessEfficiency_factory: 0.07, upkeepCost: 270000 } },
'energy_82': { id: 'energy_82', name: 'ศ.ดร.สุรชัย สุคนธรัตน์', ministry: 'energy', description: 'ผู้เชี่ยวชาญด้านสิ่งแวดล้อม เน้นการลดผลกระทบของโรงไฟฟ้าถ่านหินต่อชุมชน', effect: { happinessModifier: 4, businessCost_factory: 0.03, upkeepCost: 260000 } },
'energy_83': { id: 'energy_83', name: 'รศ.ดร.พงษ์ชัย อกนิษฐ์', ministry: 'energy', description: 'เน้นการพัฒนาบุคลากรและวิศวกรด้านพลังงานทดแทน', effect: { employee_efficiency: 0.06, upkeepCost: 220000 } },
'energy_84': { id: 'energy_84', name: 'ศ.ดร.วีรพงษ์ แพสุวรรณ', ministry: 'energy', description: 'อดีตปลัดกระทรวงฯ เน้นการลงทุนในโครงการพลังงานแสงอาทิตย์ขนาดใหญ่', effect: { electricityCostModifier: -0.06, upkeepCost: 280000 } },
'energy_85': { id: 'energy_85', name: 'ดร.สมเกียรติ ตั้งกิจวานิชย์', ministry: 'energy', description: 'นักวิชาการ เน้นการวิเคราะห์และเปิดเผยข้อมูลการผูกขาดในธุรกิจพลังงาน', effect: { publicOpinionModifier: 4, taxRevenueModifier: 0.02, upkeepCost: 230000 } },
'energy_86': { id: 'energy_86', name: 'ศ.ดร.ธัญญา สังขพันธานนท์', ministry: 'energy', description: 'นักวิชาการด้านมนุษยศาสตร์ เน้นการสร้างความเข้าใจด้านพลังงานกับชุมชนและสังคม', effect: { happinessModifier: 2, upkeepCost: 180000 } },
'energy_87': { id: 'energy_87', name: 'รศ.ดร.ชำนาญ จันทร์เรือง', ministry: 'energy', description: 'นักกฎหมาย เน้นการปฏิรูปกฎหมายให้เปิดโอกาสการลงทุนพลังงานทางเลือกแก่เอกชน', effect: { gdpGrowthModifier: 0.00001, policySuccessBonus: 0.03, upkeepCost: 210000 } },
'energy_88': { id: 'energy_88', name: 'ศ.ดร.บรรเจิด สิงคะเนติ', ministry: 'energy', description: 'นักกฎหมายมหาชน เน้นการตรวจสอบการใช้อำนาจของหน่วยงานรัฐด้านพลังงาน', effect: { badEventChanceModifier: -0.02, policySuccessBonus: 0.04, upkeepCost: 200000 } },
'energy_89': { id: 'energy_89', name: 'รศ.ดร.จิรศักดิ์ จิยะจันทน์', ministry: 'energy', description: 'ผู้เชี่ยวชาญด้านพลังงานความร้อนใต้พิภพและพลังงานความร้อนร่วม', effect: { researchEfficiency: 0.05, electricityCostModifier: -0.01, upkeepCost: 240000 } },
'energy_90': { id: 'energy_90', name: 'ศ.ดร.วิโรจน์ อิ่มพิทักษ์ (คนเก่า)', ministry: 'energy', description: 'เน้นการส่งเสริมการเกษตรที่ใช้พลังงานแสงอาทิตย์และชีวภาพในพื้นที่ชนบท', effect: { eventChance_localEconomy: 0.03, publicOpinionModifier: 2, upkeepCost: 190000 } },

};

    const MINISTER_PROPOSALS = {
    // กระทรวงสาธารณสุข 

    // 1. นโยบาย 30 บาท พลัส (นโยบายเดิม)
    'health_30_plus': {
        ministry: 'public_health',
        name: 'นโยบาย 30 บาท พลัส',
        description: 'ยกระดับโครงการ 30 บาทรักษาทุกโรค เพิ่มสิทธิประโยชน์การรักษาโรคร้ายแรงและยาชนิดใหม่ จะเพิ่มความพึงพอใจของประชาชนอย่างมหาศาล',
        cost: 120000000,
        upkeepCost: 250000,
        gdpGrowthModifier: 0.00003,
        successEffect: (state) => {
            state.government.publicOpinion = Math.min(100, state.government.publicOpinion + 12);
            state.happiness = Math.min(100, state.happiness + 5);
            state.government.gdpGrowthModifier += 0.00003;
            addLogEntry('โครงการ "30 บาท พลัส" เริ่มดำเนินการแล้ว! ประชาชนพึงพอใจอย่างมาก', 'success');
        }
    },
    // 2. นโยบายสุขภาพจิตดีถ้วนหน้า
    'health_mental_all': {
        ministry: 'public_health',
        name: 'นโยบายสุขภาพจิตดีถ้วนหน้า',
        description: 'จัดตั้งศูนย์ให้คำปรึกษาด้านสุขภาพจิตในทุกอำเภอ และเพิ่มสิทธิการเข้าถึงจิตแพทย์ในระบบประกันสุขภาพ',
        cost: 90000000,
        upkeepCost: 180000,
        gdpGrowthModifier: 0.00005,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00005;
            state.happiness = Math.min(100, state.happiness + 8);
            state.government.publicOpinion += 5;
            addLogEntry('นโยบาย "สุขภาพจิตดีถ้วนหน้า" ช่วยเยียวยาจิตใจคนในชาติ', 'success');
        }
    },
    // 3. กองทุนส่งเสริมสุขภาพและป้องกันโรค
    'health_promotion_fund': {
        ministry: 'public_health',
        name: 'กองทุนส่งเสริมสุขภาพและป้องกันโรค',
        description: 'จัดตั้งกองทุนเพื่อสนับสนุนกิจกรรมรณรงค์การออกกำลังกาย การบริโภคอาหารเพื่อสุขภาพ และการตรวจสุขภาพเชิงรุก',
        cost: 40000000,
        upkeepCost: 80000,
        gdpGrowthModifier: 0.00001,
        successEffect: (state) => {
            state.happiness += 3;
            state.government.publicOpinion += 2;
            state.government.gdpGrowthModifier += 0.00001;
            addLogEntry('กองทุนส่งเสริมสุขภาพฯ เริ่มดำเนินการ ส่งเสริมให้คนไทยแข็งแรงขึ้น', 'success');
        }
    },
    // 4. ผลักดัน Medical Hub
    'health_medical_hub': {
        ministry: 'public_health',
        name: 'ผลักดัน Thailand Medical Hub',
        description: 'ลงทุนในโรงพยาบาลและเทคโนโลยีการแพทย์ขั้นสูง เพื่อดึงดูดนักท่องเที่ยวเชิงสุขภาพจากทั่วโลก จะกระตุ้น GDP อย่างมาก',
        cost: 500000000,
        upkeepCost: 400000,
        gdpGrowthModifier: 0.00005,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00005;
            state.economy.tempModifier += 0.01;
            addLogEntry('โครงการ Medical Hub ได้รับการอนุมัติ! เตรียมรับเม็ดเงินจากต่างชาติ', 'success');
        }
    },
    // 5. ยกระดับโรงพยาบาลชุมชน
    'health_rural_upgrade': {
        ministry: 'public_health',
        name: 'ยกระดับโรงพยาบาลชุมชนทั่วประเทศ',
        description: 'จัดสรรงบประมาณเพื่อซื้อเครื่องมือแพทย์ที่ทันสมัยและเพิ่มบุคลากรให้แก่โรงพยาบาลส่งเสริมสุขภาพตำบล (รพ.สต.) และโรงพยาบาลอำเภอ',
        cost: 250000000,
        upkeepCost: 100000,
        gdpGrowthModifier: 0.00003,
        successEffect: (state) => {
            state.government.publicOpinion += 15;
            state.government.gdpGrowthModifier += 0.00003;
            addLogEntry('ประชาชนในต่างจังหวัดเข้าถึงการรักษาที่ดีขึ้น! รัฐบาลได้รับเสียงชื่นชม', 'success');
        }
    },
    // 6. ปฏิรูประบบการแพทย์ฉุกเฉิน (EMS)
    'health_ems_overhaul': {
        ministry: 'public_health',
        name: 'ปฏิรูประบบการแพทย์ฉุกเฉิน (EMS)',
        description: 'ลงทุนในรถพยาบาลอัจฉริยะและศูนย์สั่งการแบบรวมศูนย์ เพื่อลดระยะเวลาการเข้าถึงผู้ป่วยฉุกเฉินทั่วประเทศ',
        cost: 180000000,
        upkeepCost: 220000,
        gdpGrowthModifier: 0.00002,
        successEffect: (state) => {
            state.happiness += 4;
            state.government.publicOpinion += 6;
            state.government.gdpGrowthModifier += 0.00002;
            addLogEntry('ระบบ EMS ใหม่ช่วยชีวิตผู้คนได้รวดเร็วยิ่งขึ้น', 'success');
        }
    },
    // 7. โครงการรักษามะเร็งฟรี
    'health_cancer_warrior': {
        ministry: 'public_health',
        name: 'โครงการ Cancer Warrior (รักษามะเร็งฟรี)',
        description: 'ให้สิทธิ์ประชาชนเข้าถึงการรักษาโรคมะเร็งด้วยเทคโนโลยีล่าสุดโดยไม่มีค่าใช้จ่าย เป็นนโยบายที่ใช้งบประมาณสูงที่สุดแต่สร้างความหวังให้ผู้คนมหาศาล',
        cost: 800000000,
        upkeepCost: 1000000,
        gdpGrowthModifier: 0.00006,
        successEffect: (state) => {
            state.government.publicOpinion += 20;
            state.happiness += 10;
            state.government.gdpGrowthModifier += 0.00006;
            addLogEntry('โครงการ Cancer Warrior คือแสงสว่างของผู้ป่วยมะเร็ง! คุณคือฮีโร่ของพวกเขา', 'success');
        }
    },
    // 8. จัดตั้งสถาบันวัคซีนแห่งชาติ
    'health_vaccine_institute': {
        ministry: 'public_health',
        name: 'จัดตั้งสถาบันวัคซีนแห่งชาติ',
        description: 'ลงทุนเพื่อการวิจัยและพัฒนาวัคซีนภายในประเทศ สร้างความมั่นคงทางสาธารณสุขและลดการพึ่งพาจากต่างประเทศในระยะยาว',
        cost: 350000000,
        upkeepCost: 150000,
        gdpGrowthModifier: 0.00003,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00003;
            state.government.publicOpinion += 5;
            addLogEntry('สถาบันวัคซีนแห่งชาติถูกจัดตั้งขึ้นแล้ว! ก้าวสำคัญของวงการแพทย์ไทย', 'success');
        }
    },
    // 9. แพลตฟอร์มการแพทย์ทางไกล (Telemedicine)
    'health_telemedicine': {
        ministry: 'public_health',
        name: 'แพลตฟอร์มการแพทย์ทางไกล (Telemedicine)',
        description: 'พัฒนาระบบปรึกษาแพทย์และรับยาทางออนไลน์สำหรับโรคที่ไม่ร้ายแรง ช่วยลดความแออัดในโรงพยาบาลและเพิ่มความสะดวกให้ประชาชน',
        cost: 75000000,
        upkeepCost: 90000,
        gdpGrowthModifier: 0.00001,
        successEffect: (state) => {
            state.happiness += 5;
            state.government.gdpGrowthModifier += 0.00001;
            addLogEntry('แพลตฟอร์ม Telemedicine เริ่มให้บริการแล้ว! หาหมอสะดวกขึ้นเยอะ', 'success');
        }
    },
    // 10. ระบบดูแลผู้สูงอายุระยะยาว
    'health_elderly_care': {
        ministry: 'public_health',
        name: 'ระบบดูแลผู้สูงอายุระยะยาว (Long-term Care)',
        description: 'จัดตั้งศูนย์ดูแลกลางวันและจัดส่งอาสาสมัครไปดูแลผู้สูงอายุติดบ้าน เพื่อรองรับสังคมผู้สูงวัย',
        cost: 110000000,
        upkeepCost: 350000,
        successEffect: (state) => {
            state.happiness += 7;
            state.government.publicOpinion += 8;
            addLogEntry('นโยบายดูแลผู้สูงอายุทำให้ครอบครัวจำนวนมากเบาใจลง', 'success');
        }
    },
    //สำนักนายกรัฐมนตรี
    // 1. ทีมโฆษกรัฐบาลยุคใหม่
    'pmo_spokesperson': {
        ministry: 'pmo',
        name: 'จัดตั้งทีมโฆษกรัฐบาลยุคใหม่',
        description: 'ปรับปรุงทีมโฆษกให้สื่อสารเชิงรุก เข้าถึงประชาชนผ่านทุกแพลตฟอร์ม เพื่อสร้างความเข้าใจและเพิ่มความเชื่อมั่นต่อรัฐบาล',
        cost: 30000000,
        upkeepCost: 100000,
        successEffect: (state) => {
            state.government.publicOpinion = Math.min(100, state.government.publicOpinion + 10);
            addLogEntry('ทีมโฆษกใหม่เริ่มทำงาน! การสื่อสารของรัฐบาลมีประสิทธิภาพขึ้นมาก', 'success');
        }
    },
    // 2. ศูนย์อำนวยการต่อต้านการทุจริตแห่งชาติ
    'pmo_anti_corruption': {
        ministry: 'pmo',
        name: 'จัดตั้งศูนย์อำนวยการต่อต้านการทุจริตแห่งชาติ (ศอตช.)',
        description: 'ตั้งหน่วยงานพิเศษขึ้นตรงต่อนายกฯ เพื่อตรวจสอบการทุจริตในทุกกระทรวงอย่างจริงจัง สร้างความโปร่งใสและเพิ่มความนิยมจากประชาชน',
        cost: 200000000,
        upkeepCost: 250000,
        successEffect: (state) => {
            state.government.publicOpinion += 12;
            state.happiness += 2;
            addLogEntry('ศอตช. ถูกจัดตั้งขึ้นแล้ว! แสดงให้เห็นถึงความจริงจังในการปราบโกง', 'success');
        }
    },
    // 3. ปฏิรูประบบราชการ 4.0
    'pmo_bureaucracy_reform': {
        ministry: 'pmo',
        name: 'ปฏิรูประบบราชการ 4.0',
        description: 'ลงทุนครั้งใหญ่ในการนำเทคโนโลยีมาใช้กับระบบราชการ ลดขั้นตอนที่ซ้ำซ้อนและเพิ่มความรวดเร็วในการบริการประชาชน',
        cost: 450000000,
        upkeepCost: 50000,
        gdpGrowthModifier: 0.00004,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00004;
            state.government.publicOpinion += 5;
            addLogEntry('การปฏิรูประบบราชการเริ่มต้นแล้ว! เพิ่มประสิทธิภาพและลดคอรัปชั่น', 'success');
        }
    },
    // 4. คณะกรรมการสมานฉันท์แห่งชาติ
    'pmo_reconciliation': {
        ministry: 'pmo',
        name: 'จัดตั้งคณะกรรมการสมานฉันท์แห่งชาติ',
        description: 'เชิญตัวแทนจากทุกภาคส่วนเพื่อหาทางออกให้ความขัดแย้งในสังคม สร้างบรรยากาศแห่งความปรองดอง',
        cost: 80000000,
        upkeepCost: 120000,
        successEffect: (state) => {
            state.happiness += 8;
            state.government.publicOpinion += 8;
            addLogEntry('คณะกรรมการสมานฉันท์แห่งชาติเริ่มทำงาน สร้างความหวังให้คนในชาติ', 'success');
        }
    },
    // 5. บัตรสวัสดิการแห่งรัฐ พลัส
    'pmo_welfare_card': {
        ministry: 'pmo',
        name: 'โครงการบัตรสวัสดิการแห่งรัฐ พลัส',
        description: 'เพิ่มวงเงินและสิทธิประโยชน์ในบัตรสวัสดิการแห่งรัฐเพื่อช่วยเหลือผู้มีรายได้น้อยโดยตรง เป็นนโยบายที่ได้รับความนิยมสูงแต่มีค่าใช้จ่ายต่อเนื่องมหาศาล',
        cost: 50000000,
        upkeepCost: 1500000,
        successEffect: (state) => {
            state.happiness += 10;
            state.government.publicOpinion += 15;
            addLogEntry('บัตรสวัสดิการแห่งรัฐพลัส! ช่วยเหลือผู้คนจำนวนมากและได้รับความนิยมถล่มทลาย', 'success');
        }
    },
    // 6. โครงการ EEC เฟส 2
    'pmo_eec_phase2': {
        ministry: 'pmo',
        name: 'ผลักดันโครงการระเบียงเศรษฐกิจพิเศษภาคตะวันออก (EEC) เฟส 2',
        description: 'อนุมัติงบประมาณมหาศาลเพื่อลงทุนในโครงสร้างพื้นฐานในพื้นที่ EEC ดึงดูดการลงทุนจากต่างชาติและกระตุ้น GDP อย่างก้าวกระโดด',
        cost: 1000000000, // 1 พันล้าน
        upkeepCost: 800000,
        gdpGrowthModifier: 0.00010,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00010;
            addLogEntry('EEC เฟส 2 เดินหน้าเต็มกำลัง! คาดว่าเศรษฐกิจจะเติบโตอย่างมหาศาล', 'success');
        }
    },
    // 7. ศูนย์รับเรื่องร้องเรียนของรัฐบาล
    'pmo_complaint_center': {
        ministry: 'pmo',
        name: 'ปรับปรุงศูนย์รับเรื่องร้องเรียนของรัฐบาล (1111)',
        description: 'เพิ่มประสิทธิภาพศูนย์รับเรื่องร้องทุกข์ ให้สามารถแก้ปัญหาให้ประชาชนได้รวดเร็วและเห็นผลจริง',
        cost: 25000000,
        upkeepCost: 150000,
        successEffect: (state) => {
            state.government.publicOpinion += 4;
            state.happiness += 2;
            addLogEntry('ศูนย์ 1111 โฉมใหม่ ทำงานรวดเร็วทันใจประชาชน', 'success');
        }
    },
    // 8. จัดตั้งสถานีโทรทัศน์แห่งชาติ
    'pmo_national_tv': {
        ministry: 'pmo',
        name: 'จัดตั้งสถานีโทรทัศน์แห่งชาติ (NBT 2.0)',
        description: 'ลงทุนในสถานีโทรทัศน์ของรัฐให้ทันสมัย นำเสนอข่าวสารและสาระบันเทิงคุณภาพ เพื่อเป็นกระบอกเสียงและสร้างความเข้าใจอันดีกับประชาชน',
        cost: 300000000,
        upkeepCost: 350000,
        successEffect: (state) => {
            state.government.publicOpinion += 10;
            addLogEntry('NBT 2.0 ออกอากาศแล้ว! สร้างภาพลักษณ์ใหม่ให้สื่อของรัฐ', 'success');
        }
    },
    // 9. กองทุนส่งเสริมอนาคตเยาวชน
    'pmo_youth_fund': {
        ministry: 'pmo',
        name: 'จัดตั้งกองทุนส่งเสริมอนาคตเยาวชน',
        description: 'ให้ทุนการศึกษา ทุนทำธุรกิจ Startup และสนับสนุนกิจกรรมสร้างสรรค์สำหรับคนรุ่นใหม่ เป็นการลงทุนเพื่ออนาคตของชาติ',
        cost: 150000000,
        upkeepCost: 200000,
        gdpGrowthModifier: 0.00002,
        successEffect: (state) => {
            state.happiness += 5;
            state.government.gdpGrowthModifier += 0.00002;
            addLogEntry('กองทุนเพื่อเยาวชนได้ถูกจัดตั้งขึ้น! คนรุ่นใหม่มีโอกาสมากขึ้น', 'success');
        }
    },
    // 10. รัฐบาลดิจิทัล (Digital Government)
    'pmo_digital_gov': {
        ministry: 'pmo',
        name: 'ผลักดันรัฐบาลดิจิทัล (Digital Government)',
        description: 'ยกเลิกการใช้กระดาษและนำบริการภาครัฐทั้งหมดขึ้นสู่แพลตฟอร์มออนไลน์ เพื่อความสะดวกของประชาชนและเพิ่มประสิทธิภาพการเติบโตของเศรษฐกิจ',
        cost: 600000000,
        upkeepCost: 500000,
        gdpGrowthModifier: 0.00006,
        successEffect: (state) => {
            state.happiness += 7;
            state.government.gdpGrowthModifier += 0.00006;
            addLogEntry('โครงการรัฐบาลดิจิทัลเริ่มแล้ว! ติดต่อราชการง่ายแค่ปลายนิ้ว', 'success');
        }
    },
    //กระทรวงกลาโหม
    // 1. โครงการจัดซื้อเรือดำน้ำ
    'defence_submarine': {
        ministry: 'defence',
        name: 'โครงการจัดซื้อเรือดำน้ำ',
        description: 'จัดซื้อเรือดำน้ำเพื่อเสริมสร้างศักยภาพและอำนาจต่อรองของกองทัพเรือ เป็นโครงการขนาดใหญ่ที่ใช้งบประมาณมหาศาล แต่เพิ่มความเชื่อมั่นด้านความมั่นคงอย่างสูง',
        cost: 2000000000, // 2 พันล้าน
        upkeepCost: 300000,
        successEffect: (state) => {
            state.government.publicOpinion += 15;
            addLogEntry('กองทัพเรือได้รับอนุมัติโครงการจัดซื้อเรือดำน้ำแล้ว!', 'success');
        }
    },
    // 2. โครงการจัดซื้อเครื่องบินรบฝูงใหม่
    'defence_fighter_jets': {
        ministry: 'defence',
        name: 'โครงการจัดซื้อเครื่องบินรบฝูงใหม่',
        description: 'จัดซื้อเครื่องบินรบรุ่นใหม่ล่าสุดเพื่อทดแทนเครื่องบินเก่าที่ล้าสมัย เป็นการลงทุนครั้งใหญ่เพื่อความมั่นคงทางอากาศของประเทศ',
        cost: 3500000000, // 3.5 พันล้าน
        upkeepCost: 500000,
        successEffect: (state) => {
            state.government.publicOpinion += 18;
            addLogEntry('กองทัพอากาศเตรียมรับมอบเครื่องบินรบฝูงใหม่! เสริมเขี้ยวเล็บป้องกันน่านฟ้าไทย', 'success');
        }
    },
    // 3. เพิ่มสวัสดิการทหาร
    'defence_soldier_welfare': {
        ministry: 'defence',
        name: 'เพิ่มสวัสดิการและเบี้ยเลี้ยงทหารชั้นผู้น้อย',
        description: 'ปรับปรุงคุณภาพชีวิตของทหารเกณฑ์และนายทหารชั้นผู้น้อยทั่วประเทศ เพิ่มขวัญและกำลังใจให้แก่รั้วของชาติ',
        cost: 50000000,
        upkeepCost: 800000,
        successEffect: (state) => {
            state.happiness += 7;
            state.government.publicOpinion += 5;
            addLogEntry('ทหารชั้นผู้น้อยได้รับสวัสดิการที่ดีขึ้น! เพิ่มขวัญและกำลังใจให้กองทัพ', 'success');
        }
    },
    // 4. สถาบันเทคโนโลยีป้องกันประเทศ
    'defence_tech_institute': {
        ministry: 'defence',
        name: 'จัดตั้งสถาบันเทคโนโลยีป้องกันประเทศ',
        description: 'ลงทุนในการวิจัยและพัฒนาอาวุธยุทโธปกรณ์ภายในประเทศ เพื่อลดการนำเข้าและสร้างความมั่นคงทางเทคโนโลยีในระยะยาว',
        cost: 600000000,
        upkeepCost: 200000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00004;
            state.government.publicOpinion += 4;
            addLogEntry('สถาบันเทคโนโลยีป้องกันประเทศถูกจัดตั้งขึ้น! เพื่ออนาคตกองทัพไทย', 'success');
        }
    },
    // 5. โครงการทหารช่วยประชาชน
    'defence_disaster_relief': {
        ministry: 'defence',
        name: 'โครงการ "ทหารช่วยประชาชน" รับมือภัยพิบัติ',
        description: 'จัดตั้งหน่วยเคลื่อนที่เร็วของทหารพร้อมอุปกรณ์ เพื่อเข้าช่วยเหลือประชาชนในพื้นที่ประสบภัยพิบัติได้อย่างทันท่วงที',
        cost: 150000000,
        upkeepCost: 180000,
        successEffect: (state) => {
            state.happiness += 6;
            state.government.publicOpinion += 8;
            addLogEntry('กองทัพพร้อมช่วยเหลือประชาชนยามเกิดภัยพิบัติ! สร้างภาพลักษณ์ที่ดีให้กองทัพ', 'success');
        }
    },
    // 6. กองบัญชาการไซเบอร์
    'defence_cyber_command': {
        ministry: 'defence',
        name: 'จัดตั้งกองบัญชาการไซเบอร์',
        description: 'สร้างหน่วยงานเฉพาะทางเพื่อรับมือกับสงครามไซเบอร์และการโจมตีทางอินเทอร์เน็ต ปกป้องข้อมูลสำคัญของประเทศ',
        cost: 400000000,
        upkeepCost: 350000,
        gdpGrowthModifier: 0.00002,
        successEffect: (state) => {
            state.government.publicOpinion += 7;
            state.government.gdpGrowthModifier += 0.00002;
            addLogEntry('กองบัญชาการไซเบอร์พร้อมปฏิบัติการ! ปกป้องความมั่นคงในโลกดิจิทัล', 'success');
        }
    },
    // 7. ซ้อมรบร่วมระดับนานาชาติ
    'defence_joint_exercise': {
        ministry: 'defence',
        name: 'เข้าร่วมการซ้อมรบร่วมระดับนานาชาติ',
        description: 'ส่งกองกำลังเข้าร่วมการซ้อมรบกับชาติพันธมิตร เพื่อแลกเปลี่ยนเทคโนโลยีและเสริมสร้างความสัมพันธ์ทางการทหาร',
        cost: 250000000,
        upkeepCost: 0,
        successEffect: (state) => {
            state.government.publicOpinion += 5;
            addLogEntry('การซ้อมรบร่วมประสบความสำเร็จ! แสดงศักยภาพของกองทัพไทยในเวทีโลก', 'success');
        }
    },
    // 8. ปฏิรูประบบการเกณฑ์ทหาร
    'defence_conscription_reform': {
        ministry: 'defence',
        name: 'ปฏิรูประบบการเกณฑ์ทหาร (รูปแบบสมัครใจ)',
        description: 'เปลี่ยนระบบการเกณฑ์ทหารจากรูปแบบบังคับเป็นแบบสมัครใจทั้งหมด เพิ่มความสุขให้ชายไทยอย่างมหาศาล แต่ต้องใช้งบประมาณสูงมากในการจ้างทหารอาชีพ',
        cost: 100000000,
        upkeepCost: 2500000,
        successEffect: (state) => {
            state.happiness += 15;
            state.government.publicOpinion += 20;
            addLogEntry('ยกเลิกการเกณฑ์ทหาร! เปลี่ยนเป็นระบบสมัครใจ 100% ได้รับเสียงตอบรับท่วมท้น', 'success');
        }
    },
    // 9. จัดตั้งกองกำลังอวกาศ
    'defence_space_force': {
        ministry: 'defence',
        name: 'จัดตั้งกองกำลังอวกาศ',
        description: 'ริเริ่มโครงการด้านความมั่นคงทางอวกาศ จัดตั้งกองกำลังเพื่อดูแลดาวเทียมและทรัพย์สินของชาติในวงโคจร เป็นโครงการแห่งอนาคตที่สร้างชื่อเสียงให้ประเทศ',
        cost: 5000000000, // 5 พันล้าน
        upkeepCost: 600000,
        successEffect: (state) => {
            state.government.publicOpinion += 15;
            state.government.gdpGrowthModifier += 0.00001;
            addLogEntry('ประเทศไทยมีกองกำลังอวกาศแล้ว! ก้าวสู่มิติใหม่แห่งความมั่นคง', 'success');
        }
    },
    // 10. ปรับปรุงสวัสดิการทหารผ่านศึก
    'defence_veterans_affairs': {
        ministry: 'defence',
        name: 'ปรับปรุงสวัสดิการทหารผ่านศึก',
        description: 'เพิ่มงบประมาณให้แก่องค์การสงเคราะห์ทหารผ่านศึก เพื่อดูแลความเป็นอยู่และให้เกียรติแก่ผู้ที่เคยรับใช้ชาติ',
        cost: 90000000,
        upkeepCost: 450000,
        successEffect: (state) => {
            state.government.publicOpinion += 9;
            state.happiness += 3;
            addLogEntry('รัฐบาลดูแลทหารผ่านศึกอย่างสมเกียรติ! สร้างความภาคภูมิใจให้คนในชาติ', 'success');
        }
    },

    //กระทรวงการคลัง
    // 1. ลดภาษีเงินได้บุคคลธรรมดา
    'finance_personal_tax_cut': {
        ministry: 'finance',
        name: 'ลดภาษีเงินได้บุคคลธรรมดา',
        description: 'ปรับลดอัตราภาษีเงินได้บุคคลธรรมดาในแต่ละขั้นลง เพื่อเพิ่มเงินในกระเป๋าให้ประชาชนและกระตุ้นการจับจ่ายใช้สอย',
        cost: 10000000,
        upkeepCost: 500000, // จำลองรายได้ภาษีที่หายไป
        gdpGrowthModifier: 0.00001,
        successEffect: (state) => {
            state.happiness += 8;
            state.government.gdpGrowthModifier += 0.00001;
            addLogEntry('รัฐบาลประกาศลดภาษีบุคคลธรรมดา! ประชาชนมีเงินใช้จ่ายมากขึ้น', 'success');
        }
    },
    // 2. ลดภาษีเงินได้นิติบุคคล
    'finance_corporate_tax_cut': {
        ministry: 'finance',
        name: 'ลดภาษีเงินได้นิติบุคคล',
        description: 'ปรับลดอัตราภาษีเงินได้นิติบุคคล เพื่อดึงดูดการลงทุนจากต่างชาติและจูงใจให้บริษัทขยายกิจการ',
        cost: 20000000,
        upkeepCost: 1200000, // จำลองรายได้ภาษีที่หายไป
        gdpGrowthModifier: 0.00005,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00005;
            addLogEntry('ประกาศลดภาษีนิติบุคคล! สร้างแรงจูงใจในการลงทุนครั้งใหญ่', 'success');
        }
    },
    // 3. ขึ้นภาษีมูลค่าเพิ่ม (VAT)
    'finance_vat_hike': {
        ministry: 'finance',
        name: 'ขึ้นภาษีมูลค่าเพิ่ม (VAT) 1%',
        description: 'ปรับขึ้นอัตราภาษีมูลค่าเพิ่มอีก 1% เพื่อเพิ่มรายได้เข้ารัฐสำหรับนำไปใช้ในนโยบายอื่นๆ เป็นนโยบายที่ไม่เป็นที่นิยมแต่จำเป็น',
        cost: 5000000,
        upkeepCost: 0,
        successEffect: (state) => {
            state.government.nationalTaxRate += 0.01; // เพิ่มอัตราภาษีโดยตรง
            state.happiness -= 5;
            state.government.publicOpinion -= 7;
            addLogEntry('รัฐบาลตัดสินใจขึ้น VAT! แม้ประชาชนจะไม่พอใจ แต่รายได้เข้ารัฐเพิ่มขึ้นมหาศาล', 'warning');
        }
    },
    // 4. โครงการกระตุ้นเศรษฐกิจ
    'finance_stimulus_copay': {
        ministry: 'finance',
        name: 'โครงการ "คนละครึ่ง" เฟสใหม่',
        description: 'อัดฉีดเงินมหาศาลผ่านโครงการร่วมจ่ายระหว่างรัฐและประชาชน เพื่อกระตุ้นเศรษฐกิจฐานรากอย่างรวดเร็ว',
        cost: 500000000,
        upkeepCost: 750000,
        successEffect: (state) => {
            state.happiness += 10;
            state.government.publicOpinion += 12;
            state.economy.tempModifier += 0.02;
            addLogEntry('โครงการ "คนละครึ่ง" กลับมาแล้ว! เศรษฐกิจทั่วประเทศคึกคักทันตาเห็น', 'success');
        }
    },
    // 5. เจรจาปรับโครงสร้างหนี้สาธารณะ
    'finance_debt_restructure': {
        ministry: 'finance',
        name: 'เจรจาปรับโครงสร้างหนี้สาธารณะ',
        description: 'ส่งทีมเจรจากับเจ้าหนี้รายใหญ่ของประเทศ เพื่อขอลดอัตราดอกเบี้ยและยืดระยะเวลาชำระหนี้ ลดภาระงบประมาณในระยะยาว',
        cost: 150000000,
        upkeepCost: 0,
        successEffect: (state) => {
            (state.government.debtPayments || []).forEach(debt => {
                debt.dailyPayment *= 0.9; // ลดภาระดอกเบี้ยลง 10%
            });
            addLogEntry('การเจรจาปรับโครงสร้างหนี้สำเร็จ! ลดภาระดอกเบี้ยจ่ายของประเทศลงได้', 'success');
        }
    },
    // 6. ผลักดันศูนย์กลางการเงิน (Financial Hub)
    'finance_financial_hub': {
        ministry: 'finance',
        name: 'ผลักดันไทยสู่ศูนย์กลางการเงิน (Financial Hub)',
        description: 'ผ่อนคลายกฎระเบียบและให้สิทธิประโยชน์ทางภาษี เพื่อดึงดูดสถาบันการเงินและกองทุนจากทั่วโลกให้มาตั้งสำนักงานในประเทศ',
        cost: 400000000,
        upkeepCost: 300000,
        gdpGrowthModifier: 0.00007,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00007;
            addLogEntry('นโยบาย Financial Hub เริ่มดึงดูดเม็ดเงินลงทุนจากต่างชาติแล้ว!', 'success');
        }
    },
    // 7. พัฒนาเงินบาทดิจิทัล (CBDC)
    'finance_cbdc_dev': {
        ministry: 'finance',
        name: 'พัฒนาระบบเงินบาทดิจิทัล (CBDC)',
        description: 'ลงทุนในโครงการพัฒนาระบบสกุลเงินดิจิทัลที่ออกโดยธนาคารกลาง เพื่อเพิ่มประสิทธิภาพของระบบการเงินในอนาคต',
        cost: 700000000,
        upkeepCost: 250000,
        gdpGrowthModifier: 0.00005,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00005;
            state.happiness += 3;
            addLogEntry('โครงการเงินบาทดิจิทัลเริ่มต้น! ก้าวสู่โลกการเงินแห่งอนาคต', 'success');
        }
    },
    // 8. จัดตั้งกองทุนพยุงหุ้น
    'finance_stock_fund': {
        ministry: 'finance',
        name: 'จัดตั้งกองทุนพยุงหุ้น (LTF/RMF รูปแบบใหม่)',
        description: 'ใช้เงินงบประมาณจัดตั้งกองทุนเพื่อสร้างเสถียรภาพให้ตลาดทุนในยามผันผวน และกระตุ้นให้ประชาชนออมเงินในระยะยาว',
        cost: 1000000000, // 1 พันล้าน
        upkeepCost: 100000,
        successEffect: (state) => {
            state.economy.tempModifier += 0.03;
            state.government.publicOpinion += 5;
            addLogEntry('กองทุนพยุงหุ้นใหม่ช่วยสร้างความเชื่อมั่นให้นักลงทุน! ตลาดหุ้นคึกคักขึ้น', 'success');
        }
    },
    // 9. โครงการสินเชื่อดอกเบี้ยต่ำสำหรับ SME
    'finance_sme_loans': {
        ministry: 'finance',
        name: 'โครงการสินเชื่อดอกเบี้ยต่ำสำหรับ SME',
        description: 'จัดสรรงบประมาณผ่านธนาคารของรัฐเพื่อปล่อยสินเชื่อดอกเบี้ยต่ำให้ผู้ประกอบการรายย่อย (SME) ทั่วประเทศ',
        cost: 300000000,
        upkeepCost: 150000,
        gdpGrowthModifier: 0.00004,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00004;
            state.government.publicOpinion += 6;
            addLogEntry('สินเชื่อดอกเบี้ยต่ำช่วยต่อลมหายใจให้ SME จำนวนมาก', 'success');
        }
    },
    // 10. ปฏิรูปภาษีที่ดินและสิ่งปลูกสร้าง
    'finance_property_tax_reform': {
        ministry: 'finance',
        name: 'ปฏิรูปภาษีที่ดินและสิ่งปลูกสร้าง',
        description: 'ปรับโครงสร้างการเก็บภาษีที่ดินและสิ่งปลูกสร้างให้เป็นธรรมมากขึ้น เพื่อเพิ่มรายได้ให้ท้องถิ่นและลดการเก็งกำไรที่ดิน',
        cost: 50000000,
        upkeepCost: 200000,
        successEffect: (state) => {
            state.government.nationalTaxRate += 0.005; // จำลองการเก็บภาษีได้เพิ่มขึ้น
            state.happiness -= 3;
            addLogEntry('การปฏิรูปภาษีที่ดินมีผลบังคับใช้ แม้จะไม่เป็นที่พอใจของนายทุน', 'warning');
        }
    },
    //กระทรวงการต่างประเทศ
    // 1. เจรจาข้อตกลงการค้าเสรี (FTA) ฉบับใหม่
    'foreign_fta_negotiation': {
        ministry: 'foreign_affairs',
        name: 'เจรจาข้อตกลงการค้าเสรี (FTA) ฉบับใหม่',
        description: 'จัดตั้งทีมเจรจาเพื่อทำข้อตกลงการค้าเสรีกับกลุ่มเศรษฐกิจใหม่ๆ เพื่อเปิดตลาดส่งออกและลดกำแพงภาษี เพิ่มขีดความสามารถในการแข่งขันของประเทศ',
        cost: 180000000,
        upkeepCost: 100000,
        gdpGrowthModifier: 0.00008,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00008;
            addLogEntry('การเจรจา FTA ฉบับใหม่เริ่มต้นขึ้น! ปูทางสู่ตลาดการค้าแห่งใหม่', 'success');
        }
    },
    // 2. แคมเปญ "ครัวไทยสู่ครัวโลก"
    'foreign_soft_power_food': {
        ministry: 'foreign_affairs',
        name: 'แคมเปญ "ครัวไทยสู่ครัวโลก" (Soft Power)',
        description: 'ใช้งบประมาณโปรโมทอาหารและวัฒนธรรมไทยในเวทีโลก ผ่านสถานทูตและงานเทศกาลต่างๆ เพื่อดึงดูดนักท่องเที่ยวและสร้างภาพลักษณ์ที่ดี',
        cost: 120000000,
        upkeepCost: 200000,
        successEffect: (state) => {
            state.happiness += 5;
            state.government.publicOpinion += 5;
            state.economy.tempModifier += 0.005;
            addLogEntry('แคมเปญ "ครัวไทยสู่ครัวโลก" ทำให้วัฒนธรรมไทยโด่งดังไปทั่วโลก!', 'success');
        }
    },
    // 3. กองทุนช่วยเหลือคนไทยในต่างแดน
    'foreign_citizen_fund': {
        ministry: 'foreign_affairs',
        name: 'จัดตั้งกองทุนช่วยเหลือคนไทยในต่างแดน',
        description: 'จัดตั้งกองทุนฉุกเฉินเพื่อช่วยเหลือคนไทยที่ประสบภัยพิบัติ ตกทุกข์ได้ยาก หรือมีปัญหาทางกฎหมายในต่างประเทศ',
        cost: 90000000,
        upkeepCost: 250000,
        successEffect: (state) => {
            state.happiness += 7;
            state.government.publicOpinion += 7;
            addLogEntry('กองทุนช่วยเหลือคนไทยฯ จัดตั้งสำเร็จ! รัฐบาลไม่ทิ้งใครไว้ข้างหลัง', 'success');
        }
    },
    // 4. เสนอตัวเป็นเจ้าภาพการประชุมระดับโลก
    'foreign_host_summit': {
        ministry: 'foreign_affairs',
        name: 'เสนอตัวเป็นเจ้าภาพการประชุมระดับโลก',
        description: 'ลงทุนเพื่อเสนอตัวเป็นเจ้าภาพจัดงานประชุมสำคัญ เช่น APEC, G20 เพื่อแสดงศักยภาพและกระตุ้นเศรษฐกิจจากการท่องเที่ยวและการจัดงาน',
        cost: 800000000,
        upkeepCost: 0,
        successEffect: (state) => {
            state.government.publicOpinion += 15;
            state.economy.tempModifier += 0.02;
            addLogEntry('ประเทศไทยได้รับเกียรติให้เป็นเจ้าภาพการประชุมระดับโลก!', 'success');
        }
    },
    // 5. ปฏิรูปนโยบายวีซ่า
    'foreign_visa_reform': {
        ministry: 'foreign_affairs',
        name: 'ปฏิรูปนโยบายวีซ่าเพื่อดึงดูดนักลงทุนและผู้เชี่ยวชาญ',
        description: 'ออกวีซ่าประเภทใหม่ๆ เช่น Long-Term Resident (LTR) Visa เพื่อดึงดูดชาวต่างชาติที่มีศักยภาพสูงให้เข้ามาลงทุนและทำงานในประเทศ',
        cost: 45000000,
        upkeepCost: 50000,
        gdpGrowthModifier: 0.00006,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00006;
            addLogEntry('นโยบายวีซ่าใหม่ดึงดูดบุคลากรชั้นนำจากทั่วโลก!', 'success');
        }
    },
    // 6. ขยายสถานทูตในตลาดใหม่
    'foreign_embassy_expansion': {
        ministry: 'foreign_affairs',
        name: 'ขยายสถานทูตและสถานกงสุลในตลาดใหม่',
        description: 'เปิดสถานทูตและสถานกงสุลในกลุ่มประเทศตลาดเกิดใหม่ (เช่น แอฟริกา, ลาตินอเมริกา) เพื่อสร้างความสัมพันธ์และเปิดโอกาสทางการค้าในระยะยาว',
        cost: 350000000,
        upkeepCost: 400000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00003;
            addLogEntry('การขยายสถานทูตเป็นการลงทุนเพื่ออนาคตทางการทูตและการค้า', 'success');
        }
    },
    // 7. โครงการช่วยเหลือเพื่อนบ้าน
    'foreign_aid_program': {
        ministry: 'foreign_affairs',
        name: 'โครงการ "ไทยช่วยเพื่อนบ้าน" (Foreign Aid)',
        description: 'ให้ความช่วยเหลือด้านมนุษยธรรมและวิชาการแก่ประเทศเพื่อนบ้าน เพื่อสร้างความสัมพันธ์อันดีและลดปัญหาตามแนวชายแดน',
        cost: 200000000,
        upkeepCost: 150000,
        successEffect: (state) => {
            state.happiness += 4;
            state.government.publicOpinion += 6;
            addLogEntry('โครงการช่วยเหลือเพื่อนบ้านสร้างชื่อเสียงให้ประเทศไทยในฐานะผู้ให้', 'success');
        }
    },
    // 8. เจรจาแก้ไขข้อพิพาทเขตแดน
    'foreign_border_dispute': {
        ministry: 'foreign_affairs',
        name: 'เจรจาแก้ไขข้อพิพาทเขตแดน',
        description: 'ตั้งคณะทำงานเพื่อเจรจาหาข้อยุติในพื้นที่ทับซ้อนตามแนวชายแดนกับประเทศเพื่อนบ้าน เพื่อลดความตึงเครียดและสร้างเสถียรภาพ',
        cost: 220000000,
        upkeepCost: 80000,
        successEffect: (state) => {
            state.government.publicOpinion += 8;
            addLogEntry('การเจรจาปัญหาเขตแดนมีความคืบหน้า! ลดความตึงเครียดตามแนวชายแดน', 'success');
        }
    },
    // 9. โครงการแลกเปลี่ยนวัฒนธรรม
    'foreign_cultural_exchange': {
        ministry: 'foreign_affairs',
        name: 'โครงการแลกเปลี่ยนวัฒนธรรมและทุนการศึกษา',
        description: 'เพิ่มงบประมาณสำหรับโครงการแลกเปลี่ยนนักเรียนนักศึกษาและศิลปินกับนานาชาติ เพื่อสร้างความเข้าใจอันดีและเครือข่ายเยาวชน',
        cost: 130000000,
        upkeepCost: 220000,
        successEffect: (state) => {
            state.happiness += 6;
            state.government.publicOpinion += 4;
            addLogEntry('โครงการแลกเปลี่ยนวัฒนธรรมช่วยสร้างมิตรภาพไปทั่วโลก', 'success');
        }
    },
    // 10. จ้างบริษัทล็อบบี้ยิสต์
    'foreign_lobbyist_hire': {
        ministry: 'foreign_affairs',
        name: 'จ้างบริษัทล็อบบี้ยิสต์ในต่างประเทศ',
        description: 'ว่าจ้างบริษัทที่ปรึกษาและล็อบบี้ยิสต์มืออาชีพในประเทศมหาอำนาจ เพื่อผลักดันผลประโยชน์ทางการค้าและการเมืองของไทยโดยตรง',
        cost: 50000000,
        upkeepCost: 700000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00005;
            addLogEntry('การจ้างล็อบบี้ยิสต์เริ่มเห็นผล! ผลประโยชน์ของชาติได้รับการผลักดัน', 'warning');
        }
    },
    //กระทรวงการท่องเที่ยวและกีฬา
     // 1. เสนอตัวเป็นเจ้าภาพมหกรรมกีฬานานาชาติ
    'tourism_host_games': {
        ministry: 'tourism_sports',
        name: 'เสนอตัวเป็นเจ้าภาพมหกรรมกีฬานานาชาติ',
        description: 'ทุ่มงบประมาณมหาศาลเพื่อเสนอตัวเป็นเจ้าภาพจัดงานใหญ่อย่างเอเชียนเกมส์หรือโอลิมปิก จะกระตุ้นเศรษฐกิจอย่างรุนแรงและสร้างความภาคภูมิใจให้คนทั้งชาติ',
        cost: 4000000000, // 4 พันล้าน
        upkeepCost: 0,
        successEffect: (state) => {
            state.economy.tempModifier += 0.05;
            state.government.publicOpinion += 20;
            state.happiness += 10;
            addLogEntry('ประเทศไทยได้รับเลือกเป็นเจ้าภาพมหกรรมกีฬาระดับโลก!', 'success');
        }
    },
    // 2. พัฒนาแหล่งท่องเที่ยวเมืองรอง
    'tourism_secondary_cities': {
        ministry: 'tourism_sports',
        name: 'พัฒนาแหล่งท่องเที่ยวและโครงสร้างพื้นฐานเมืองรอง',
        description: 'จัดสรรงบประมาณเพื่อโปรโมทและพัฒนาสิ่งอำนวยความสะดวกในจังหวัดที่ไม่ใช่เมืองท่องเที่ยวหลัก เพื่อกระจายรายได้และลดความแออัด',
        cost: 300000000,
        upkeepCost: 150000,
        gdpGrowthModifier: 0.00003,
        successEffect: (state) => {
            state.government.publicOpinion += 8;
            state.government.gdpGrowthModifier += 0.00003;
            addLogEntry('นโยบายเมืองรองเริ่มเห็นผล! นักท่องเที่ยวเริ่มกระจายตัวไปทั่วประเทศ', 'success');
        }
    },
    // 3. แคมเปญ "Unseen Thailand 2.0"
    'tourism_unseen_campaign': {
        ministry: 'tourism_sports',
        name: 'แคมเปญการตลาดระดับโลก "Unseen Thailand 2.0"',
        description: 'ใช้งบการตลาดเพื่อโปรโมทแหล่งท่องเที่ยวที่ยังไม่เป็นที่รู้จักของไทยในตลาดต่างประเทศ ผ่านสื่อออนไลน์และอินฟลูเอนเซอร์ระดับโลก',
        cost: 250000000,
        upkeepCost: 200000,
        successEffect: (state) => {
            state.economy.tempModifier += 0.015;
            addLogEntry('แคมเปญ Unseen 2.0 ประสบความสำเร็จ! ดึงดูดนักท่องเที่ยวกลุ่มใหม่ๆ ได้', 'success');
        }
    },
    // 4. กองทุนพัฒนานักกีฬาสู่ความเป็นเลิศ
    'tourism_elite_athlete_fund': {
        ministry: 'tourism_sports',
        name: 'จัดตั้งกองทุนพัฒนานักกีฬาสู่ความเป็นเลิศ',
        description: 'ให้ทุนสนับสนุนนักกีฬาที่มีศักยภาพสูงของไทยในการฝึกซ้อมและแข่งขันในระดับนานาชาติ เพื่อสร้างชื่อเสียงและความสุขให้คนไทย',
        cost: 180000000,
        upkeepCost: 300000,
        successEffect: (state) => {
            state.happiness += 8;
            state.government.publicOpinion += 7;
            addLogEntry('กองทุนฯ เริ่มสนับสนุนนักกีฬาไทยอย่างเต็มตัว! สร้างความหวังในการแข่งขันระดับโลก', 'success');
        }
    },
    // 5. ส่งเสริมการท่องเที่ยวเชิงสุขภาพ
    'tourism_wellness': {
        ministry: 'tourism_sports',
        name: 'ส่งเสริมการท่องเที่ยวเชิงสุขภาพ (Wellness Tourism)',
        description: 'สนับสนุนธุรกิจสปา, นวดแผนไทย, และโรงพยาบาล เพื่อดึงดูดนักท่องเที่ยวกลุ่มที่มีกำลังซื้อสูงและต้องการดูแลสุขภาพ',
        cost: 150000000,
        upkeepCost: 120000,
        gdpGrowthModifier: 0.00004,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00004;
            addLogEntry('Wellness Tourism เติบโตอย่างรวดเร็ว สร้างรายได้มหาศาลให้ประเทศ', 'success');
        }
    },
    // 6. ผลักดันไทยสู่ศูนย์กลาง E-Sports
    'tourism_esports_hub': {
        ministry: 'tourism_sports',
        name: 'ผลักดันไทยสู่ศูนย์กลาง E-Sports แห่งเอเชีย',
        description: 'ลงทุนสร้างสนามกีฬา E-Sports และสนับสนุนการจัดการแข่งขันระดับนานาชาติ เพื่อดึงดูดนักกีฬาและผู้ชมจากทั่วโลก',
        cost: 350000000,
        upkeepCost: 250000,
        gdpGrowthModifier: 0.00002,
        successEffect: (state) => {
            state.happiness += 5;
            state.government.gdpGrowthModifier += 0.00002;
            addLogEntry('ประเทศไทยกลายเป็นจุดหมายของชาว E-Sports ทั่วเอเชีย!', 'success');
        }
    },
    // 7. ยกระดับมาตรฐานความปลอดภัยนักท่องเที่ยว
    'tourism_safety_upgrade': {
        ministry: 'tourism_sports',
        name: 'ยกระดับมาตรฐานความปลอดภัยนักท่องเที่ยว',
        description: 'เพิ่มงบประมาณให้ตำรวจท่องเที่ยวและจัดตั้งศูนย์ช่วยเหลือนักท่องเที่ยว 24 ชั่วโมง เพื่อสร้างความเชื่อมั่นและภาพลักษณ์ที่ดี',
        cost: 100000000,
        upkeepCost: 400000,
        successEffect: (state) => {
            state.government.publicOpinion += 9;
            state.economy.tempModifier += 0.005;
            addLogEntry('นักท่องเที่ยวรู้สึกปลอดภัยมากขึ้น! สร้างความเชื่อมั่นและดึงดูดการกลับมาเยือน', 'success');
        }
    },
    // 8. ส่งเสริมการท่องเที่ยวเชิงประชุมและนิทรรศการ (MICE)
    'tourism_mice': {
        ministry: 'tourism_sports',
        name: 'ส่งเสริมการท่องเที่ยวเชิงประชุมและนิทรรศการ (MICE)',
        description: 'สนับสนุนภาคเอกชนในการจัดงานแสดงสินค้าและการประชุมนานาชาติ เพื่อดึงดูดนักธุรกิจและผู้เข้าร่วมงานที่มีกำลังซื้อสูง',
        cost: 280000000,
        upkeepCost: 180000,
        gdpGrowthModifier: 0.00006,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00006;
            addLogEntry('ธุรกิจ MICE เติบโตอย่างแข็งแกร่ง นำรายได้เข้าประเทศอย่างต่อเนื่อง', 'success');
        }
    },
    // 9. สนับสนุนการท่องเที่ยวโดยชุมชน
    'tourism_community': {
        ministry: 'tourism_sports',
        name: 'สนับสนุนการท่องเที่ยวโดยชุมชน (Community-Based Tourism)',
        description: 'ให้เงินทุนและความรู้แก่ชุมชนท้องถิ่นในการพัฒนาโฮมสเตย์และกิจกรรมท่องเที่ยวที่เป็นเอกลักษณ์ เพื่อกระจายรายได้สู่ฐานราก',
        cost: 70000000,
        upkeepCost: 220000,
        successEffect: (state) => {
            state.happiness += 6;
            state.government.publicOpinion += 8;
            addLogEntry('การท่องเที่ยวโดยชุมชนสร้างรายได้และความเข้มแข็งให้ท้องถิ่น', 'success');
        }
    },
    // 10. โครงการ "ล้านกีฬา" ส่งเสริมการออกกำลังกาย
    'tourism_sports_for_all': {
        ministry: 'tourism_sports',
        name: 'โครงการ "ล้านกีฬา" ส่งเสริมการออกกำลังกาย',
        description: 'สนับสนุนงบประมาณให้ท้องถิ่นจัดสร้างลานกีฬาและจัดกิจกรรมการแข่งขันกีฬาต่างๆ เพื่อส่งเสริมให้ประชาชนออกกำลังกายและมีสุขภาพดี',
        cost: 160000000,
        upkeepCost: 350000,
        successEffect: (state) => {
            state.happiness += 12;
            addLogEntry('คนไทยหันมาออกกำลังกายกันมากขึ้น! สุขภาพกายและใจดีขึ้นถ้วนหน้า', 'success');
        }
    },
    //กระทรวงการพัฒนาสังคมและความมั่นคงของมนุษย์
    // 1. เงินอุดหนุนเด็กแรกเกิดถ้วนหน้า
    'social_newborn_grant': {
        ministry: 'social_development',
        name: 'เงินอุดหนุนเด็กแรกเกิดถ้วนหน้า',
        description: 'ให้เงินอุดหนุนรายเดือนแก่ครอบครัวที่มีบุตรแรกเกิดทุกคนโดยไม่มีเงื่อนไขรายได้ เพื่อแบ่งเบาภาระและลงทุนในทรัพยากรมนุษย์ตั้งแต่เริ่มต้น',
        cost: 100000000,
        upkeepCost: 1200000,
        successEffect: (state) => {
            state.happiness += 10;
            state.government.publicOpinion += 15;
            addLogEntry('นโยบายเงินอุดหนุนเด็กแรกเกิดฯ เป็นที่ชื่นชมไปทั่วประเทศ!', 'success');
        }
    },
    // 2. เบี้ยยังชีพผู้สูงอายุ 2.0
    'social_elderly_allowance_2': {
        ministry: 'social_development',
        name: 'โครงการเบี้ยยังชีพผู้สูงอายุ 2.0',
        description: 'ปรับเพิ่มเบี้ยยังชีพผู้สูงอายุแบบขั้นบันไดตามช่วงอายุ เพื่อให้ผู้สูงวัยมีคุณภาพชีวิตที่ดีขึ้นและสามารถดำรงชีพอยู่ได้อย่างสมศักดิ์ศรี',
        cost: 50000000,
        upkeepCost: 2000000,
        successEffect: (state) => {
            state.happiness += 8;
            state.government.publicOpinion += 12;
            addLogEntry('ผู้สูงอายุทั่วประเทศได้รับเบี้ยยังชีพเพิ่มขึ้น! ส่งผลให้ความนิยมรัฐบาลพุ่งสูง', 'success');
        }
    },
    // 3. โครงการบ้านล้านหลัง (ดอกเบี้ยต่ำ)
    'social_one_million_homes': {
        ministry: 'social_development',
        name: 'โครงการบ้านล้านหลัง (ดอกเบี้ยต่ำ)',
        description: 'ร่วมมือกับธนาคารรัฐเพื่อปล่อยสินเชื่อที่อยู่อาศัยดอกเบี้ยต่ำพิเศษสำหรับผู้มีรายได้น้อย ให้สามารถมีบ้านเป็นของตัวเองได้',
        cost: 800000000,
        upkeepCost: 300000,
        gdpGrowthModifier: 0.00001,
        successEffect: (state) => {
            state.happiness += 9;
            state.government.publicOpinion += 10;
            state.government.gdpGrowthModifier += 0.00001;
            addLogEntry('โครงการบ้านล้านหลังช่วยสานฝันให้คนไทยจำนวนมากมีบ้านหลังแรก', 'success');
        }
    },
    // 4. ศูนย์บริการคนพิการเบ็ดเสร็จ
    'social_disability_center': {
        ministry: 'social_development',
        name: 'จัดตั้งศูนย์บริการคนพิการแบบเบ็ดเสร็จทั่วประเทศ',
        description: 'จัดตั้งศูนย์ One-Stop Service สำหรับผู้พิการ เพื่ออำนวยความสะดวกในการเข้าถึงสวัสดิการ, การฝึกอาชีพ, และการทำกายภาพบำบัด',
        cost: 250000000,
        upkeepCost: 180000,
        successEffect: (state) => {
            state.happiness += 6;
            state.government.publicOpinion += 9;
            addLogEntry('ศูนย์บริการคนพิการฯ เปิดให้บริการแล้ว สร้างสังคมที่ไม่ทอดทิ้งใคร', 'success');
        }
    },
    // 5. โครงการ "บ้านปันสุข" แก้ปัญหาคนไร้บ้าน
    'social_homeless_shelter': {
        ministry: 'social_development',
        name: 'โครงการ "บ้านปันสุข" แก้ปัญหาคนไร้บ้าน',
        description: 'สร้างที่พักพิงชั่วคราวพร้อมจัดฝึกอาชีพให้แก่คนไร้บ้าน เพื่อคืนโอกาสและศักดิ์ศรีความเป็นมนุษย์ให้พวกเขากลับสู่สังคม',
        cost: 120000000,
        upkeepCost: 250000,
        successEffect: (state) => {
            state.happiness += 5;
            state.government.publicOpinion += 6;
            addLogEntry('โครงการบ้านปันสุขเริ่มเปลี่ยนแปลงชีวิตคนไร้บ้านให้ดีขึ้น', 'success');
        }
    },
    // 6. ศูนย์พักพิงฉุกเฉินสำหรับผู้ประสบภัยความรุนแรง
    'social_dv_shelter': {
        ministry: 'social_development',
        name: 'ศูนย์พักพิงฉุกเฉินสำหรับผู้ประสบภัยความรุนแรงในครอบครัว',
        description: 'จัดตั้งบ้านพักฉุกเฉินสำหรับเด็ก สตรี และผู้ที่ถูกกระทำความรุนแรงในครอบครัว พร้อมทีมนักสังคมสงเคราะห์และนักกฎหมายให้ความช่วยเหลือ',
        cost: 95000000,
        upkeepCost: 150000,
        successEffect: (state) => {
            state.happiness += 7;
            state.government.publicOpinion += 5;
            addLogEntry('ศูนย์พักพิงฉุกเฉินกลายเป็นที่พึ่งที่ปลอดภัยให้ผู้ที่ต้องการความช่วยเหลือ', 'success');
        }
    },
    // 7. กองทุนพัฒนาบทบาทสตรี
    'social_women_fund': {
        ministry: 'social_development',
        name: 'จัดตั้งกองทุนพัฒนาบทบาทสตรี',
        description: 'ให้เงินทุนสนับสนุนกลุ่มสตรีในการรวมตัวเพื่อประกอบอาชีพและพัฒนาชุมชนของตนเอง สร้างความเข้มแข็งและเท่าเทียมในสังคม',
        cost: 300000000,
        upkeepCost: 100000,
        gdpGrowthModifier: 0.00002,
        successEffect: (state) => {
            state.happiness += 4;
            state.government.publicOpinion += 6;
            state.government.gdpGrowthModifier += 0.00002;
            addLogEntry('กองทุนพัฒนาบทบาทสตรีช่วยสร้างโอกาสและรายได้ให้ผู้หญิงทั่วประเทศ', 'success');
        }
    },
    // 8. คลินิกแก้หนี้นอกระบบ
    'social_informal_debt_clinic': {
        ministry: 'social_development',
        name: 'จัดตั้งคลินิกแก้หนี้นอกระบบ',
        description: 'เปิดศูนย์ให้คำปรึกษาและไกล่เกลี่ยปัญหาหนี้นอกระบบ ช่วยเหลือลูกหนี้ให้หลุดพ้นจากวงจรหนี้สินที่โหดร้าย',
        cost: 180000000,
        upkeepCost: 120000,
        successEffect: (state) => {
            state.happiness += 12;
            addLogEntry('คลินิกแก้หนี้ช่วยปลดทุกข์ให้ประชาชนจำนวนมากจากปัญหาหนี้นอกระบบ', 'success');
        }
    },
    // 9. หน่วยปฏิบัติการพิเศษปราบปรามการค้ามนุษย์
    'social_anti_trafficking_unit': {
        ministry: 'social_development',
        name: 'จัดตั้งหน่วยปฏิบัติการพิเศษปราบปรามการค้ามนุษย์',
        description: 'เพิ่มงบประมาณและบุคลากรเพื่อทลายเครือข่ายการค้ามนุษย์อย่างจริงจัง แก้ไขปัญหาสิทธิมนุษยชนและสร้างภาพลักษณ์ที่ดีให้ประเทศ',
        cost: 220000000,
        upkeepCost: 350000,
        successEffect: (state) => {
            state.government.publicOpinion += 8;
            addLogEntry('หน่วยปราบปรามการค้ามนุษย์เริ่มปฏิบัติการ! แสดงความจริงจังของรัฐบาลต่อปัญหานี้', 'success');
        }
    },
    // 10. โครงการแม่เลี้ยงเดี่ยวเข้มแข็ง
    'social_single_mom_support': {
        ministry: 'social_development',
        name: 'โครงการแม่เลี้ยงเดี่ยวเข้มแข็ง',
        description: 'ให้เงินอุดหนุนรายเดือนและจัดโปรแกรมฝึกอาชีพสำหรับคุณแม่เลี้ยงเดี่ยว เพื่อให้สามารถดูแลบุตรและมีรายได้ที่มั่นคง',
        cost: 140000000,
        upkeepCost: 900000,
        successEffect: (state) => {
            state.happiness += 8;
            state.government.publicOpinion += 9;
            addLogEntry('โครงการแม่เลี้ยงเดี่ยวเข้มแข็งช่วยสร้างความมั่นคงให้หลายครอบครัว', 'success');
        }
    },
    // 1. เพิ่มงบประมาณวิจัยและพัฒนา (R&D)
    'he_research_funding': {
        ministry: 'higher_education',
        name: 'เพิ่มงบประมาณวิจัยและพัฒนา (R&D) 300%',
        description: 'อัดฉีดงบประมาณมหาศาลเข้าสู่ระบบวิจัยของประเทศ สนับสนุนนักวิจัยและมหาวิทยาลัยในการสร้างองค์ความรู้และนวัตกรรมใหม่ๆ',
        cost: 100000000,
        upkeepCost: 1000000,
        gdpGrowthModifier: 0.00007,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00007;
            addLogEntry('งบประมาณ R&D ที่เพิ่มขึ้นจะช่วยขับเคลื่อนนวัตกรรมของประเทศในระยะยาว!', 'success');
        }
    },
    // 2. โครงการทุน "วิทย์สร้างชาติ"
    'he_stem_scholarship': {
        ministry: 'higher_education',
        name: 'โครงการทุน "วิทย์สร้างชาติ"',
        description: 'ให้ทุนการศึกษาเต็มจำนวนแก่นักเรียนที่มีความสามารถเพื่อศึกษาต่อในสาขา STEM (วิทยาศาสตร์, เทคโนโลยี, วิศวกรรมศาสตร์, คณิตศาสตร์) จนจบปริญญาเอก',
        cost: 250000000,
        upkeepCost: 400000,
        gdpGrowthModifier: 0.00003,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00003;
            state.happiness += 4;
            addLogEntry('โครงการทุนวิทย์สร้างชาติเริ่มต้นแล้ว! สร้างบุคลากรคุณภาพเพื่ออนาคต', 'success');
        }
    },
    // 3. โครงการ Talent Mobility
    'he_talent_mobility': {
        ministry: 'higher_education',
        name: 'โครงการ Talent Mobility',
        description: 'ส่งเสริมให้นักวิจัยในมหาวิทยาลัยสามารถไปทำงานร่วมกับภาคอุตสาหกรรมได้ง่ายขึ้น เพื่อนำงานวิจัยไปสู่การใช้งานจริงในเชิงพาณิชย์',
        cost: 120000000,
        upkeepCost: 150000,
        gdpGrowthModifier: 0.00005,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00005;
            addLogEntry('โครงการ Talent Mobility ช่วยเชื่อมต่อโลกวิชาการและอุตสาหกรรม!', 'success');
        }
    },
    // 4. โครงการดาวเทียมสำรวจแห่งชาติ
    'he_satellite_project': {
        ministry: 'higher_education',
        name: 'โครงการดาวเทียมสำรวจแห่งชาติ "ธีออส-3"',
        description: 'ลงทุนในโครงการสร้างและส่งดาวเทียมสำรวจทรัพยากรดวงใหม่ เป็นโครงการ Mega Project ที่แสดงถึงศักยภาพทางเทคโนโลยีอวกาศของไทย',
        cost: 6000000000, // 6 พันล้าน
        upkeepCost: 200000,
        successEffect: (state) => {
            state.government.publicOpinion += 18;
            state.happiness += 8;
            addLogEntry('ดาวเทียม "ธีออส-3" ทะยานขึ้นสู่ฟ้า! สร้างความภาคภูมิใจให้คนไทยทั้งชาติ', 'success');
        }
    },
    // 5. จัดตั้งกองทุน Venture Capital ของรัฐ
    'he_gov_vc_fund': {
        ministry: 'higher_education',
        name: 'จัดตั้งกองทุน Venture Capital ของรัฐ',
        description: 'จัดตั้งกองทุนร่วมลงทุนเพื่อสนับสนุนเงินทุนแก่บริษัท Tech Startup ในระยะเริ่มต้นที่มีศักยภาพสูง',
        cost: 2500000000, // 2.5 พันล้าน
        upkeepCost: 100000,
        gdpGrowthModifier: 0.00009,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00009;
            addLogEntry('กองทุน VC ของรัฐพร้อมอัดฉีดเงินทุนให้ Startup ไทยเติบโต!', 'success');
        }
    },
    // 6. ศูนย์วิจัยปัญญาประดิษฐ์แห่งชาติ
    'he_ai_center': {
        ministry: 'higher_education',
        name: 'จัดตั้งศูนย์วิจัยปัญญาประดิษฐ์แห่งชาติ (National AI Center)',
        description: 'สร้างศูนย์กลางการวิจัยและพัฒนา AI ของประเทศ เพื่อเพิ่มขีดความสามารถในการแข่งขันในเทคโนโลยีที่สำคัญที่สุดแห่งอนาคต',
        cost: 1200000000, // 1.2 พันล้าน
        upkeepCost: 600000,
        gdpGrowthModifier: 0.00012,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00012;
            addLogEntry('ศูนย์ AI แห่งชาติถูกจัดตั้งขึ้น! เตรียมพร้อมสำหรับยุคปัญญาประดิษฐ์', 'success');
        }
    },
    // 7. ผลักดันเศรษฐกิจ BCG
    'he_bcg_economy': {
        ministry: 'higher_education',
        name: 'ผลักดันเศรษฐกิจ BCG (Bio-Circular-Green)',
        description: 'สนับสนุนงานวิจัยและธุรกิจที่เกี่ยวข้องกับเทคโนโลยีชีวภาพ, เศรษฐกิจหมุนเวียน, และพลังงานสะอาด เพื่อการเติบโตที่ยั่งยืน',
        cost: 500000000,
        upkeepCost: 280000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00006;
            state.happiness += 4;
            addLogEntry('เศรษฐกิจ BCG เริ่มขับเคลื่อน! สร้างการเติบโตที่เป็นมิตรต่อสิ่งแวดล้อม', 'success');
        }
    },
    // 8. ปฏิรูปการเรียนรู้ตลอดชีวิต
    'he_lifelong_learning': {
        ministry: 'higher_education',
        name: 'ปฏิรูปการเรียนรู้ตลอดชีวิต (Lifelong Learning)',
        description: 'จัดทำคอร์สออนไลน์และให้คูปอง Upskill/Reskill แก่ประชาชนวัยทำงาน เพื่อให้สามารถปรับตัวเข้ากับโลกที่เปลี่ยนแปลงอย่างรวดเร็ว',
        cost: 200000000,
        upkeepCost: 900000,
        gdpGrowthModifier: 0.00001,
        successEffect: (state) => {
            state.happiness += 9;
            state.government.gdpGrowthModifier += 0.00001;
            addLogEntry('นโยบายเรียนรู้ตลอดชีวิตช่วยให้คนวัยทำงานพัฒนาทักษะใหม่ๆ ได้เสมอ', 'success');
        }
    },
    // 9. สร้างอุทยานวิทยาศาสตร์แห่งอนาคต
    'he_science_park': {
        ministry: 'higher_education',
        name: 'สร้างอุทยานวิทยาศาสตร์และพิพิธภัณฑ์แห่งอนาคต',
        description: 'สร้างแหล่งเรียนรู้ทางวิทยาศาสตร์ที่ทันสมัยและมีกิจกรรม tương tác เพื่อสร้างแรงบันดาลใจให้แก่เยาวชนรุ่นใหม่',
        cost: 900000000,
        upkeepCost: 220000,
        successEffect: (state) => {
            state.happiness += 7;
            state.government.publicOpinion += 7;
            addLogEntry('อุทยานวิทยาศาสตร์แห่งใหม่กลายเป็นแหล่งท่องเที่ยวยอดนิยมของครอบครัว!', 'success');
        }
    },
    // 10. แพลตฟอร์มงานวิจัยแห่งชาติ (Open Access)
    'he_open_research': {
        ministry: 'higher_education',
        name: 'แพลตฟอร์มงานวิจัยแห่งชาติ (Open Access)',
        description: 'สร้างฐานข้อมูลกลางที่รวบรวมงานวิจัยทั้งหมดที่ได้รับทุนจากรัฐบาล และเปิดให้ประชาชนและภาคเอกชนเข้าถึงได้ฟรี เพื่อเร่งให้เกิดการต่อยอดนวัตกรรม',
        cost: 150000000,
        upkeepCost: 180000,
        gdpGrowthModifier: 0.00002,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00002;
            state.government.publicOpinion += 5;
            addLogEntry('แพลตฟอร์ม Open Access ทำให้ทุกคนเข้าถึงงานวิจัยได้ง่ายขึ้น!', 'success');
        }
    },
    //กระทรวงเกษตรและสหกรณ์
    //กระทรวงเกษตรและสหกรณ์
    // 1. โครงการประกันรายได้เกษตรกร
    'agri_price_guarantee': {
        ministry: 'agriculture',
        name: 'โครงการประกันรายได้เกษตรกรผู้ปลูกพืชเศรษฐกิจ',
        description: 'ประกันรายได้เกษตรกรสำหรับพืชเศรษฐกิจหลัก 5 ชนิด (ข้าว, ยางพารา, มันสำปะหลัง, ปาล์มน้ำมัน, ข้าวโพด) เป็นนโยบายที่ได้รับความนิยมสูงมากแต่ใช้งบประมาณต่อเนื่องมหาศาล',
        cost: 500000000,
        upkeepCost: 3000000,
        gdpGrowthModifier: -0.00001, // เป็นภาระทางการคลัง อาจลดการเติบโตด้านอื่น
        successEffect: (state) => {
            state.happiness += 15;
            state.government.publicOpinion += 18;
            addLogEntry('โครงการประกันรายได้เกษตรกรเริ่มต้นแล้ว! สร้างความมั่นคงให้ชาวนาชาวไร่ทั่วประเทศ', 'success');
        }
    },
    // 2. นโยบายเกษตรอัจฉริยะ (AgriTech)
    'agri_smart_farming': {
        ministry: 'agriculture',
        name: 'นโยบายเกษตรอัจฉริยะ 4.0 (AgriTech)',
        description: 'สนับสนุนให้เกษตรกรใช้เทคโนโลยี IoT, โดรน, และ Big Data ในการทำเกษตรกรรม เพื่อเพิ่มผลผลิตและลดต้นทุนในระยะยาว',
        cost: 1200000000, // 1.2 พันล้าน
        upkeepCost: 400000,
        gdpGrowthModifier: 0.00010,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00010;
            addLogEntry('เทคโนโลยี AgriTech เริ่มเปลี่ยนแปลงภาคเกษตรกรรมของไทยสู่ยุคใหม่!', 'success');
        }
    },
    // 3. โครงการ "ธนาคารน้ำใต้ดิน" ทั่วประเทศ
    'agri_water_bank': {
        ministry: 'agriculture',
        name: 'โครงการ "ธนาคารน้ำใต้ดิน" ทั่วประเทศ',
        description: 'ลงทุนขุดบ่อและพัฒนาระบบธนาคารน้ำใต้ดินในพื้นที่เกษตรทั่วประเทศ เพื่อแก้ปัญหาภัยแล้งและน้ำท่วมอย่างยั่งยืน',
        cost: 2500000000, // 2.5 พันล้าน
        upkeepCost: 300000,
        successEffect: (state) => {
            state.government.publicOpinion += 12;
            addLogEntry('โครงการธนาคารน้ำใต้ดินช่วยสร้างความมั่นคงด้านแหล่งน้ำให้เกษตรกร', 'success');
        }
    },
    // 4. พักหนี้เกษตรกร 3 ปี
    'agri_debt_moratorium': {
        ministry: 'agriculture',
        name: 'พักหนี้เกษตรกร 3 ปี',
        description: 'ออกมาตรการพักชำระหนี้ทั้งต้นทั้งดอกเบี้ยให้แก่เกษตรกรที่เป็นหนี้กับธนาคารของรัฐเป็นเวลา 3 ปี เพื่อช่วยให้เกษตรกรตั้งตัวได้',
        cost: 800000000,
        upkeepCost: 100000,
        successEffect: (state) => {
            state.happiness += 12;
            state.government.publicOpinion += 15;
            addLogEntry('มาตรการพักหนี้ช่วยปลดแอกเกษตรกรจากภาระหนี้สินชั่วคราว!', 'success');
        }
    },
    // 5. ส่งเสริมเกษตรอินทรีย์และอาหารปลอดภัย
    'agri_organic_promotion': {
        ministry: 'agriculture',
        name: 'ส่งเสริมเกษตรอินทรีย์และอาหารปลอดภัย',
        description: 'ให้เงินอุดหนุนและให้ความรู้แก่เกษตรกรที่เปลี่ยนมาทำเกษตรอินทรีย์ พร้อมสร้างแบรนด์สินค้าเกษตรปลอดภัยของประเทศ',
        cost: 600000000,
        upkeepCost: 800000,
        gdpGrowthModifier: 0.00002,
        successEffect: (state) => {
            state.happiness += 9;
            state.government.gdpGrowthModifier += 0.00002;
            addLogEntry('คนไทยได้บริโภคอาหารที่ปลอดภัยขึ้น! เกษตรอินทรีย์คืออนาคตที่ยั่งยืน', 'success');
        }
    },
    // 6. เจรจาเปิดตลาดส่งออกสินค้าเกษตรใหม่
    'agri_export_market': {
        ministry: 'agriculture',
        name: 'เจรจาเปิดตลาดส่งออกสินค้าเกษตรใหม่',
        description: 'ทำงานร่วมกับกระทรวงพาณิชย์เพื่อเจรจาเปิดตลาดใหม่ๆ สำหรับสินค้าเกษตรและแปรรูปของไทย เช่น ผลไม้, เนื้อสัตว์ ในกลุ่มประเทศตะวันออกกลางและยุโรป',
        cost: 300000000,
        upkeepCost: 500000,
        gdpGrowthModifier: 0.00009,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00009;
            addLogEntry('การส่งออกสินค้าเกษตรไปยังตลาดใหม่ๆ สร้างรายได้มหาศาลให้ประเทศ!', 'success');
        }
    },
    // 7. ยกระดับอุตสาหกรรมปศุสัตว์
    'agri_livestock_upgrade': {
        ministry: 'agriculture',
        name: 'ยกระดับอุตสาหกรรมปศุสัตว์ครบวงจร',
        description: 'สนับสนุนฟาร์มเลี้ยงสัตว์มาตรฐาน (วัว, สุกร, ไก่) พัฒนาสายพันธุ์ และควบคุมโรคระบาดอย่างเข้มงวด เพื่อผลักดันการส่งออกเนื้อสัตว์',
        cost: 950000000,
        upkeepCost: 650000,
        gdpGrowthModifier: 0.00007,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00007;
            addLogEntry('อุตสาหกรรมปศุสัตว์ของไทยได้รับการยอมรับในระดับสากล!', 'success');
        }
    },
    // 8. กองทุนฟื้นฟูทะเลไทย (ประมงยั่งยืน)
    'agri_fisheries_rehab': {
        ministry: 'agriculture',
        name: 'กองทุนฟื้นฟูทะเลไทย (เพื่อการประมงที่ยั่งยืน)',
        description: 'จัดตั้งกองทุนเพื่อสร้างปะการังเทียม, ปล่อยพันธุ์สัตว์น้ำ, และสนับสนุนชาวประมงพื้นบ้านให้เปลี่ยนมาใช้อุปกรณ์ที่ไม่ทำลายสิ่งแวดล้อม',
        cost: 700000000,
        upkeepCost: 450000,
        successEffect: (state) => {
            state.happiness += 7;
            state.government.publicOpinion += 6;
            addLogEntry('กองทุนฟื้นฟูทะเลช่วยคืนชีวิตให้ท้องทะเลไทยและสร้างความยั่งยืนให้ชาวประมง', 'success');
        }
    },
    // 9. โครงการ "Young Smart Farmer"
    'agri_young_farmer': {
        ministry: 'agriculture',
        name: 'โครงการ "Young Smart Farmer"',
        description: 'จัดตั้งศูนย์บ่มเพาะและให้สินเชื่อดอกเบี้ยต่ำแก่คนรุ่นใหม่ที่ต้องการกลับบ้านไปทำอาชีพเกษตรกรรมสมัยใหม่',
        cost: 400000000,
        upkeepCost: 200000,
        gdpGrowthModifier: 0.00004,
        successEffect: (state) => {
            state.happiness += 5;
            state.government.gdpGrowthModifier += 0.00004;
            addLogEntry('โครงการ Young Smart Farmer สร้างเกษตรกรรุ่นใหม่ที่มีความรู้และความคิดสร้างสรรค์', 'success');
        }
    },
    // 10. แจกโฉนดที่ดินทำกิน (ส.ป.ก.)
    'agri_land_reform': {
        ministry: 'agriculture',
        name: 'ปฏิรูปที่ดินเพื่อเกษตรกรรม (แจกโฉนด ส.ป.ก.)',
        description: 'เร่งรัดการออกเอกสารสิทธิ์ในที่ดินทำกิน (ส.ป.ก. 4-01) ให้แก่เกษตรกรที่ไร้ที่ดินทำกินทั่วประเทศ เพื่อสร้างความมั่นคงและลดความเหลื่อมล้ำ',
        cost: 1800000000, // 1.8 พันล้าน
        upkeepCost: 900000,
        successEffect: (state) => {
            state.happiness += 18;
            state.government.publicOpinion += 20;
            addLogEntry('เกษตรกรทั่วประเทศได้รับโฉนดที่ดินทำกิน! แก้ปัญหาความเหลื่อมล้ำครั้งใหญ่', 'success');
        }
    },
    //กระทรวงคมนาคม
    // 1. โครงการรถไฟความเร็วสูงเชื่อม 3 สนามบิน (เฟส 2)
    'transport_hsr_3airports': {
        ministry: 'transport',
        name: 'โครงการรถไฟความเร็วสูงเชื่อม 3 สนามบิน (เฟส 2)',
        description: 'อนุมัติงบประมาณก่อสร้างโครงการรถไฟความเร็วสูงส่วนต่อขยาย เพื่อเชื่อมต่อการเดินทางและเขตเศรษฐกิจ EEC ให้สมบูรณ์ เป็นเมกะโปรเจกต์ที่กระตุ้น GDP อย่างมหาศาล',
        cost: 3000000000, // 3 พันล้าน
        upkeepCost: 700000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00010;
            state.government.publicOpinion += 10;
            addLogEntry('เมกะโปรเจกต์รถไฟความเร็วสูงเฟส 2 ได้รับการอนุมัติแล้ว!', 'success');
        }
    },
    // 2. ขยายโครงข่ายรถไฟฟ้า 10 สาย
    'transport_bts_expansion': {
        ministry: 'transport',
        name: 'ขยายโครงข่ายรถไฟฟ้า 10 สายทั่วกรุงเทพฯ',
        description: 'เร่งรัดการก่อสร้างรถไฟฟ้าสายใหม่ๆ ให้ครอบคลุมทั่วกรุงเทพและปริมณฑล แก้ปัญหาการจราจรและเพิ่มความสุขให้คนเมืองอย่างยั่งยืน',
        cost: 1800000000, // 1.8 พันล้าน
        upkeepCost: 1200000,
        successEffect: (state) => {
            state.happiness += 12;
            state.government.gdpGrowthModifier += 0.00004;
            addLogEntry('คนกรุงเทพฯ เดินทางสะดวกขึ้น! โครงข่ายรถไฟฟ้าใหม่เริ่มเปิดให้บริการ', 'success');
        }
    },
    // 3. พัฒนารถไฟทางคู่ทั่วประเทศ
    'transport_dual_track': {
        ministry: 'transport',
        name: 'พัฒนาระบบรถไฟทางคู่ทั่วประเทศ',
        description: 'ลงทุนครั้งใหญ่ในการสร้างรถไฟทางคู่ทั่วทุกภูมิภาค เพื่อเพิ่มประสิทธิภาพการขนส่งสินค้า ลดต้นทุนโลจิสติกส์ และส่งเสริมการเดินทาง',
        cost: 2200000000, // 2.2 พันล้าน
        upkeepCost: 500000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00008;
            state.government.publicOpinion += 8;
            addLogEntry('ระบบรางคืออนาคต! โครงการรถไฟทางคู่จะเปลี่ยนโฉมการขนส่งของไทย', 'success');
        }
    },
    // 4. ขยายถนน 8 เลนสู่ทุกภูมิภาค
    'transport_highway_expansion': {
        ministry: 'transport',
        name: 'ขยายถนนมอเตอร์เวย์ 8 เลนสู่ทุกภูมิภาค',
        description: 'ก่อสร้างและขยายถนนหลวงสายหลักระหว่างจังหวัดให้เป็น 8 ช่องจราจร เพื่อลดอุบัติเหตุและทำให้การเดินทางด้วยรถยนต์รวดเร็วยิ่งขึ้น',
        cost: 900000000,
        upkeepCost: 900000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00005;
            addLogEntry('ถนน 8 เลนใหม่ช่วยให้การเดินทางข้ามจังหวัดสะดวกและปลอดภัยขึ้น', 'success');
        }
    },
    // 5. ปฏิรูประบบรถเมล์ EV ทั่วประเทศ
    'transport_ev_bus': {
        ministry: 'transport',
        name: 'ปฏิรูประบบรถเมล์ EV ทั่วประเทศ',
        description: 'สนับสนุนให้ผู้ประกอบการเปลี่ยนรถโดยสารประจำทางเป็นรถบัสไฟฟ้า (EV) ทั้งหมด เพื่อลดมลพิษ PM2.5 และเพิ่มความสะดวกสบายให้ผู้โดยสาร',
        cost: 600000000,
        upkeepCost: 1000000,
        successEffect: (state) => {
            state.happiness += 10;
            state.government.publicOpinion += 6;
            addLogEntry('ลาก่อนรถเมล์ควันดำ! รถเมล์ EV ใหม่พร้อมให้บริการแล้ว', 'success');
        }
    },
    // 6. พัฒนาท่าเรือแหลมฉบังเฟส 3
    'transport_laem_chabang_3': {
        ministry: 'transport',
        name: 'พัฒนาท่าเรือแหลมฉบังเฟส 3 (Port of the Future)',
        description: 'ลงทุนในระบบอัตโนมัติและขยายท่าเทียบเรือแหลมฉบัง เพื่อรองรับเรือขนส่งสินค้าขนาดใหญ่และผลักดันไทยสู่การเป็นประตูการค้าแห่งภูมิภาค',
        cost: 2500000000, // 2.5 พันล้าน
        upkeepCost: 450000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00011;
            addLogEntry('ท่าเรือแหลมฉบังเฟส 3 คือหัวใจใหม่ของการส่งออกไทย!', 'success');
        }
    },
    // 7. ยกระดับสนามบินภูมิภาคสู่นานาชาติ
    'transport_airport_upgrade': {
        ministry: 'transport',
        name: 'ยกระดับสนามบินภูมิภาคสู่ระดับนานาชาติ',
        description: 'ขยายรันเวย์และอาคารผู้โดยสารของสนามบินในเมืองท่องเที่ยวสำคัญ เพื่อให้สามารถรองรับเที่ยวบินตรงจากต่างประเทศได้',
        cost: 1500000000, // 1.5 พันล้าน
        upkeepCost: 350000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00004;
            state.economy.tempModifier += 0.01;
            addLogEntry('นักท่องเที่ยวบินตรงลงเมืองรองได้แล้ว! กระตุ้นเศรษฐกิจภูมิภาคอย่างยิ่ง', 'success');
        }
    },
    // 8. จัดตั้งศูนย์ควบคุมจราจรอัจฉริยะ
    'transport_smart_traffic': {
        ministry: 'transport',
        name: 'จัดตั้งศูนย์ควบคุมจราจรอัจฉริยะ (Smart Traffic Control)',
        description: 'ใช้ระบบ AI และ IoT ในการวิเคราะห์และควบคุมสัญญาณไฟจราจรแบบ Real-time เพื่อแก้ปัญหารถติดในเมืองใหญ่',
        cost: 350000000,
        upkeepCost: 400000,
        successEffect: (state) => {
            state.happiness += 15;
            addLogEntry('รถติดน้อยลงอย่างเห็นได้ชัด! ศูนย์ควบคุมจราจรอัจฉริยะเริ่มทำงานแล้ว', 'success');
        }
    },
    // 9. ระบบตั๋วร่วม "บัตรแมงมุม 2.0"
    'transport_common_ticket': {
        ministry: 'transport',
        name: 'ผลักดันระบบตั๋วร่วม "บัตรแมงมุม 2.0"',
        description: 'บังคับให้ผู้ให้บริการขนส่งมวลชนทุกระบบ (รถไฟฟ้า, รถเมล์, เรือ) ต้องรองรับการจ่ายเงินด้วยบัตรหรือระบบเดียวกัน เพื่อความสะดวกสูงสุดของผู้โดยสาร',
        cost: 450000000,
        upkeepCost: 250000,
        successEffect: (state) => {
            state.happiness += 18;
            addLogEntry('บัตรใบเดียวเที่ยวทั่วกรุง! ระบบตั๋วร่วมทำให้ชีวิตคนเมืองง่ายขึ้นมาก', 'success');
        }
    },
    // 10. ผลักดันไทยสู่ศูนย์กลางโลจิสติกส์
    'transport_logistics_hub': {
        ministry: 'transport',
        name: 'ผลักดันไทยสู่ศูนย์กลางโลจิสติกส์แห่งอาเซียน',
        description: 'บูรณาการการขนส่งทางถนน ราง เรือ และอากาศ พร้อมสร้างเขตปลอดอากรและศูนย์กระจายสินค้าขนาดใหญ่ เพื่อดึงดูดบริษัทขนส่งระดับโลก',
        cost: 750000000,
        upkeepCost: 300000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00009;
            addLogEntry('ประเทศไทยกลายเป็นศูนย์กลางโลจิสติกส์แห่งใหม่ของอาเซียน!', 'success');
        }
    },
    //กระทรวงดิจิทัลเพื่อเศรษฐกิจและสังคม
    // 1. โครงการเน็ตประชารัฐ 2.0 (5G ทั่วไทย)
    'digital_5g_nationwide': {
        ministry: 'digital_economy',
        name: 'โครงการเน็ตประชารัฐ 2.0 (5G ทั่วไทย)',
        description: 'ลงทุนในโครงสร้างพื้นฐาน 5G ให้ครอบคลุมทุกหมู่บ้านทั่วประเทศ เพื่อลดความเหลื่อมล้ำทางดิจิทัลและสร้างโอกาสใหม่ๆ ทางเศรษฐกิจ',
        cost: 3000000000, // 3 พันล้าน
        upkeepCost: 800000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00009;
            state.happiness += 5;
            addLogEntry('โครงข่าย 5G ครอบคลุมทั่วไทยแล้ว! ขับเคลื่อนเศรษฐกิจดิจิทัลเต็มรูปแบบ', 'success');
        }
    },
    // 2. จัดตั้ง สกมช.
    'digital_ncsa_establish': {
        ministry: 'digital_economy',
        name: 'ยกระดับสำนักงานคณะกรรมการการรักษาความมั่นคงปลอดภัยไซเบอร์แห่งชาติ (สกมช.)',
        description: 'เพิ่มงบประมาณและบุคลากรให้ สกมช. เพื่อเฝ้าระวังและรับมือภัยคุกคามทางไซเบอร์ระดับประเทศอย่างเต็มรูปแบบ',
        cost: 700000000,
        upkeepCost: 500000,
        successEffect: (state) => {
            state.government.publicOpinion += 12;
            addLogEntry('สกมช. ได้รับการยกระดับ! เสริมเกราะป้องกันภัยไซเบอร์ให้ประเทศ', 'success');
        }
    },
    // 3. แพลตฟอร์ม E-Commerce แห่งชาติ
    'digital_ecommerce_platform': {
        ministry: 'digital_economy',
        name: 'แพลตฟอร์ม "ไทยช็อป" E-Commerce แห่งชาติ',
        description: 'พัฒนาแพลตฟอร์ม E-Commerce ของรัฐ เพื่อช่วยเหลือผู้ประกอบการ SME และสินค้า OTOP ให้สามารถขายของออนไลน์ได้โดยไม่มีค่าใช้จ่ายสูง',
        cost: 400000000,
        upkeepCost: 300000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00004;
            state.government.publicOpinion += 6;
            addLogEntry('แพลตฟอร์ม "ไทยช็อป" เปิดตัวแล้ว! ช่วย SME ไทยบุกตลาดออนไลน์', 'success');
        }
    },
    // 4. โครงการ "โค้ดดิ้งติดตัว"
    'digital_coding_for_all': {
        ministry: 'digital_economy',
        name: 'โครงการ "โค้ดดิ้งติดตัว" สอนเขียนโปรแกรมทั่วประเทศ',
        description: 'จัดอบรมการเขียนโปรแกรมคอมพิวเตอร์เบื้องต้นให้แก่เยาวชนและประชาชนทั่วไป เพื่อสร้างบุคลากรดิจิทัลรองรับอนาคต',
        cost: 650000000,
        upkeepCost: 450000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00003;
            state.happiness += 7;
            addLogEntry('คนไทยเรียนโค้ดดิ้งฟรี! สร้างทักษะดิจิทัลใหม่ให้คนทั้งประเทศ', 'success');
        }
    },
    // 5. สร้าง National Data Center
    'digital_data_center': {
        ministry: 'digital_economy',
        name: 'สร้าง National Data Center และ Cloud Service ภาครัฐ',
        description: 'ลงทุนสร้างศูนย์ข้อมูลกลางและระบบคลาวด์ของรัฐบาล เพื่อลดค่าใช้จ่ายในการเช่าเซิร์ฟเวอร์จากเอกชนและเพิ่มความปลอดภัยของข้อมูลภาครัฐ',
        cost: 2200000000, // 2.2 พันล้าน
        upkeepCost: 700000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00008;
            addLogEntry('National Data Center สร้างเสร็จสมบูรณ์! ข้อมูลของรัฐปลอดภัยขึ้น', 'success');
        }
    },
    // 6. ศูนย์ต่อต้านข่าวปลอม
    'digital_fake_news_center': {
        ministry: 'digital_economy',
        name: 'จัดตั้งศูนย์ต่อต้านข่าวปลอม (Anti-Fake News Center)',
        description: 'ตั้งหน่วยงานเพื่อตรวจสอบและชี้แจงข่าวปลอมที่สร้างความสับสนในสังคมอย่างรวดเร็วและมีประสิทธิภาพ',
        cost: 150000000,
        upkeepCost: 250000,
        successEffect: (state) => {
            state.government.publicOpinion += 10;
            addLogEntry('ศูนย์ต่อต้านข่าวปลอมเริ่มทำงาน! ช่วยให้ประชาชนได้รับข้อมูลที่ถูกต้อง', 'success');
        }
    },
    // 7. ผลักดันเมืองอัจฉริยะ (Smart City)
    'digital_smart_cities': {
        ministry: 'digital_economy',
        name: 'ผลักดัน 10 เมืองอัจฉริยะ (Smart City)',
        description: 'ให้งบประมาณสนับสนุนจังหวัดนำร่องในการนำเทคโนโลยี IoT และข้อมูลมาใช้ในการบริหารจัดการเมือง เช่น ระบบจราจร, พลังงาน, และความปลอดภัย',
        cost: 1800000000, // 1.8 พันล้าน
        upkeepCost: 600000,
        successEffect: (state) => {
            state.happiness += 10;
            state.government.gdpGrowthModifier += 0.00005;
            addLogEntry('โครงการ Smart City เริ่มเปลี่ยนเมืองต่างๆให้น่าอยู่และทันสมัยขึ้น', 'success');
        }
    },
    // 8. โครงการ Digital ID แห่งชาติ
    'digital_national_id': {
        ministry: 'digital_economy',
        name: 'โครงการ Digital ID แห่งชาติ',
        description: 'พัฒนาระบบยืนยันตัวตนดิจิทัลที่ปลอดภัย ให้ประชาชนสามารถใช้บริการภาครัฐและเอกชนได้โดยไม่ต้องใช้เอกสารกระดาษ',
        cost: 950000000,
        upkeepCost: 350000,
        successEffect: (state) => {
            state.happiness += 12;
            addLogEntry('ระบบ Digital ID ทำให้การติดต่อราชการสะดวกสบายและรวดเร็วขึ้นมาก!', 'success');
        }
    },
    // 9. สนับสนุนดาวเทียมวงโคจรต่ำ
    'digital_satellite_internet': {
        ministry: 'digital_economy',
        name: 'สนับสนุนดาวเทียมวงโคจรต่ำเพื่ออินเทอร์เน็ตพื้นที่ห่างไกล',
        description: 'ให้เงินอุดหนุนเพื่อให้ประชาชนในพื้นที่ห่างไกลและทุรกันดารสามารถเข้าถึงอินเทอร์เน็ตความเร็วสูงผ่านดาวเทียมได้ในราคาที่จ่ายได้',
        cost: 800000000,
        upkeepCost: 100000,
        successEffect: (state) => {
            state.happiness += 8;
            state.government.publicOpinion += 8;
            addLogEntry('คนไทยทุกคนเข้าถึงอินเทอร์เน็ตได้แล้ว! ลดความเหลื่อมล้ำในพื้นที่ห่างไกล', 'success');
        }
    },
    // 10. หน่วยปราบปรามอาชญากรรมออนไลน์
    'digital_scam_crackdown': {
        ministry: 'digital_economy',
        name: 'หน่วยปฏิบัติการพิเศษปราบปรามอาชญากรรมออนไลน์',
        description: 'ตั้งหน่วยงานพิเศษเพื่อกวาดล้างแก๊งคอลเซ็นเตอร์, เว็บพนัน, และการหลอกลวงออนไลน์อื่นๆ อย่างจริงจัง',
        cost: 250000000,
        upkeepCost: 550000,
        successEffect: (state) => {
            state.happiness += 15;
            state.government.publicOpinion += 10;
            addLogEntry('ปฏิบัติการกวาดล้างแก๊งคอลเซ็นเตอร์สำเร็จ! ประชาชนรู้สึกปลอดภัยขึ้นมาก', 'success');
        }
    },
    //กระทรวงทรัพยากรธรรมชาติและสิ่งแวดล้อม
    // 1. โครงการปลูกป่าล้านไร่
    'natres_reforestation': {
        ministry: 'natural_resources',
        name: 'โครงการ "ปลูกป่าล้านไร่" เฉลิมพระเกียรติ',
        description: 'ระดมความร่วมมือจากทุกภาคส่วนเพื่อฟื้นฟูพื้นที่ป่าเสื่อมโทรมทั่วประเทศ ตั้งเป้าปลูกป่าให้ได้ 1 ล้านไร่ภายใน 4 ปี',
        cost: 400000000,
        upkeepCost: 150000,
        successEffect: (state) => {
            state.happiness += 8;
            state.government.publicOpinion += 8;
            addLogEntry('โครงการปลูกป่าล้านไร่เริ่มต้นแล้ว! เพิ่มพื้นที่สีเขียวให้ประเทศ', 'success');
        }
    },
    // 2. กฎหมายควบคุม PM2.5
    'natres_pm25_act': {
        ministry: 'natural_resources',
        name: 'บังคับใช้กฎหมายควบคุม PM2.5 และมลพิษทางอากาศ',
        description: 'ออกกฎหมายควบคุมการปล่อยมลพิษจากโรงงานอุตสาหกรรมและการเผาในที่โล่งอย่างเข้มงวด อาจส่งผลกระทบต่อภาคอุตสาหกรรม แต่เพิ่มคุณภาพชีวิตให้ประชาชน',
        cost: 200000000,
        upkeepCost: 500000,
        successEffect: (state) => {
            state.happiness += 15;
            state.government.gdpGrowthModifier -= 0.00002; // ผลกระทบระยะสั้นต่ออุตสาหกรรม
            addLogEntry('กฎหมายควบคุม PM2.5 มีผลบังคับใช้! ประชาชนได้สูดอากาศบริสุทธิ์ขึ้น', 'success');
        }
    },
    // 3. ยกระดับอุทยานแห่งชาติ
    'natres_parks_upgrade': {
        ministry: 'natural_resources',
        name: 'ยกระดับอุทยานแห่งชาติสู่มาตรฐานโลก',
        description: 'ลงทุนปรับปรุงสิ่งอำนวยความสะดวกและเส้นทางศึกษาธรรมชาติในอุทยานแห่งชาติสำคัญๆ เพื่อส่งเสริมการท่องเที่ยวเชิงอนุรักษ์',
        cost: 600000000,
        upkeepCost: 250000,
        successEffect: (state) => {
            state.happiness += 7;
            state.government.publicOpinion += 5;
            state.economy.tempModifier += 0.005;
            addLogEntry('อุทยานแห่งชาติโฉมใหม่สวยงามและปลอดภัย ดึงดูดนักท่องเที่ยวมากขึ้น', 'success');
        }
    },
    // 4. โครงการบริหารจัดการน้ำ "แก้มลิง"
    'natres_water_management': {
        ministry: 'natural_resources',
        name: 'โครงการบริหารจัดการน้ำ "แก้มลิง" ทั่วประเทศ',
        description: 'สร้างพื้นที่กักเก็บน้ำหรือ "แก้มลิง" ตามแนวพระราชดำริในพื้นที่ลุ่มเสี่ยงต่อน้ำท่วม เพื่อบรรเทาอุทกภัยและเก็บน้ำไว้ใช้ในหน้าแล้ง',
        cost: 2000000000, // 2 พันล้าน
        upkeepCost: 100000,
        successEffect: (state) => {
            state.happiness += 5;
            state.government.publicOpinion += 10;
            addLogEntry('โครงการแก้มลิงช่วยแก้ปัญหาน้ำท่วม-น้ำแล้งได้อย่างยั่งยืน', 'success');
        }
    },
    // 5. นโยบายจัดการขยะและรีไซเคิลแห่งชาติ
    'natres_waste_management': {
        ministry: 'natural_resources',
        name: 'นโยบายจัดการขยะและรีไซเคิลแห่งชาติ',
        description: 'ลงทุนในโรงไฟฟ้าขยะและโรงงานรีไซเคิล พร้อมรณรงค์การคัดแยกขยะในระดับครัวเรือนอย่างจริงจัง',
        cost: 800000000,
        upkeepCost: 700000,
        successEffect: (state) => {
            state.happiness += 9;
            addLogEntry('นโยบายจัดการขยะใหม่ทำให้เมืองสะอาดและน่าอยู่ขึ้น', 'success');
        }
    },
    // 6. กองทุนคุ้มครองสัตว์ป่า
    'natres_wildlife_fund': {
        ministry: 'natural_resources',
        name: 'จัดตั้งกองทุนคุ้มครองสัตว์ป่าและพันธุ์พืชหายาก',
        description: 'ให้งบประมาณสนับสนุนการทำงานของเจ้าหน้าที่พิทักษ์ป่า การทำวิจัย และการเพาะพันธุ์สัตว์ป่าที่ใกล้สูญพันธุ์',
        cost: 300000000,
        upkeepCost: 350000,
        successEffect: (state) => {
            state.happiness += 6;
            state.government.publicOpinion += 7;
            addLogEntry('กองทุนคุ้มครองสัตว์ป่าฯ เริ่มภารกิจปกป้องสมบัติล้ำค่าของชาติ', 'success');
        }
    },
    // 7. แผนพลังงานสะอาดแห่งชาติ
    'natres_carbon_neutrality': {
        ministry: 'natural_resources',
        name: 'แผนพลังงานสะอาดแห่งชาติ (มุ่งสู่ Carbon Neutrality)',
        description: 'ให้เงินอุดหนุนและสิทธิประโยชน์ทางภาษีแก่ภาคเอกชนที่ลงทุนในพลังงานแสงอาทิตย์, พลังงานลม, และพลังงานทดแทนอื่นๆ',
        cost: 1500000000, // 1.5 พันล้าน
        upkeepCost: 800000,
        successEffect: (state) => {
            state.happiness += 10;
            state.government.gdpGrowthModifier += 0.00004;
            addLogEntry('แผนพลังงานสะอาดแห่งชาติเริ่มต้น! ก้าวสำคัญสู่การลดโลกร้อน', 'success');
        }
    },
    // 8. ส่งเสริมสิทธิ "ป่าชุมชน"
    'natres_community_forest': {
        ministry: 'natural_resources',
        name: 'ส่งเสริมสิทธิ "ป่าชุมชน"',
        description: 'ออกกฎหมายรับรองให้ชุมชนท้องถิ่นมีสิทธิ์ในการจัดการและใช้ประโยชน์จากป่าในพื้นที่ของตนเองอย่างยั่งยืน',
        cost: 90000000,
        upkeepCost: 200000,
        successEffect: (state) => {
            state.happiness += 8;
            state.government.publicOpinion += 12;
            addLogEntry('กฎหมายป่าชุมชนผ่านแล้ว! trao quyềnให้คนอยู่ร่วมกับป่าได้อย่างยั่งยืน', 'success');
        }
    },
    // 9. โครงการ "ทะเลสวยใส" ฟื้นฟูแนวปะการัง
    'natres_coral_reef': {
        ministry: 'natural_resources',
        name: 'โครงการ "ทะเลสวยใส" ฟื้นฟูแนวปะการัง',
        description: 'ร่วมมือกับภาคเอกชนและนักดำน้ำอาสาสมัครในการฟื้นฟูและปลูกปะการังในแหล่งท่องเที่ยวทางทะเลที่เสื่อมโทรม',
        cost: 450000000,
        upkeepCost: 280000,
        successEffect: (state) => {
            state.happiness += 6;
            state.economy.tempModifier += 0.008;
            addLogEntry('โครงการทะเลสวยใสช่วยฟื้นคืนชีวิตให้โลกใต้ทะเล', 'success');
        }
    },
    // 10. บรรจุ "วิชาสิ่งแวดล้อม" เป็นวิชาบังคับ
    'natres_envi_subject': {
        ministry: 'natural_resources',
        name: 'บรรจุ "วิชาสิ่งแวดล้อมศึกษา" เป็นวิชาบังคับ',
        description: 'ทำงานร่วมกับกระทรวงศึกษาธิการเพื่อบรรจุวิชาสิ่งแวดล้อมศึกษาเป็นหลักสูตรภาคบังคับในทุกระดับชั้น เพื่อปลูกฝังจิตสำนึกรักษ์โลก',
        cost: 280000000,
        upkeepCost: 500000,
        successEffect: (state) => {
            state.happiness += 5;
            state.government.publicOpinion += 8;
            addLogEntry('เยาวชนรุ่นใหม่จะเติบโตมาพร้อมกับจิตสำนึกด้านสิ่งแวดล้อม!', 'success');
        }
    },
    //กระทรวงพาณิชย์
    // 1. จัดงาน Thailand Grand Expo
    'commerce_grand_expo': {
        ministry: 'commerce',
        name: 'จัดงาน "Thailand Grand Expo" แสดงสินค้าทั่วโลก',
        description: 'จัดงานแสดงสินค้าและเจรจาธุรกิจระดับนานาชาติที่ยิ่งใหญ่ที่สุดในประเทศ เพื่อโชว์ศักยภาพสินค้าไทยและดึงดูดผู้ซื้อจากทั่วโลก',
        cost: 900000000,
        upkeepCost: 0,
        successEffect: (state) => {
            state.economy.tempModifier += 0.03;
            state.government.gdpGrowthModifier += 0.00004;
            addLogEntry('งาน Thailand Grand Expo ประสบความสำเร็จอย่างยิ่งใหญ่! กระตุ้นการส่งออกมหาศาล', 'success');
        }
    },
    // 2. โครงการ "ธงฟ้า" ช่วยเหลือค่าครองชีพ
    'commerce_blue_flag': {
        ministry: 'commerce',
        name: 'โครงการ "ธงฟ้า" ช่วยเหลือค่าครองชีพ',
        description: 'จัดคาราวานสินค้าราคาประหยัด (ร้านธงฟ้า) เคลื่อนที่ไปตามชุมชนต่างๆ ทั่วประเทศ เพื่อลดภาระค่าครองชีพให้ประชาชนโดยตรง',
        cost: 80000000,
        upkeepCost: 1800000,
        successEffect: (state) => {
            state.happiness += 12;
            state.government.publicOpinion += 10;
            addLogEntry('โครงการธงฟ้าช่วยลดค่าครองชีพให้ประชาชนได้จริง! ได้รับเสียงชื่นชมท่วมท้น', 'success');
        }
    },
    // 3. ส่งเสริม SME ไทยบุกตลาด E-Commerce โลก
    'commerce_global_ecommerce': {
        ministry: 'commerce',
        name: 'ส่งเสริม SME ไทยบุกตลาด E-Commerce โลก',
        description: 'จัดอบรมและให้เงินทุนสนับสนุนผู้ประกอบการรายย่อยในการนำสินค้าไปขายบนแพลตฟอร์ม E-Commerce ระดับโลก เช่น Amazon, Alibaba',
        cost: 350000000,
        upkeepCost: 400000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00007;
            addLogEntry('สินค้า SME ไทยเริ่มเป็นที่รู้จักในตลาดโลกผ่านช่องทางออนไลน์!', 'success');
        }
    },
    // 4. จัดตั้งศูนย์ทรัพย์สินทางปัญญา (IP) ครบวงจร
    'commerce_ip_center': {
        ministry: 'commerce',
        name: 'จัดตั้งศูนย์ทรัพย์สินทางปัญญา (IP) ครบวงจร',
        description: 'สร้างศูนย์ One-Stop Service เพื่อให้คำปรึกษาและอำนวยความสะดวกในการจดสิทธิบัตรและเครื่องหมายการค้า ส่งเสริมให้เกิดนวัตกรรม',
        cost: 450000000,
        upkeepCost: 200000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00005;
            addLogEntry('ศูนย์ IP แห่งใหม่ช่วยให้นักประดิษฐ์และธุรกิจปกป้องผลงานได้ง่ายขึ้น', 'success');
        }
    },
    // 5. ผลักดันสินค้า GI ไทยสู่ตลาดโลก
    'commerce_gi_promotion': {
        ministry: 'commerce',
        name: 'ผลักดันสินค้า GI ไทยสู่ตลาดโลก',
        description: 'โปรโมทสินค้าที่ได้รับการรับรองสิ่งบ่งชี้ทางภูมิศาสตร์ (GI) เช่น ข้าวหอมมะลิทุ่งกุลาร้องไห้, ส้มโอทับทิมสยาม ในตลาดพรีเมียมต่างประเทศ',
        cost: 200000000,
        upkeepCost: 150000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00003;
            state.government.publicOpinion += 5;
            addLogEntry('สินค้า GI ไทยสร้างชื่อเสียงและมูลค่ามหาศาลในตลาดโลก!', 'success');
        }
    },
    // 6. แต่งตั้งทูตพาณิชย์เจาะตลาดใหม่
    'commerce_attaché': {
        ministry: 'commerce',
        name: 'แต่งตั้งทูตพาณิชย์เจาะตลาดใหม่',
        description: 'ส่งผู้เชี่ยวชาญไปประจำในประเทศที่เป็นตลาดใหม่ที่มีศักยภาพ เพื่อสร้างเครือข่ายและหาลู่ทางการค้าการลงทุนให้แก่ภาคเอกชนไทย',
        cost: 180000000,
        upkeepCost: 600000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00006;
            addLogEntry('ทูตพาณิชย์ชุดใหม่เริ่มทำงาน! เปิดประตูการค้าสู่ดินแดนใหม่ๆ', 'success');
        }
    },
    // 7. ยกระดับสำนักงานคุ้มครองผู้บริโภค (สคบ.)
    'commerce_consumer_protection': {
        ministry: 'commerce',
        name: 'ยกระดับสำนักงานคณะกรรมการคุ้มครองผู้บริโภค (สคบ.)',
        description: 'เพิ่มอำนาจและงบประมาณให้ สคบ. ในการตรวจสอบสินค้าและบริการที่ไม่ได้มาตรฐาน และเอาผิดผู้ประกอบการที่เอาเปรียบผู้บริโภคอย่างจริงจัง',
        cost: 300000000,
        upkeepCost: 450000,
        successEffect: (state) => {
            state.happiness += 8;
            state.government.publicOpinion += 8;
            addLogEntry('สคบ. โฉมใหม่ทำงานเชิงรุก! ผู้บริโภครู้สึกมั่นใจและปลอดภัยมากขึ้น', 'success');
        }
    },
    // 8. สนับสนุนผู้ประกอบการร่วมงานแสดงสินค้านานาชาติ
    'commerce_trade_fairs': {
        ministry: 'commerce',
        name: 'สนับสนุนผู้ประกอบการร่วมงานแสดงสินค้านานาชาติ',
        description: 'ให้เงินอุดหนุนค่าใช้จ่ายแก่ผู้ประกอบการไทยในการนำสินค้าไปจัดแสดงในงาน Trade Fair สำคัญๆ ทั่วโลก',
        cost: 220000000,
        upkeepCost: 500000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00004;
            addLogEntry('ผู้ประกอบการไทยได้แสดงศักยภาพในเวทีโลก สร้างโอกาสการส่งออกใหม่ๆ', 'success');
        }
    },
    // 9. พัฒนาระบบ National Digital Trade Platform
    'commerce_digital_trade_platform': {
        ministry: 'commerce',
        name: 'พัฒนาระบบ National Digital Trade Platform',
        description: 'สร้างแพลตฟอร์มกลางสำหรับทำธุรกรรมนำเข้า-ส่งออกทั้งหมดในรูปแบบดิจิทัล ลดขั้นตอนทางเอกสารและเพิ่มความรวดเร็วในการดำเนินธุรกิจ',
        cost: 1200000000, // 1.2 พันล้าน
        upkeepCost: 350000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00008;
            addLogEntry('ระบบ Digital Trade Platform ช่วยลดต้นทุนและเพิ่มความเร็วให้ภาคธุรกิจส่งออก!', 'success');
        }
    },
    // 10. ผลักดันไทยสู่ศูนย์กลางอุตสาหกรรมฮาลาล
    'commerce_halal_hub': {
        ministry: 'commerce',
        name: 'ผลักดันไทยสู่ศูนย์กลางอุตสาหกรรมฮาลาลโลก',
        description: 'ส่งเสริมและออกมาตรฐานรับรองสินค้าฮาลาลของไทยให้เป็นที่ยอมรับในระดับสากล เพื่อเจาะตลาดกลุ่มประเทศมุสลิมที่มีขนาดใหญ่',
        cost: 500000000,
        upkeepCost: 280000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00007;
            addLogEntry('สินค้าฮาลาลของไทยได้รับการยอมรับ! เปิดประตูสู่ตลาดมุสลิมทั่วโลก', 'success');
        }
    },
    //กระทรวงมหาดไทย
    // 1. โครงการเลือกตั้งผู้ว่าราชการจังหวัด
    'interior_governor_election': {
        ministry: 'interior',
        name: 'โครงการ "ผู้ว่าฯ ของประชาชน" (เลือกตั้งผู้ว่าฯ)',
        description: 'ปฏิรูปการบริหารราชการส่วนภูมิภาคครั้งประวัติศาสตร์ โดยจัดให้มีการเลือกตั้งผู้ว่าราชการจังหวัดโดยตรงจากประชาชน เป็นนโยบายกระจายอำนาจที่ได้รับความนิยมสูงสุด',
        cost: 1000000000, // 1 พันล้าน
        upkeepCost: 500000,
        successEffect: (state) => {
            state.government.publicOpinion += 25;
            state.happiness += 10;
            addLogEntry('ประวัติศาสตร์หน้าใหม่! ประเทศไทยจัดการเลือกตั้งผู้ว่าฯ ทั่วประเทศแล้ว!', 'success');
        }
    },
    // 2. โครงการหมู่บ้านสีขาว
    'interior_drug_free_village': {
        ministry: 'interior',
        name: 'โครงการ "หมู่บ้านสีขาว" ปลอดยาเสพติด',
        description: 'ระดมกำลังฝ่ายปกครองและชุมชนเพื่อกวาดล้างยาเสพติดในทุกหมู่บ้านทั่วประเทศอย่างจริงจัง คืนความสงบสุขให้สังคม',
        cost: 300000000,
        upkeepCost: 600000,
        successEffect: (state) => {
            state.government.publicOpinion += 10;
            state.happiness += 8;
            addLogEntry('ปฏิบัติการกวาดล้างยาเสพติดระดับหมู่บ้านเริ่มต้นแล้ว! ทำให้ชุมชนปลอดภัยขึ้น', 'success');
        }
    },
    // 3. ศูนย์บัญชาการป้องกันและบรรเทาสาธารณภัยแห่งชาติ
    'interior_disaster_center': {
        ministry: 'interior',
        name: 'จัดตั้งศูนย์บัญชาการป้องกันและบรรเทาสาธารณภัยแห่งชาติ',
        description: 'ลงทุนสร้างศูนย์บัญชาการที่ทันสมัยเพื่อบูรณาการการทำงานของทุกหน่วยงานในการรับมือภัยพิบัติขนาดใหญ่ เช่น อุทกภัย วาตภัย',
        cost: 1200000000, // 1.2 พันล้าน
        upkeepCost: 450000,
        successEffect: (state) => {
            state.government.publicOpinion += 12;
            addLogEntry('ศูนย์บัญชาการภัยพิบัติแห่งชาติพร้อมรับมือทุกสถานการณ์!', 'success');
        }
    },
    // 4. ยกระดับ OTOP สู่ OTOP Premium
    'interior_otop_premium': {
        ministry: 'interior',
        name: 'ยกระดับผลิตภัณฑ์ OTOP สู่ "OTOP Premium"',
        description: 'สนับสนุนด้านการออกแบบ บรรจุภัณฑ์ และการตลาด เพื่อยกระดับสินค้า OTOP ของไทยให้สามารถแข่งขันในตลาดพรีเมียมและส่งออกได้',
        cost: 450000000,
        upkeepCost: 200000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00004;
            state.government.publicOpinion += 7;
            addLogEntry('OTOP Premium สร้างมูลค่าเพิ่มให้สินค้าชุมชนไทยอย่างมหาศาล', 'success');
        }
    },
    // 5. บัตรประชาชนดิจิทัลบนมือถือ
    'interior_digital_id': {
        ministry: 'interior',
        name: 'โครงการบัตรประชาชนดิจิทัลบนมือถือ',
        description: 'พัฒนาระบบบัตรประชาชนดิจิทัลที่สามารถใช้งานผ่านแอปพลิเคชันบนสมาร์ทโฟน เพื่อใช้ยืนยันตัวตนและติดต่อราชการได้สะดวกยิ่งขึ้น',
        cost: 750000000,
        upkeepCost: 300000,
        successEffect: (state) => {
            state.happiness += 15;
            addLogEntry('คนไทยมีบัตรประชาชนบนมือถือแล้ว! ติดต่อราชการสะดวกสบายขึ้นมาก', 'success');
        }
    },
    // 6. โครงการ "นายอำเภอติดดิน"
    'interior_community_relations': {
        ministry: 'interior',
        name: 'โครงการ "นายอำเภอติดดิน"',
        description: 'ส่งเสริมนายอำเภอและปลัดอำเภอทั่วประเทศให้ลงพื้นที่พบปะประชาชนและแก้ไขปัญหาในระดับชุมชนอย่างใกล้ชิด',
        cost: 250000000,
        upkeepCost: 900000,
        successEffect: (state) => {
            state.happiness += 8;
            state.government.publicOpinion += 9;
            addLogEntry('โครงการนายอำเภอติดดินช่วยลดช่องว่างระหว่างข้าราชการและประชาชน', 'success');
        }
    },
    // 7. พัฒนาเมืองชายแดนเป็นเขตเศรษฐกิจพิเศษ
    'interior_border_sez': {
        ministry: 'interior',
        name: 'พัฒนาเมืองชายแดนเป็นเขตเศรษฐกิจพิเศษ',
        description: 'ลงทุนโครงสร้างพื้นฐานและให้สิทธิประโยชน์ทางภาษีในพื้นที่ชายแดนสำคัญ เพื่อกระตุ้นการค้าชายแดนและความมั่นคง',
        cost: 1500000000, // 1.5 พันล้าน
        upkeepCost: 650000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00008;
            addLogEntry('เขตเศรษฐกิจพิเศษชายแดนกลายเป็นประตูการค้าแห่งใหม่ที่สำคัญ!', 'success');
        }
    },
    // 8. เร่งรัดการออกโฉนดที่ดินทั่วประเทศ
    'interior_land_deeds': {
        ministry: 'interior',
        name: 'เร่งรัดการออกโฉนดที่ดินทั่วประเทศ',
        description: 'ทุ่มงบประมาณเพื่อสำรวจและออกโฉนดที่ดินให้แก่ประชาชนที่ยังไม่มีเอกสารสิทธิ์ เพื่อลดข้อพิพาทและสร้างความมั่นคงในทรัพย์สิน',
        cost: 2000000000, // 2 พันล้าน
        upkeepCost: 800000,
        successEffect: (state) => {
            state.happiness += 12;
            state.government.publicOpinion += 15;
            addLogEntry('ประชาชนได้รับโฉนดที่ดิน! แก้ปัญหาที่ดินทำกินที่ยาวนาน', 'success');
        }
    },
    // 9. ส่งเสริมอาสาสมัครป้องกันภัยฝ่ายพลเรือน (อปพร.)
    'interior_civil_defense': {
        ministry: 'interior',
        name: 'ส่งเสริมอาสาสมัครป้องกันภัยฝ่ายพลเรือน (อปพร.)',
        description: 'จัดหาอุปกรณ์และจัดอบรมให้แก่อาสาสมัคร อปพร. ทั่วประเทศ เพื่อเป็นกำลังสำคัญในการรับมือเหตุสาธารณภัยในระดับชุมชน',
        cost: 180000000,
        upkeepCost: 350000,
        successEffect: (state) => {
            state.government.publicOpinion += 8;
            addLogEntry('อปพร. ทั่วประเทศมีความพร้อมและอุปกรณ์ที่ทันสมัยมากขึ้น', 'success');
        }
    },
    // 10. โครงการตรวจสอบและเสริมความมั่นคงเขื่อน
    'interior_dam_safety': {
        ministry: 'interior',
        name: 'โครงการตรวจสอบและเสริมความมั่นคงเขื่อนทั่วประเทศ',
        description: 'จัดสรรงบประมาณเพื่อตรวจสอบโครงสร้างและเสริมความแข็งแรงของเขื่อนขนาดใหญ่และขนาดกลางทั่วประเทศ เพื่อความปลอดภัยของประชาชนท้ายเขื่อน',
        cost: 1300000000, // 1.3 พันล้าน
        upkeepCost: 100000,
        successEffect: (state) => {
            state.government.publicOpinion += 9;
            addLogEntry('การเสริมความมั่นคงเขื่อนทั่วประเทศสร้างความปลอดภัยให้ชีวิตและทรัพย์สิน', 'success');
        }
    },
    //กระทรวงยุติธรรม
    // 1. ปฏิรูปกระบวนการยุติธรรม ลดความเหลื่อมล้ำ
    'justice_reform_inequality': {
        ministry: 'justice',
        name: 'ปฏิรูปกระบวนการยุติธรรมเพื่อลดความเหลื่อมล้ำ',
        description: 'จัดตั้งคณะกรรมการปฏิรูปกฎหมายและกระบวนการยุติธรรมเพื่อทบทวนกฎหมายที่ล้าสมัย และสร้างความเชื่อมั่นว่า "คุกไม่ได้มีไว้ขังคนจน" อีกต่อไป',
        cost: 800000000,
        upkeepCost: 400000,
        successEffect: (state) => {
            state.government.publicOpinion += 15;
            state.happiness += 8;
            addLogEntry('การปฏิรูปกระบวนการยุติธรรมครั้งใหญ่เริ่มต้นขึ้นแล้ว!', 'success');
        }
    },
    // 2. โครงการ "คืนคนดีสู่สังคม"
    'justice_prison_reform': {
        ministry: 'justice',
        name: 'โครงการ "คืนคนดีสู่สังคม" (ปฏิรูปเรือนจำ)',
        description: 'ปรับปรุงเรือนจำทั่วประเทศให้เป็นสถานที่ฝึกทักษะอาชีพและพัฒนาคุณภาพชีวิต เพื่อลดอัตราการกระทำผิดซ้ำและให้โอกาสผู้ต้องขังกลับคืนสู่สังคม',
        cost: 650000000,
        upkeepCost: 700000,
        successEffect: (state) => {
            state.happiness += 7;
            state.government.publicOpinion += 9;
            addLogEntry('โครงการปฏิรูปเรือนจำฯ ได้ให้โอกาสชีวิตใหม่แก่ผู้คนจำนวนมาก', 'success');
        }
    },
    // 3. จัดตั้งศูนย์ช่วยเหลือทางกฎหมายแก่ประชาชน
    'justice_legal_aid': {
        ministry: 'justice',
        name: 'จัดตั้งศูนย์ช่วยเหลือทางกฎหมายแก่ประชาชน (ยุติธรรมชุมชน)',
        description: 'จัดตั้งศูนย์ให้คำปรึกษาทางกฎหมายฟรีแก่ประชาชนผู้มีรายได้น้อยในทุกจังหวัด เพื่อให้ทุกคนสามารถเข้าถึงความยุติธรรมได้อย่างเท่าเทียม',
        cost: 250000000,
        upkeepCost: 1000000,
        successEffect: (state) => {
            state.happiness += 12;
            state.government.publicOpinion += 10;
            addLogEntry('ศูนย์ยุติธรรมชุมชนกลายเป็นที่พึ่งทางกฎหมายของคนยากจน', 'success');
        }
    },
    // 4. ยกระดับโครงการคุ้มครองพยาน
    'justice_witness_protection': {
        ministry: 'justice',
        name: 'ยกระดับโครงการคุ้มครองพยานในคดีสำคัญ',
        description: 'เพิ่มงบประมาณและมาตรการคุ้มครองพยานในคดีอิทธิพลและคดีคอร์รัปชัน เพื่อให้พยานกล้าให้การและนำตัวผู้กระทำผิดมาลงโทษได้',
        cost: 400000000,
        upkeepCost: 500000,
        successEffect: (state) => {
            state.government.publicOpinion += 10;
            addLogEntry('โครงการคุ้มครองพยานที่เข้มแข็งขึ้น ช่วยให้การเอาผิดผู้มีอิทธิพลสำเร็จ!', 'success');
        }
    },
    // 5. เพิ่มขีดความสามารถให้ DSI
    'justice_dsi_upgrade': {
        ministry: 'justice',
        name: 'เพิ่มขีดความสามารถให้กรมสอบสวนคดีพิเศษ (DSI)',
        description: 'จัดซื้อเครื่องมือและเทคโนโลยีที่ทันสมัย พร้อมจัดอบรมหลักสูตรสืบสวนสอบสวนสมัยใหม่ให้แก่ DSI เพื่อรับมือกับคดีที่ซับซ้อน',
        cost: 900000000,
        upkeepCost: 650000,
        successEffect: (state) => {
            state.government.publicOpinion += 12;
            addLogEntry('DSI ได้รับการอัปเกรด! พร้อมลุยคดีพิเศษที่ส่งผลกระทบต่อประเทศ', 'success');
        }
    },
    // 6. กฎหมายยึดทรัพย์เครือข่ายยาเสพติด
    'justice_asset_seizure': {
        ministry: 'justice',
        name: 'บังคับใช้กฎหมายยึดทรัพย์เครือข่ายยาเสพติด',
        description: 'เพิ่มความเข้มข้นในการติดตามและยึดทรัพย์สินที่ได้มาจากการค้ายาเสพติด เพื่อตัดวงจรทางการเงินของเครือข่าย โดยทรัพย์สินที่ยึดได้จะถูกนำเข้าเป็นงบประมาณแผ่นดิน',
        cost: 150000000,
        upkeepCost: 200000,
        successEffect: (state) => {
            const seizedAmount = 200000000 + Math.random() * 300000000;
            state.government.budget += seizedAmount;
            state.government.publicOpinion += 8;
            addLogEntry(`ปฏิบัติการยึดทรัพย์สำเร็จ! ได้เงินเข้ารัฐกว่า ${Math.floor(seizedAmount).toLocaleString()}`, 'success');
        }
    },
    // 7. พัฒนาระบบศาลอิเล็กทรอนิกส์ (e-Court)
    'justice_e_court': {
        ministry: 'justice',
        name: 'พัฒนาระบบศาลอิเล็กทรอนิกส์ (e-Court)',
        description: 'นำระบบดิจิทัลมาใช้ในการยื่นฟ้อง, สืบพยาน, และพิจารณาคดีทางออนไลน์ เพื่อลดขั้นตอนและทำให้กระบวนการยุติธรรมรวดเร็วยิ่งขึ้น',
        cost: 1100000000, // 1.1 พันล้าน
        upkeepCost: 400000,
        successEffect: (state) => {
            state.happiness += 9;
            state.government.gdpGrowthModifier += 0.00004;
            addLogEntry('ระบบ e-Court ช่วยลดระยะเวลาการพิจารณาคดีได้มหาศาล!', 'success');
        }
    },
    // 8. ปฏิรูปกระบวนการยุติธรรมสำหรับเด็กและเยาวชน
    'justice_juvenile_reform': {
        ministry: 'justice',
        name: 'ปฏิรูปกระบวนการยุติธรรมสำหรับเด็กและเยาวชน',
        description: 'ปรับปรุงสถานพินิจและคุ้มครองเด็กและเยาวชน โดยเน้นการบำบัดฟื้นฟูและให้การศึกษาแทนการลงโทษ เพื่อให้โอกาสเยาวชนกลับตัว',
        cost: 350000000,
        upkeepCost: 300000,
        successEffect: (state) => {
            state.happiness += 6;
            state.government.publicOpinion += 7;
            addLogEntry('การปฏิรูปสถานพินิจฯ ช่วยคืนอนาคตให้แก่เยาวชนที่หลงผิด', 'success');
        }
    },
    // 9. จัดตั้งสถาบันนิติวิทยาศาสตร์แห่งชาติ
    'justice_forensic_institute': {
        ministry: 'justice',
        name: 'จัดตั้งสถาบันนิติวิทยาศาสตร์แห่งชาติ',
        description: 'ลงทุนสร้างสถาบันนิติวิทยาศาสตร์ที่มีเครื่องมือทันสมัยระดับโลก เพื่อยกระดับการตรวจพิสูจน์หลักฐานในคดีต่างๆ ให้มีความแม่นยำและน่าเชื่อถือ',
        cost: 1300000000, // 1.3 พันล้าน
        upkeepCost: 550000,
        successEffect: (state) => {
            state.government.publicOpinion += 11;
            addLogEntry('สถาบันนิติวิทยาศาสตร์แห่งใหม่ จะช่วยให้ความจริงในทุกคดีปรากฏ!', 'success');
        }
    },
    // 10. ส่งเสริมการไกล่เกลี่ยข้อพิพาททางเลือก (ADR)
    'justice_adr_promotion': {
        ministry: 'justice',
        name: 'ส่งเสริมการไกล่เกลี่ยข้อพิพาททางเลือก (ADR)',
        description: 'สนับสนุนให้ประชาชนใช้กระบวนการไกล่เกลี่ยหรืออนุญาโตตุลาการในการยุติข้อพิพาททางแพ่ง เพื่อลดจำนวนคดีที่ขึ้นสู่ศาล',
        cost: 100000000,
        upkeepCost: 250000,
        successEffect: (state) => {
            state.happiness += 8;
            state.government.gdpGrowthModifier += 0.00001;
            addLogEntry('การไกล่เกลี่ยข้อพิพาทช่วยให้ประชาชนจำนวนมากยุติปัญหาได้โดยไม่ต้องฟ้องศาล', 'success');
        }
    },
    //กระทรวงแรงงาน
    // 1. ปรับขึ้นค่าแรงขั้นต่ำทั่วประเทศ
    'labour_min_wage_hike': {
        ministry: 'labour',
        name: 'ปรับขึ้นค่าแรงขั้นต่ำทั่วประเทศ',
        description: 'ประกาศปรับขึ้นอัตราค่าจ้างขั้นต่ำทั่วประเทศ เพื่อให้ผู้ใช้แรงงานมีรายได้เพียงพอต่อการดำรงชีพและมีคุณภาพชีวิตที่ดีขึ้น',
        cost: 50000000,
        upkeepCost: 300000,
        successEffect: (state) => {
            state.happiness += 10;
            state.government.publicOpinion += 8;
            state.government.gdpGrowthModifier -= 0.00003; // เพิ่มต้นทุนให้ภาคธุรกิจ
            addLogEntry('ประกาศขึ้นค่าแรงขั้นต่ำ! ผู้ใช้แรงงานยินดี แต่ภาคธุรกิจกังวลเรื่องต้นทุน', 'warning');
        }
    },
    // 2. โครงการ "Super Worker" พัฒนาฝีมือแรงงาน
    'labour_super_worker': {
        ministry: 'labour',
        name: 'โครงการ "Super Worker" พัฒนาฝีมือแรงงาน',
        description: 'จัดตั้งสถาบันพัฒนาฝีมือแรงงานชั้นสูงทั่วประเทศ เพื่อฝึกอบรมทักษะที่ตลาดต้องการ เช่น ช่างฝีมือเฉพาะทาง, โปรแกรมเมอร์, และผู้เชี่ยวชาญหุ่นยนต์',
        cost: 700000000,
        upkeepCost: 500000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00008;
            state.happiness += 5;
            addLogEntry('โครงการ Super Worker สร้างแรงงานฝีมือสูงป้อนเข้าสู่ตลาด!', 'success');
        }
    },
    // 3. ขยายประกันสังคมสู่แรงงานนอกระบบ
    'labour_social_security_informal': {
        ministry: 'labour',
        name: 'ขยายประกันสังคมสู่แรงงานนอกระบบ (มาตรา 40 พลัส)',
        description: 'เชิญชวนและอุดหนุนเงินสมทบให้แก่แรงงานนอกระบบ เช่น พ่อค้าแม่ค้า, ฟรีแลนซ์, และเกษตรกร ให้เข้าสู่ระบบประกันสังคม',
        cost: 400000000,
        upkeepCost: 2200000,
        successEffect: (state) => {
            state.happiness += 15;
            state.government.publicOpinion += 15;
            addLogEntry('แรงงานนอกระบบทั่วประเทศได้รับความคุ้มครอง! นโยบายครั้งประวัติศาสตร์', 'success');
        }
    },
    // 4. จัดระเบียบแรงงานต่างด้าว (MOU)
    'labour_foreign_worker_mou': {
        ministry: 'labour',
        name: 'จัดระเบียบแรงงานต่างด้าว (MOU)',
        description: 'เปิดศูนย์บริการเบ็ดเสร็จเพื่อขึ้นทะเบียนและจัดทำเอกสารให้แรงงานต่างด้าวถูกกฎหมาย ลดปัญหาการค้ามนุษย์และเพิ่มการจัดเก็บรายได้',
        cost: 350000000,
        upkeepCost: 250000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00005;
            state.government.publicOpinion += 4;
            addLogEntry('การจัดระเบียบแรงงานต่างด้าวช่วยแก้ปัญหาขาดแคลนแรงงานในภาคอุตสาหกรรม', 'success');
        }
    },
    // 5. กฎหมายความปลอดภัยในสถานประกอบการฉบับใหม่
    'labour_safety_act': {
        ministry: 'labour',
        name: 'บังคับใช้กฎหมายความปลอดภัยในสถานประกอบการฉบับใหม่',
        description: 'เพิ่มความเข้มงวดในการตรวจสอบความปลอดภัยของเครื่องจักรและสภาพแวดล้อมในโรงงานและไซต์ก่อสร้าง เพื่อลดอัตราการเกิดอุบัติเหตุ',
        cost: 280000000,
        upkeepCost: 600000,
        successEffect: (state) => {
            state.happiness += 9;
            state.government.gdpGrowthModifier -= 0.00001; // เพิ่มต้นทุนให้ผู้ประกอบการ
            addLogEntry('กฎหมายความปลอดภัยใหม่มีผลบังคับใช้! แรงงานทำงานได้อย่างมั่นใจขึ้น', 'success');
        }
    },
    // 6. เพิ่มเงินชดเชยกรณีว่างงาน
    'labour_unemployment_benefits': {
        ministry: 'labour',
        name: 'เพิ่มเงินชดเชยกรณีว่างงาน',
        description: 'เพิ่มอัตราการจ่ายเงินชดเชยจากกองทุนประกันสังคมให้แก่ผู้ประกันตนที่ว่างงาน เพื่อเป็นตาข่ายรองรับทางสังคมในยามวิกฤต',
        cost: 100000000,
        upkeepCost: 1500000,
        successEffect: (state) => {
            state.happiness += 10;
            addLogEntry('ผู้ประกันตนได้รับเงินชดเชยว่างงานเพิ่มขึ้น! ช่วยเหลือผู้คนในยามลำบาก', 'success');
        }
    },
    // 7. ส่งเสริมแรงงานไทยไปทำงานต่างประเทศ
    'labour_export_workers': {
        ministry: 'labour',
        name: 'ส่งเสริมแรงงานไทยไปทำงานต่างประเทศ',
        description: 'เจรจากับประเทศที่มีความต้องการแรงงานฝีมือเพื่อจัดส่งแรงงานไทยไปทำงานอย่างถูกกฎหมาย สร้างรายได้ส่งกลับประเทศมหาศาล',
        cost: 200000000,
        upkeepCost: 350000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00006;
            addLogEntry('การส่งออกแรงงานไทยสร้างรายได้เข้าประเทศและพัฒนาทักษะแรงงาน', 'success');
        }
    },
    // 8. ปฏิบัติการกวาดล้างแรงงานเด็ก
    'labour_child_labor_crackdown': {
        ministry: 'labour',
        name: 'ปฏิบัติการกวาดล้างแรงงานเด็ก',
        description: 'ส่งทีมเฉพาะกิจเข้าตรวจสอบและจับกุมสถานประกอบการที่ลักลอบใช้แรงงานเด็กอย่างผิดกฎหมาย เพื่อแก้ไขปัญหาการละเมิดสิทธิมนุษยชน',
        cost: 450000000,
        upkeepCost: 400000,
        successEffect: (state) => {
            state.government.publicOpinion += 12;
            addLogEntry('ปฏิบัติการกวาดล้างแรงงานเด็กสำเร็จ! คืนอนาคตให้แก่เยาวชนของชาติ', 'success');
        }
    },
    // 9. นโยบายส่งเสริมการทำงานจากที่บ้าน (Work from Home)
    'labour_wfh_promotion': {
        ministry: 'labour',
        name: 'นโยบายส่งเสริมการทำงานจากที่บ้าน (Work from Home)',
        description: 'ให้สิทธิประโยชน์ทางภาษีแก่บริษัทที่อนุญาตให้พนักงานทำงานจากที่บ้าน เพื่อปรับปรุงคุณภาพชีวิต (Work-Life Balance) และลดปัญหาการจราจร',
        cost: 80000000,
        upkeepCost: 50000,
        successEffect: (state) => {
            state.happiness += 8;
            addLogEntry('นโยบายส่งเสริม WFH ช่วยให้พนักงานมีความสุขและทำงานอย่างมีประสิทธิภาพมากขึ้น', 'success');
        }
    },
    // 10. จัดตั้งสภาไตรภาคี
    'labour_tripartite_council': {
        ministry: 'labour',
        name: 'จัดตั้งสภาไตรภาคี (รัฐ-นายจ้าง-ลูกจ้าง)',
        description: 'สร้างเวทีกลางเพื่อให้ตัวแทนจากภาครัฐ, นายจ้าง, และลูกจ้าง ได้ร่วมเจรจาหาทางออกในประเด็นข้อพิพาทแรงงาน เพื่อลดการนัดหยุดงาน',
        cost: 120000000,
        upkeepCost: 200000,
        successEffect: (state) => {
            state.government.publicOpinion += 7;
            state.government.gdpGrowthModifier += 0.00001;
            addLogEntry('สภาไตรภาคีถูกจัดตั้งขึ้น! สร้างความร่วมมือที่ดีระหว่างนายจ้างและลูกจ้าง', 'success');
        }
    },
    //กระทรวงวัฒนธรรม
    // 1. กองทุนสนับสนุนอุตสาหกรรมภาพยนตร์ไทย
    'culture_film_fund': {
        ministry: 'culture',
        name: 'จัดตั้งกองทุนสนับสนุนอุตสาหกรรมภาพยนตร์ไทย (Soft Power)',
        description: 'ให้ทุนสนับสนุนผู้สร้างภาพยนตร์และซีรีส์ไทยที่มีศักยภาพในการส่งออกวัฒนธรรมไปสู่เวทีโลก',
        cost: 500000000,
        upkeepCost: 300000,
        successEffect: (state) => {
            state.happiness += 5;
            state.government.gdpGrowthModifier += 0.00004;
            addLogEntry('กองทุนภาพยนตร์ไทยเริ่มต้นแล้ว! พร้อมผลักดัน Soft Power อย่างเต็มที่', 'success');
        }
    },
    // 2. โครงการ "ราตรีพิพิธภัณฑ์" (Museum Night)
    'culture_museum_night': {
        ministry: 'culture',
        name: 'โครงการ "ราตรีพิพิธภัณฑ์" (Museum Night)',
        description: 'จัดกิจกรรมเปิดพิพิธภัณฑ์ทั่วประเทศในเวลากลางคืนในช่วงสุดสัปดาห์ พร้อมจัดแสดงแสงสีเสียงเพื่อดึงดูดคนรุ่นใหม่และนักท่องเที่ยว',
        cost: 80000000,
        upkeepCost: 400000,
        successEffect: (state) => {
            state.happiness += 9;
            addLogEntry('โครงการราตรีพิพิธภัณฑ์ได้รับความนิยมอย่างสูง! ทำให้พิพิธภัณฑ์กลับมามีชีวิตชีวา', 'success');
        }
    },
    // 3. บูรณะโบราณสถานครั้งใหญ่ทั่วประเทศ
    'culture_site_restoration': {
        ministry: 'culture',
        name: 'บูรณะโบราณสถานครั้งใหญ่ทั่วประเทศ',
        description: 'จัดสรรงบประมาณมหาศาลเพื่อบูรณะอุทยานประวัติศาสตร์และโบราณสถานที่สำคัญทั่วประเทศให้อยู่ในสภาพสมบูรณ์ เพื่อเป็นมรดกของชาติและส่งเสริมการท่องเที่ยว',
        cost: 1500000000, // 1.5 พันล้าน
        upkeepCost: 100000,
        successEffect: (state) => {
            state.government.publicOpinion += 12;
            state.economy.tempModifier += 0.008;
            addLogEntry('การบูรณะโบราณสถานครั้งใหญ่เริ่มต้น! รักษาอดีตเพื่อสร้างอนาคต', 'success');
        }
    },
    // 4. ขึ้นทะเบียนมรดกภูมิปัญญาทางวัฒนธรรม
    'culture_intangible_heritage': {
        ministry: 'culture',
        name: 'ขึ้นทะเบียนและส่งเสริมมรดกภูมิปัญญาทางวัฒนธรรม',
        description: 'เร่งรัดการขึ้นทะเบียนมรดกที่จับต้องไม่ได้ เช่น โขน, นวดไทย, มวยไทย กับ UNESCO และจัดกิจกรรมส่งเสริมให้เป็นที่รู้จักทั่วโลก',
        cost: 250000000,
        upkeepCost: 150000,
        successEffect: (state) => {
            state.government.publicOpinion += 8;
            state.happiness += 6;
            addLogEntry('มรดกภูมิปัญญาของไทยได้รับการขึ้นทะเบียนโลก! สร้างความภาคภูมิใจให้คนในชาติ', 'success');
        }
    },
    // 5. เพิ่มสวัสดิการศิลปินแห่งชาติ
    'culture_national_artist_welfare': {
        ministry: 'culture',
        name: 'เพิ่มค่าตอบแทนและสวัสดิการศิลปินแห่งชาติ',
        description: 'เพิ่มค่าตอบแทนรายเดือนและสวัสดิการค่ารักษาพยาบาลให้แก่ศิลปินแห่งชาติ เพื่อเชิดชูเกียรติบุคลากรสำคัญของชาติ',
        cost: 50000000,
        upkeepCost: 500000,
        successEffect: (state) => {
            state.government.publicOpinion += 9;
            state.happiness += 5;
            addLogEntry('รัฐบาลดูแลศิลปินแห่งชาติอย่างสมเกียรติ! สร้างขวัญกำลังใจให้ศิลปิน', 'success');
        }
    },
    // 6. จัดตั้งหอศิลป์ร่วมสมัยแห่งชาติ
    'culture_contemporary_art_gallery': {
        ministry: 'culture',
        name: 'จัดตั้งหอศิลป์ร่วมสมัยแห่งชาติ',
        description: 'สร้างหอศิลป์มาตรฐานโลกเพื่อเป็นพื้นที่จัดแสดงผลงานศิลปะร่วมสมัยของศิลปินไทยและนานาชาติ',
        cost: 900000000,
        upkeepCost: 450000,
        successEffect: (state) => {
            state.happiness += 7;
            addLogEntry('หอศิลป์ร่วมสมัยแห่งใหม่กลายเป็นแลนด์มาร์คของคนรักศิลปะ!', 'success');
        }
    },
    // 7. โครงการ "เมืองหนังสือ" และห้องสมุดชุมชน
    'culture_book_city': {
        ministry: 'culture',
        name: 'โครงการ "เมืองหนังสือ" และห้องสมุดชุมชน',
        description: 'สนับสนุนการจัดงานสัปดาห์หนังสือในต่างจังหวัด และให้งบประมาณปรับปรุงห้องสมุดประชาชนในทุกชุมชนให้ทันสมัยและน่าใช้งาน',
        cost: 400000000,
        upkeepCost: 600000,
        successEffect: (state) => {
            state.happiness += 8;
            addLogEntry('คนไทยรักการอ่านมากขึ้น! ห้องสมุดชุมชนกลายเป็นแหล่งความรู้ของทุกคน', 'success');
        }
    },
    // 8. ยกระดับเทศกาลประเพณีไทยสู่ระดับโลก
    'culture_festival_upgrade': {
        ministry: 'culture',
        name: 'ยกระดับเทศกาลสงกรานต์และลอยกระทงสู่ระดับโลก',
        description: 'ทุ่มงบประมาณในการจัดงานและประชาสัมพันธ์เทศกาลสงกรานต์และลอยกระทงให้เป็น World Event ที่นักท่องเที่ยวทั่วโลกต้องมาเยือน',
        cost: 650000000,
        upkeepCost: 550000,
        successEffect: (state) => {
            state.happiness += 15;
            state.economy.tempModifier += 0.015;
            addLogEntry('สงกรานต์และลอยกระทงกลายเป็นเทศกาลระดับโลก! ดึงดูดนักท่องเที่ยวและรายได้มหาศาล', 'success');
        }
    },
    // 9. อุดหนุนงบประมาณบูรณะวัดและศาสนสถาน
    'culture_temple_subsidy': {
        ministry: 'culture',
        name: 'อุดหนุนงบประมาณบูรณปฏิสังขรณ์วัดและศาสนสถาน',
        description: 'จัดสรรงบประมาณให้กรมศิลปากรและวัดต่างๆ ทั่วประเทศในการบูรณะวัด, โบสถ์, มัสยิด ที่เป็นศูนย์รวมจิตใจของชุมชน',
        cost: 700000000,
        upkeepCost: 0,
        successEffect: (state) => {
            state.government.publicOpinion += 18;
            addLogEntry('การบูรณะศาสนสถานทั่วประเทศเสร็จสิ้น! สร้างความศรัทธาให้แก่ประชาชน', 'success');
        }
    },
    // 10. จัดตั้งศูนย์วัฒนธรรมไทยในต่างประเทศ
    'culture_cultural_centers_abroad': {
        ministry: 'culture',
        name: 'จัดตั้งศูนย์วัฒนธรรมไทยในเมืองสำคัญทั่วโลก',
        description: 'เปิดศูนย์วัฒนธรรมไทยในเมืองใหญ่ เช่น นิวยอร์ก, ลอนดอน, ปักกิ่ง เพื่อเป็นศูนย์กลางการเผยแพร่ภาษา, อาหาร, และศิลปะของไทย',
        cost: 1800000000, // 1.8 พันล้าน
        upkeepCost: 900000,
        successEffect: (state) => {
            state.government.publicOpinion += 6;
            state.government.gdpGrowthModifier += 0.00002;
            addLogEntry('ศูนย์วัฒนธรรมไทยในต่างแดนเริ่มเปิดทำการ! เผยแพร่มนต์เสน่ห์แห่งความเป็นไทย', 'success');
        }
    },
    //กระทรวงศึกษาธิการ
    // 1. โครงการอาหารกลางวันฟรี (คุณภาพ)
    'edu_free_lunch': {
        ministry: 'education',
        name: 'โครงการอาหารกลางวันฟรี (คุณภาพดี)',
        description: 'เพิ่มงบประมาณโครงการอาหารกลางวันในโรงเรียนทั่วประเทศ เพื่อให้นักเรียนได้รับสารอาหารครบถ้วนและมีคุณภาพ',
        cost: 200000000,
        upkeepCost: 2000000,
        successEffect: (state) => {
            state.happiness += 12;
            state.government.publicOpinion += 15;
            addLogEntry('เด็กนักเรียนทั่วประเทศได้ทานอาหารกลางวันที่มีคุณภาพ! ผู้ปกครองชื่นชม', 'success');
        }
    },
    // 2. นโยบาย "ลดการบ้าน เพิ่มการเรียนรู้"
    'edu_less_homework': {
        ministry: 'education',
        name: 'นโยบาย "ลดการบ้าน เพิ่มการเรียนรู้"',
        description: 'ปฏิรูปนโยบายการให้การบ้าน โดยเน้นกิจกรรมในห้องเรียนและการเรียนรู้ผ่านโครงงาน ลดความเครียดให้นักเรียนและครอบครัว',
        cost: 30000000,
        upkeepCost: 50000,
        successEffect: (state) => {
            state.happiness += 10;
            addLogEntry('นโยบายลดการบ้านทำให้เด็กๆ มีความสุขกับการไปโรงเรียนมากขึ้น!', 'success');
        }
    },
    // 3. ปรับขึ้นเงินเดือนครูทั่วประเทศ
    'edu_teacher_salary_hike': {
        ministry: 'education',
        name: 'ปรับขึ้นเงินเดือนครูและบุคลากรทางการศึกษาทั่วประเทศ',
        description: 'ปรับฐานเงินเดือนของครูทั่วประเทศครั้งใหญ่ เพื่อสร้างขวัญกำลังใจและดึงดูดคนเก่งเข้าสู่วิชาชีพครู',
        cost: 100000000,
        upkeepCost: 3000000,
        successEffect: (state) => {
            state.happiness += 8;
            state.government.publicOpinion += 12;
            addLogEntry('ครูทั่วประเทศเฮ! รัฐบาลประกาศขึ้นเงินเดือนครั้งใหญ่', 'success');
        }
    },
    // 4. ปฏิรูปหลักสูตรการศึกษาครั้งใหญ่
    'edu_curriculum_reform': {
        ministry: 'education',
        name: 'ปฏิรูปหลักสูตรการศึกษาครั้งใหญ่',
        description: 'ทบทวนและออกแบบหลักสูตรการศึกษาขั้นพื้นฐานใหม่ทั้งหมด โดยเน้นทักษะแห่งศตวรรษที่ 21 เช่น การคิดวิเคราะห์, การเขียนโค้ด, และความรู้ทางการเงิน',
        cost: 1200000000, // 1.2 พันล้าน
        upkeepCost: 400000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00006;
            addLogEntry('การปฏิรูปหลักสูตรครั้งใหญ่จะสร้างอนาคตใหม่ให้แก่เยาวชนไทย', 'success');
        }
    },
    // 5. โครงการ "โรงเรียนดีใกล้บ้าน"
    'edu_school_upgrade': {
        ministry: 'education',
        name: 'โครงการ "โรงเรียนดีใกล้บ้าน"',
        description: 'ทุ่มงบประมาณเพื่อปรับปรุงอาคารเรียน, ห้องสมุด, และจัดซื้ออุปกรณ์การเรียนที่ทันสมัยให้แก่โรงเรียนในพื้นที่ห่างไกลทั่วประเทศ',
        cost: 2500000000, // 2.5 พันล้าน
        upkeepCost: 600000,
        successEffect: (state) => {
            state.government.publicOpinion += 12;
            state.happiness += 8;
            addLogEntry('โรงเรียนทั่วประเทศได้รับการปรับปรุง! ลดความเหลื่อมล้ำทางการศึกษา', 'success');
        }
    },
    // 6. สนับสนุนชุดนักเรียนและอุปกรณ์การเรียนฟรี
    'edu_free_uniforms': {
        ministry: 'education',
        name: 'สนับสนุนชุดนักเรียนและอุปกรณ์การเรียนฟรี',
        description: 'จัดสรรงบประมาณเพื่อแจกชุดนักเรียน, รองเท้า, และอุปกรณ์การเรียนพื้นฐานให้แก่นักเรียนกลุ่มผู้มีรายได้น้อย เพื่อลดภาระค่าใช้จ่ายของผู้ปกครอง',
        cost: 350000000,
        upkeepCost: 1800000,
        successEffect: (state) => {
            state.happiness += 9;
            state.government.publicOpinion += 9;
            addLogEntry('นโยบายเรียนฟรีอย่างแท้จริง! ช่วยลดภาระผู้ปกครองได้อย่างมาก', 'success');
        }
    },
    // 7. จัดตั้งโรงเรียนสองภาษาในทุกจังหวัด
    'edu_bilingual_schools': {
        ministry: 'education',
        name: 'จัดตั้งโรงเรียนสองภาษา (Bilingual Program) ในทุกจังหวัด',
        description: 'จัดตั้งโรงเรียนต้นแบบที่ใช้หลักสูตรการสอนเป็นภาษาอังกฤษควบคู่กับภาษาไทยในทุกจังหวัด เพื่อสร้างบุคลากรที่พร้อมแข่งขันในระดับนานาชาติ',
        cost: 1800000000, // 1.8 พันล้าน
        upkeepCost: 1200000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00005;
            state.happiness += 5;
            addLogEntry('โรงเรียนสองภาษาเปิดโอกาสให้เด็กไทยก้าวไกลสู่สากล', 'success');
        }
    },
    // 8. ยกระดับอาชีวศึกษา "ช่างฝีมือไทย"
    'edu_vocational_upgrade': {
        ministry: 'education',
        name: 'ยกระดับอาชีวศึกษา "ช่างฝีมือไทย"',
        description: 'ลงทุนในวิทยาลัยเทคนิคและอาชีวศึกษาทั่วประเทศ จัดซื้อเครื่องมือที่ทันสมัยและร่วมมือกับภาคเอกชนในการออกแบบหลักสูตร',
        cost: 900000000,
        upkeepCost: 700000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00008;
            addLogEntry('การยกระดับอาชีวะจะสร้างช่างฝีมือคุณภาพสูงให้แก่ภาคอุตสาหกรรม', 'success');
        }
    },
    // 9. โครงการพักหนี้ครู
    'edu_teacher_debt': {
        ministry: 'education',
        name: 'โครงการพักหนี้ครู',
        description: 'ออกมาตรการพักชำระหนี้และลดดอกเบี้ยให้แก่ครูและบุคลากรทางการศึกษาที่เป็นหนี้สิน เพื่อช่วยแก้ปัญหาหนี้สินครูอย่างเป็นระบบ',
        cost: 500000000,
        upkeepCost: 100000,
        successEffect: (state) => {
            state.happiness += 7;
            state.government.publicOpinion += 10;
            addLogEntry('โครงการพักหนี้ครูช่วยปลดภาระให้แม่พิมพ์ของชาติ!', 'success');
        }
    },
    // 10. ขยายการศึกษาพิเศษ
    'edu_special_needs': {
        ministry: 'education',
        name: 'ขยายการศึกษาพิเศษสำหรับเด็กที่มีความต้องการพิเศษ',
        description: 'เพิ่มงบประมาณและบุคลากรสำหรับโรงเรียนที่จัดการเรียนการสอนสำหรับเด็กที่มีความต้องการพิเศษ เช่น เด็กออทิสติก, ผู้พิการทางสายตา',
        cost: 600000000,
        upkeepCost: 850000,
        successEffect: (state) => {
            state.happiness += 8;
            state.government.publicOpinion += 11;
            addLogEntry('รัฐบาลให้ความสำคัญกับการศึกษาที่เท่าเทียมสำหรับเด็กทุกคน', 'success');
        }
    },
    //กระทรวงอุตสาหกรรม
    // 1. จัดตั้งนิคมอุตสาหกรรมแห่งใหม่
    'industry_new_estate': {
        ministry: 'industry',
        name: 'จัดตั้งนิคมอุตสาหกรรมแห่งใหม่',
        description: 'ลงทุนในที่ดินและโครงสร้างพื้นฐานเพื่อจัดตั้งนิคมอุตสาหกรรมแห่งใหม่ รองรับการลงทุนของโรงงานขนาดใหญ่จากต่างประเทศ',
        cost: 2800000000, // 2.8 พันล้าน
        upkeepCost: 500000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00009;
            addLogEntry('นิคมอุตสาหกรรมแห่งใหม่พร้อมเปิด! ดึงดูดการลงทุนครั้งใหญ่สู่ประเทศ', 'success');
        }
    },
    // 2. โครงการ "SME Go Digital"
    'industry_sme_go_digital': {
        ministry: 'industry',
        name: 'โครงการ "SME Go Digital" สนับสนุนโรงงาน',
        description: 'ให้เงินอุดหนุนแก่โรงงานขนาดกลางและขนาดย่อม (SME) ในการนำเทคโนโลยีดิจิทัลและระบบอัตโนมัติมาใช้ในสายการผลิต',
        cost: 600000000,
        upkeepCost: 300000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00005;
            addLogEntry('SME ไทยเริ่มเปลี่ยนผ่านสู่ยุคดิจิทัล! เพิ่มขีดความสามารถในการแข่งขัน', 'success');
        }
    },
    // 3. ผลักดันไทยสู่ฐานการผลิตยานยนต์ไฟฟ้า (EV Hub)
    'industry_ev_hub': {
        ministry: 'industry',
        name: 'ผลักดันไทยสู่ฐานการผลิตยานยนต์ไฟฟ้า (EV Hub)',
        description: 'ให้สิทธิประโยชน์ทางภาษีและเงินลงทุนแก่บริษัทผู้ผลิตรถยนต์ไฟฟ้าและชิ้นส่วนแบตเตอรี่ที่เข้ามาตั้งฐานการผลิตในประเทศ',
        cost: 3500000000, // 3.5 พันล้าน
        upkeepCost: 1000000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00015;
            addLogEntry('ประเทศไทยกลายเป็น EV Hub แห่งใหม่ของโลก! อุตสาหกรรมยานยนต์ก้าวกระโดด', 'success');
        }
    },
    // 4. โครงการ "Factory 4.0"
    'industry_factory_4_0': {
        ministry: 'industry',
        name: 'โครงการ "Factory 4.0" สนับสนุนระบบอัตโนมัติ',
        description: 'สนับสนุนให้โรงงานขนาดใหญ่นำหุ่นยนต์และระบบอัตโนมัติ (Automation) เข้ามาใช้ในสายการผลิต เพื่อเพิ่มประสิทธิภาพและลดต้นทุนในระยะยาว',
        cost: 2000000000, // 2 พันล้าน
        upkeepCost: 800000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00011;
            addLogEntry('โรงงานในไทยเริ่มเข้าสู่ยุค Factory 4.0 เพิ่มประสิทธิภาพการผลิตมหาศาล', 'success');
        }
    },
    // 5. ส่งเสริม "โรงงานสีเขียว"
    'industry_green_factory': {
        ministry: 'industry',
        name: 'ส่งเสริม "โรงงานสีเขียว" เป็นมิตรต่อสิ่งแวดล้อม',
        description: 'ให้รางวัลและสิทธิประโยชน์แก่โรงงานที่ลงทุนในเทคโนโลยีการผลิตที่เป็นมิตรต่อสิ่งแวดล้อม เช่น การบำบัดของเสีย และการใช้พลังงานหมุนเวียน',
        cost: 750000000,
        upkeepCost: 250000,
        successEffect: (state) => {
            state.happiness += 8;
            state.government.gdpGrowthModifier += 0.00002;
            addLogEntry('โรงงานสีเขียวช่วยสร้างการเติบโตที่ยั่งยืนและเป็นมิตรต่อชุมชน', 'success');
        }
    },
    // 6. ยกระดับมาตรฐานผลิตภัณฑ์อุตสาหกรรม (มอก.)
    'industry_tis_upgrade': {
        ministry: 'industry',
        name: 'ยกระดับมาตรฐานผลิตภัณฑ์อุตสาหกรรม (มอก.)',
        description: 'ปรับปรุงและยกระดับมาตรฐาน มอก. ให้เทียบเท่ามาตรฐานสากล เพื่อเพิ่มความปลอดภัยของผู้บริโภคและเพิ่มโอกาสในการส่งออกสินค้า',
        cost: 400000000,
        upkeepCost: 600000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00004;
            addLogEntry('มาตรฐาน มอก. ใหม่ได้รับการยอมรับในระดับสากล! เพิ่มโอกาสส่งออก', 'success');
        }
    },
    // 7. ผลักดันอุตสาหกรรมการแพทย์ครบวงจร
    'industry_medical_hub': {
        ministry: 'industry',
        name: 'ผลักดันอุตสาหกรรมการแพทย์ครบวงจร (Medical Hub)',
        description: 'ส่งเสริมการลงทุนในอุตสาหกรรมการผลิตเครื่องมือแพทย์, ยา, และเวชภัณฑ์ เพื่อลดการนำเข้าและสร้างความมั่นคงด้านสาธารณสุข',
        cost: 2200000000, // 2.2 พันล้าน
        upkeepCost: 750000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00010;
            addLogEntry('อุตสาหกรรมการแพทย์ของไทยเติบโตอย่างก้าวกระโดด!', 'success');
        }
    },
    // 8. ส่งเสริมไทยเป็น "ครัวของโลก" (อุตสาหกรรมแปรรูปอาหาร)
    'industry_food_processing': {
        ministry: 'industry',
        name: 'ส่งเสริมไทยเป็น "ครัวของโลก" (อุตสาหกรรมแปรรูปอาหาร)',
        description: 'สนับสนุนโรงงานแปรรูปสินค้าเกษตรให้ได้มาตรฐานสากล เพื่อสร้างมูลค่าเพิ่มและผลักดันการส่งออกอาหารไทยไปทั่วโลก',
        cost: 950000000,
        upkeepCost: 400000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00007;
            addLogEntry('อุตสาหกรรมแปรรูปอาหารของไทยครองตลาดโลก!', 'success');
        }
    },
    // 9. พัฒนาคลัสเตอร์และซัพพลายเชนอุตสาหกรรม
    'industry_supply_chain': {
        ministry: 'industry',
        name: 'พัฒนาคลัสเตอร์และซัพพลายเชนอุตสาหกรรม',
        description: 'ส่งเสริมการรวมกลุ่มของผู้ประกอบการในอุตสาหกรรมเดียวกัน (เช่น ยานยนต์, อิเล็กทรอนิกส์) เพื่อสร้างเครือข่ายซัพพลายเชนที่เข้มแข็งภายในประเทศ',
        cost: 800000000,
        upkeepCost: 350000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00006;
            addLogEntry('คลัสเตอร์อุตสาหกรรมใหม่ช่วยเพิ่มประสิทธิภาพและลดต้นทุนให้ผู้ผลิต', 'success');
        }
    },
    // 10. เปิดสัมปทานเหมืองแร่โปแตช
    'industry_mining_concession': {
        ministry: 'industry',
        name: 'เปิดสัมปทานเหมืองแร่โปแตชและแร่หายาก',
        description: 'เปิดประมูลสัมปทานการทำเหมืองแร่โปแตชและแร่หายาก เพื่อสร้างรายได้มหาศาลให้ประเทศ แต่อาจส่งผลกระทบต่อสิ่งแวดล้อมและชุมชน',
        cost: 100000000,
        upkeepCost: 500000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00020;
            state.happiness -= 10;
            state.government.publicOpinion -= 15;
            addLogEntry('การเปิดสัมปทานเหมืองแร่สร้างรายได้มหาศาล แต่ก็ตามมาด้วยปัญหาสิ่งแวดล้อม', 'warning');
        }
    },
    //กระทรวงพลังงาน
    // 1. ตรึงราคาดีเซลและค่าไฟฟ้า
    'energy_price_freeze': {
        ministry: 'energy',
        name: 'ตรึงราคาดีเซลและค่าไฟฟ้า',
        description: 'ใช้เงินจากกองทุนน้ำมันและงบประมาณกลางเพื่ออุดหนุนราคาพลังงาน ไม่ให้กระทบค่าครองชีพของประชาชน เป็นนโยบายที่ได้รับความนิยมสูงแต่เป็นภาระทางการคลังอย่างยิ่ง',
        cost: 200000000,
        upkeepCost: 3500000,
        successEffect: (state) => {
            state.happiness += 18;
            state.government.publicOpinion += 15;
            addLogEntry('รัฐบาลประกาศตรึงราคาพลังงาน! ช่วยลดภาระค่าครองชีพให้ประชาชน', 'success');
        }
    },
    // 2. โครงการ "โซลาร์รูฟท็อป" ภาคประชาชน
    'energy_solar_rooftop': {
        ministry: 'energy',
        name: 'โครงการ "โซลาร์รูฟท็อป" ภาคประชาชน',
        description: 'ให้เงินอุดหนุนแก่ครัวเรือนที่ติดตั้งแผงโซลาร์เซลล์บนหลังคา พร้อมรับซื้อไฟฟ้าส่วนเกินเข้าระบบในราคาพิเศษ',
        cost: 800000000,
        upkeepCost: 600000,
        successEffect: (state) => {
            state.happiness += 9;
            addLogEntry('โครงการโซลาร์รูฟท็อปช่วยให้ประชาชนประหยัดค่าไฟและมีรายได้เสริม', 'success');
        }
    },
    // 3. สำรวจและผลิตปิโตรเลียมในอ่าวไทยรอบใหม่
    'energy_oil_exploration': {
        ministry: 'energy',
        name: 'เปิดสัมปทานสำรวจและผลิตปิโตรเลียมในอ่าวไทยรอบใหม่',
        description: 'เปิดให้เอกชนยื่นขอสัมปทานแหล่งปิโตรเลียมใหม่ในอ่าวไทย เพื่อสร้างความมั่นคงทางพลังงานและรายได้ให้ประเทศในระยะยาว แต่อาจมีผลกระทบต่อสิ่งแวดล้อม',
        cost: 100000000,
        upkeepCost: 200000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00010;
            state.happiness -= 5;
            addLogEntry('การสำรวจปิโตรเลียมรอบใหม่เริ่มต้น! สร้างความมั่นคงทางพลังงานให้ประเทศ', 'warning');
        }
    },
    // 4. ก่อสร้างโรงไฟฟ้านิวเคลียร์แห่งแรก
    'energy_nuclear_plant': {
        ministry: 'energy',
        name: 'ศึกษาและก่อสร้างโรงไฟฟ้านิวเคลียร์แห่งแรก',
        description: 'ลงทุนในโครงการโรงไฟฟ้านิวเคลียร์เพื่อผลิตไฟฟ้าที่สะอาดและมีเสถียรภาพ เป็นเมกะโปรเจกต์ที่ใช้เงินทุนและเวลามหาศาล และมีความเสี่ยงสูงที่ประชาชนจะต่อต้าน',
        cost: 10000000000, // 1 หมื่นล้าน
        upkeepCost: 1000000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00030;
            state.happiness -= 20;
            state.government.publicOpinion -= 25;
            addLogEntry('โครงการโรงไฟฟ้านิวเคลียร์ได้รับการอนุมัติ ท่ามกลางเสียงคัดค้านของประชาชน...', 'error');
        }
    },
    // 5. แคมเปญ "รวมใจลดใช้พลังงาน"
    'energy_conservation_campaign': {
        ministry: 'energy',
        name: 'แคมเปญ "รวมใจลดใช้พลังงาน"',
        description: 'รณรงค์ให้ประชาชนและภาคธุรกิจประหยัดการใช้พลังงานในรูปแบบต่างๆ เพื่อลดการนำเข้าพลังงานและสร้างความยั่งยืน',
        cost: 120000000,
        upkeepCost: 150000,
        successEffect: (state) => {
            state.government.publicOpinion += 7;
            addLogEntry('แคมเปญประหยัดพลังงานได้รับความร่วมมือจากประชาชนเป็นอย่างดี', 'success');
        }
    },
    // 6. จัดตั้งสถานีชาร์จ EV ทั่วประเทศ
    'energy_ev_charging_stations': {
        ministry: 'energy',
        name: 'จัดตั้งสถานีชาร์จ EV ทั่วประเทศ',
        description: 'ลงทุนสร้างเครือข่ายสถานีชาร์จรถยนต์ไฟฟ้าให้ครอบคลุมทุกเส้นทางหลักและแหล่งชุมชน เพื่อรองรับการเปลี่ยนผ่านสู่ยุคยานยนต์ไฟฟ้า',
        cost: 2000000000, // 2 พันล้าน
        upkeepCost: 800000,
        successEffect: (state) => {
            state.happiness += 8;
            state.government.gdpGrowthModifier += 0.00004;
            addLogEntry('สถานีชาร์จ EV มีพร้อมทุกที่! คนไทยหันมาใช้รถไฟฟ้ากันมากขึ้น', 'success');
        }
    },
    // 7. ส่งเสริมการใช้ไบโอดีเซลและแก๊สโซฮอล์
    'energy_biofuels': {
        ministry: 'energy',
        name: 'ส่งเสริมการใช้ไบโอดีเซลและแก๊สโซฮอล์',
        description: 'ให้เงินอุดหนุนและสนับสนุนการใช้พลังงานทดแทนที่ผลิตจากพืชผลทางการเกษตร เช่น ปาล์มและอ้อย เพื่อช่วยเหลือเกษตรกรและลดการพึ่งพาน้ำมัน',
        cost: 450000000,
        upkeepCost: 900000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00005;
            state.government.publicOpinion += 6;
            addLogEntry('การส่งเสริมพลังงานชีวภาพช่วยพยุงราคาพืชผลทางการเกษตร', 'success');
        }
    },
    // 8. พัฒนาระบบโครงข่ายไฟฟ้าอัจฉริยะ (Smart Grid)
    'energy_smart_grid': {
        ministry: 'energy',
        name: 'พัฒนาระบบโครงข่ายไฟฟ้าอัจฉริยะ (Smart Grid)',
        description: 'ลงทุนปรับปรุงระบบสายส่งไฟฟ้าทั่วประเทศให้เป็นแบบอัจฉริยะ เพื่อให้บริหารจัดการพลังงานได้อย่างมีประสิทธิภาพและรองรับพลังงานหมุนเวียนได้ดีขึ้น',
        cost: 2500000000, // 2.5 พันล้าน
        upkeepCost: 500000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00008;
            addLogEntry('Smart Grid ใหม่ช่วยให้ระบบไฟฟ้าของประเทศมีเสถียรภาพและประสิทธิภาพสูงขึ้น', 'success');
        }
    },
    // 9. เชื่อมต่อสายส่งไฟฟ้ากับประเทศเพื่อนบ้าน
    'energy_grid_interconnection': {
        ministry: 'energy',
        name: 'เชื่อมต่อสายส่งไฟฟ้ากับประเทศเพื่อนบ้าน',
        description: 'ลงทุนในโครงการเชื่อมต่อระบบสายส่งไฟฟ้าแรงสูงกับประเทศเพื่อนบ้าน เพื่อสร้างโอกาสในการซื้อขายแลกเปลี่ยนพลังงานและสร้างความมั่นคงในภูมิภาค',
        cost: 1800000000, // 1.8 พันล้าน
        upkeepCost: 200000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00007;
            addLogEntry('การเชื่อมต่อกริดไฟฟ้ากับเพื่อนบ้านเปิดประตูสู่การเป็นศูนย์กลางพลังงานแห่งภูมิภาค', 'success');
        }
    },
    // 10. เปิดเสรีธุรกิจพลังงาน
    'energy_deregulation': {
        ministry: 'energy',
        name: 'เปิดเสรีธุรกิจพลังงาน',
        description: 'ปฏิรูปกฎหมายเพื่อให้เอกชนสามารถเข้ามาแข่งขันในธุรกิจผลิตและจำหน่ายไฟฟ้าได้อย่างเสรี อาจทำให้ราคาถูกลงจากการแข่งขัน แต่ก็เสี่ยงต่อความผันผวน',
        cost: 150000000,
        upkeepCost: 100000,
        successEffect: (state) => {
            state.government.gdpGrowthModifier += 0.00009;
            state.happiness -= 4; // ความกังวลเรื่องราคาที่อาจผันผวน
            addLogEntry('ธุรกิจพลังงานถูกเปิดเสรี! กระตุ้นการแข่งขันแต่สร้างความไม่แน่นอนให้ผู้บริโภค', 'warning');
        }
    }

};