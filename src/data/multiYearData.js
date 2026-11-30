// Multi-Year (1st, 3rd, 5th & 7th Semester — Years 1 to 4), Sub-Section, Short-Code & Elective Architecture
// Transcribed from official JKLU Institute of Engineering & Technology 2026-2027 Semester Timetables

export const ACADEMIC_YEARS = [
  { id: 'Year 1', label: '1st Year (B.Tech Sem 1)', sections: ['Sec A', 'Sec B', 'Sec C', 'Sec D', 'Sec E', 'Sec F', 'Sec G', 'Sec H', 'Sec I', 'Sec J'] },
  { id: 'Year 2', label: '2nd Year (3rd Sem CSE/CSAI/EC)', sections: ['Y2-Sec A (CSE)', 'Y2-Sec B (CSE)', 'Y2-Sec C (CSDS)', 'Y2-Sec D (CSAI)', 'Y2-Sec E (CSAI)', 'Y2-Sec F (EC)'] },
  { id: 'Year 3', label: '3rd Year (5th Sem CSE/CSAI)', sections: ['Y3-Sec A (CSE)', 'Y3-Sec B (CSE)', 'Y3-Sec C (CSAI)', 'Y3-Sec D (CSAI)'] },
  { id: 'Year 4', label: '4th Year (7th Sem CSE/CSAI/EC)', sections: ['Y4-Sec A (CSE)', 'Y4-Sec B (CSAI)', 'Y4-Sec A (EC)'] }
];

export const ALL_SECTIONS_BY_YEAR = {
  'Year 1': ['Sec A', 'Sec B', 'Sec C', 'Sec D', 'Sec E', 'Sec F', 'Sec G', 'Sec H', 'Sec I', 'Sec J'],
  'Year 2': ['Y2-Sec A (CSE)', 'Y2-Sec B (CSE)', 'Y2-Sec C (CSDS)', 'Y2-Sec D (CSAI)', 'Y2-Sec E (CSAI)', 'Y2-Sec F (EC)'],
  'Year 3': ['Y3-Sec A (CSE)', 'Y3-Sec B (CSE)', 'Y3-Sec C (CSAI)', 'Y3-Sec D (CSAI)'],
  'Year 4': ['Y4-Sec A (CSE)', 'Y4-Sec B (CSAI)', 'Y4-Sec A (EC)']
};

export const ALL_SECTIONS_LIST = [
  ...ALL_SECTIONS_BY_YEAR['Year 1'],
  ...ALL_SECTIONS_BY_YEAR['Year 2'],
  ...ALL_SECTIONS_BY_YEAR['Year 3'],
  ...ALL_SECTIONS_BY_YEAR['Year 4']
];

export const SENIOR_TIME_SLOTS = [
  { id: '09:00', label: '9–9:50', range: '9:00-9:50 am', startHour: 9, endHour: 10 },
  { id: '10:00', label: '10–10:50', range: '10:00-10:50 am', startHour: 10, endHour: 11 },
  { id: '11:00', label: '11–11:50', range: '11:00-11:50 am', startHour: 11, endHour: 12 },
  { id: '12:00', label: '12–12:50', range: '12:00-12:50 pm', startHour: 12, endHour: 13 },
  { id: '13:00', label: '1–2 PM (Lunch)', range: '1:00-2:00 pm', startHour: 13, endHour: 14, isLunch: true, title: 'Lunch Break' },
  { id: '14:00', label: '2–2:50', range: '2:00-2:50 pm', startHour: 14, endHour: 15 },
  { id: '15:00', label: '3–3:50', range: '3:00-3:50 pm', startHour: 15, endHour: 16 },
  { id: '16:00', label: '4–4:50', range: '4:00-4:50 pm', startHour: 16, endHour: 17 }
];

// Keep backwards-compatible alias
export const YEAR3_TIME_SLOTS = SENIOR_TIME_SLOTS;

export function getSectionYear(section = '') {
  if (section.startsWith('Y2-')) return 'Year 2';
  if (section.startsWith('Y3-')) return 'Year 3';
  if (section.startsWith('Y4-')) return 'Year 4';
  return 'Year 1';
}

export function getSubSections(section = 'Sec J') {
  if (!section) return ['Sec J1', 'Sec J2'];
  if (/^Y[234]-Sec\s+/i.test(section)) {
    const m = section.match(/Y[234]-Sec\s+([A-F])/i);
    const letter = m ? m[1].toUpperCase() : 'A';
    return [`${letter}1`, `${letter}2`];
  }
  if (section.startsWith('Sec ')) {
    const letter = section.replace('Sec ', '').trim();
    return [`Sec ${letter}1`, `Sec ${letter}2`];
  }
  return [`${section}1`, `${section}2`];
}

// Campus Venues across All 4 Semesters (EB1, EB2, TB, LRC & IET-AMP)
export const MULTI_YEAR_VENUES = [
  { id: 'LRC002', name: 'LRC-002 Lab', type: 'Computer Lab', building: 'LRC', floor: 0, floorLabel: 'Ground', capacity: 45, displayTech: 'Projector', powerSockets: 'High (Every Seat)', pcs: 45, homeSection: 'DBMS / Security / OR Labs' },
  { id: 'LRC007', name: 'LRC-007 Lab', type: 'Computer Lab', building: 'LRC', floor: 0, floorLabel: 'Ground', capacity: 45, displayTech: 'Projector', powerSockets: 'High (Every Seat)', pcs: 45, homeSection: 'DBMS / Cloud Labs' },
  { id: 'EB1-201', name: 'EB1-201', type: 'Classroom', building: 'EB1', floor: 2, floorLabel: 'Floor 2', capacity: 60, displayTech: 'Smart Board', powerSockets: 'Medium', pcs: 0, homeSection: 'Senior Overflow Wing' },
  { id: 'EB1-202', name: 'EB1-202', type: 'Classroom', building: 'EB1', floor: 2, floorLabel: 'Floor 2', capacity: 60, displayTech: 'Smart Board', powerSockets: 'Medium', pcs: 0, homeSection: 'Senior Overflow Wing' },
  { id: 'EB1-203', name: 'EB1-203', type: 'Classroom', building: 'EB1', floor: 2, floorLabel: 'Floor 2', capacity: 60, displayTech: 'Smart Board', powerSockets: 'Medium', pcs: 0, homeSection: 'Senior Overflow Wing' },
  { id: 'EB1-204', name: 'EB1-204', type: 'Classroom', building: 'EB1', floor: 2, floorLabel: 'Floor 2', capacity: 60, displayTech: 'Smart Board', powerSockets: 'Medium', pcs: 0, homeSection: 'Senior Overflow Wing' },
  { id: 'EB2-004', name: 'EB2-004', type: 'Classroom', building: 'EB2', floor: 0, floorLabel: 'Ground', capacity: 60, displayTech: 'Smart Board', powerSockets: 'Medium', pcs: 0, homeSection: 'Y2-Sec A (CSE)' },
  { id: 'EB2-101', name: 'EB2-101', type: 'Classroom', building: 'EB2', floor: 1, floorLabel: 'Floor 1', capacity: 60, displayTech: 'Smart Board', powerSockets: 'Medium', pcs: 0, homeSection: '5th Sem Electives' },
  { id: 'EB2-206', name: 'EB2-206', type: 'Classroom', building: 'EB2', floor: 2, floorLabel: 'Floor 2', capacity: 60, displayTech: 'Smart Board', powerSockets: 'Medium', pcs: 0, homeSection: 'Y2-Sec B (CSE)' },
  { id: 'EB2-207', name: 'EB2-207', type: 'Classroom', building: 'EB2', floor: 2, floorLabel: 'Floor 2', capacity: 60, displayTech: 'Smart Board', powerSockets: 'Medium', pcs: 0, homeSection: 'EB2 Wing Spill' },
  { id: 'EB2-301', name: 'EB2-301', type: 'Classroom', building: 'EB2', floor: 3, floorLabel: 'Floor 3', capacity: 60, displayTech: 'Smart Board', powerSockets: 'Medium', pcs: 0, homeSection: 'Y3-Sec A' },
  { id: 'EB2-302', name: 'EB2-302', type: 'Classroom', building: 'EB2', floor: 3, floorLabel: 'Floor 3', capacity: 60, displayTech: 'Smart Board', powerSockets: 'Medium', pcs: 0, homeSection: 'Y3-Sec B' },
  { id: 'EB2-303', name: 'EB2-303', type: 'Classroom', building: 'EB2', floor: 3, floorLabel: 'Floor 3', capacity: 60, displayTech: 'Smart Board', powerSockets: 'Medium', pcs: 0, homeSection: 'Y3-Sec C/D' },
  { id: 'TB-104', name: 'TB-104', type: 'Classroom', building: 'TB', floor: 1, floorLabel: 'Floor 1', capacity: 60, displayTech: 'Projector', powerSockets: 'Medium', pcs: 0, homeSection: 'Y2-Sec C (CSDS)' },
  { id: 'TB-105', name: 'TB-105', type: 'Computer Lab', building: 'TB', floor: 1, floorLabel: 'Floor 1', capacity: 60, displayTech: 'Projector', powerSockets: 'High (Every Seat)', pcs: 60, homeSection: '5th & 3rd Sem Labs' },
  { id: 'TB-107', name: 'TB-107', type: 'Classroom', building: 'TB', floor: 1, floorLabel: 'Floor 1', capacity: 60, displayTech: 'Projector', powerSockets: 'Medium', pcs: 0, homeSection: 'Y2-Sec D (CSAI)' },
  { id: 'TB-108', name: 'TB-108', type: 'Computer Lab', building: 'TB', floor: 1, floorLabel: 'Floor 1', capacity: 60, displayTech: 'Projector', powerSockets: 'High (Every Seat)', pcs: 60, homeSection: 'TB Wing Lab Overflow' },
  { id: 'TB-109', name: 'TB-109', type: 'Computer Lab', building: 'TB', floor: 1, floorLabel: 'Floor 1', capacity: 60, displayTech: 'Projector', powerSockets: 'High (Every Seat)', pcs: 60, homeSection: 'Y2-Sec E (CSAI)' },
  { id: 'TB-110', name: 'TB-110', type: 'Classroom', building: 'TB', floor: 1, floorLabel: 'Floor 1', capacity: 40, displayTech: 'Projector', powerSockets: 'Medium', pcs: 0, homeSection: '5th Sem Tutorials' },
  { id: 'TB-114', name: 'TB-114', type: 'Full Stack Lab / Hall', building: 'TB', floor: 1, floorLabel: 'Floor 1', capacity: 120, displayTech: 'Projector', powerSockets: 'High (Every Seat)', pcs: 120, homeSection: '5th & 7th Sem Full Hall' },
  { id: 'TB-204', name: 'TB-204', type: 'Systems & Networks Lab', building: 'TB', floor: 2, floorLabel: 'Floor 2', capacity: 60, displayTech: 'Projector', powerSockets: 'High (Every Seat)', pcs: 60, homeSection: 'Y2 Computing Labs' },
  { id: 'TB-206', name: 'TB-206', type: 'VLSI & Embedded Lab', building: 'TB', floor: 2, floorLabel: 'Floor 2', capacity: 40, displayTech: 'Projector', powerSockets: 'High (Every Seat)', pcs: 40, homeSection: 'Y2 ECE Labs' },
  { id: 'BYOD', name: 'BYOD Studio', type: 'BYOD Lab', building: 'TB', floor: 2, floorLabel: 'Floor 2', capacity: 70, displayTech: 'Smart Board', powerSockets: 'High (Every Seat)', pcs: 0, homeSection: '5th & 7th Sem BYOD Labs' }
];

// Canonical Subject Short Code Directory (1st, 3rd, 5th & 7th Semesters)
export const COURSE_SHORT_CODES = {
  // 1st Year Core
  CS1139: { short: 'PROG1', full: 'Programming-1' },
  'CS1139-L': { short: 'PCL', full: 'Programming Lab (CS1139)' },
  AS1108: { short: 'APHY', full: 'Applied Physics' },
  'AS1108-L': { short: 'APHY-L', full: 'Applied Physics Lab' },
  AS1109: { short: 'CALC', full: 'Calculus & Differential Equations' },
  EE1118: { short: 'FEEE', full: 'Fundamentals of E. & E. Engineering' },
  'EE1118-L': { short: 'FEEE-L', full: 'Fundamentals of E. & E. Engineering Lab' },
  CC1110: { short: 'CCCT', full: 'Fundamentals of Professional Communication' },
  DES1101: { short: 'DTAI', full: 'Design Thinking and AI' },
  CE1101: { short: 'EVS', full: 'Environmental Studies' },
  IL1107: { short: 'IKS', full: 'Intro to Indian Knowledge Systems' },
  PBL: { short: 'PBL', full: 'Project Based Learning' },
  CP1001: { short: 'CODE', full: 'Coding Hours' },

  // 2nd Year (3rd Sem Official PDF)
  CS1131: { short: 'DSA', full: 'Data Structure and Algorithms' },
  'CS1131-L': { short: 'DSA-L', full: 'Data Structure & Algorithms Lab' },
  CS1133: { short: 'DBMS', full: 'Database Management Systems' },
  'CS1133-L': { short: 'DBMS-L', full: 'Database Management Systems Lab' },
  CS1134: { short: 'COA', full: 'Computer Organization & Architecture' },
  'CS1134-L': { short: 'COA-L', full: 'Computer Organization & Architecture Lab' },
  CS1142: { short: 'DM', full: 'Discrete Mathematics' },
  'CS1142-T': { short: 'DM-T', full: 'Discrete Mathematics Tutorial' },
  LS1108: { short: 'EBM', full: 'Essentials of Business Management' },
  CC1103: { short: 'PCI', full: 'Perspectives on Contemporary Issues' },
  EE1126: { short: 'EDC', full: 'Electronic Devices' },
  'EE1126-L': { short: 'EDC-L', full: 'Electronic Devices Lab' },
  EE1110: { short: 'DSD', full: 'Digital Systems Design' },
  'EE1110-L': { short: 'DSD-L', full: 'Digital Systems Design Lab' },
  EE1122: { short: 'SNS', full: 'Signal and Systems' },

  // 3rd Year (5th Sem Official PDF)
  CS1140: { short: 'CN', full: 'Computer Network' },
  'CS1140-L': { short: 'CN-L', full: 'Computer Network Lab' },
  CS3102: { short: 'FSD', full: 'Full Stack Development' },
  'CS3102-L': { short: 'FSD-L', full: 'Full Stack Development Lab' },
  AI3101: { short: 'DL', full: 'Deep Learning' },
  'AI3101-L': { short: 'DL-L', full: 'Deep Learning Lab' },
  AI3102: { short: 'AI', full: 'Artificial Intelligence' },
  'AI3102-L': { short: 'AI-L', full: 'Artificial Intelligence Lab' },
  MA3101: { short: 'DM', full: 'Discrete Mathematics' },
  'MA3101-T': { short: 'DM-T', full: 'Discrete Mathematics Tutorial' },
  HS3101: { short: 'UMC', full: 'Understanding & Managing Conflicts' },

  // Basket A & Basket B Electives
  'EL-ASTAT': { short: 'ASTAT', full: 'Advanced Stats' },
  'EL-MC': { short: 'MC', full: 'Matrix Computations' },
  'EL-ADE': { short: 'ADE', full: 'Advanced Differential Equation' },
  'EL-DIP': { short: 'DIP', full: 'Digital Image Processing' },
  'EL-CF': { short: 'CF', full: 'Computational Finance' },
  'EL-ED': { short: 'ED', full: 'Entrepreneurship Development' },
  'EL-ICS': { short: 'ICS', full: 'Introduction to Cyber Security' },
  'EL-IDS': { short: 'IDS', full: 'Introduction to Data Science' },
  'EL-BDA': { short: 'BDA', full: 'Big Data Analytics with Hadoop & Spark' },
  'EL-PCC': { short: 'PCC', full: 'Principles of Cloud Computing' },

  // 4th Year (7th Sem Official PDF)
  'CS-LLM': { short: 'LLM', full: 'Large Language Model' },
  'CS-LLM-T': { short: 'LLM-T', full: 'Large Language Model Tutorial' },
  'EL-SEWM': { short: 'SEWM', full: 'Sustainable E-waste Management' },
  'MA-GT': { short: 'GT', full: 'Graph Theory' },
  'MG-BMMF': { short: 'BMMF', full: 'Business Model to Market Fit' },
  'CS-ADS': { short: 'ADS', full: 'Advanced Data Structures' },
  'CS-ADS-L': { short: 'ADS-L', full: 'Advanced Data Structures Lab' },
  'CS-SE': { short: 'SEC-ENG', full: 'Security Engineering' },
  'CS-SE-L': { short: 'SEC-L', full: 'Security Engineering Lab' },
  'MA-OR': { short: 'OR', full: 'Operation Research' },
  'MA-OR-L': { short: 'OR-L', full: 'Operation Research Lab' },
  'CS-SDD': { short: 'SDD', full: 'System Design & DevOps' },
  'CS-SDD-L': { short: 'SDD-L', full: 'System Design & DevOps Lab' },
  'AI-HC': { short: 'AIHC', full: 'AI in Health Care Systems' }
};

// Faculty Initials / Short Codes Mapping
export const FACULTY_SHORT_CODES = {
  'Dr. Amar Nath Patra': 'ANP',
  'Dr. Ankush Soni': 'AKS',
  'Dr. Devika Kataria': 'DK',
  'Dr. Surbhi Chhabra': 'SBC',
  'DR. MANJU RANA': 'MJR',
  'Dr. Manju Rana': 'MJR',
  'Dr. Rashmi Kushwaha': 'RSK',
  'Dr. H. P. Agrawal': 'HPA',
  'Dr. H P Agarwal': 'HPA',
  'Dr. Megha Sahu': 'MGS',
  'Mr. Divanshu Jain': 'DVJ',
  'Dr. Rajnish Kumar': 'RJK',
  'Dr. Anant Pratap Singh': 'APS',
  'Dr. Manushi Gupta': 'MNG',
  'Dr. Devisha Tiwari': 'DVT',
  'Dr. Abhinav Kumar Khorwal': 'AKK',
  'Mr. Mayank Kundalwal': 'MKW',
  'DR. AKSHAY': 'AKY',
  'Dr. Akshay': 'AKY',
  'Mr. Vishwajeet Sehwag': 'VJS',
  'Dr. Anshu Yadav': 'ASY',
  'Dr. Rabia Kamra': 'RBK',
  'Dr. Sushant Pokhriyal': 'SKP',
  'Dr. Amit Sinhal': 'AMS',
  'Dr. Krishna Chaitanya Solasa': 'KCS',
  'DR. SUPRITA TALNIKAR': 'SPT',
  'Dr. Suprita Talnikar': 'SPT',
  'Ms. Shobha Mangal': 'SBM',
  'Dr. Monika Goyal': 'MGY',
  'Mr. Aman Mishra': 'AMM',
  'Dr. Nitya Pawar': 'NTP',
  'Dr. Neeraj Kumar': 'NRK',
  'Prof. Devendra Bhavsar': 'DVB',
  'Mr. Devendra Bhavsar': 'DVB',
  'Dr. Ritu Sharma': 'RTS',
  'Dr. Vikram Rathore': 'VKR',
  'Mr. Gaurav Raj': 'GRJ',
  'Dr. Jaya Gupta': 'JYG',
  'Dr. Akshat Agarwal': 'AKA',
  'Dr. Akshat Agrawal': 'AKA',
  'Dr. Akshat Agarwal & Dr. Ashish Jain': 'AKA/ASJ',
  'Dr. Ashish Jain': 'ASJ',
  'Dr. Devisha Tiwari & Mr. Ashutosh Kumar': 'DVT/ASK',
  'Dr. Rohit Singh & Dr. Pranab Roy': 'RHS/PRR',
  'Dr. Rohit Singh & Mr. Ashutosh Kumar': 'RHS/ASK',
  'Dr. Pranab Roy & Mr. Ashutosh Kumar': 'PRR/ASK',
  'Mr. Divyanshu Jain & Mr. Ashutosh Kumar': 'DVJ/ASK',
  'Dr. Rajnish Kumar & Mr. Ashutosh Kumar': 'RJK/ASK',
  'Dr. Vijaysekhar Chellaboina & Dr. H. P. Agrawal': 'VSC/HPA',
  'Mr. Ashutosh Kumar': 'ASK',
  'Dr. Richa Sharma': 'RCS',
  'Dr. Vijaylakshmi': 'VJL',
  'Dr. Tapas Kumar': 'TPK',
  'Dr. Vijaysekhar Chellaboina': 'VSC',
  'Dr. Monika Soni': 'MKS',
  'Dr. Deepika Prakash': 'DPP',
  'Dr. Satveer Singh': 'SVS',
  'Dr. Neeti Kasliwal': 'NTK',
  'Dr. S Taruna': 'STR',
  'DR. ROHIT SINGH': 'RHS',
  'Dr. Rohit Singh': 'RHS',
  'Dr. Pranab Roy': 'PRR',
  'Mr. Afreen Gani Faridi': 'AGF',
  'Ms. Shiva Singh': 'SHS',
  'Dr. Umesh Gupta': 'UMG',
  'Ms. Supriya Mishra': 'SPM',
  'Dr. Anamika Satrawala': 'ANS',
  'Dr. Sonali Vyas': 'SNV',
  'Dr. Gaurav Mani Khanal': 'GMK',
  'Dr. Kshitiz': 'KSH',
  'Dr. Shahnawaz Khan': 'SHK',
  'Dr. Sheetal Mundra': 'SHM',
  'Coding Mentor / Faculty': 'CM',
  'Faculty Mentor': 'FM'
};

// Additional Faculty for 2nd (3rd Sem), 3rd (5th Sem) & 4th Year (7th Sem)
export const ADDITIONAL_MULTI_YEAR_FACULTY = [
  { id: 'fac-29', name: 'Dr. Ritu Sharma', shortCode: 'RTS', department: 'Computer Science & Engineering', course: 'Operating Systems (CS2101)', avatar: 'RS', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-30', name: 'Dr. Vikram Rathore', shortCode: 'VKR', department: 'Computer Science & Engineering', course: 'Database Management Systems (CS2102)', avatar: 'VR', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-31', name: 'Mr. Devendra Bhavsar', shortCode: 'DVB', department: 'Computer Science & Engineering', course: 'Computer Network (CS1140) & Cyber Security (EL-ICS)', avatar: 'DB', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-32', name: 'Mr. Gaurav Raj', shortCode: 'GRJ', department: 'Computer Science & Engineering', course: 'Full Stack (CS3102) & DevOps (CS-SDD)', avatar: 'GR', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-33', name: 'Dr. Jaya Gupta', shortCode: 'JYG', department: 'Mathematics & Computing', course: 'Discrete Mathematics & Advanced Stats', avatar: 'JG', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-34', name: 'Dr. Akshat Agarwal', shortCode: 'AKA', department: 'AI & Data Science', course: 'Artificial Intelligence & Deep Learning', avatar: 'AA', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-35', name: 'Dr. Ashish Jain', shortCode: 'ASJ', department: 'Computer Science & Engineering', course: 'Data Structure & Algorithms (CS1131) & AI Lab', avatar: 'AJ', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-36', name: 'Dr. Richa Sharma', shortCode: 'RCS', department: 'Mathematics & Computing', course: 'Discrete Mathematics (5th Sem) & Operation Research', avatar: 'RS', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-37', name: 'Dr. Vijaylakshmi', shortCode: 'VJL', department: 'Communication & Humanities', course: 'Understanding & Managing Conflicts (HS3101)', avatar: 'VL', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-38', name: 'Dr. Tapas Kumar', shortCode: 'TPK', department: 'Computer Science & Engineering', course: 'Digital Image Processing (EL-DIP)', avatar: 'TK', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-39', name: 'Dr. Vijaysekhar Chellaboina', shortCode: 'VSC', department: 'Mathematics & Electrical Eng', course: 'Computational Finance & Signals & Systems', avatar: 'VC', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-40', name: 'Dr. Monika Soni', shortCode: 'MKS', department: 'Management & Humanities', course: 'Entrepreneurship Development (EL-ED)', avatar: 'MS', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-41', name: 'Dr. Deepika Prakash', shortCode: 'DPP', department: 'Computer Science & Engineering', course: 'DBMS (CS1133) & Big Data Analytics (EL-BDA)', avatar: 'DP', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-42', name: 'Dr. Satveer Singh', shortCode: 'SVS', department: 'Computer Science & Engineering', course: 'DSA (CS1131) & Cloud Computing (EL-PCC)', avatar: 'SS', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-43', name: 'Mr. Ashutosh Kumar', shortCode: 'ASK', department: 'AI & Data Science', course: 'COA & AI Lab Instructor', avatar: 'AK', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-44', name: 'Dr. Neeti Kasliwal', shortCode: 'NTK', department: 'Management & Humanities', course: 'Essentials of Business Management (LS1108)', avatar: 'NK', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-45', name: 'Dr. S Taruna', shortCode: 'STR', department: 'Computer Science & Engineering', course: 'Database Management Systems (CS1133)', avatar: 'ST', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-46', name: 'DR. ROHIT SINGH', shortCode: 'RHS', department: 'Computer Science & Engineering', course: 'Computer Organization & Architecture (CS1134)', avatar: 'RS', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-47', name: 'Dr. Pranab Roy', shortCode: 'PRR', department: 'Computer Science & Engineering', course: 'COA (CS1134) & Advanced Data Structures', avatar: 'PR', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-48', name: 'Mr. Afreen Gani Faridi', shortCode: 'AGF', department: 'Communication & Humanities', course: 'Perspectives on Contemporary Issues (CC1103)', avatar: 'AF', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-49', name: 'Ms. Shiva Singh', shortCode: 'SHS', department: 'Communication & Humanities', course: 'Perspectives on Contemporary Issues (CC1103)', avatar: 'SS', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-50', name: 'Dr. Umesh Gupta', shortCode: 'UMG', department: 'Mathematics & Computing', course: 'Discrete Mathematics (CS1142) & Graph Theory', avatar: 'UG', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-51', name: 'Ms. Supriya Mishra', shortCode: 'SPM', department: 'Computer Science & Engineering', course: 'Database Management Systems (CS1133)', avatar: 'SM', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-52', name: 'Dr. Anamika Satrawala', shortCode: 'ANS', department: 'Computer Science & Engineering', course: 'Data Structure and Algorithms (CS1131)', avatar: 'AS', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-53', name: 'Dr. Sonali Vyas', shortCode: 'SNV', department: 'Computer Science & Engineering', course: 'DSA (CS1131) & AI in Health Care Systems', avatar: 'SV', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-54', name: 'Dr. Gaurav Mani Khanal', shortCode: 'GMK', department: 'Electrical Engineering', course: 'Electronic Devices (EE1126) & DSD (EE1110)', avatar: 'GK', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-55', name: 'Dr. Kshitiz', shortCode: 'KSH', department: 'AI & Data Science', course: 'Large Language Model (CS-LLM)', avatar: 'KS', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-56', name: 'Dr. Shahnawaz Khan', shortCode: 'SHK', department: 'Environmental Studies', course: 'Sustainable E-waste Management (EL-SEWM)', avatar: 'SK', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-57', name: 'Dr. Sheetal Mundra', shortCode: 'SHM', department: 'Management & Humanities', course: 'Business Model to Market Fit (MG-BMMF)', avatar: 'SM', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } }
];

export function getFacultyShortCode(name = '', facultyList = []) {
  if (!name) return 'FAC';
  const matched = facultyList.find((f) => f.name?.toLowerCase() === name.toLowerCase());
  if (matched?.shortCode) return matched.shortCode;
  if (FACULTY_SHORT_CODES[name]) return FACULTY_SHORT_CODES[name];
  const upperKey = Object.keys(FACULTY_SHORT_CODES).find((k) => k.toLowerCase() === name.toLowerCase());
  if (upperKey) return FACULTY_SHORT_CODES[upperKey];

  const clean = name.replace(/^(Dr\.|Prof\.|Mr\.|Ms\.|Mrs\.)\s*/i, '').trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length >= 3) return `${parts[0][0]}${parts[1][0]}${parts[2][0]}`.toUpperCase();
  if (parts.length === 2) return `${parts[0][0]}${parts[1].slice(0, 2)}`.toUpperCase();
  return clean.slice(0, 3).toUpperCase() || 'FAC';
}

export function extractCourseCode(title = '', explicitCode = '') {
  if (explicitCode) return explicitCode;
  const m = title.match(/\(([A-Z]{2}\d{4}(?:-[LT])?|EL-[A-Z]+|CS-[A-Z]+|MA-[A-Z]+|MG-[A-Z]+|AI-[A-Z]+|CP1001|PBL)\)/i);
  if (m) return m[1].toUpperCase();
  const lower = title.toLowerCase();
  if (lower.includes('coding hours')) return 'CP1001';
  if (lower.includes('project based')) return 'PBL';
  return '';
}

export function getSubjectShortCode(title = '', explicitCode = '') {
  const code = extractCourseCode(title, explicitCode);
  const lower = (title || '').toLowerCase();

  if (lower.includes('lab') || lower.includes('(p)')) {
    if (code === 'CS1139' || code === 'CS1139-L' || lower.includes('programming')) return 'PCL';
    if (code === 'EE1118' || code === 'EE1118-L' || lower.includes('e. & e.') || lower.includes('ee ')) return 'FEEE-L';
    if (code === 'AS1108' || code === 'AS1108-L' || lower.includes('physics')) return 'APHY-L';
    if (code === 'CS1131' || code === 'CS1131-L' || lower.includes('data structure and algorithm')) return 'DSA-L';
    if (code === 'CS1133' || code === 'CS1133-L' || lower.includes('database')) return 'DBMS-L';
    if (code === 'CS1134' || code === 'CS1134-L' || lower.includes('computer organization')) return 'COA-L';
    if (code === 'EE1126' || code === 'EE1126-L' || lower.includes('electronic devices')) return 'EDC-L';
    if (code === 'EE1110' || code === 'EE1110-L' || lower.includes('digital systems')) return 'DSD-L';
    if (code === 'CS1140' || code === 'CS1140-L' || lower.includes('computer network')) return 'CN-L';
    if (code === 'CS3102' || code === 'CS3102-L' || lower.includes('full stack')) return 'FSD-L';
    if (code === 'AI3101' || code === 'AI3101-L' || lower.includes('deep learning')) return 'DL-L';
    if (code === 'AI3102' || code === 'AI3102-L' || lower.includes('artificial intelligence')) return 'AI-L';
    if (code === 'CS-ADS' || code === 'CS-ADS-L' || lower.includes('advanced data structure')) return 'ADS-L';
    if (code === 'CS-SE' || code === 'CS-SE-L' || lower.includes('security engineering')) return 'SEC-L';
    if (code === 'MA-OR' || code === 'MA-OR-L' || lower.includes('operation research')) return 'OR-L';
    if (code === 'CS-SDD' || code === 'CS-SDD-L' || lower.includes('system design')) return 'SDD-L';
    if (code && COURSE_SHORT_CODES[`${code}-L`]) return COURSE_SHORT_CODES[`${code}-L`].short;
  }

  if (lower.includes('(t-') || lower.includes('tutorial')) {
    if (lower.includes('discrete math')) return 'DM-T';
    if (lower.includes('large language')) return 'LLM-T';
  }

  if (code && COURSE_SHORT_CODES[code]) {
    return COURSE_SHORT_CODES[code].short;
  }

  if (lower.includes('professional comm') || lower.includes('prof. comm')) return 'CCCT';
  if (lower.includes('applied physics')) return 'APHY';
  if (lower.includes('calculus')) return 'CALC';
  if (lower.includes('e. & e.') || lower.includes('electrical')) return 'FEEE';
  if (lower.includes('design thinking')) return 'DTAI';
  if (lower.includes('environmental')) return 'EVS';
  if (lower.includes('indian know')) return 'IKS';
  if (lower.includes('advanced data structure')) return 'ADS';
  if (lower.includes('data structure')) return 'DSA';
  if (lower.includes('database')) return 'DBMS';
  if (lower.includes('computer organization')) return 'COA';
  if (lower.includes('discrete math')) return 'DM';
  if (lower.includes('business management')) return 'EBM';
  if (lower.includes('contemporary issues')) return 'PCI';
  if (lower.includes('electronic devices')) return 'EDC';
  if (lower.includes('digital systems')) return 'DSD';
  if (lower.includes('signal')) return 'SNS';
  if (lower.includes('programming')) return 'PROG1';
  if (lower.includes('computer network')) return 'CN';
  if (lower.includes('full stack')) return 'FSD';
  if (lower.includes('deep learning')) return 'DL';
  if (lower.includes('managing conflict')) return 'UMC';
  if (lower.includes('artificial intelligence')) return 'AI';
  if (lower.includes('large language')) return 'LLM';
  if (lower.includes('e-waste')) return 'SEWM';
  if (lower.includes('graph theory')) return 'GT';
  if (lower.includes('market fit')) return 'BMMF';
  if (lower.includes('security engineering')) return 'SEC-ENG';
  if (lower.includes('operation research')) return 'OR';
  if (lower.includes('system design')) return 'SDD';
  if (lower.includes('health care')) return 'AIHC';
  if (lower.includes('advanced stats')) return 'ASTAT';
  if (lower.includes('matrix comp')) return 'MC';
  if (lower.includes('differential equation')) return 'ADE';
  if (lower.includes('image processing')) return 'DIP';
  if (lower.includes('computational finance')) return 'CF';
  if (lower.includes('entrepreneurship')) return 'ED';
  if (lower.includes('cyber security')) return 'ICS';
  if (lower.includes('data science')) return 'IDS';
  if (lower.includes('big data')) return 'BDA';
  if (lower.includes('cloud computing')) return 'PCC';

  if (code) return code;
  const words = (title || '').replace(/[^a-zA-Z0-9\s]/g, '').split(/\s+/).filter(Boolean);
  return words.slice(0, 3).map((w) => w[0]).join('').toUpperCase() || 'SUB';
}

export function getFullCourseName(title = '', explicitCode = '') {
  const code = extractCourseCode(title, explicitCode);
  const lower = (title || '').toLowerCase();
  if ((lower.includes('lab') || lower.includes('(p)')) && code && COURSE_SHORT_CODES[`${code}-L`]) {
    return COURSE_SHORT_CODES[`${code}-L`].full;
  }
  if (code && COURSE_SHORT_CODES[code]) {
    return (lower.includes('lab') || lower.includes('(p)')) && !COURSE_SHORT_CODES[code].full.toLowerCase().includes('lab')
      ? `${COURSE_SHORT_CODES[code].full} Lab`
      : COURSE_SHORT_CODES[code].full;
  }
  return (title || 'Course').replace(/\s*\(Sec\s*[A-Z0-9-]+\)/gi, '').replace(/\s*\([A-Z]{2}\d{4}[^)]*\)/gi, '').trim();
}

// Parallel Elective Baskets from Official JKLU 5th Semester PDF (10 Electives across Basket A & Basket B)
export const ELECTIVE_BASKETS = [
  {
    id: 'Basket A',
    name: 'Open / Math & Management Basket (12:00 PM)',
    yearLevels: ['Year 3'],
    hoursPerWeek: 4,
    electives: [
      { code: 'EL-ASTAT', shortCode: 'ASTAT', title: 'Advanced Stats', teacher: 'Dr. Jaya Gupta', enrollmentCount: 55, preferredType: 'Classroom' },
      { code: 'EL-MC', shortCode: 'MC', title: 'Matrix Computations', teacher: 'Dr. Rabia Kamra', enrollmentCount: 48, preferredType: 'Classroom' },
      { code: 'EL-ADE', shortCode: 'ADE', title: 'Advanced Differential Equation', teacher: 'Dr. Anant Pratap Singh', enrollmentCount: 45, preferredType: 'Classroom' },
      { code: 'EL-DIP', shortCode: 'DIP', title: 'Digital Image Processing', teacher: 'Dr. Tapas Kumar', enrollmentCount: 52, preferredType: 'Classroom' },
      { code: 'EL-CF', shortCode: 'CF', title: 'Computational Finance', teacher: 'Dr. Vijaysekhar Chellaboina', enrollmentCount: 40, preferredType: 'Classroom' },
      { code: 'EL-ED', shortCode: 'ED', title: 'Entrepreneurship Development', teacher: 'Dr. Monika Soni', enrollmentCount: 50, preferredType: 'Classroom' }
    ]
  },
  {
    id: 'Basket B',
    name: 'Program Specialization Basket (4:00 PM + Fri Lab)',
    yearLevels: ['Year 3'],
    hoursPerWeek: 3,
    electives: [
      { code: 'EL-ICS', shortCode: 'ICS', title: 'Introduction to Cyber Security', teacher: 'Mr. Devendra Bhavsar', enrollmentCount: 54, preferredType: 'Classroom' },
      { code: 'EL-IDS', shortCode: 'IDS', title: 'Introduction to Data Science', teacher: 'DR. MANJU RANA', enrollmentCount: 165, preferredType: 'Auditorium' },
      { code: 'EL-BDA', shortCode: 'BDA', title: 'Big Data Analytics with Hadoop & Spark', teacher: 'Dr. Deepika Prakash', enrollmentCount: 46, preferredType: 'Classroom' },
      { code: 'EL-PCC', shortCode: 'PCC', title: 'Principles of Cloud Computing', teacher: 'Dr. Satveer Singh', enrollmentCount: 58, preferredType: 'Classroom' }
    ]
  },
  {
    id: 'Basket C',
    name: '7th Sem Open / Management Basket (12:00 PM)',
    yearLevels: ['Year 4'],
    hoursPerWeek: 3,
    electives: [
      { code: 'EL-SEWM', shortCode: 'SEWM', title: 'Sustainable E-waste Management', teacher: 'Dr. Shahnawaz Khan', enrollmentCount: 55, preferredType: 'Classroom' },
      { code: 'MA-GT', shortCode: 'GT', title: 'Graph Theory', teacher: 'Dr. Umesh Gupta', enrollmentCount: 50, preferredType: 'Classroom' },
      { code: 'MG-BMMF', shortCode: 'BMMF', title: 'Business Model to Market Fit', teacher: 'Dr. Sheetal Mundra', enrollmentCount: 58, preferredType: 'Classroom' }
    ]
  },
  {
    id: 'Basket D',
    name: '7th Sem Technical Specialization Basket',
    yearLevels: ['Year 4'],
    hoursPerWeek: 3,
    electives: [
      { code: 'CS-ADS', shortCode: 'ADS', title: 'Advanced Data Structures', teacher: 'Dr. Pranab Roy', enrollmentCount: 52, preferredType: 'Classroom' },
      { code: 'CS-SE', shortCode: 'SEC-ENG', title: 'Security Engineering', teacher: 'Dr. Devika Kataria', enrollmentCount: 48, preferredType: 'Classroom' },
      { code: 'MA-OR', shortCode: 'OR', title: 'Operation Research', teacher: 'Dr. Richa Sharma', enrollmentCount: 45, preferredType: 'Classroom' },
      { code: 'CS-SDD', shortCode: 'SDD', title: 'System Design & DevOps', teacher: 'Mr. Gaurav Raj', enrollmentCount: 55, preferredType: 'Classroom' },
      { code: 'EL-PCC', shortCode: 'PCC', title: 'Principles of Cloud Computing', teacher: 'Dr. Satveer Singh', enrollmentCount: 56, preferredType: 'Classroom' },
      { code: 'AI-HC', shortCode: 'AIHC', title: 'AI in Health Care Systems', teacher: 'Dr. Sonali Vyas', enrollmentCount: 44, preferredType: 'Classroom' }
    ]
  }
];

export function autoAllocateElectiveRoom(enrollmentCount, venues = [], occupiedVenueIds = new Set()) {
  const nonLabVenues = venues.filter(
    (v) => !v.type.toLowerCase().includes('lab') && v.id !== 'BYOD' && !occupiedVenueIds.has(v.id)
  );
  const qualifying = nonLabVenues
    .filter((v) => v.capacity >= enrollmentCount)
    .sort((a, b) => a.capacity - b.capacity);

  if (qualifying.length > 0) return qualifying[0].id;
  const fallback = nonLabVenues.sort((a, b) => b.capacity - a.capacity);
  return fallback[0]?.id || 'IET-AMP';
}

// 2nd (3rd Sem), 3rd (5th Sem) & 4th Year (7th Sem) Curriculum Intake
export const MULTI_YEAR_INTAKE_COURSES = [
  // Year 2 (3rd Sem Official PDF Core)
  { id: 'y2-cs1131-ab', year: 'Year 2', code: 'CS1131', title: 'Data Structure and Algorithms', type: 'theory', teacher: 'Dr. Ashish Jain', sections: ['Y2-Sec A (CSE)', 'Y2-Sec B (CSE)'], hoursPerWeek: 3, group: 'Year 2 (3rd Sem)' },
  { id: 'y2-cs1131-c', year: 'Year 2', code: 'CS1131', title: 'Data Structure and Algorithms', type: 'theory', teacher: 'Dr. Satveer Singh', sections: ['Y2-Sec C (CSDS)'], hoursPerWeek: 3, group: 'Year 2 (3rd Sem)' },
  { id: 'y2-cs1131-de', year: 'Year 2', code: 'CS1131', title: 'Data Structure and Algorithms', type: 'theory', teacher: 'Dr. Anamika Satrawala', sections: ['Y2-Sec D (CSAI)', 'Y2-Sec E (CSAI)'], hoursPerWeek: 3, group: 'Year 2 (3rd Sem)' },
  { id: 'y2-cs1131-f', year: 'Year 2', code: 'CS1131', title: 'Data Structure and Algorithms', type: 'theory', teacher: 'Dr. Sonali Vyas', sections: ['Y2-Sec F (EC)'], hoursPerWeek: 3, group: 'Year 2 (3rd Sem)' },
  { id: 'y2-cs1133-a', year: 'Year 2', code: 'CS1133', title: 'Database Management Systems', type: 'theory', teacher: 'Dr. S Taruna', sections: ['Y2-Sec A (CSE)', 'Y2-Sec B (CSE)'], hoursPerWeek: 3, group: 'Year 2 (3rd Sem)' },
  { id: 'y2-cs1133-c', year: 'Year 2', code: 'CS1133', title: 'Database Management Systems', type: 'theory', teacher: 'Dr. Deepika Prakash', sections: ['Y2-Sec C (CSDS)'], hoursPerWeek: 3, group: 'Year 2 (3rd Sem)' },
  { id: 'y2-cs1133-de', year: 'Year 2', code: 'CS1133', title: 'Database Management Systems', type: 'theory', teacher: 'Ms. Supriya Mishra', sections: ['Y2-Sec D (CSAI)', 'Y2-Sec E (CSAI)'], hoursPerWeek: 3, group: 'Year 2 (3rd Sem)' },
  { id: 'y2-cs1134-ab', year: 'Year 2', code: 'CS1134', title: 'Computer Organization & Architecture', type: 'theory', teacher: 'DR. ROHIT SINGH', sections: ['Y2-Sec A (CSE)', 'Y2-Sec B (CSE)'], hoursPerWeek: 3, group: 'Year 2 (3rd Sem)' },
  { id: 'y2-cs1134-c', year: 'Year 2', code: 'CS1134', title: 'Computer Organization & Architecture', type: 'theory', teacher: 'Dr. Pranab Roy', sections: ['Y2-Sec C (CSDS)'], hoursPerWeek: 3, group: 'Year 2 (3rd Sem)' },
  { id: 'y2-ls1108-all', year: 'Year 2', code: 'LS1108', title: 'Essentials of Business Management', type: 'theory', teacher: 'Dr. Neeti Kasliwal', sections: ['Y2-Sec A (CSE)', 'Y2-Sec B (CSE)', 'Y2-Sec C (CSDS)', 'Y2-Sec D (CSAI)', 'Y2-Sec E (CSAI)', 'Y2-Sec F (EC)'], hoursPerWeek: 3, venue: 'IET-AMP', group: 'Year 2 (3rd Sem)', isJointCohort: true },
  { id: 'y2-ee1126-f', year: 'Year 2', code: 'EE1126', title: 'Electronic Devices', type: 'theory', teacher: 'Dr. Gaurav Mani Khanal', sections: ['Y2-Sec F (EC)'], hoursPerWeek: 3, venue: 'EB1-002', group: 'Year 2 (3rd Sem)' },
  { id: 'y2-ee1110-f', year: 'Year 2', code: 'EE1110', title: 'Digital Systems Design', type: 'theory', teacher: 'Dr. Gaurav Mani Khanal', sections: ['Y2-Sec F (EC)'], hoursPerWeek: 3, venue: 'EB1-002', group: 'Year 2 (3rd Sem)' },
  { id: 'y2-ee1122-f', year: 'Year 2', code: 'EE1122', title: 'Signal and Systems', type: 'theory', teacher: 'Dr. Vijaysekhar Chellaboina', sections: ['Y2-Sec F (EC)'], hoursPerWeek: 3, venue: 'EB1-002', group: 'Year 2 (3rd Sem)' },

  // Year 3 (5th Sem Official PDF Core Courses)
  { id: 'y3-cs1140-a', year: 'Year 3', code: 'CS1140', title: 'Computer Network', type: 'theory', teacher: 'Mr. Devendra Bhavsar', sections: ['Y3-Sec A (CSE)', 'Y3-Sec B (CSE)'], hoursPerWeek: 3, group: 'Year 3 (5th Sem)' },
  { id: 'y3-cs1140-la', year: 'Year 3', code: 'CS1140-L', title: 'Computer Network Lab', type: 'lab', teacher: 'Mr. Devendra Bhavsar', sections: ['Y3-Sec A (CSE)'], hoursPerWeek: 2, venue: 'TB-105', group: 'Year 3 (5th Sem)' },
  { id: 'y3-cs1140-lb', year: 'Year 3', code: 'CS1140-L', title: 'Computer Network Lab', type: 'lab', teacher: 'Dr. Ankush Soni', sections: ['Y3-Sec B (CSE)'], hoursPerWeek: 2, venue: 'TB-105', group: 'Year 3 (5th Sem)' },
  { id: 'y3-cs3102-l', year: 'Year 3', code: 'CS3102', title: 'Full Stack Development', type: 'theory', teacher: 'Mr. Gaurav Raj', sections: ['Y3-Sec A (CSE)', 'Y3-Sec B (CSE)', 'Y3-Sec C (CSAI)', 'Y3-Sec D (CSAI)'], hoursPerWeek: 3, venue: 'TB-114', group: 'Year 3 (5th Sem)', isJointCohort: true },
  { id: 'y3-cs3102-p', year: 'Year 3', code: 'CS3102-L', title: 'Full Stack Development Lab', type: 'lab', teacher: 'Mr. Gaurav Raj', sections: ['Y3-Sec A (CSE)', 'Y3-Sec B (CSE)', 'Y3-Sec C (CSAI)', 'Y3-Sec D (CSAI)'], hoursPerWeek: 2, venue: 'TB-114', group: 'Year 3 (5th Sem)', isJointCohort: true },
  { id: 'y3-ai3101-c', year: 'Year 3', code: 'AI3101', title: 'Deep Learning', type: 'theory', teacher: 'Dr. Akshat Agarwal', sections: ['Y3-Sec C (CSAI)'], hoursPerWeek: 3, group: 'Year 3 (5th Sem)' },
  { id: 'y3-ai3101-d', year: 'Year 3', code: 'AI3101', title: 'Deep Learning', type: 'theory', teacher: 'Mr. Mayank Kundalwal', sections: ['Y3-Sec D (CSAI)'], hoursPerWeek: 3, group: 'Year 3 (5th Sem)' },
  { id: 'y3-ai3102-abd', year: 'Year 3', code: 'AI3102', title: 'Artificial Intelligence', type: 'theory', teacher: 'Dr. Akshat Agarwal', sections: ['Y3-Sec A (CSE)', 'Y3-Sec B (CSE)', 'Y3-Sec D (CSAI)'], hoursPerWeek: 3, venue: 'IET-AMP', group: 'Year 3 (5th Sem)', isJointCohort: true },
  { id: 'y3-ai3102-c', year: 'Year 3', code: 'AI3102', title: 'Artificial Intelligence', type: 'theory', teacher: 'Dr. Devisha Tiwari', sections: ['Y3-Sec C (CSAI)'], hoursPerWeek: 3, group: 'Year 3 (5th Sem)' },
  { id: 'y3-ma3101-ab', year: 'Year 3', code: 'MA3101', title: 'Discrete Mathematics', type: 'theory', teacher: 'Dr. Jaya Gupta', sections: ['Y3-Sec A (CSE)', 'Y3-Sec B (CSE)'], hoursPerWeek: 3, group: 'Year 3 (5th Sem)' },
  { id: 'y3-ma3101-c', year: 'Year 3', code: 'MA3101', title: 'Discrete Mathematics', type: 'theory', teacher: 'DR. SUPRITA TALNIKAR', sections: ['Y3-Sec C (CSAI)'], hoursPerWeek: 3, group: 'Year 3 (5th Sem)' },
  { id: 'y3-ma3101-d', year: 'Year 3', code: 'MA3101', title: 'Discrete Mathematics', type: 'theory', teacher: 'Dr. Richa Sharma', sections: ['Y3-Sec D (CSAI)'], hoursPerWeek: 3, group: 'Year 3 (5th Sem)' },
  { id: 'y3-hs3101-ac', year: 'Year 3', code: 'HS3101', title: 'Understanding & Managing Conflicts', type: 'theory', teacher: 'Mr. Aman Mishra', sections: ['Y3-Sec A (CSE)', 'Y3-Sec C (CSAI)'], hoursPerWeek: 2, group: 'Year 3 (5th Sem)' },
  { id: 'y3-hs3101-bd', year: 'Year 3', code: 'HS3101', title: 'Understanding & Managing Conflicts', type: 'theory', teacher: 'Dr. Vijaylakshmi', sections: ['Y3-Sec B (CSE)', 'Y3-Sec D (CSAI)'], hoursPerWeek: 2, group: 'Year 3 (5th Sem)' },

  // Year 4 (7th Sem Official PDF Core + Labs; parallel electives live in Basket C & Basket D)
  { id: 'y4-cs-llm', year: 'Year 4', code: 'CS-LLM', title: 'Large Language Model', type: 'theory', teacher: 'Dr. Kshitiz', sections: ['Y4-Sec A (CSE)', 'Y4-Sec B (CSAI)'], hoursPerWeek: 4, venue: 'EB2-106', group: 'Year 4 (7th Sem)', isJointCohort: true },
  { id: 'y4-ads-l', year: 'Year 4', code: 'CS-ADS-L', title: 'Advanced Data Structures Lab', type: 'lab', teacher: 'Dr. Pranab Roy', sections: ['Y4-Sec A (CSE)', 'Y4-Sec B (CSAI)'], hoursPerWeek: 2, venue: 'BYOD', group: 'Year 4 (7th Sem)', isJointCohort: true },
  { id: 'y4-se-l', year: 'Year 4', code: 'CS-SE-L', title: 'Security Engineering Lab', type: 'lab', teacher: 'Dr. Devika Kataria', sections: ['Y4-Sec A (CSE)', 'Y4-Sec B (CSAI)'], hoursPerWeek: 2, venue: 'LRC002', group: 'Year 4 (7th Sem)', isJointCohort: true },
  { id: 'y4-sdd-l', year: 'Year 4', code: 'CS-SDD-L', title: 'System Design & DevOps Lab', type: 'lab', teacher: 'Mr. Gaurav Raj', sections: ['Y4-Sec A (CSE)', 'Y4-Sec B (CSAI)', 'Y4-Sec A (EC)'], hoursPerWeek: 2, venue: 'BYOD', group: 'Year 4 (7th Sem)', isJointCohort: true },
  { id: 'y4-dsd-ec', year: 'Year 4', code: 'EE1110', title: 'Digital Systems Design', type: 'theory', teacher: 'Dr. Gaurav Mani Khanal', sections: ['Y4-Sec A (EC)'], hoursPerWeek: 3, venue: 'EB1-002', group: 'Year 4 (7th Sem)' }
];

const Y2_ALL = ['Y2-Sec A (CSE)', 'Y2-Sec B (CSE)', 'Y2-Sec C (CSDS)', 'Y2-Sec D (CSAI)', 'Y2-Sec E (CSAI)', 'Y2-Sec F (EC)'].join(', ');
const Y3_ALL = ['Y3-Sec A (CSE)', 'Y3-Sec B (CSE)', 'Y3-Sec C (CSAI)', 'Y3-Sec D (CSAI)'].join(', ');
const Y3_ABD = ['Y3-Sec A (CSE)', 'Y3-Sec B (CSE)', 'Y3-Sec D (CSAI)'].join(', ');
const Y4_CS = ['Y4-Sec A (CSE)', 'Y4-Sec B (CSAI)'].join(', ');
const Y4_ALL = ['Y4-Sec A (CSE)', 'Y4-Sec B (CSAI)', 'Y4-Sec A (EC)'].join(', ');
const Y4_CSE_EC = ['Y4-Sec A (CSE)', 'Y4-Sec A (EC)'].join(', ');

// ============================================================================
// OFFICIAL MULTI-YEAR TIMETABLES (3RD SEM + 5TH SEM + 7TH SEM)
// ============================================================================
export const MULTI_YEAR_SEED_SLOTS = [
  // ==========================================================================
  // 2ND YEAR (OFFICIAL 3RD SEMESTER TIMETABLE — Pages 1 & 2, Sec A..F)
  // ==========================================================================

  // Shared 3rd Sem Essentials of Business Management (LS1108) in IET Amphitheatre
  { day: 'Monday', time: '11:00', roomId: 'IET-AMP', title: 'Essentials of Business Management (LS1108)', courseCode: 'LS1108', teacher: 'Dr. Neeti Kasliwal', facultyId: 'fac-44', batch: 'Y2-Sec A (CSE), Y2-Sec B (CSE)', type: 'Lecture' },
  { day: 'Monday', time: '12:00', roomId: 'IET-AMP', title: 'Essentials of Business Management (LS1108)', courseCode: 'LS1108', teacher: 'Dr. Neeti Kasliwal', facultyId: 'fac-44', batch: 'Y2-Sec A (CSE), Y2-Sec B (CSE), Y2-Sec C (CSDS)', type: 'Lecture' },
  { day: 'Monday', time: '14:00', roomId: 'IET-AMP', title: 'Essentials of Business Management (LS1108)', courseCode: 'LS1108', teacher: 'Dr. Neeti Kasliwal', facultyId: 'fac-44', batch: 'Y2-Sec C (CSDS), Y2-Sec D (CSAI)', type: 'Lecture' },
  { day: 'Tuesday', time: '09:00', roomId: 'IET-AMP', title: 'Essentials of Business Management (LS1108)', courseCode: 'LS1108', teacher: 'Dr. Neeti Kasliwal', facultyId: 'fac-44', batch: 'Y2-Sec E (CSAI), Y2-Sec F (EC)', type: 'Lecture' },
  { day: 'Tuesday', time: '10:00', roomId: 'IET-AMP', title: 'Essentials of Business Management (LS1108)', courseCode: 'LS1108', teacher: 'Dr. Neeti Kasliwal', facultyId: 'fac-44', batch: 'Y2-Sec E (CSAI), Y2-Sec F (EC)', type: 'Lecture' },
  { day: 'Tuesday', time: '11:00', roomId: 'IET-AMP', title: 'Essentials of Business Management (LS1108)', courseCode: 'LS1108', teacher: 'Dr. Neeti Kasliwal', facultyId: 'fac-44', batch: 'Y2-Sec D (CSAI)', type: 'Lecture' },
  { day: 'Tuesday', time: '12:00', roomId: 'IET-AMP', title: 'Essentials of Business Management (LS1108)', courseCode: 'LS1108', teacher: 'Dr. Neeti Kasliwal', facultyId: 'fac-44', batch: 'Y2-Sec C (CSDS)', type: 'Lecture' },
  { day: 'Thursday', time: '09:00', roomId: 'IET-AMP', title: 'Essentials of Business Management (LS1108)', courseCode: 'LS1108', teacher: 'Dr. Neeti Kasliwal', facultyId: 'fac-44', batch: 'Y2-Sec E (CSAI), Y2-Sec F (EC)', type: 'Lecture' },
  { day: 'Thursday', time: '10:00', roomId: 'IET-AMP', title: 'Essentials of Business Management (LS1108)', courseCode: 'LS1108', teacher: 'Dr. Neeti Kasliwal', facultyId: 'fac-44', batch: 'Y2-Sec A (CSE), Y2-Sec B (CSE)', type: 'Lecture' },
  { day: 'Thursday', time: '12:00', roomId: 'IET-AMP', title: 'Essentials of Business Management (LS1108)', courseCode: 'LS1108', teacher: 'Dr. Neeti Kasliwal', facultyId: 'fac-44', batch: 'Y2-Sec C (CSDS), Y2-Sec D (CSAI)', type: 'Lecture' },

  // Y2-Sec A (CSE) — Home Room EB2-004
  { day: 'Monday', time: '14:00', roomId: 'EB2-004', title: 'Discrete Mathematics (CS1142)', courseCode: 'CS1142', teacher: 'Dr. Manushi Gupta', facultyId: 'fac-12', batch: 'Y2-Sec A (CSE)', type: 'Lecture' },
  { day: 'Monday', time: '15:00', roomId: 'LRC007', title: 'Database Management Systems Lab (CS1133-L)', courseCode: 'CS1133-L', teacher: 'Dr. S Taruna', facultyId: 'fac-45', batch: 'Y2-Sec A (CSE)', subSection: 'A1', type: 'Lab' },
  { day: 'Monday', time: '16:00', roomId: 'LRC007', title: 'Database Management Systems Lab (CS1133-L)', courseCode: 'CS1133-L', teacher: 'Dr. S Taruna', facultyId: 'fac-45', batch: 'Y2-Sec A (CSE)', subSection: 'A1', type: 'Lab' },
  { day: 'Monday', time: '15:00', roomId: 'EB2-004', title: 'Discrete Mathematics Tutorial (CS1142-T)', courseCode: 'CS1142-T', teacher: 'Dr. Manushi Gupta', facultyId: 'fac-12', batch: 'Y2-Sec A (CSE)', subSection: 'A2', type: 'Tutorial' },
  { day: 'Tuesday', time: '09:00', roomId: 'EB2-004', title: 'Perspectives on Contemporary Issues (CC1103)', courseCode: 'CC1103', teacher: 'Mr. Afreen Gani Faridi', facultyId: 'fac-48', batch: 'Y2-Sec A (CSE)', type: 'Lecture' },
  { day: 'Tuesday', time: '10:00', roomId: 'EB2-004', title: 'Database Management Systems (CS1133)', courseCode: 'CS1133', teacher: 'Dr. S Taruna', facultyId: 'fac-45', batch: 'Y2-Sec A (CSE)', type: 'Lecture' },
  { day: 'Tuesday', time: '11:00', roomId: 'TB-106', title: 'Data Structure & Algorithms Lab (CS1131-L)', courseCode: 'CS1131-L', teacher: 'Dr. Ashish Jain', facultyId: 'fac-35', batch: 'Y2-Sec A (CSE)', type: 'Lab' },
  { day: 'Tuesday', time: '12:00', roomId: 'TB-106', title: 'Data Structure & Algorithms Lab (CS1131-L)', courseCode: 'CS1131-L', teacher: 'Dr. Ashish Jain', facultyId: 'fac-35', batch: 'Y2-Sec A (CSE)', type: 'Lab' },
  { day: 'Tuesday', time: '14:00', roomId: 'EB2-004', title: 'Computer Organization & Architecture (CS1134)', courseCode: 'CS1134', teacher: 'DR. ROHIT SINGH', facultyId: 'fac-46', batch: 'Y2-Sec A (CSE)', type: 'Lecture' },
  { day: 'Tuesday', time: '15:00', roomId: 'EB2-004', title: 'Data Structure and Algorithms (CS1131)', courseCode: 'CS1131', teacher: 'Dr. Ashish Jain', facultyId: 'fac-35', batch: 'Y2-Sec A (CSE)', type: 'Lecture' },
  { day: 'Wednesday', time: '09:00', roomId: 'LRC007', title: 'Database Management Systems Lab (CS1133-L)', courseCode: 'CS1133-L', teacher: 'Dr. S Taruna', facultyId: 'fac-45', batch: 'Y2-Sec A (CSE)', subSection: 'A2', type: 'Lab' },
  { day: 'Wednesday', time: '10:00', roomId: 'LRC007', title: 'Database Management Systems Lab (CS1133-L)', courseCode: 'CS1133-L', teacher: 'Dr. S Taruna', facultyId: 'fac-45', batch: 'Y2-Sec A (CSE)', subSection: 'A2', type: 'Lab' },
  { day: 'Wednesday', time: '10:00', roomId: 'EB2-004', title: 'Discrete Mathematics Tutorial (CS1142-T)', courseCode: 'CS1142-T', teacher: 'Dr. Sushant Pokhriyal', facultyId: 'fac-20', batch: 'Y2-Sec A (CSE)', subSection: 'A1', type: 'Tutorial' },
  { day: 'Wednesday', time: '11:00', roomId: 'EB2-004', title: 'Data Structure and Algorithms (CS1131)', courseCode: 'CS1131', teacher: 'Dr. Ashish Jain', facultyId: 'fac-35', batch: 'Y2-Sec A (CSE)', type: 'Lecture' },
  { day: 'Wednesday', time: '12:00', roomId: 'EB2-004', title: 'Discrete Mathematics (CS1142)', courseCode: 'CS1142', teacher: 'Dr. Manushi Gupta', facultyId: 'fac-12', batch: 'Y2-Sec A (CSE)', type: 'Lecture' },
  { day: 'Wednesday', time: '14:00', roomId: 'EB2-004', title: 'Computer Organization & Architecture (CS1134)', courseCode: 'CS1134', teacher: 'DR. ROHIT SINGH', facultyId: 'fac-46', batch: 'Y2-Sec A (CSE)', type: 'Lecture' },
  { day: 'Wednesday', time: '15:00', roomId: 'EB2-004', title: 'Database Management Systems (CS1133)', courseCode: 'CS1133', teacher: 'Dr. S Taruna', facultyId: 'fac-45', batch: 'Y2-Sec A (CSE)', type: 'Lecture' },
  { day: 'Thursday', time: '09:00', roomId: 'EB2-004', title: 'Data Structure and Algorithms (CS1131)', courseCode: 'CS1131', teacher: 'Dr. Ashish Jain', facultyId: 'fac-35', batch: 'Y2-Sec A (CSE)', type: 'Lecture' },
  { day: 'Thursday', time: '11:00', roomId: 'TB-105', title: 'Computer Organization & Architecture Lab (CS1134-L)', courseCode: 'CS1134-L', teacher: 'Dr. Rohit Singh & Dr. Pranab Roy', facultyId: 'fac-46', batch: 'Y2-Sec A (CSE)', type: 'Lab' },
  { day: 'Thursday', time: '12:00', roomId: 'TB-105', title: 'Computer Organization & Architecture Lab (CS1134-L)', courseCode: 'CS1134-L', teacher: 'Dr. Rohit Singh & Dr. Pranab Roy', facultyId: 'fac-46', batch: 'Y2-Sec A (CSE)', type: 'Lab' },
  { day: 'Thursday', time: '14:00', roomId: 'EB2-004', title: 'Perspectives on Contemporary Issues (CC1103)', courseCode: 'CC1103', teacher: 'Mr. Afreen Gani Faridi', facultyId: 'fac-48', batch: 'Y2-Sec A (CSE)', type: 'Lecture' },
  { day: 'Thursday', time: '15:00', roomId: 'EB2-004', title: 'Coding Hours (CP1001)', courseCode: 'CP1001', teacher: 'Coding Mentor / Faculty', facultyId: 'fac-coding-mentor', batch: 'Y2-Sec A (CSE)', type: 'Lab' },
  { day: 'Thursday', time: '16:00', roomId: 'EB2-004', title: 'Coding Hours (CP1001)', courseCode: 'CP1001', teacher: 'Coding Mentor / Faculty', facultyId: 'fac-coding-mentor', batch: 'Y2-Sec A (CSE)', type: 'Lab' },
  { day: 'Friday', time: '09:00', roomId: 'EB2-004', title: 'Computer Organization & Architecture (CS1134)', courseCode: 'CS1134', teacher: 'DR. ROHIT SINGH', facultyId: 'fac-46', batch: 'Y2-Sec A (CSE)', type: 'Lecture' },
  { day: 'Friday', time: '10:00', roomId: 'EB2-004', title: 'Discrete Mathematics (CS1142)', courseCode: 'CS1142', teacher: 'Dr. Manushi Gupta', facultyId: 'fac-12', batch: 'Y2-Sec A (CSE)', type: 'Lecture' },
  { day: 'Friday', time: '11:00', roomId: 'EB2-004', title: 'Database Management Systems (CS1133)', courseCode: 'CS1133', teacher: 'Dr. S Taruna', facultyId: 'fac-45', batch: 'Y2-Sec A (CSE)', type: 'Lecture' },
  { day: 'Friday', time: '12:00', roomId: 'EB2-004', title: 'Perspectives on Contemporary Issues (CC1103)', courseCode: 'CC1103', teacher: 'Mr. Afreen Gani Faridi', facultyId: 'fac-48', batch: 'Y2-Sec A (CSE)', type: 'Lecture' },

  // Y2-Sec B (CSE) — Home Room EB2-206
  { day: 'Monday', time: '09:00', roomId: 'LRC007', title: 'Database Management Systems Lab (CS1133-L)', courseCode: 'CS1133-L', teacher: 'DR. ROHIT SINGH', facultyId: 'fac-46', batch: 'Y2-Sec B (CSE)', subSection: 'B1', type: 'Lab' },
  { day: 'Monday', time: '10:00', roomId: 'LRC007', title: 'Database Management Systems Lab (CS1133-L)', courseCode: 'CS1133-L', teacher: 'DR. ROHIT SINGH', facultyId: 'fac-46', batch: 'Y2-Sec B (CSE)', subSection: 'B1', type: 'Lab' },
  { day: 'Monday', time: '10:00', roomId: 'EB2-206', title: 'Discrete Mathematics Tutorial (CS1142-T)', courseCode: 'CS1142-T', teacher: 'Dr. Sushant Pokhriyal', facultyId: 'fac-20', batch: 'Y2-Sec B (CSE)', subSection: 'B2', type: 'Tutorial' },
  { day: 'Monday', time: '14:00', roomId: 'EB2-206', title: 'Data Structure and Algorithms (CS1131)', courseCode: 'CS1131', teacher: 'Dr. Ashish Jain', facultyId: 'fac-35', batch: 'Y2-Sec B (CSE)', type: 'Lecture' },
  { day: 'Tuesday', time: '09:00', roomId: 'TB-105', title: 'Computer Organization & Architecture Lab (CS1134-L)', courseCode: 'CS1134-L', teacher: 'Dr. Rohit Singh & Mr. Ashutosh Kumar', facultyId: 'fac-46', batch: 'Y2-Sec B (CSE)', type: 'Lab' },
  { day: 'Tuesday', time: '10:00', roomId: 'TB-105', title: 'Computer Organization & Architecture Lab (CS1134-L)', courseCode: 'CS1134-L', teacher: 'Dr. Rohit Singh & Mr. Ashutosh Kumar', facultyId: 'fac-46', batch: 'Y2-Sec B (CSE)', type: 'Lab' },
  { day: 'Tuesday', time: '11:00', roomId: 'EB2-206', title: 'Discrete Mathematics (CS1142)', courseCode: 'CS1142', teacher: 'Dr. Manushi Gupta', facultyId: 'fac-12', batch: 'Y2-Sec B (CSE)', type: 'Lecture' },
  { day: 'Tuesday', time: '12:00', roomId: 'EB2-206', title: 'Computer Organization & Architecture (CS1134)', courseCode: 'CS1134', teacher: 'DR. ROHIT SINGH', facultyId: 'fac-46', batch: 'Y2-Sec B (CSE)', type: 'Lecture' },
  { day: 'Tuesday', time: '14:00', roomId: 'EB2-206', title: 'Data Structure and Algorithms (CS1131)', courseCode: 'CS1131', teacher: 'Dr. Ashish Jain', facultyId: 'fac-35', batch: 'Y2-Sec B (CSE)', type: 'Lecture' },
  { day: 'Tuesday', time: '15:00', roomId: 'EB2-206', title: 'Database Management Systems (CS1133)', courseCode: 'CS1133', teacher: 'Dr. S Taruna', facultyId: 'fac-45', batch: 'Y2-Sec B (CSE)', type: 'Lecture' },
  { day: 'Tuesday', time: '16:00', roomId: 'EB2-206', title: 'Perspectives on Contemporary Issues (CC1103)', courseCode: 'CC1103', teacher: 'Ms. Shiva Singh', facultyId: 'fac-49', batch: 'Y2-Sec B (CSE)', type: 'Lecture' },
  { day: 'Wednesday', time: '10:00', roomId: 'EB2-206', title: 'Computer Organization & Architecture (CS1134)', courseCode: 'CS1134', teacher: 'DR. ROHIT SINGH', facultyId: 'fac-46', batch: 'Y2-Sec B (CSE)', type: 'Lecture' },
  { day: 'Wednesday', time: '11:00', roomId: 'EB2-206', title: 'Database Management Systems (CS1133)', courseCode: 'CS1133', teacher: 'Dr. S Taruna', facultyId: 'fac-45', batch: 'Y2-Sec B (CSE)', type: 'Lecture' },
  { day: 'Wednesday', time: '14:00', roomId: 'EB2-206', title: 'Data Structure and Algorithms (CS1131)', courseCode: 'CS1131', teacher: 'Dr. Ashish Jain', facultyId: 'fac-35', batch: 'Y2-Sec B (CSE)', type: 'Lecture' },
  { day: 'Wednesday', time: '15:00', roomId: 'LRC007', title: 'Database Management Systems Lab (CS1133-L)', courseCode: 'CS1133-L', teacher: 'DR. ROHIT SINGH', facultyId: 'fac-46', batch: 'Y2-Sec B (CSE)', subSection: 'B2', type: 'Lab' },
  { day: 'Wednesday', time: '16:00', roomId: 'LRC007', title: 'Database Management Systems Lab (CS1133-L)', courseCode: 'CS1133-L', teacher: 'DR. ROHIT SINGH', facultyId: 'fac-46', batch: 'Y2-Sec B (CSE)', subSection: 'B2', type: 'Lab' },
  { day: 'Wednesday', time: '15:00', roomId: 'EB2-206', title: 'Discrete Mathematics Tutorial (CS1142-T)', courseCode: 'CS1142-T', teacher: 'Dr. Manushi Gupta', facultyId: 'fac-12', batch: 'Y2-Sec B (CSE)', subSection: 'B1', type: 'Tutorial' },
  { day: 'Thursday', time: '09:00', roomId: 'EB2-206', title: 'Discrete Mathematics (CS1142)', courseCode: 'CS1142', teacher: 'Dr. Manushi Gupta', facultyId: 'fac-12', batch: 'Y2-Sec B (CSE)', type: 'Lecture' },
  { day: 'Thursday', time: '11:00', roomId: 'TB-106', title: 'Data Structure & Algorithms Lab (CS1131-L)', courseCode: 'CS1131-L', teacher: 'Dr. Ashish Jain', facultyId: 'fac-35', batch: 'Y2-Sec B (CSE)', type: 'Lab' },
  { day: 'Thursday', time: '12:00', roomId: 'TB-106', title: 'Data Structure & Algorithms Lab (CS1131-L)', courseCode: 'CS1131-L', teacher: 'Dr. Ashish Jain', facultyId: 'fac-35', batch: 'Y2-Sec B (CSE)', type: 'Lab' },
  { day: 'Thursday', time: '14:00', roomId: 'EB2-206', title: 'Perspectives on Contemporary Issues (CC1103)', courseCode: 'CC1103', teacher: 'Ms. Shiva Singh', facultyId: 'fac-49', batch: 'Y2-Sec B (CSE)', type: 'Lecture' },
  { day: 'Thursday', time: '15:00', roomId: 'EB2-206', title: 'Coding Hours (CP1001)', courseCode: 'CP1001', teacher: 'Coding Mentor / Faculty', facultyId: 'fac-coding-mentor', batch: 'Y2-Sec B (CSE)', type: 'Lab' },
  { day: 'Thursday', time: '16:00', roomId: 'EB2-206', title: 'Coding Hours (CP1001)', courseCode: 'CP1001', teacher: 'Coding Mentor / Faculty', facultyId: 'fac-coding-mentor', batch: 'Y2-Sec B (CSE)', type: 'Lab' },
  { day: 'Friday', time: '11:00', roomId: 'EB2-206', title: 'Computer Organization & Architecture (CS1134)', courseCode: 'CS1134', teacher: 'DR. ROHIT SINGH', facultyId: 'fac-46', batch: 'Y2-Sec B (CSE)', type: 'Lecture' },
  { day: 'Friday', time: '12:00', roomId: 'EB2-206', title: 'Discrete Mathematics (CS1142)', courseCode: 'CS1142', teacher: 'Dr. Manushi Gupta', facultyId: 'fac-12', batch: 'Y2-Sec B (CSE)', type: 'Lecture' },
  { day: 'Friday', time: '15:00', roomId: 'EB2-206', title: 'Database Management Systems (CS1133)', courseCode: 'CS1133', teacher: 'Dr. S Taruna', facultyId: 'fac-45', batch: 'Y2-Sec B (CSE)', type: 'Lecture' },
  { day: 'Friday', time: '16:00', roomId: 'EB2-206', title: 'Perspectives on Contemporary Issues (CC1103)', courseCode: 'CC1103', teacher: 'Ms. Shiva Singh', facultyId: 'fac-49', batch: 'Y2-Sec B (CSE)', type: 'Lecture' },

  // Y2-Sec C (CSDS) — Home Room TB-104
  { day: 'Monday', time: '09:00', roomId: 'TB-104', title: 'Discrete Mathematics (CS1142)', courseCode: 'CS1142', teacher: 'Dr. Umesh Gupta', facultyId: 'fac-50', batch: 'Y2-Sec C (CSDS)', type: 'Lecture' },
  { day: 'Monday', time: '10:00', roomId: 'TB-104', title: 'Data Structure and Algorithms (CS1131)', courseCode: 'CS1131', teacher: 'Dr. Satveer Singh', facultyId: 'fac-42', batch: 'Y2-Sec C (CSDS)', type: 'Lecture' },
  { day: 'Monday', time: '11:00', roomId: 'TB-104', title: 'Database Management Systems (CS1133)', courseCode: 'CS1133', teacher: 'Dr. Deepika Prakash', facultyId: 'fac-41', batch: 'Y2-Sec C (CSDS)', type: 'Lecture' },
  { day: 'Monday', time: '15:00', roomId: 'TB-104', title: 'Computer Organization & Architecture (CS1134)', courseCode: 'CS1134', teacher: 'Dr. Pranab Roy', facultyId: 'fac-47', batch: 'Y2-Sec C (CSDS)', type: 'Lecture' },
  { day: 'Monday', time: '16:00', roomId: 'TB-104', title: 'Perspectives on Contemporary Issues (CC1103)', courseCode: 'CC1103', teacher: 'Mr. Afreen Gani Faridi', facultyId: 'fac-48', batch: 'Y2-Sec C (CSDS)', type: 'Lecture' },
  { day: 'Tuesday', time: '09:00', roomId: 'LRC007', title: 'Database Management Systems Lab (CS1133-L)', courseCode: 'CS1133-L', teacher: 'Dr. Deepika Prakash', facultyId: 'fac-41', batch: 'Y2-Sec C (CSDS)', subSection: 'C1', type: 'Lab' },
  { day: 'Tuesday', time: '10:00', roomId: 'LRC007', title: 'Database Management Systems Lab (CS1133-L)', courseCode: 'CS1133-L', teacher: 'Dr. Deepika Prakash', facultyId: 'fac-41', batch: 'Y2-Sec C (CSDS)', subSection: 'C1', type: 'Lab' },
  { day: 'Tuesday', time: '09:00', roomId: 'TB-104', title: 'Discrete Mathematics Tutorial (CS1142-T)', courseCode: 'CS1142-T', teacher: 'Dr. Anshu Yadav', facultyId: 'fac-18', batch: 'Y2-Sec C (CSDS)', subSection: 'C2', type: 'Tutorial' },
  { day: 'Tuesday', time: '11:00', roomId: 'TB-104', title: 'Discrete Mathematics (CS1142)', courseCode: 'CS1142', teacher: 'Dr. Umesh Gupta', facultyId: 'fac-50', batch: 'Y2-Sec C (CSDS)', type: 'Lecture' },
  { day: 'Wednesday', time: '10:00', roomId: 'TB-104', title: 'Computer Organization & Architecture (CS1134)', courseCode: 'CS1134', teacher: 'Dr. Pranab Roy', facultyId: 'fac-47', batch: 'Y2-Sec C (CSDS)', type: 'Lecture' },
  { day: 'Wednesday', time: '11:00', roomId: 'TB-104', title: 'Database Management Systems (CS1133)', courseCode: 'CS1133', teacher: 'Dr. Deepika Prakash', facultyId: 'fac-41', batch: 'Y2-Sec C (CSDS)', type: 'Lecture' },
  { day: 'Wednesday', time: '12:00', roomId: 'TB-104', title: 'Perspectives on Contemporary Issues (CC1103)', courseCode: 'CC1103', teacher: 'Mr. Afreen Gani Faridi', facultyId: 'fac-48', batch: 'Y2-Sec C (CSDS)', type: 'Lecture' },
  { day: 'Wednesday', time: '14:00', roomId: 'TB-104', title: 'Data Structure and Algorithms (CS1131)', courseCode: 'CS1131', teacher: 'Dr. Satveer Singh', facultyId: 'fac-42', batch: 'Y2-Sec C (CSDS)', type: 'Lecture' },
  { day: 'Thursday', time: '09:00', roomId: 'TB-105', title: 'Data Structure & Algorithms Lab (CS1131-L)', courseCode: 'CS1131-L', teacher: 'Dr. Satveer Singh', facultyId: 'fac-42', batch: 'Y2-Sec C (CSDS)', type: 'Lab' },
  { day: 'Thursday', time: '10:00', roomId: 'TB-105', title: 'Data Structure & Algorithms Lab (CS1131-L)', courseCode: 'CS1131-L', teacher: 'Dr. Satveer Singh', facultyId: 'fac-42', batch: 'Y2-Sec C (CSDS)', type: 'Lab' },
  { day: 'Thursday', time: '11:00', roomId: 'TB-104', title: 'Database Management Systems (CS1133)', courseCode: 'CS1133', teacher: 'Dr. Deepika Prakash', facultyId: 'fac-41', batch: 'Y2-Sec C (CSDS)', type: 'Lecture' },
  { day: 'Thursday', time: '14:00', roomId: 'TB-104', title: 'Discrete Mathematics (CS1142)', courseCode: 'CS1142', teacher: 'Dr. Umesh Gupta', facultyId: 'fac-50', batch: 'Y2-Sec C (CSDS)', type: 'Lecture' },
  { day: 'Thursday', time: '15:00', roomId: 'TB-104', title: 'Coding Hours (CP1001)', courseCode: 'CP1001', teacher: 'Coding Mentor / Faculty', facultyId: 'fac-coding-mentor', batch: 'Y2-Sec C (CSDS)', type: 'Lab' },
  { day: 'Thursday', time: '16:00', roomId: 'TB-104', title: 'Coding Hours (CP1001)', courseCode: 'CP1001', teacher: 'Coding Mentor / Faculty', facultyId: 'fac-coding-mentor', batch: 'Y2-Sec C (CSDS)', type: 'Lab' },
  { day: 'Friday', time: '09:00', roomId: 'LRC007', title: 'Database Management Systems Lab (CS1133-L)', courseCode: 'CS1133-L', teacher: 'Dr. Deepika Prakash', facultyId: 'fac-41', batch: 'Y2-Sec C (CSDS)', subSection: 'C2', type: 'Lab' },
  { day: 'Friday', time: '10:00', roomId: 'LRC007', title: 'Database Management Systems Lab (CS1133-L)', courseCode: 'CS1133-L', teacher: 'Dr. Deepika Prakash', facultyId: 'fac-41', batch: 'Y2-Sec C (CSDS)', subSection: 'C2', type: 'Lab' },
  { day: 'Friday', time: '09:00', roomId: 'TB-104', title: 'Discrete Mathematics Tutorial (CS1142-T)', courseCode: 'CS1142-T', teacher: 'DR. SUPRITA TALNIKAR', facultyId: 'fac-23', batch: 'Y2-Sec C (CSDS)', subSection: 'C1', type: 'Tutorial' },
  { day: 'Friday', time: '11:00', roomId: 'TB-104', title: 'Perspectives on Contemporary Issues (CC1103)', courseCode: 'CC1103', teacher: 'Mr. Afreen Gani Faridi', facultyId: 'fac-48', batch: 'Y2-Sec C (CSDS)', type: 'Lecture' },
  { day: 'Friday', time: '12:00', roomId: 'TB-104', title: 'Computer Organization & Architecture (CS1134)', courseCode: 'CS1134', teacher: 'Dr. Pranab Roy', facultyId: 'fac-47', batch: 'Y2-Sec C (CSDS)', type: 'Lecture' },
  { day: 'Friday', time: '14:00', roomId: 'TB-104', title: 'Data Structure and Algorithms (CS1131)', courseCode: 'CS1131', teacher: 'Dr. Satveer Singh', facultyId: 'fac-42', batch: 'Y2-Sec C (CSDS)', type: 'Lecture' },
  { day: 'Friday', time: '15:00', roomId: 'TB-105', title: 'Computer Organization & Architecture Lab (CS1134-L)', courseCode: 'CS1134-L', teacher: 'Dr. Pranab Roy & Mr. Ashutosh Kumar', facultyId: 'fac-47', batch: 'Y2-Sec C (CSDS)', type: 'Lab' },
  { day: 'Friday', time: '16:00', roomId: 'TB-105', title: 'Computer Organization & Architecture Lab (CS1134-L)', courseCode: 'CS1134-L', teacher: 'Dr. Pranab Roy & Mr. Ashutosh Kumar', facultyId: 'fac-47', batch: 'Y2-Sec C (CSDS)', type: 'Lab' },

  // Y2-Sec D (CSAI) — Home Room TB-107
  { day: 'Monday', time: '09:00', roomId: 'TB-107', title: 'Perspectives on Contemporary Issues (CC1103)', courseCode: 'CC1103', teacher: 'Mr. Afreen Gani Faridi', facultyId: 'fac-48', batch: 'Y2-Sec D (CSAI)', type: 'Lecture' },
  { day: 'Monday', time: '10:00', roomId: 'TB-107', title: 'Database Management Systems (CS1133)', courseCode: 'CS1133', teacher: 'Ms. Supriya Mishra', facultyId: 'fac-51', batch: 'Y2-Sec D (CSAI)', type: 'Lecture' },
  { day: 'Monday', time: '11:00', roomId: 'LRC007', title: 'Database Management Systems Lab (CS1133-L)', courseCode: 'CS1133-L', teacher: 'Ms. Supriya Mishra', facultyId: 'fac-51', batch: 'Y2-Sec D (CSAI)', subSection: 'D1', type: 'Lab' },
  { day: 'Monday', time: '12:00', roomId: 'LRC007', title: 'Database Management Systems Lab (CS1133-L)', courseCode: 'CS1133-L', teacher: 'Ms. Supriya Mishra', facultyId: 'fac-51', batch: 'Y2-Sec D (CSAI)', subSection: 'D1', type: 'Lab' },
  { day: 'Monday', time: '12:00', roomId: 'TB-107', title: 'Discrete Mathematics Tutorial (CS1142-T)', courseCode: 'CS1142-T', teacher: 'Dr. Sushant Pokhriyal', facultyId: 'fac-20', batch: 'Y2-Sec D (CSAI)', subSection: 'D2', type: 'Tutorial' },
  { day: 'Monday', time: '15:00', roomId: 'TB-107', title: 'Data Structure and Algorithms (CS1131)', courseCode: 'CS1131', teacher: 'Dr. Anamika Satrawala', facultyId: 'fac-52', batch: 'Y2-Sec D (CSAI)', type: 'Lecture' },
  { day: 'Tuesday', time: '11:00', roomId: 'TB-107', title: 'Discrete Mathematics (CS1142)', courseCode: 'CS1142', teacher: 'Dr. Sushant Pokhriyal', facultyId: 'fac-20', batch: 'Y2-Sec D (CSAI)', type: 'Lecture' },
  { day: 'Tuesday', time: '14:00', roomId: 'TB-107', title: 'Perspectives on Contemporary Issues (CC1103)', courseCode: 'CC1103', teacher: 'Mr. Afreen Gani Faridi', facultyId: 'fac-48', batch: 'Y2-Sec D (CSAI)', type: 'Lecture' },
  { day: 'Tuesday', time: '15:00', roomId: 'TB-105', title: 'Computer Organization & Architecture Lab (CS1134-L)', courseCode: 'CS1134-L', teacher: 'Mr. Divyanshu Jain & Mr. Ashutosh Kumar', facultyId: 'fac-9', batch: 'Y2-Sec D (CSAI)', type: 'Lab' },
  { day: 'Tuesday', time: '16:00', roomId: 'TB-105', title: 'Computer Organization & Architecture Lab (CS1134-L)', courseCode: 'CS1134-L', teacher: 'Mr. Divyanshu Jain & Mr. Ashutosh Kumar', facultyId: 'fac-9', batch: 'Y2-Sec D (CSAI)', type: 'Lab' },
  { day: 'Wednesday', time: '11:00', roomId: 'TB-106', title: 'Data Structure & Algorithms Lab (CS1131-L)', courseCode: 'CS1131-L', teacher: 'Dr. Anamika Satrawala', facultyId: 'fac-52', batch: 'Y2-Sec D (CSAI)', type: 'Lab' },
  { day: 'Wednesday', time: '12:00', roomId: 'TB-106', title: 'Data Structure & Algorithms Lab (CS1131-L)', courseCode: 'CS1131-L', teacher: 'Dr. Anamika Satrawala', facultyId: 'fac-52', batch: 'Y2-Sec D (CSAI)', type: 'Lab' },
  { day: 'Wednesday', time: '14:00', roomId: 'TB-107', title: 'Computer Organization & Architecture (CS1134)', courseCode: 'CS1134', teacher: 'Mr. Divanshu Jain', facultyId: 'fac-9', batch: 'Y2-Sec D (CSAI)', type: 'Lecture' },
  { day: 'Wednesday', time: '15:00', roomId: 'TB-107', title: 'Data Structure and Algorithms (CS1131)', courseCode: 'CS1131', teacher: 'Dr. Anamika Satrawala', facultyId: 'fac-52', batch: 'Y2-Sec D (CSAI)', type: 'Lecture' },
  { day: 'Wednesday', time: '16:00', roomId: 'TB-107', title: 'Database Management Systems (CS1133)', courseCode: 'CS1133', teacher: 'Ms. Supriya Mishra', facultyId: 'fac-51', batch: 'Y2-Sec D (CSAI)', type: 'Lecture' },
  { day: 'Thursday', time: '11:00', roomId: 'TB-107', title: 'Computer Organization & Architecture (CS1134)', courseCode: 'CS1134', teacher: 'Mr. Divanshu Jain', facultyId: 'fac-9', batch: 'Y2-Sec D (CSAI)', type: 'Lecture' },
  { day: 'Thursday', time: '14:00', roomId: 'TB-107', title: 'Discrete Mathematics (CS1142)', courseCode: 'CS1142', teacher: 'Dr. Sushant Pokhriyal', facultyId: 'fac-20', batch: 'Y2-Sec D (CSAI)', type: 'Lecture' },
  { day: 'Thursday', time: '15:00', roomId: 'TB-107', title: 'Coding Hours (CP1001)', courseCode: 'CP1001', teacher: 'Coding Mentor / Faculty', facultyId: 'fac-coding-mentor', batch: 'Y2-Sec D (CSAI)', type: 'Lab' },
  { day: 'Thursday', time: '16:00', roomId: 'TB-107', title: 'Coding Hours (CP1001)', courseCode: 'CP1001', teacher: 'Coding Mentor / Faculty', facultyId: 'fac-coding-mentor', batch: 'Y2-Sec D (CSAI)', type: 'Lab' },
  { day: 'Friday', time: '09:00', roomId: 'TB-107', title: 'Discrete Mathematics (CS1142)', courseCode: 'CS1142', teacher: 'Dr. Sushant Pokhriyal', facultyId: 'fac-20', batch: 'Y2-Sec D (CSAI)', type: 'Lecture' },
  { day: 'Friday', time: '10:00', roomId: 'TB-107', title: 'Computer Organization & Architecture (CS1134)', courseCode: 'CS1134', teacher: 'Mr. Divanshu Jain', facultyId: 'fac-9', batch: 'Y2-Sec D (CSAI)', type: 'Lecture' },
  { day: 'Friday', time: '11:00', roomId: 'LRC002', title: 'Database Management Systems Lab (CS1133-L)', courseCode: 'CS1133-L', teacher: 'Ms. Supriya Mishra', facultyId: 'fac-51', batch: 'Y2-Sec D (CSAI)', subSection: 'D2', type: 'Lab' },
  { day: 'Friday', time: '12:00', roomId: 'LRC002', title: 'Database Management Systems Lab (CS1133-L)', courseCode: 'CS1133-L', teacher: 'Ms. Supriya Mishra', facultyId: 'fac-51', batch: 'Y2-Sec D (CSAI)', subSection: 'D2', type: 'Lab' },
  { day: 'Friday', time: '12:00', roomId: 'TB-107', title: 'Discrete Mathematics Tutorial (CS1142-T)', courseCode: 'CS1142-T', teacher: 'Dr. Sushant Pokhriyal', facultyId: 'fac-20', batch: 'Y2-Sec D (CSAI)', subSection: 'D1', type: 'Tutorial' },
  { day: 'Friday', time: '14:00', roomId: 'TB-107', title: 'Perspectives on Contemporary Issues (CC1103)', courseCode: 'CC1103', teacher: 'Mr. Afreen Gani Faridi', facultyId: 'fac-48', batch: 'Y2-Sec D (CSAI)', type: 'Lecture' },
  { day: 'Friday', time: '15:00', roomId: 'TB-107', title: 'Database Management Systems (CS1133)', courseCode: 'CS1133', teacher: 'Ms. Supriya Mishra', facultyId: 'fac-51', batch: 'Y2-Sec D (CSAI)', type: 'Lecture' },
  { day: 'Friday', time: '16:00', roomId: 'TB-107', title: 'Data Structure and Algorithms (CS1131)', courseCode: 'CS1131', teacher: 'Dr. Anamika Satrawala', facultyId: 'fac-52', batch: 'Y2-Sec D (CSAI)', type: 'Lecture' },

  // Y2-Sec E (CSAI) — Home Room TB-109
  { day: 'Monday', time: '10:00', roomId: 'TB-109', title: 'Data Structure and Algorithms (CS1131)', courseCode: 'CS1131', teacher: 'Dr. Anamika Satrawala', facultyId: 'fac-52', batch: 'Y2-Sec E (CSAI)', type: 'Lecture' },
  { day: 'Monday', time: '12:00', roomId: 'TB-109', title: 'Perspectives on Contemporary Issues (CC1103)', courseCode: 'CC1103', teacher: 'Mr. Afreen Gani Faridi', facultyId: 'fac-48', batch: 'Y2-Sec E (CSAI)', type: 'Lecture' },
  { day: 'Monday', time: '14:00', roomId: 'TB-109', title: 'Computer Organization & Architecture (CS1134)', courseCode: 'CS1134', teacher: 'Dr. Rajnish Kumar', facultyId: 'fac-10', batch: 'Y2-Sec E (CSAI)', type: 'Lecture' },
  { day: 'Monday', time: '15:00', roomId: 'TB-105', title: 'Computer Organization & Architecture Lab (CS1134-L)', courseCode: 'CS1134-L', teacher: 'Dr. Rajnish Kumar & Mr. Ashutosh Kumar', facultyId: 'fac-10', batch: 'Y2-Sec E (CSAI)', type: 'Lab' },
  { day: 'Monday', time: '16:00', roomId: 'TB-105', title: 'Computer Organization & Architecture Lab (CS1134-L)', courseCode: 'CS1134-L', teacher: 'Dr. Rajnish Kumar & Mr. Ashutosh Kumar', facultyId: 'fac-10', batch: 'Y2-Sec E (CSAI)', type: 'Lab' },
  { day: 'Tuesday', time: '11:00', roomId: 'LRC007', title: 'Database Management Systems Lab (CS1133-L)', courseCode: 'CS1133-L', teacher: 'Ms. Supriya Mishra', facultyId: 'fac-51', batch: 'Y2-Sec E (CSAI)', subSection: 'E1', type: 'Lab' },
  { day: 'Tuesday', time: '12:00', roomId: 'LRC007', title: 'Database Management Systems Lab (CS1133-L)', courseCode: 'CS1133-L', teacher: 'Ms. Supriya Mishra', facultyId: 'fac-51', batch: 'Y2-Sec E (CSAI)', subSection: 'E1', type: 'Lab' },
  { day: 'Tuesday', time: '12:00', roomId: 'TB-109', title: 'Discrete Mathematics Tutorial (CS1142-T)', courseCode: 'CS1142-T', teacher: 'Dr. Anshu Yadav', facultyId: 'fac-18', batch: 'Y2-Sec E (CSAI)', subSection: 'E2', type: 'Tutorial' },
  { day: 'Tuesday', time: '14:00', roomId: 'TB-109', title: 'Data Structure and Algorithms (CS1131)', courseCode: 'CS1131', teacher: 'Dr. Anamika Satrawala', facultyId: 'fac-52', batch: 'Y2-Sec E (CSAI)', type: 'Lecture' },
  { day: 'Tuesday', time: '15:00', roomId: 'LRC002', title: 'Database Management Systems Lab (CS1133-L)', courseCode: 'CS1133-L', teacher: 'Ms. Supriya Mishra', facultyId: 'fac-51', batch: 'Y2-Sec E (CSAI)', subSection: 'E2', type: 'Lab' },
  { day: 'Tuesday', time: '16:00', roomId: 'LRC002', title: 'Database Management Systems Lab (CS1133-L)', courseCode: 'CS1133-L', teacher: 'Ms. Supriya Mishra', facultyId: 'fac-51', batch: 'Y2-Sec E (CSAI)', subSection: 'E2', type: 'Lab' },
  { day: 'Tuesday', time: '15:00', roomId: 'TB-109', title: 'Discrete Mathematics Tutorial (CS1142-T)', courseCode: 'CS1142-T', teacher: 'Dr. Anshu Yadav', facultyId: 'fac-18', batch: 'Y2-Sec E (CSAI)', subSection: 'E1', type: 'Tutorial' },
  { day: 'Wednesday', time: '10:00', roomId: 'TB-109', title: 'Perspectives on Contemporary Issues (CC1103)', courseCode: 'CC1103', teacher: 'Mr. Afreen Gani Faridi', facultyId: 'fac-48', batch: 'Y2-Sec E (CSAI)', type: 'Lecture' },
  { day: 'Wednesday', time: '11:00', roomId: 'TB-109', title: 'Database Management Systems (CS1133)', courseCode: 'CS1133', teacher: 'Ms. Supriya Mishra', facultyId: 'fac-51', batch: 'Y2-Sec E (CSAI)', type: 'Lecture' },
  { day: 'Wednesday', time: '12:00', roomId: 'TB-109', title: 'Discrete Mathematics (CS1142)', courseCode: 'CS1142', teacher: 'Dr. Anshu Yadav', facultyId: 'fac-18', batch: 'Y2-Sec E (CSAI)', type: 'Lecture' },
  { day: 'Thursday', time: '10:00', roomId: 'TB-109', title: 'Perspectives on Contemporary Issues (CC1103)', courseCode: 'CC1103', teacher: 'Mr. Afreen Gani Faridi', facultyId: 'fac-48', batch: 'Y2-Sec E (CSAI)', type: 'Lecture' },
  { day: 'Thursday', time: '11:00', roomId: 'TB-109', title: 'Computer Organization & Architecture (CS1134)', courseCode: 'CS1134', teacher: 'Dr. Rajnish Kumar', facultyId: 'fac-10', batch: 'Y2-Sec E (CSAI)', type: 'Lecture' },
  { day: 'Thursday', time: '12:00', roomId: 'TB-109', title: 'Database Management Systems (CS1133)', courseCode: 'CS1133', teacher: 'Ms. Supriya Mishra', facultyId: 'fac-51', batch: 'Y2-Sec E (CSAI)', type: 'Lecture' },
  { day: 'Thursday', time: '14:00', roomId: 'TB-109', title: 'Discrete Mathematics (CS1142)', courseCode: 'CS1142', teacher: 'Dr. Anshu Yadav', facultyId: 'fac-18', batch: 'Y2-Sec E (CSAI)', type: 'Lecture' },
  { day: 'Thursday', time: '15:00', roomId: 'TB-109', title: 'Coding Hours (CP1001)', courseCode: 'CP1001', teacher: 'Coding Mentor / Faculty', facultyId: 'fac-coding-mentor', batch: 'Y2-Sec E (CSAI)', type: 'Lab' },
  { day: 'Thursday', time: '16:00', roomId: 'TB-109', title: 'Coding Hours (CP1001)', courseCode: 'CP1001', teacher: 'Coding Mentor / Faculty', facultyId: 'fac-coding-mentor', batch: 'Y2-Sec E (CSAI)', type: 'Lab' },
  { day: 'Friday', time: '09:00', roomId: 'TB-109', title: 'Discrete Mathematics (CS1142)', courseCode: 'CS1142', teacher: 'Dr. Anshu Yadav', facultyId: 'fac-18', batch: 'Y2-Sec E (CSAI)', type: 'Lecture' },
  { day: 'Friday', time: '10:00', roomId: 'TB-109', title: 'Computer Organization & Architecture (CS1134)', courseCode: 'CS1134', teacher: 'Dr. Rajnish Kumar', facultyId: 'fac-10', batch: 'Y2-Sec E (CSAI)', type: 'Lecture' },
  { day: 'Friday', time: '11:00', roomId: 'TB-106', title: 'Data Structure & Algorithms Lab (CS1131-L)', courseCode: 'CS1131-L', teacher: 'Dr. Anamika Satrawala', facultyId: 'fac-52', batch: 'Y2-Sec E (CSAI)', type: 'Lab' },
  { day: 'Friday', time: '12:00', roomId: 'TB-106', title: 'Data Structure & Algorithms Lab (CS1131-L)', courseCode: 'CS1131-L', teacher: 'Dr. Anamika Satrawala', facultyId: 'fac-52', batch: 'Y2-Sec E (CSAI)', type: 'Lab' },
  { day: 'Friday', time: '14:00', roomId: 'TB-109', title: 'Database Management Systems (CS1133)', courseCode: 'CS1133', teacher: 'Ms. Supriya Mishra', facultyId: 'fac-51', batch: 'Y2-Sec E (CSAI)', type: 'Lecture' },
  { day: 'Friday', time: '15:00', roomId: 'TB-109', title: 'Data Structure and Algorithms (CS1131)', courseCode: 'CS1131', teacher: 'Dr. Anamika Satrawala', facultyId: 'fac-52', batch: 'Y2-Sec E (CSAI)', type: 'Lecture' },

  // Y2-Sec F (EC) — Home Room EB1-002
  { day: 'Monday', time: '10:00', roomId: 'EB1-002', title: 'Perspectives on Contemporary Issues (CC1103)', courseCode: 'CC1103', teacher: 'Ms. Shiva Singh', facultyId: 'fac-49', batch: 'Y2-Sec F (EC)', type: 'Lecture' },
  { day: 'Monday', time: '11:00', roomId: 'TB-106', title: 'Data Structure & Algorithms Lab (CS1131-L)', courseCode: 'CS1131-L', teacher: 'Dr. Anamika Satrawala', facultyId: 'fac-52', batch: 'Y2-Sec F (EC)', type: 'Lab' },
  { day: 'Monday', time: '12:00', roomId: 'TB-106', title: 'Data Structure & Algorithms Lab (CS1131-L)', courseCode: 'CS1131-L', teacher: 'Dr. Anamika Satrawala', facultyId: 'fac-52', batch: 'Y2-Sec F (EC)', type: 'Lab' },
  { day: 'Monday', time: '14:00', roomId: 'EB1-002', title: 'Data Structure and Algorithms (CS1131)', courseCode: 'CS1131', teacher: 'Dr. Sonali Vyas', facultyId: 'fac-53', batch: 'Y2-Sec F (EC)', type: 'Lecture' },
  { day: 'Tuesday', time: '11:00', roomId: 'TB-112', title: 'Electronic Devices Lab (EE1126-L)', courseCode: 'EE1126-L', teacher: 'Dr. Gaurav Mani Khanal', facultyId: 'fac-54', batch: 'Y2-Sec F (EC)', type: 'Lab' },
  { day: 'Tuesday', time: '12:00', roomId: 'TB-112', title: 'Electronic Devices Lab (EE1126-L)', courseCode: 'EE1126-L', teacher: 'Dr. Gaurav Mani Khanal', facultyId: 'fac-54', batch: 'Y2-Sec F (EC)', type: 'Lab' },
  { day: 'Tuesday', time: '14:00', roomId: 'EB1-002', title: 'Digital Systems Design (EE1110)', courseCode: 'EE1110', teacher: 'Dr. Gaurav Mani Khanal', facultyId: 'fac-54', batch: 'Y2-Sec F (EC)', type: 'Lecture' },
  { day: 'Tuesday', time: '15:00', roomId: 'EB1-002', title: 'Signal and Systems (EE1122)', courseCode: 'EE1122', teacher: 'Dr. Vijaysekhar Chellaboina & Dr. H. P. Agrawal', facultyId: 'fac-39', batch: 'Y2-Sec F (EC)', type: 'Lecture' },
  { day: 'Wednesday', time: '09:00', roomId: 'EB1-002', title: 'Electronic Devices (EE1126)', courseCode: 'EE1126', teacher: 'Dr. Gaurav Mani Khanal', facultyId: 'fac-54', batch: 'Y2-Sec F (EC)', type: 'Lecture' },
  { day: 'Wednesday', time: '10:00', roomId: 'EB1-002', title: 'Data Structure and Algorithms (CS1131)', courseCode: 'CS1131', teacher: 'Dr. Sonali Vyas', facultyId: 'fac-53', batch: 'Y2-Sec F (EC)', type: 'Lecture' },
  { day: 'Wednesday', time: '11:00', roomId: 'EB1-002', title: 'Digital Systems Design (EE1110)', courseCode: 'EE1110', teacher: 'Dr. Gaurav Mani Khanal', facultyId: 'fac-54', batch: 'Y2-Sec F (EC)', type: 'Lecture' },
  { day: 'Wednesday', time: '14:00', roomId: 'EB1-002', title: 'Signal and Systems (EE1122)', courseCode: 'EE1122', teacher: 'Dr. Vijaysekhar Chellaboina & Dr. H. P. Agrawal', facultyId: 'fac-39', batch: 'Y2-Sec F (EC)', type: 'Lecture' },
  { day: 'Wednesday', time: '15:00', roomId: 'EB1-002', title: 'Perspectives on Contemporary Issues (CC1103)', courseCode: 'CC1103', teacher: 'Ms. Shiva Singh', facultyId: 'fac-49', batch: 'Y2-Sec F (EC)', type: 'Lecture' },
  { day: 'Thursday', time: '10:00', roomId: 'EB1-002', title: 'Signal and Systems (EE1122)', courseCode: 'EE1122', teacher: 'Dr. Vijaysekhar Chellaboina & Dr. H. P. Agrawal', facultyId: 'fac-39', batch: 'Y2-Sec F (EC)', type: 'Lecture' },
  { day: 'Thursday', time: '11:00', roomId: 'EB1-002', title: 'Digital Systems Design (EE1110)', courseCode: 'EE1110', teacher: 'Dr. Gaurav Mani Khanal', facultyId: 'fac-54', batch: 'Y2-Sec F (EC)', type: 'Lecture' },
  { day: 'Thursday', time: '12:00', roomId: 'EB1-002', title: 'Data Structure and Algorithms (CS1131)', courseCode: 'CS1131', teacher: 'Dr. Sonali Vyas', facultyId: 'fac-53', batch: 'Y2-Sec F (EC)', type: 'Lecture' },
  { day: 'Thursday', time: '14:00', roomId: 'EB1-002', title: 'Electronic Devices (EE1126)', courseCode: 'EE1126', teacher: 'Dr. Gaurav Mani Khanal', facultyId: 'fac-54', batch: 'Y2-Sec F (EC)', type: 'Lecture' },
  { day: 'Thursday', time: '15:00', roomId: 'EB1-002', title: 'Coding Hours (CP1001)', courseCode: 'CP1001', teacher: 'Coding Mentor / Faculty', facultyId: 'fac-coding-mentor', batch: 'Y2-Sec F (EC)', type: 'Lab' },
  { day: 'Thursday', time: '16:00', roomId: 'EB1-002', title: 'Coding Hours (CP1001)', courseCode: 'CP1001', teacher: 'Coding Mentor / Faculty', facultyId: 'fac-coding-mentor', batch: 'Y2-Sec F (EC)', type: 'Lab' },
  { day: 'Friday', time: '09:00', roomId: 'TB-102', title: 'Digital Systems Design Lab (EE1110-L)', courseCode: 'EE1110-L', teacher: 'Dr. Gaurav Mani Khanal', facultyId: 'fac-54', batch: 'Y2-Sec F (EC)', type: 'Lab' },
  { day: 'Friday', time: '10:00', roomId: 'TB-102', title: 'Digital Systems Design Lab (EE1110-L)', courseCode: 'EE1110-L', teacher: 'Dr. Gaurav Mani Khanal', facultyId: 'fac-54', batch: 'Y2-Sec F (EC)', type: 'Lab' },
  { day: 'Friday', time: '11:00', roomId: 'EB1-002', title: 'Signal and Systems (EE1122)', courseCode: 'EE1122', teacher: 'Dr. Vijaysekhar Chellaboina & Dr. H. P. Agrawal', facultyId: 'fac-39', batch: 'Y2-Sec F (EC)', type: 'Lecture' },
  { day: 'Friday', time: '12:00', roomId: 'EB1-002', title: 'Electronic Devices (EE1126)', courseCode: 'EE1126', teacher: 'Dr. Gaurav Mani Khanal', facultyId: 'fac-54', batch: 'Y2-Sec F (EC)', type: 'Lecture' },
  { day: 'Friday', time: '14:00', roomId: 'EB1-002', title: 'Perspectives on Contemporary Issues (CC1103)', courseCode: 'CC1103', teacher: 'Ms. Shiva Singh', facultyId: 'fac-49', batch: 'Y2-Sec F (EC)', type: 'Lecture' },

  // ============================================================================
  // OFFICIAL 5TH SEMESTER (3RD YEAR) TIMETABLE — ALL 4 PAGES (Sec A, B, C, D)
  // ============================================================================

  // 1. Full Stack Development (Shared across Sec A, B, C, D in TB-114)
  { day: 'Monday', time: '11:00', roomId: 'TB-114', title: 'Full Stack Development (CS3102)', courseCode: 'CS3102', teacher: 'Mr. Gaurav Raj', facultyId: 'fac-32', batch: Y3_ALL, type: 'Lecture' },
  { day: 'Tuesday', time: '11:00', roomId: 'TB-114', title: 'Full Stack Development (CS3102)', courseCode: 'CS3102', teacher: 'Mr. Gaurav Raj', facultyId: 'fac-32', batch: Y3_ALL, type: 'Lecture' },
  { day: 'Wednesday', time: '09:00', roomId: 'TB-114', title: 'Full Stack Development Lab (CS3102-L)', courseCode: 'CS3102-L', teacher: 'Mr. Gaurav Raj', facultyId: 'fac-32', batch: Y3_ALL, type: 'Lab' },
  { day: 'Wednesday', time: '10:00', roomId: 'TB-114', title: 'Full Stack Development Lab (CS3102-L)', courseCode: 'CS3102-L', teacher: 'Mr. Gaurav Raj', facultyId: 'fac-32', batch: Y3_ALL, type: 'Lab' },
  { day: 'Thursday', time: '09:00', roomId: 'TB-114', title: 'Full Stack Development (CS3102)', courseCode: 'CS3102', teacher: 'Mr. Gaurav Raj', facultyId: 'fac-32', batch: Y3_ALL, type: 'Lecture' },

  // 2. Artificial Intelligence (Shared Sec A, B, D in IET-AMP; Sec C separate with Dr. Devisha Tiwari)
  { day: 'Tuesday', time: '14:00', roomId: 'IET-AMP', title: 'Artificial Intelligence (AI3102)', courseCode: 'AI3102', teacher: 'Dr. Akshat Agarwal', facultyId: 'fac-34', batch: Y3_ABD, type: 'Lecture' },
  { day: 'Wednesday', time: '14:00', roomId: 'IET-AMP', title: 'Artificial Intelligence (AI3102)', courseCode: 'AI3102', teacher: 'Dr. Akshat Agarwal', facultyId: 'fac-34', batch: Y3_ABD, type: 'Lecture' },
  { day: 'Thursday', time: '11:00', roomId: 'IET-AMP', title: 'Artificial Intelligence (AI3102)', courseCode: 'AI3102', teacher: 'Dr. Akshat Agarwal', facultyId: 'fac-34', batch: Y3_ABD, type: 'Lecture' },
  { day: 'Friday', time: '15:00', roomId: 'IET-AMP', title: 'Artificial Intelligence Lab (AI3102-L)', courseCode: 'AI3102-L', teacher: 'Dr. Akshat Agarwal & Dr. Ashish Jain', facultyId: 'fac-34', batch: Y3_ABD, type: 'Lab' },
  { day: 'Friday', time: '16:00', roomId: 'IET-AMP', title: 'Artificial Intelligence Lab (AI3102-L)', courseCode: 'AI3102-L', teacher: 'Dr. Akshat Agarwal & Dr. Ashish Jain', facultyId: 'fac-34', batch: Y3_ABD, type: 'Lab' },

  // 3. Y3-Sec A (CSE) Specific Classes
  { day: 'Monday', time: '09:00', roomId: 'TB-105', title: 'Computer Network Lab (CS1140-L)', courseCode: 'CS1140-L', teacher: 'Mr. Devendra Bhavsar', facultyId: 'fac-31', batch: 'Y3-Sec A (CSE)', type: 'Lab' },
  { day: 'Monday', time: '10:00', roomId: 'TB-105', title: 'Computer Network Lab (CS1140-L)', courseCode: 'CS1140-L', teacher: 'Mr. Devendra Bhavsar', facultyId: 'fac-31', batch: 'Y3-Sec A (CSE)', type: 'Lab' },
  { day: 'Monday', time: '14:00', roomId: 'TB-104', title: 'Understanding & Managing Conflicts (HS3101)', courseCode: 'HS3101', teacher: 'Mr. Aman Mishra', facultyId: 'fac-21', batch: 'Y3-Sec A (CSE)', type: 'Lecture' },
  { day: 'Monday', time: '15:00', roomId: 'EB2-205', title: 'Discrete Mathematics (MA3101)', courseCode: 'MA3101', teacher: 'Dr. Jaya Gupta', facultyId: 'fac-33', batch: 'Y3-Sec A (CSE)', type: 'Lecture' },
  { day: 'Tuesday', time: '09:00', roomId: 'EB2-206', title: 'Computer Network (CS1140)', courseCode: 'CS1140', teacher: 'Mr. Devendra Bhavsar', facultyId: 'fac-31', batch: 'Y3-Sec A (CSE)', type: 'Lecture' },
  { day: 'Tuesday', time: '10:00', roomId: 'TB-104', title: 'Discrete Mathematics (MA3101)', courseCode: 'MA3101', teacher: 'Dr. Jaya Gupta', facultyId: 'fac-33', batch: 'Y3-Sec A (CSE)', type: 'Lecture' },
  { day: 'Tuesday', time: '15:00', roomId: 'TB-104', title: 'Understanding & Managing Conflicts (HS3101)', courseCode: 'HS3101', teacher: 'Mr. Aman Mishra', facultyId: 'fac-21', batch: 'Y3-Sec A (CSE)', type: 'Lecture' },
  { day: 'Wednesday', time: '15:00', roomId: 'TB-104', title: 'Discrete Mathematics Tutorial (MA3101-T)', courseCode: 'MA3101-T', teacher: 'DR. SUPRITA TALNIKAR', facultyId: 'fac-23', batch: 'Y3-Sec A (CSE)', subSection: 'A2', type: 'Tutorial' },
  { day: 'Thursday', time: '10:00', roomId: 'EB2-206', title: 'Computer Network (CS1140)', courseCode: 'CS1140', teacher: 'Mr. Devendra Bhavsar', facultyId: 'fac-31', batch: 'Y3-Sec A (CSE)', type: 'Lecture' },
  { day: 'Thursday', time: '14:00', roomId: 'EB2-205', title: 'Discrete Mathematics Tutorial (MA3101-T)', courseCode: 'MA3101-T', teacher: 'Dr. Jaya Gupta', facultyId: 'fac-33', batch: 'Y3-Sec A (CSE)', subSection: 'A1', type: 'Tutorial' },
  { day: 'Friday', time: '09:00', roomId: 'EB2-202', title: 'Computer Network (CS1140)', courseCode: 'CS1140', teacher: 'Mr. Devendra Bhavsar', facultyId: 'fac-31', batch: 'Y3-Sec A (CSE)', type: 'Lecture' },
  { day: 'Friday', time: '10:00', roomId: 'EB2-205', title: 'Discrete Mathematics (MA3101)', courseCode: 'MA3101', teacher: 'Dr. Jaya Gupta', facultyId: 'fac-33', batch: 'Y3-Sec A (CSE)', type: 'Lecture' },

  // 4. Y3-Sec B (CSE) Specific Classes
  { day: 'Monday', time: '09:00', roomId: 'TB-114', title: 'Understanding & Managing Conflicts (HS3101)', courseCode: 'HS3101', teacher: 'Dr. Vijaylakshmi', facultyId: 'fac-37', batch: 'Y3-Sec B (CSE)', type: 'Lecture' },
  { day: 'Monday', time: '10:00', roomId: 'EB1-104', title: 'Discrete Mathematics (MA3101)', courseCode: 'MA3101', teacher: 'Dr. Jaya Gupta', facultyId: 'fac-33', batch: 'Y3-Sec B (CSE)', type: 'Lecture' },
  { day: 'Monday', time: '14:00', roomId: 'EB2-205', title: 'Computer Network (CS1140)', courseCode: 'CS1140', teacher: 'Mr. Devendra Bhavsar', facultyId: 'fac-31', batch: 'Y3-Sec B (CSE)', type: 'Lecture' },
  { day: 'Monday', time: '15:00', roomId: 'EB2-204', title: 'Discrete Mathematics Tutorial (MA3101-T)', courseCode: 'MA3101-T', teacher: 'DR. SUPRITA TALNIKAR', facultyId: 'fac-23', batch: 'Y3-Sec B (CSE)', subSection: 'B1', type: 'Tutorial' },
  { day: 'Tuesday', time: '09:00', roomId: 'TB-114', title: 'Discrete Mathematics Tutorial (MA3101-T)', courseCode: 'MA3101-T', teacher: 'DR. SUPRITA TALNIKAR', facultyId: 'fac-23', batch: 'Y3-Sec B (CSE)', subSection: 'B2', type: 'Tutorial' },
  { day: 'Tuesday', time: '15:00', roomId: 'EB2-202', title: 'Computer Network (CS1140)', courseCode: 'CS1140', teacher: 'Mr. Devendra Bhavsar', facultyId: 'fac-31', batch: 'Y3-Sec B (CSE)', type: 'Lecture' },
  { day: 'Wednesday', time: '15:00', roomId: 'EB2-202', title: 'Computer Network (CS1140)', courseCode: 'CS1140', teacher: 'Mr. Devendra Bhavsar', facultyId: 'fac-31', batch: 'Y3-Sec B (CSE)', type: 'Lecture' },
  { day: 'Thursday', time: '10:00', roomId: 'EB1-104', title: 'Discrete Mathematics (MA3101)', courseCode: 'MA3101', teacher: 'Dr. Jaya Gupta', facultyId: 'fac-33', batch: 'Y3-Sec B (CSE)', type: 'Lecture' },
  { day: 'Thursday', time: '14:00', roomId: 'TB-114', title: 'Understanding & Managing Conflicts (HS3101)', courseCode: 'HS3101', teacher: 'Dr. Vijaylakshmi', facultyId: 'fac-37', batch: 'Y3-Sec B (CSE)', type: 'Lecture' },
  { day: 'Friday', time: '09:00', roomId: 'TB-105', title: 'Computer Network Lab (CS1140-L)', courseCode: 'CS1140-L', teacher: 'Dr. Ankush Soni', facultyId: 'fac-2', batch: 'Y3-Sec B (CSE)', type: 'Lab' },
  { day: 'Friday', time: '10:00', roomId: 'TB-105', title: 'Computer Network Lab (CS1140-L)', courseCode: 'CS1140-L', teacher: 'Dr. Ankush Soni', facultyId: 'fac-2', batch: 'Y3-Sec B (CSE)', type: 'Lab' },
  { day: 'Friday', time: '14:00', roomId: 'EB1-104', title: 'Discrete Mathematics (MA3101)', courseCode: 'MA3101', teacher: 'Dr. Jaya Gupta', facultyId: 'fac-33', batch: 'Y3-Sec B (CSE)', type: 'Lecture' },

  // 5. Y3-Sec C (CSAI) Specific Classes
  { day: 'Monday', time: '09:00', roomId: 'BYOD', title: 'Deep Learning Lab (AI3101-L)', courseCode: 'AI3101-L', teacher: 'Dr. Akshat Agarwal', facultyId: 'fac-34', batch: 'Y3-Sec C (CSAI)', type: 'Lab' },
  { day: 'Monday', time: '10:00', roomId: 'BYOD', title: 'Deep Learning Lab (AI3101-L)', courseCode: 'AI3101-L', teacher: 'Dr. Akshat Agarwal', facultyId: 'fac-34', batch: 'Y3-Sec C (CSAI)', type: 'Lab' },
  { day: 'Monday', time: '14:00', roomId: 'EB2-105', title: 'Discrete Mathematics (MA3101)', courseCode: 'MA3101', teacher: 'DR. SUPRITA TALNIKAR', facultyId: 'fac-23', batch: 'Y3-Sec C (CSAI)', type: 'Lecture' },
  { day: 'Monday', time: '15:00', roomId: 'TB-109', title: 'Understanding & Managing Conflicts (HS3101)', courseCode: 'HS3101', teacher: 'Mr. Aman Mishra', facultyId: 'fac-21', batch: 'Y3-Sec C (CSAI)', type: 'Lecture' },
  { day: 'Tuesday', time: '09:00', roomId: 'EB2-105', title: 'Artificial Intelligence (AI3102)', courseCode: 'AI3102', teacher: 'Dr. Devisha Tiwari', facultyId: 'fac-13', batch: 'Y3-Sec C (CSAI)', type: 'Lecture' },
  { day: 'Tuesday', time: '10:00', roomId: 'TB-109', title: 'Understanding & Managing Conflicts (HS3101)', courseCode: 'HS3101', teacher: 'Mr. Aman Mishra', facultyId: 'fac-21', batch: 'Y3-Sec C (CSAI)', type: 'Lecture' },
  { day: 'Tuesday', time: '14:00', roomId: 'EB2-204', title: 'Discrete Mathematics (MA3101)', courseCode: 'MA3101', teacher: 'DR. SUPRITA TALNIKAR', facultyId: 'fac-23', batch: 'Y3-Sec C (CSAI)', type: 'Lecture' },
  { day: 'Tuesday', time: '15:00', roomId: 'EB1-103', title: 'Deep Learning (AI3101)', courseCode: 'AI3101', teacher: 'Dr. Akshat Agarwal', facultyId: 'fac-34', batch: 'Y3-Sec C (CSAI)', type: 'Lecture' },
  { day: 'Wednesday', time: '14:00', roomId: 'EB2-105', title: 'Artificial Intelligence (AI3102)', courseCode: 'AI3102', teacher: 'Dr. Devisha Tiwari', facultyId: 'fac-13', batch: 'Y3-Sec C (CSAI)', type: 'Lecture' },
  { day: 'Wednesday', time: '15:00', roomId: 'EB1-103', title: 'Deep Learning (AI3101)', courseCode: 'AI3101', teacher: 'Dr. Akshat Agarwal', facultyId: 'fac-34', batch: 'Y3-Sec C (CSAI)', type: 'Lecture' },
  { day: 'Thursday', time: '10:00', roomId: 'BYOD', title: 'Artificial Intelligence Lab (AI3102-L)', courseCode: 'AI3102-L', teacher: 'Dr. Devisha Tiwari & Mr. Ashutosh Kumar', facultyId: 'fac-13', batch: 'Y3-Sec C (CSAI)', type: 'Lab' },
  { day: 'Thursday', time: '11:00', roomId: 'BYOD', title: 'Artificial Intelligence Lab (AI3102-L)', courseCode: 'AI3102-L', teacher: 'Dr. Devisha Tiwari & Mr. Ashutosh Kumar', facultyId: 'fac-13', batch: 'Y3-Sec C (CSAI)', type: 'Lab' },
  { day: 'Thursday', time: '14:00', roomId: 'EB2-004', title: 'Discrete Mathematics (MA3101)', courseCode: 'MA3101', teacher: 'DR. SUPRITA TALNIKAR', facultyId: 'fac-23', batch: 'Y3-Sec C (CSAI)', type: 'Lecture' },
  { day: 'Friday', time: '09:00', roomId: 'EB1-104', title: 'Deep Learning (AI3101)', courseCode: 'AI3101', teacher: 'Dr. Akshat Agarwal', facultyId: 'fac-34', batch: 'Y3-Sec C (CSAI)', type: 'Lecture' },
  { day: 'Friday', time: '10:00', roomId: 'EB2-106', title: 'Discrete Mathematics Tutorial (MA3101-T)', courseCode: 'MA3101-T', teacher: 'Dr. Anshu Yadav', facultyId: 'fac-18', batch: 'Y3-Sec C (CSAI)', subSection: 'C1', type: 'Tutorial' },
  { day: 'Friday', time: '14:00', roomId: 'EB2-105', title: 'Discrete Mathematics Tutorial (MA3101-T)', courseCode: 'MA3101-T', teacher: 'DR. SUPRITA TALNIKAR', facultyId: 'fac-23', batch: 'Y3-Sec C (CSAI)', subSection: 'C2', type: 'Tutorial' },
  { day: 'Friday', time: '15:00', roomId: 'EB2-105', title: 'Artificial Intelligence (AI3102)', courseCode: 'AI3102', teacher: 'Dr. Devisha Tiwari', facultyId: 'fac-13', batch: 'Y3-Sec C (CSAI)', type: 'Lecture' },

  // 6. Y3-Sec D (CSAI) Specific Classes
  { day: 'Monday', time: '09:00', roomId: 'EB2-206', title: 'Deep Learning (AI3101)', courseCode: 'AI3101', teacher: 'Mr. Mayank Kundalwal', facultyId: 'fac-15', batch: 'Y3-Sec D (CSAI)', type: 'Lecture' },
  { day: 'Monday', time: '10:00', roomId: 'TB-114', title: 'Discrete Mathematics (MA3101)', courseCode: 'MA3101', teacher: 'Dr. Richa Sharma', facultyId: 'fac-36', batch: 'Y3-Sec D (CSAI)', type: 'Lecture' },
  { day: 'Monday', time: '14:00', roomId: 'BYOD', title: 'Deep Learning Lab (AI3101-L)', courseCode: 'AI3101-L', teacher: 'Mr. Mayank Kundalwal', facultyId: 'fac-15', batch: 'Y3-Sec D (CSAI)', type: 'Lab' },
  { day: 'Monday', time: '15:00', roomId: 'BYOD', title: 'Deep Learning Lab (AI3101-L)', courseCode: 'AI3101-L', teacher: 'Mr. Mayank Kundalwal', facultyId: 'fac-15', batch: 'Y3-Sec D (CSAI)', type: 'Lab' },
  { day: 'Tuesday', time: '09:00', roomId: 'EB2-303', title: 'Discrete Mathematics (MA3101)', courseCode: 'MA3101', teacher: 'Dr. Richa Sharma', facultyId: 'fac-36', batch: 'Y3-Sec D (CSAI)', type: 'Lecture' },
  { day: 'Tuesday', time: '15:00', roomId: 'TB-110', title: 'Discrete Mathematics Tutorial (MA3101-T)', courseCode: 'MA3101-T', teacher: 'Dr. Richa Sharma', facultyId: 'fac-36', batch: 'Y3-Sec D (CSAI)', subSection: 'D1', type: 'Tutorial' },
  { day: 'Wednesday', time: '15:00', roomId: 'TB-114', title: 'Understanding & Managing Conflicts (HS3101)', courseCode: 'HS3101', teacher: 'Dr. Vijaylakshmi', facultyId: 'fac-37', batch: 'Y3-Sec D (CSAI)', type: 'Lecture' },
  { day: 'Thursday', time: '10:00', roomId: 'TB-114', title: 'Understanding & Managing Conflicts (HS3101)', courseCode: 'HS3101', teacher: 'Dr. Vijaylakshmi', facultyId: 'fac-37', batch: 'Y3-Sec D (CSAI)', type: 'Lecture' },
  { day: 'Thursday', time: '14:00', roomId: 'EB1-102', title: 'Deep Learning (AI3101)', courseCode: 'AI3101', teacher: 'Mr. Mayank Kundalwal', facultyId: 'fac-15', batch: 'Y3-Sec D (CSAI)', type: 'Lecture' },
  { day: 'Friday', time: '09:00', roomId: 'EB2-206', title: 'Deep Learning (AI3101)', courseCode: 'AI3101', teacher: 'Mr. Mayank Kundalwal', facultyId: 'fac-15', batch: 'Y3-Sec D (CSAI)', type: 'Lecture' },
  { day: 'Friday', time: '10:00', roomId: 'EB2-206', title: 'Discrete Mathematics (MA3101)', courseCode: 'MA3101', teacher: 'Dr. Richa Sharma', facultyId: 'fac-36', batch: 'Y3-Sec D (CSAI)', type: 'Lecture' },
  { day: 'Friday', time: '14:00', roomId: 'TB-110', title: 'Discrete Mathematics Tutorial (MA3101-T)', courseCode: 'MA3101-T', teacher: 'Dr. Richa Sharma', facultyId: 'fac-36', batch: 'Y3-Sec D (CSAI)', subSection: 'D2', type: 'Tutorial' },

  // 7. Thursday 3–5 PM Coding Hours (All 5th Sem Sections A–D)
  { day: 'Thursday', time: '15:00', roomId: 'EB2-301', title: 'Coding Hours (CP1001)', courseCode: 'CP1001', teacher: 'Coding Mentor / Faculty', facultyId: 'fac-coding-mentor', batch: 'Y3-Sec A (CSE)', type: 'Lab' },
  { day: 'Thursday', time: '16:00', roomId: 'EB2-301', title: 'Coding Hours (CP1001)', courseCode: 'CP1001', teacher: 'Coding Mentor / Faculty', facultyId: 'fac-coding-mentor', batch: 'Y3-Sec A (CSE)', type: 'Lab' },
  { day: 'Thursday', time: '15:00', roomId: 'EB2-302', title: 'Coding Hours (CP1001)', courseCode: 'CP1001', teacher: 'Coding Mentor / Faculty', facultyId: 'fac-coding-mentor', batch: 'Y3-Sec B (CSE)', type: 'Lab' },
  { day: 'Thursday', time: '16:00', roomId: 'EB2-302', title: 'Coding Hours (CP1001)', courseCode: 'CP1001', teacher: 'Coding Mentor / Faculty', facultyId: 'fac-coding-mentor', batch: 'Y3-Sec B (CSE)', type: 'Lab' },
  { day: 'Thursday', time: '15:00', roomId: 'EB2-303', title: 'Coding Hours (CP1001)', courseCode: 'CP1001', teacher: 'Coding Mentor / Faculty', facultyId: 'fac-coding-mentor', batch: 'Y3-Sec C (CSAI)', type: 'Lab' },
  { day: 'Thursday', time: '16:00', roomId: 'EB2-303', title: 'Coding Hours (CP1001)', courseCode: 'CP1001', teacher: 'Coding Mentor / Faculty', facultyId: 'fac-coding-mentor', batch: 'Y3-Sec C (CSAI)', type: 'Lab' },
  { day: 'Thursday', time: '15:00', roomId: 'BYOD', title: 'Coding Hours (CP1001)', courseCode: 'CP1001', teacher: 'Coding Mentor / Faculty', facultyId: 'fac-coding-mentor', batch: 'Y3-Sec D (CSAI)', type: 'Lab' },
  { day: 'Thursday', time: '16:00', roomId: 'BYOD', title: 'Coding Hours (CP1001)', courseCode: 'CP1001', teacher: 'Coding Mentor / Faculty', facultyId: 'fac-coding-mentor', batch: 'Y3-Sec D (CSAI)', type: 'Lab' },

  // 8. Elective Basket A (6 Parallel Electives: Mon/Tue/Thu 12:00-12:50 + Wed split)
  ...['Monday', 'Tuesday', 'Thursday'].flatMap((day) => [
    { day, time: '12:00', roomId: 'EB1-101', title: 'Advanced Stats (EL-ASTAT)', courseCode: 'EL-ASTAT', teacher: 'Dr. Jaya Gupta', facultyId: 'fac-33', batch: Y3_ALL, basketId: 'Basket A', enrollmentCount: 55, type: 'Elective' },
    { day, time: '12:00', roomId: 'EB1-102', title: 'Matrix Computations (EL-MC)', courseCode: 'EL-MC', teacher: 'Dr. Rabia Kamra', facultyId: 'fac-19', batch: Y3_ALL, basketId: 'Basket A', enrollmentCount: 48, type: 'Elective' },
    { day, time: '12:00', roomId: 'EB1-103', title: 'Advanced Differential Equation (EL-ADE)', courseCode: 'EL-ADE', teacher: 'Dr. Anant Pratap Singh', facultyId: 'fac-11', batch: Y3_ALL, basketId: 'Basket A', enrollmentCount: 45, type: 'Elective' },
    { day, time: '12:00', roomId: 'EB2-105', title: 'Digital Image Processing (EL-DIP)', courseCode: 'EL-DIP', teacher: 'Dr. Tapas Kumar', facultyId: 'fac-38', batch: Y3_ALL, basketId: 'Basket A', enrollmentCount: 52, type: 'Elective' },
    { day, time: '12:00', roomId: 'EB2-004', title: 'Computational Finance (EL-CF)', courseCode: 'EL-CF', teacher: 'Dr. Vijaysekhar Chellaboina', facultyId: 'fac-39', batch: Y3_ALL, basketId: 'Basket A', enrollmentCount: 40, type: 'Elective' },
    { day, time: '12:00', roomId: 'EB2-101', title: 'Entrepreneurship Development (EL-ED)', courseCode: 'EL-ED', teacher: 'Dr. Monika Soni', facultyId: 'fac-40', batch: Y3_ALL, basketId: 'Basket A', enrollmentCount: 50, type: 'Elective' }
  ]),
  { day: 'Wednesday', time: '11:00', roomId: 'TB-105', title: 'Advanced Stats Lab (EL-ASTAT)', courseCode: 'EL-ASTAT', teacher: 'Dr. Jaya Gupta', facultyId: 'fac-33', batch: Y3_ALL, basketId: 'Basket A', enrollmentCount: 55, type: 'Elective' },
  { day: 'Wednesday', time: '11:00', roomId: 'BYOD', title: 'Digital Image Processing Lab (EL-DIP)', courseCode: 'EL-DIP', teacher: 'Dr. Tapas Kumar', facultyId: 'fac-38', batch: Y3_ALL, basketId: 'Basket A', enrollmentCount: 52, type: 'Elective' },
  { day: 'Wednesday', time: '12:00', roomId: 'TB-105', title: 'Advanced Stats Lab (EL-ASTAT)', courseCode: 'EL-ASTAT', teacher: 'Dr. Jaya Gupta', facultyId: 'fac-33', batch: Y3_ALL, basketId: 'Basket A', enrollmentCount: 55, type: 'Elective' },
  { day: 'Wednesday', time: '12:00', roomId: 'BYOD', title: 'Digital Image Processing Lab (EL-DIP)', courseCode: 'EL-DIP', teacher: 'Dr. Tapas Kumar', facultyId: 'fac-38', batch: Y3_ALL, basketId: 'Basket A', enrollmentCount: 52, type: 'Elective' },
  { day: 'Wednesday', time: '12:00', roomId: 'EB1-102', title: 'Matrix Computations (EL-MC)', courseCode: 'EL-MC', teacher: 'Dr. Rabia Kamra', facultyId: 'fac-19', batch: Y3_ALL, basketId: 'Basket A', enrollmentCount: 48, type: 'Elective' },
  { day: 'Wednesday', time: '12:00', roomId: 'EB1-103', title: 'Advanced Differential Equation (EL-ADE)', courseCode: 'EL-ADE', teacher: 'Dr. Anant Pratap Singh', facultyId: 'fac-11', batch: Y3_ALL, basketId: 'Basket A', enrollmentCount: 45, type: 'Elective' },
  { day: 'Wednesday', time: '12:00', roomId: 'EB2-101', title: 'Entrepreneurship Development (EL-ED)', courseCode: 'EL-ED', teacher: 'Dr. Monika Soni', facultyId: 'fac-40', batch: Y3_ALL, basketId: 'Basket A', enrollmentCount: 50, type: 'Elective' },

  // 9. Elective Basket B (4 Parallel CS Electives: Mon/Tue/Wed 4:00 PM + Fri 11:00 & 12:00 Labs)
  ...['Monday', 'Tuesday', 'Wednesday'].flatMap((day) => [
    { day, time: '16:00', roomId: day === 'Wednesday' ? 'EB2-202' : 'EB2-205', title: 'Introduction to Cyber Security (EL-ICS)', courseCode: 'EL-ICS', teacher: 'Mr. Devendra Bhavsar', facultyId: 'fac-31', batch: Y3_ALL, basketId: 'Basket B', enrollmentCount: 54, type: 'Elective' },
    { day, time: '16:00', roomId: 'IET-AMP', title: 'Introduction to Data Science (EL-IDS)', courseCode: 'EL-IDS', teacher: 'DR. MANJU RANA', facultyId: 'fac-5', batch: Y3_ALL, basketId: 'Basket B', enrollmentCount: 165, type: 'Elective' },
    { day, time: '16:00', roomId: 'EB1-002', title: 'Big Data Analytics with Hadoop & Spark (EL-BDA)', courseCode: 'EL-BDA', teacher: 'Dr. Deepika Prakash', facultyId: 'fac-41', batch: Y3_ALL, basketId: 'Basket B', enrollmentCount: 46, type: 'Elective' },
    { day, time: '16:00', roomId: 'TB-114', title: 'Principles of Cloud Computing (EL-PCC)', courseCode: 'EL-PCC', teacher: 'Dr. Satveer Singh', facultyId: 'fac-42', batch: Y3_ALL, basketId: 'Basket B', enrollmentCount: 58, type: 'Elective' }
  ]),
  ...['11:00', '12:00'].flatMap((time) => [
    { day: 'Friday', time, roomId: 'TB-105', title: 'Introduction to Cyber Security Lab (EL-ICS)', courseCode: 'EL-ICS', teacher: 'Mr. Devendra Bhavsar', facultyId: 'fac-31', batch: Y3_ALL, basketId: 'Basket B', enrollmentCount: 54, type: 'Elective' },
    { day: 'Friday', time, roomId: 'IET-AMP', title: 'Introduction to Data Science Lab (EL-IDS)', courseCode: 'EL-IDS', teacher: 'DR. MANJU RANA', facultyId: 'fac-5', batch: Y3_ALL, basketId: 'Basket B', enrollmentCount: 165, type: 'Elective' },
    { day: 'Friday', time, roomId: 'TB-109', title: 'Big Data Analytics Lab (EL-BDA)', courseCode: 'EL-BDA', teacher: 'Dr. Deepika Prakash', facultyId: 'fac-41', batch: Y3_ALL, basketId: 'Basket B', enrollmentCount: 46, type: 'Elective' },
    { day: 'Friday', time, roomId: 'BYOD', title: 'Principles of Cloud Computing Lab (EL-PCC)', courseCode: 'EL-PCC', teacher: 'Dr. Satveer Singh', facultyId: 'fac-42', batch: Y3_ALL, basketId: 'Basket B', enrollmentCount: 58, type: 'Elective' }
  ]),

  // ============================================================================
  // OFFICIAL 7TH SEMESTER (4TH YEAR) TIMETABLE — Pages 1-3 (CSE, CSAI, EC)
  // ============================================================================

  // Large Language Model (CS-LLM) — Y4 CSE & CSAI
  { day: 'Monday', time: '09:00', roomId: 'EB2-106', title: 'Large Language Model (CS-LLM)', courseCode: 'CS-LLM', teacher: 'Dr. Kshitiz', facultyId: 'fac-55', batch: Y4_CS, type: 'Lecture' },
  { day: 'Thursday', time: '09:00', roomId: 'EB2-106', title: 'Large Language Model (CS-LLM)', courseCode: 'CS-LLM', teacher: 'Dr. Kshitiz', facultyId: 'fac-55', batch: Y4_CS, type: 'Lecture' },
  { day: 'Friday', time: '09:00', roomId: 'EB2-104', title: 'Large Language Model (CS-LLM)', courseCode: 'CS-LLM', teacher: 'Dr. Kshitiz', facultyId: 'fac-55', batch: Y4_CS, type: 'Lecture' },
  { day: 'Friday', time: '10:00', roomId: 'EB2-104', title: 'Large Language Model Tutorial (CS-LLM-T)', courseCode: 'CS-LLM-T', teacher: 'Dr. Kshitiz', facultyId: 'fac-55', batch: Y4_CS, type: 'Tutorial' },

  // Sustainable E-waste Management (EL-SEWM) — Parallel Basket C across Y4 CSE, CSAI, EC
  { day: 'Monday', time: '10:00', roomId: 'EB2-004', title: 'Sustainable E-waste Management (EL-SEWM)', courseCode: 'EL-SEWM', teacher: 'Dr. Shahnawaz Khan', facultyId: 'fac-56', batch: Y4_ALL, basketId: 'Basket C', type: 'Elective' },
  { day: 'Monday', time: '15:00', roomId: 'EB2-206', title: 'Sustainable E-waste Management (EL-SEWM)', courseCode: 'EL-SEWM', teacher: 'Dr. Shahnawaz Khan', facultyId: 'fac-56', batch: Y4_ALL, basketId: 'Basket C', type: 'Elective' },
  { day: 'Tuesday', time: '15:00', roomId: 'EB2-106', title: 'Sustainable E-waste Management (EL-SEWM)', courseCode: 'EL-SEWM', teacher: 'Dr. Shahnawaz Khan', facultyId: 'fac-56', batch: Y4_ALL, basketId: 'Basket C', type: 'Elective' },
  { day: 'Wednesday', time: '15:00', roomId: 'EB2-205', title: 'Sustainable E-waste Management (EL-SEWM)', courseCode: 'EL-SEWM', teacher: 'Dr. Shahnawaz Khan', facultyId: 'fac-56', batch: Y4_ALL, basketId: 'Basket C', type: 'Elective' },
  { day: 'Thursday', time: '10:00', roomId: 'EB2-004', title: 'Sustainable E-waste Management (EL-SEWM)', courseCode: 'EL-SEWM', teacher: 'Dr. Shahnawaz Khan', facultyId: 'fac-56', batch: Y4_ALL, basketId: 'Basket C', type: 'Elective' },

  // Graph Theory (MA-GT) — Y4 CSE & EC (Mon/Tue/Wed/Fri 12:00 PM)
  ...['Monday', 'Tuesday', 'Wednesday', 'Friday'].map((day) => ({
    day,
    time: '12:00',
    roomId: 'EB1-104',
    title: day === 'Friday' ? 'Graph Theory Tutorial (MA-GT)' : 'Graph Theory (MA-GT)',
    courseCode: 'MA-GT',
    teacher: 'Dr. Umesh Gupta',
    facultyId: 'fac-50',
    batch: Y4_CSE_EC,
    basketId: 'Basket C',
    type: day === 'Friday' ? 'Tutorial' : 'Elective'
  })),

  // Business Model to Market Fit (MG-BMMF) — All Y4 (Mon/Tue/Wed/Fri 12:00 PM)
  ...['Monday', 'Tuesday', 'Wednesday', 'Friday'].map((day) => ({
    day,
    time: '12:00',
    roomId: 'EB2-104',
    title: 'Business Model to Market Fit (MG-BMMF)',
    courseCode: 'MG-BMMF',
    teacher: 'Dr. Sheetal Mundra',
    facultyId: 'fac-57',
    batch: Y4_ALL,
    basketId: 'Basket C',
    type: 'Elective'
  })),

  // Advanced Data Structures (CS-ADS) & Security Engineering (CS-SE) — Y4 CSE & CSAI
  { day: 'Monday', time: '14:00', roomId: 'EB2-202', title: 'Advanced Data Structures (CS-ADS)', courseCode: 'CS-ADS', teacher: 'Dr. Pranab Roy', facultyId: 'fac-47', batch: Y4_CS, basketId: 'Basket C', type: 'Elective' },
  { day: 'Monday', time: '14:00', roomId: 'EB2-106', title: 'Security Engineering (CS-SE)', courseCode: 'CS-SE', teacher: 'Dr. Devika Kataria', facultyId: 'fac-3', batch: Y4_CS, basketId: 'Basket C', type: 'Elective' },
  { day: 'Tuesday', time: '09:00', roomId: 'BYOD', title: 'Advanced Data Structures Lab (CS-ADS-L)', courseCode: 'CS-ADS-L', teacher: 'Dr. Pranab Roy', facultyId: 'fac-47', batch: Y4_CS, type: 'Lab' },
  { day: 'Tuesday', time: '10:00', roomId: 'BYOD', title: 'Advanced Data Structures Lab (CS-ADS-L)', courseCode: 'CS-ADS-L', teacher: 'Dr. Pranab Roy', facultyId: 'fac-47', batch: Y4_CS, type: 'Lab' },
  { day: 'Tuesday', time: '09:00', roomId: 'LRC002', title: 'Security Engineering Lab (CS-SE-L)', courseCode: 'CS-SE-L', teacher: 'Dr. Devika Kataria', facultyId: 'fac-3', batch: Y4_CS, type: 'Lab' },
  { day: 'Tuesday', time: '10:00', roomId: 'LRC002', title: 'Security Engineering Lab (CS-SE-L)', courseCode: 'CS-SE-L', teacher: 'Dr. Devika Kataria', facultyId: 'fac-3', batch: Y4_CS, type: 'Lab' },
  { day: 'Tuesday', time: '14:00', roomId: 'EB2-104', title: 'Advanced Data Structures (CS-ADS)', courseCode: 'CS-ADS', teacher: 'Dr. Pranab Roy', facultyId: 'fac-47', batch: Y4_CS, basketId: 'Basket C', type: 'Elective' },
  { day: 'Tuesday', time: '14:00', roomId: 'EB2-106', title: 'Security Engineering (CS-SE)', courseCode: 'CS-SE', teacher: 'Dr. Devika Kataria', facultyId: 'fac-3', batch: Y4_CS, basketId: 'Basket C', type: 'Elective' },
  { day: 'Wednesday', time: '14:00', roomId: 'EB2-104', title: 'Advanced Data Structures (CS-ADS)', courseCode: 'CS-ADS', teacher: 'Dr. Pranab Roy', facultyId: 'fac-47', batch: Y4_CS, basketId: 'Basket C', type: 'Elective' },
  { day: 'Wednesday', time: '14:00', roomId: 'EB2-202', title: 'Security Engineering (CS-SE)', courseCode: 'CS-SE', teacher: 'Dr. Devika Kataria', facultyId: 'fac-3', batch: Y4_CS, basketId: 'Basket C', type: 'Elective' },

  // Operation Research (MA-OR) — Y4 CSE & EC
  { day: 'Monday', time: '15:00', roomId: 'EB1-101', title: 'Operation Research (MA-OR)', courseCode: 'MA-OR', teacher: 'Dr. Richa Sharma', facultyId: 'fac-36', batch: Y4_CSE_EC, basketId: 'Basket C', type: 'Elective' },
  { day: 'Wednesday', time: '09:00', roomId: 'LRC002', title: 'Operation Research Lab (MA-OR-L)', courseCode: 'MA-OR-L', teacher: 'Dr. Richa Sharma', facultyId: 'fac-36', batch: Y4_CSE_EC, type: 'Lab' },
  { day: 'Wednesday', time: '10:00', roomId: 'LRC002', title: 'Operation Research Lab (MA-OR-L)', courseCode: 'MA-OR-L', teacher: 'Dr. Richa Sharma', facultyId: 'fac-36', batch: Y4_CSE_EC, type: 'Lab' },
  { day: 'Thursday', time: '10:00', roomId: 'EB1-102', title: 'Operation Research (MA-OR)', courseCode: 'MA-OR', teacher: 'Dr. Richa Sharma', facultyId: 'fac-36', batch: Y4_CSE_EC, basketId: 'Basket C', type: 'Elective' },
  { day: 'Friday', time: '16:00', roomId: 'EB1-101', title: 'Operation Research (MA-OR)', courseCode: 'MA-OR', teacher: 'Dr. Richa Sharma', facultyId: 'fac-36', batch: Y4_CSE_EC, basketId: 'Basket C', type: 'Elective' },

  // System Design & DevOps (CS-SDD) — All Y4
  { day: 'Monday', time: '15:00', roomId: 'EB2-105', title: 'System Design & DevOps (CS-SDD)', courseCode: 'CS-SDD', teacher: 'Mr. Gaurav Raj', facultyId: 'fac-32', batch: Y4_ALL, basketId: 'Basket C', type: 'Elective' },
  { day: 'Tuesday', time: '15:00', roomId: 'TB-107', title: 'System Design & DevOps (CS-SDD)', courseCode: 'CS-SDD', teacher: 'Mr. Gaurav Raj', facultyId: 'fac-32', batch: Y4_ALL, basketId: 'Basket C', type: 'Elective' },
  { day: 'Wednesday', time: '15:00', roomId: 'EB2-104', title: 'System Design & DevOps (CS-SDD)', courseCode: 'CS-SDD', teacher: 'Mr. Gaurav Raj', facultyId: 'fac-32', batch: Y4_ALL, basketId: 'Basket C', type: 'Elective' },
  { day: 'Friday', time: '14:00', roomId: 'BYOD', title: 'System Design & DevOps Lab (CS-SDD-L)', courseCode: 'CS-SDD-L', teacher: 'Mr. Gaurav Raj', facultyId: 'fac-32', batch: Y4_ALL, type: 'Lab' },
  { day: 'Friday', time: '15:00', roomId: 'BYOD', title: 'System Design & DevOps Lab (CS-SDD-L)', courseCode: 'CS-SDD-L', teacher: 'Mr. Gaurav Raj', facultyId: 'fac-32', batch: Y4_ALL, type: 'Lab' },

  // Principles of Cloud Computing (EL-PCC) & AI in Health Care Systems (AI-HC) — Y4 CSE & CSAI
  { day: 'Monday', time: '16:00', roomId: 'TB-114', title: 'Principles of Cloud Computing (EL-PCC)', courseCode: 'EL-PCC', teacher: 'Dr. Satveer Singh', facultyId: 'fac-42', batch: Y4_CS, basketId: 'Basket C', type: 'Elective' },
  { day: 'Tuesday', time: '16:00', roomId: 'TB-114', title: 'Principles of Cloud Computing (EL-PCC)', courseCode: 'EL-PCC', teacher: 'Dr. Satveer Singh', facultyId: 'fac-42', batch: Y4_CS, basketId: 'Basket C', type: 'Elective' },
  { day: 'Wednesday', time: '16:00', roomId: 'TB-114', title: 'Principles of Cloud Computing (EL-PCC)', courseCode: 'EL-PCC', teacher: 'Dr. Satveer Singh', facultyId: 'fac-42', batch: Y4_CS, basketId: 'Basket C', type: 'Elective' },
  { day: 'Thursday', time: '13:00', roomId: 'LRC007', title: 'Principles of Cloud Computing Lab (EL-PCC)', courseCode: 'EL-PCC', teacher: 'Dr. Satveer Singh', facultyId: 'fac-42', batch: Y4_CS, type: 'Lab' },
  { day: 'Thursday', time: '14:00', roomId: 'LRC007', title: 'Principles of Cloud Computing Lab (EL-PCC)', courseCode: 'EL-PCC', teacher: 'Dr. Satveer Singh', facultyId: 'fac-42', batch: Y4_CS, type: 'Lab' },
  { day: 'Monday', time: '16:00', roomId: 'EB2-004', title: 'AI in Health Care Systems (AI-HC)', courseCode: 'AI-HC', teacher: 'Dr. Sonali Vyas', facultyId: 'fac-53', batch: Y4_CS, basketId: 'Basket C', type: 'Elective' },
  { day: 'Tuesday', time: '16:00', roomId: 'EB2-004', title: 'AI in Health Care Systems (AI-HC)', courseCode: 'AI-HC', teacher: 'Dr. Sonali Vyas', facultyId: 'fac-53', batch: Y4_CS, basketId: 'Basket C', type: 'Elective' },
  { day: 'Wednesday', time: '16:00', roomId: 'EB2-004', title: 'AI in Health Care Systems (AI-HC)', courseCode: 'AI-HC', teacher: 'Dr. Sonali Vyas', facultyId: 'fac-53', batch: Y4_CS, basketId: 'Basket C', type: 'Elective' },
  { day: 'Thursday', time: '14:00', roomId: 'EB1-103', title: 'AI in Health Care Systems (AI-HC)', courseCode: 'AI-HC', teacher: 'Dr. Sonali Vyas', facultyId: 'fac-53', batch: Y4_CS, basketId: 'Basket C', type: 'Elective' },

  // Y4-Sec A (EC) Core DSD + Coding Hours (All Y4)
  { day: 'Tuesday', time: '14:00', roomId: 'EB1-002', title: 'Digital Systems Design (EE1110)', courseCode: 'EE1110', teacher: 'Dr. Gaurav Mani Khanal', facultyId: 'fac-54', batch: 'Y4-Sec A (EC)', type: 'Lecture' },
  { day: 'Wednesday', time: '11:00', roomId: 'EB1-002', title: 'Digital Systems Design (EE1110)', courseCode: 'EE1110', teacher: 'Dr. Gaurav Mani Khanal', facultyId: 'fac-54', batch: 'Y4-Sec A (EC)', type: 'Lecture' },
  { day: 'Thursday', time: '11:00', roomId: 'EB1-002', title: 'Digital Systems Design (EE1110)', courseCode: 'EE1110', teacher: 'Dr. Gaurav Mani Khanal', facultyId: 'fac-54', batch: 'Y4-Sec A (EC)', type: 'Lecture' },
  { day: 'Friday', time: '09:00', roomId: 'TB-102', title: 'Digital Systems Design Lab (EE1110-L)', courseCode: 'EE1110-L', teacher: 'Dr. Gaurav Mani Khanal', facultyId: 'fac-54', batch: 'Y4-Sec A (EC)', type: 'Lab' },
  { day: 'Friday', time: '10:00', roomId: 'TB-102', title: 'Digital Systems Design Lab (EE1110-L)', courseCode: 'EE1110-L', teacher: 'Dr. Gaurav Mani Khanal', facultyId: 'fac-54', batch: 'Y4-Sec A (EC)', type: 'Lab' },
  { day: 'Thursday', time: '15:00', roomId: 'EB1-201', title: 'Coding Hours (CP1001)', courseCode: 'CP1001', teacher: 'Coding Mentor / Faculty', facultyId: 'fac-coding-mentor', batch: Y4_ALL, type: 'Lab' },
  { day: 'Thursday', time: '16:00', roomId: 'EB1-201', title: 'Coding Hours (CP1001)', courseCode: 'CP1001', teacher: 'Coding Mentor / Faculty', facultyId: 'fac-coding-mentor', batch: Y4_ALL, type: 'Lab' }
];
