// Multi-Year (1st, 2nd, and Official 5th Sem / 3rd Year), Sub-Section, Short-Code, and Elective Basket Architecture
// Includes exact JKLU Institute of Engineering and Technology 5th Semester (Sec A-D) Timetable

export const ACADEMIC_YEARS = [
  { id: 'Year 1', label: '1st Year (B.Tech Sem 1)', sections: ['Sec A', 'Sec B', 'Sec C', 'Sec D', 'Sec E', 'Sec F', 'Sec G', 'Sec H', 'Sec I', 'Sec J'] },
  { id: 'Year 2', label: '2nd Year (B.Tech Sem 3)', sections: ['Y2-CS-A', 'Y2-CS-B', 'Y2-ECE-A'] },
  { id: 'Year 3', label: '3rd Year (5th Sem CSE/CSAI)', sections: ['Y3-Sec A (CSE)', 'Y3-Sec B (CSE)', 'Y3-Sec C (CSAI)', 'Y3-Sec D (CSAI)'] }
];

export const ALL_SECTIONS_BY_YEAR = {
  'Year 1': ['Sec A', 'Sec B', 'Sec C', 'Sec D', 'Sec E', 'Sec F', 'Sec G', 'Sec H', 'Sec I', 'Sec J'],
  'Year 2': ['Y2-CS-A', 'Y2-CS-B', 'Y2-ECE-A'],
  'Year 3': ['Y3-Sec A (CSE)', 'Y3-Sec B (CSE)', 'Y3-Sec C (CSAI)', 'Y3-Sec D (CSAI)']
};

export const ALL_SECTIONS_LIST = [
  ...ALL_SECTIONS_BY_YEAR['Year 1'],
  ...ALL_SECTIONS_BY_YEAR['Year 2'],
  ...ALL_SECTIONS_BY_YEAR['Year 3']
];

export const YEAR3_TIME_SLOTS = [
  { id: '09:00', label: '9–9:50', range: '9:00-9:50 am', startHour: 9, endHour: 10 },
  { id: '10:00', label: '10–10:50', range: '10:00-10:50 am', startHour: 10, endHour: 11 },
  { id: '11:00', label: '11–11:50', range: '11:00-11:50 am', startHour: 11, endHour: 12 },
  { id: '12:00', label: '12–12:50', range: '12:00-12:50 pm', startHour: 12, endHour: 13 },
  { id: '13:00', label: '1–2 PM (Lunch)', range: '1:00-2:00 pm', startHour: 13, endHour: 14, isLunch: true, title: 'Lunch Break' },
  { id: '14:00', label: '2–2:50', range: '2:00-2:50 pm', startHour: 14, endHour: 15 },
  { id: '15:00', label: '3–3:50', range: '3:00-3:50 pm', startHour: 15, endHour: 16 },
  { id: '16:00', label: '4–4:50', range: '4:00-4:50 pm', startHour: 16, endHour: 17 }
];

export function getSectionYear(section = '') {
  if (section.startsWith('Y2-')) return 'Year 2';
  if (section.startsWith('Y3-')) return 'Year 3';
  return 'Year 1';
}

export function getSubSections(section = 'Sec J') {
  if (!section) return ['Sec J1', 'Sec J2'];
  if (section.startsWith('Y3-Sec ')) {
    const m = section.match(/Y3-Sec\s+([A-D])/i);
    const letter = m ? m[1].toUpperCase() : 'A';
    return [`${letter}1`, `${letter}2`];
  }
  if (section.startsWith('Sec ')) {
    const letter = section.replace('Sec ', '').trim();
    return [`Sec ${letter}1`, `Sec ${letter}2`];
  }
  return [`${section}1`, `${section}2`];
}

// Additional Campus Venues from 2nd & 3rd Year (5th Semester) Schedules
export const MULTI_YEAR_VENUES = [
  { id: 'EB1-201', name: 'EB1-201', type: 'Classroom', building: 'EB1', floor: 2, floorLabel: 'Floor 2', capacity: 60, displayTech: 'Smart Board', powerSockets: 'Medium', pcs: 0, homeSection: 'Y2-CS-A' },
  { id: 'EB1-202', name: 'EB1-202', type: 'Classroom', building: 'EB1', floor: 2, floorLabel: 'Floor 2', capacity: 60, displayTech: 'Smart Board', powerSockets: 'Medium', pcs: 0, homeSection: 'Y2-CS-B' },
  { id: 'EB1-203', name: 'EB1-203', type: 'Classroom', building: 'EB1', floor: 2, floorLabel: 'Floor 2', capacity: 60, displayTech: 'Smart Board', powerSockets: 'Medium', pcs: 0, homeSection: 'Y2-ECE-A' },
  { id: 'EB2-004', name: 'EB2-004', type: 'Classroom', building: 'EB2', floor: 0, floorLabel: 'Ground', capacity: 60, displayTech: 'Smart Board', powerSockets: 'Medium', pcs: 0, homeSection: '5th Sem Electives' },
  { id: 'EB2-101', name: 'EB2-101', type: 'Classroom', building: 'EB2', floor: 1, floorLabel: 'Floor 1', capacity: 60, displayTech: 'Smart Board', powerSockets: 'Medium', pcs: 0, homeSection: '5th Sem Electives' },
  { id: 'EB2-206', name: 'EB2-206', type: 'Classroom', building: 'EB2', floor: 2, floorLabel: 'Floor 2', capacity: 60, displayTech: 'Smart Board', powerSockets: 'Medium', pcs: 0, homeSection: '5th Sem CSE/CSAI' },
  { id: 'EB2-301', name: 'EB2-301', type: 'Classroom', building: 'EB2', floor: 3, floorLabel: 'Floor 3', capacity: 60, displayTech: 'Smart Board', powerSockets: 'Medium', pcs: 0, homeSection: 'Y3-Sec A' },
  { id: 'EB2-302', name: 'EB2-302', type: 'Classroom', building: 'EB2', floor: 3, floorLabel: 'Floor 3', capacity: 60, displayTech: 'Smart Board', powerSockets: 'Medium', pcs: 0, homeSection: 'Y3-Sec B' },
  { id: 'EB2-303', name: 'EB2-303', type: 'Classroom', building: 'EB2', floor: 3, floorLabel: 'Floor 3', capacity: 60, displayTech: 'Smart Board', powerSockets: 'Medium', pcs: 0, homeSection: 'Y3-Sec C/D' },
  { id: 'TB-104', name: 'TB-104', type: 'Classroom', building: 'TB', floor: 1, floorLabel: 'Floor 1', capacity: 60, displayTech: 'Projector', powerSockets: 'Medium', pcs: 0, homeSection: '5th Sem Tutorials' },
  { id: 'TB-105', name: 'TB-105', type: 'Computer Lab', building: 'TB', floor: 1, floorLabel: 'Floor 1', capacity: 60, displayTech: 'Projector', powerSockets: 'High (Every Seat)', pcs: 60, homeSection: '5th Sem CN / Cyber Lab' },
  { id: 'TB-109', name: 'TB-109', type: 'Computer Lab', building: 'TB', floor: 1, floorLabel: 'Floor 1', capacity: 60, displayTech: 'Projector', powerSockets: 'High (Every Seat)', pcs: 60, homeSection: '5th Sem Big Data Lab' },
  { id: 'TB-110', name: 'TB-110', type: 'Classroom', building: 'TB', floor: 1, floorLabel: 'Floor 1', capacity: 40, displayTech: 'Projector', powerSockets: 'Medium', pcs: 0, homeSection: '5th Sem Tutorials' },
  { id: 'TB-114', name: 'TB-114', type: 'Full Stack Lab / Hall', building: 'TB', floor: 1, floorLabel: 'Floor 1', capacity: 120, displayTech: 'Projector', powerSockets: 'High (Every Seat)', pcs: 120, homeSection: '5th Sem Full Stack' },
  { id: 'TB-204', name: 'TB-204', type: 'Systems & Networks Lab', building: 'TB', floor: 2, floorLabel: 'Floor 2', capacity: 60, displayTech: 'Projector', powerSockets: 'High (Every Seat)', pcs: 60, homeSection: 'Y2 Computing Labs' },
  { id: 'TB-206', name: 'TB-206', type: 'VLSI & Embedded Lab', building: 'TB', floor: 2, floorLabel: 'Floor 2', capacity: 40, displayTech: 'Projector', powerSockets: 'High (Every Seat)', pcs: 40, homeSection: 'Y2 ECE Labs' },
  { id: 'BYOD', name: 'BYOD Studio', type: 'BYOD Lab', building: 'TB', floor: 2, floorLabel: 'Floor 2', capacity: 70, displayTech: 'Smart Board', powerSockets: 'High (Every Seat)', pcs: 0, homeSection: '5th Sem BYOD Labs' }
];

// Canonical Subject Short Code Directory (1st, 2nd & 5th Sem / 3rd Year)
export const COURSE_SHORT_CODES = {
  // 1st Year
  CS1139: { short: 'PROG1', full: 'Programming-1' },
  'CS1139-L': { short: 'PCL', full: 'Programming Lab' },
  EE1118: { short: 'FEEE', full: 'Fundamentals of E. & E. Engineering' },
  'EE1118-L': { short: 'FEEE-L', full: 'Fundamentals of E. & E. Lab' },
  AS1109: { short: 'CALC', full: 'Calculus & Differential Equations' },
  CC1110: { short: 'CCCT', full: 'Fundamentals of Prof. Communication' },
  AI0000: { short: 'DTAI', full: 'Design Thinking with AI' },
  ES1115: { short: 'EVS', full: 'Environmental Sc. & Sustainability' },
  AS1108: { short: 'APHY', full: 'Applied Physics' },
  'AS1108-L': { short: 'APHY-L', full: 'Applied Physics Lab' },
  IL1107: { short: 'IKS', full: 'Intro to Indian Knowledge Systems' },
  CP1001: { short: 'CODE', full: 'Compulsory Coding Hours' },
  PBL: { short: 'PBL', full: 'Project Based Learning' },

  // 2nd Year
  CS2101: { short: 'OS', full: 'Operating Systems' },
  'CS2101-L': { short: 'OS-L', full: 'Operating Systems Lab' },
  CS2102: { short: 'DBMS', full: 'Database Management Systems' },
  'CS2102-L': { short: 'DBMS-L', full: 'DBMS Lab' },
  CS2103: { short: 'COA', full: 'Computer Org. & Architecture' },
  CS2104: { short: 'DAA', full: 'Design & Analysis of Algorithms' },
  AS2101: { short: 'DMATH', full: 'Discrete Mathematics (Y2)' },
  EC2101: { short: 'SIGNALS', full: 'Signals & Systems' },
  'EC2101-L': { short: 'SIG-L', full: 'Signals & Systems Lab' },

  // 3rd Year (5th Semester Official PDF)
  CS1140: { short: 'CN', full: 'Computer Network' },
  'CS1140-L': { short: 'CN-L', full: 'Computer Network Lab' },
  CS3102: { short: 'FSD', full: 'Full Stack Development' },
  'CS3102-L': { short: 'FSD-L', full: 'Full Stack Development Lab' },
  AI3101: { short: 'DL', full: 'Deep Learning' },
  'AI3101-L': { short: 'DL-L', full: 'Deep Learning Lab' },
  MA3101: { short: 'DM', full: 'Discrete Mathematics' },
  'MA3101-T': { short: 'DM-T', full: 'Discrete Mathematics (Tutorial)' },
  HS3101: { short: 'UMC', full: 'Understanding & Managing Conflicts' },
  AI3102: { short: 'AI', full: 'Artificial Intelligence' },
  'AI3102-L': { short: 'AI-L', full: 'Artificial Intelligence Lab' },

  // 5th Semester Elective Basket A (6 Open/Math Electives)
  'EL-ASTAT': { short: 'ASTAT', full: 'Advanced Stats' },
  'EL-MC': { short: 'MC', full: 'Matrix Computations' },
  'EL-ADE': { short: 'ADE', full: 'Advanced Differential Equation' },
  'EL-DIP': { short: 'DIP', full: 'Digital Image Processing' },
  'EL-CF': { short: 'CF', full: 'Computational Finance' },
  'EL-ED': { short: 'ED', full: 'Entrepreneurship Development' },

  // 5th Semester Elective Basket B (4 CS Electives)
  'EL-ICS': { short: 'ICS', full: 'Introduction to Cyber Security' },
  'EL-IDS': { short: 'IDS', full: 'Introduction to Data Science' },
  'EL-BDA': { short: 'BDA', full: 'Big Data Analytics with Hadoop & Spark' },
  'EL-PCC': { short: 'PCC', full: 'Principles of Cloud Computing' }
};

export const FACULTY_SHORT_CODES = {
  'Dr. Amar Nath Patra': 'ANP',
  'Dr. Ankush Soni': 'AKS',
  'Dr. Amit Sinhal': 'AMS',
  'Mr. Mayank Kundalwal': 'MK',
  'Dr. Mayank Kundalwal': 'MK',
  'Dr. Surbhi Chhabra': 'SBC',
  'Dr. Rashmi Kushwaha': 'RMK',
  'Dr. Rajnish Kumar': 'RJK',
  'Dr. Megha Sahu': 'MGS',
  'Dr. H. P. Agrawal': 'HPA',
  'Dr. Devika Kataria': 'DK',
  'Dr. Gaurav Mani Khanal': 'GMK',
  'Mr. Divanshu Jain': 'DVJ',
  'Dr. Anant Pratap Singh': 'APS',
  'Dr. Manushi Gupta': 'MNG',
  'Dr. Anshu Yadav': 'ASY',
  'Dr. Sushant Pokhriyal': 'SKP',
  'Ms. Shobha Mangal': 'SBM',
  'DR. SUPRITA TALNIKAR': 'SPT',
  'Dr. Suprita Talnikar': 'SPT',
  'Mr. Vishwajeet Sehwag': 'VJS',
  'DR. AKSHAY': 'AKY',
  'Dr. Devisha Tiwari': 'DVT',
  'DR. MANJU RANA': 'MJR',
  'Dr. Shahnawaz Khan': 'SHK',
  'Dr. Abhinav Kumar Khorwal': 'AKK',
  'Dr. Krishna Chaitanya Solasa': 'KCS',
  'Mr. Aman Mishra': 'AMM',
  'Dr. Aman Mishra': 'AMM',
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
  'Mr. Ashutosh Kumar': 'ASK',
  'Dr. Richa Sharma': 'RCS',
  'Dr. Vijaylakshmi': 'VJL',
  'Dr. Rabia Kamra': 'RBK',
  'Dr. Tapas Kumar': 'TPK',
  'Dr. Vijaysekhar Chellaboina': 'VSC',
  'Dr. Monika Soni': 'MKS',
  'Dr. Deepika Prakash': 'DPP',
  'Dr. Satveer Singh': 'SVS',
  'Coding Mentor / Faculty': 'CM',
  'Faculty Mentor': 'FM'
};

// Additional Faculty for 2nd & 3rd Year (5th Semester Official PDF)
export const ADDITIONAL_MULTI_YEAR_FACULTY = [
  { id: 'fac-29', name: 'Dr. Ritu Sharma', shortCode: 'RTS', department: 'Computer Science & Engineering', course: 'Operating Systems (CS2101)', avatar: 'RS', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-30', name: 'Dr. Vikram Rathore', shortCode: 'VKR', department: 'Computer Science & Engineering', course: 'Database Management Systems (CS2102)', avatar: 'VR', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-31', name: 'Mr. Devendra Bhavsar', shortCode: 'DVB', department: 'Computer Science & Engineering', course: 'Computer Network (CS1140) & Cyber Security (EL-ICS)', avatar: 'DB', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-32', name: 'Mr. Gaurav Raj', shortCode: 'GRJ', department: 'Computer Science & Engineering', course: 'Full Stack Development (CS3102)', avatar: 'GR', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-33', name: 'Dr. Jaya Gupta', shortCode: 'JYG', department: 'Mathematics & Computing', course: 'Discrete Mathematics & Advanced Stats', avatar: 'JG', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-34', name: 'Dr. Akshat Agarwal', shortCode: 'AKA', department: 'AI & Data Science', course: 'Artificial Intelligence & Deep Learning', avatar: 'AA', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-35', name: 'Dr. Ashish Jain', shortCode: 'ASJ', department: 'AI & Data Science', course: 'Artificial Intelligence Lab', avatar: 'AJ', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-36', name: 'Dr. Richa Sharma', shortCode: 'RCS', department: 'Mathematics & Computing', course: 'Discrete Mathematics (5th Sem Sec D)', avatar: 'RS', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-37', name: 'Dr. Vijaylakshmi', shortCode: 'VJL', department: 'Communication & Humanities', course: 'Understanding & Managing Conflicts', avatar: 'VL', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-38', name: 'Dr. Tapas Kumar', shortCode: 'TPK', department: 'Computer Science & Engineering', course: 'Digital Image Processing (EL-DIP)', avatar: 'TK', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-39', name: 'Dr. Vijaysekhar Chellaboina', shortCode: 'VSC', department: 'Mathematics & Computing', course: 'Computational Finance (EL-CF)', avatar: 'VC', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-40', name: 'Dr. Monika Soni', shortCode: 'MKS', department: 'Management & Humanities', course: 'Entrepreneurship Development (EL-ED)', avatar: 'MS', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-41', name: 'Dr. Deepika Prakash', shortCode: 'DPP', department: 'Computer Science & Engineering', course: 'Big Data Analytics with Hadoop & Spark (EL-BDA)', avatar: 'DP', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-42', name: 'Dr. Satveer Singh', shortCode: 'SVS', department: 'Computer Science & Engineering', course: 'Principles of Cloud Computing (EL-PCC)', avatar: 'SS', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } },
  { id: 'fac-43', name: 'Mr. Ashutosh Kumar', shortCode: 'ASK', department: 'AI & Data Science', course: 'Artificial Intelligence Lab (Sec C)', avatar: 'AK', onLeave: false, blockedSlots: {}, assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] } }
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
  const m = title.match(/\(([A-Z]{2}\d{4}(?:-[LT])?|EL-[A-Z]+|CP1001|PBL)\)/i);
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
    if (code === 'CS1140' || code === 'CS1140-L' || lower.includes('computer network')) return 'CN-L';
    if (code === 'CS3102' || code === 'CS3102-L' || lower.includes('full stack')) return 'FSD-L';
    if (code === 'AI3101' || code === 'AI3101-L' || lower.includes('deep learning')) return 'DL-L';
    if (code === 'AI3102' || code === 'AI3102-L' || lower.includes('artificial intelligence')) return 'AI-L';
    if (code && COURSE_SHORT_CODES[`${code}-L`]) return COURSE_SHORT_CODES[`${code}-L`].short;
  }

  if (lower.includes('(t-') || lower.includes('tutorial')) {
    if (lower.includes('discrete math')) return 'DM-T';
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
  if (lower.includes('programming')) return 'PROG1';
  if (lower.includes('operating system')) return 'OS';
  if (lower.includes('database')) return 'DBMS';
  if (lower.includes('computer network')) return 'CN';
  if (lower.includes('full stack')) return 'FSD';
  if (lower.includes('deep learning')) return 'DL';
  if (lower.includes('discrete math')) return 'DM';
  if (lower.includes('managing conflict')) return 'UMC';
  if (lower.includes('artificial intelligence')) return 'AI';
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

// 2nd & 3rd Year (5th Semester) Core Curriculum Intake
export const MULTI_YEAR_INTAKE_COURSES = [
  // Year 2 Core
  { id: 'y2-cs2101-1', year: 'Year 2', code: 'CS2101', title: 'Operating Systems', type: 'theory', teacher: 'Dr. Ritu Sharma', sections: ['Y2-CS-A', 'Y2-CS-B'], hoursPerWeek: 3, group: 'Year 2 Core' },
  { id: 'y2-cs2101-l1', year: 'Year 2', code: 'CS2101-L', title: 'Operating Systems Lab', type: 'lab', teacher: 'Dr. Ritu Sharma', sections: ['Y2-CS-A', 'Y2-CS-B'], hoursPerWeek: 2, venue: 'TB-204', group: 'Year 2 Core', isSubSectionSplit: true },
  { id: 'y2-cs2102-1', year: 'Year 2', code: 'CS2102', title: 'Database Management Systems', type: 'theory', teacher: 'Dr. Vikram Rathore', sections: ['Y2-CS-A', 'Y2-CS-B'], hoursPerWeek: 3, group: 'Year 2 Core' },
  { id: 'y2-cs2102-l1', year: 'Year 2', code: 'CS2102-L', title: 'DBMS Lab', type: 'lab', teacher: 'Dr. Vikram Rathore', sections: ['Y2-CS-A', 'Y2-CS-B'], hoursPerWeek: 2, venue: 'TB-204', group: 'Year 2 Core', isSubSectionSplit: true },
  { id: 'y2-cs2104-1', year: 'Year 2', code: 'CS2104', title: 'Design & Analysis of Algorithms', type: 'theory', teacher: 'Dr. Surbhi Chhabra', sections: ['Y2-CS-A', 'Y2-CS-B'], hoursPerWeek: 3, group: 'Year 2 Core' },
  { id: 'y2-ec2101-1', year: 'Year 2', code: 'EC2101', title: 'Signals & Systems', type: 'theory', teacher: 'Dr. Rashmi Kushwaha', sections: ['Y2-ECE-A'], hoursPerWeek: 3, group: 'Year 2 Core' },

  // Year 3 (5th Sem Official PDF Core Courses)
  { id: 'y3-cs1140-a', year: 'Year 3', code: 'CS1140', title: 'Computer Network', type: 'theory', teacher: 'Mr. Devendra Bhavsar', sections: ['Y3-Sec A (CSE)', 'Y3-Sec B (CSE)'], hoursPerWeek: 3, group: 'Year 3 (5th Sem)' },
  { id: 'y3-cs1140-la', year: 'Year 3', code: 'CS1140-L', title: 'Computer Network Lab', type: 'lab', teacher: 'Mr. Devendra Bhavsar', sections: ['Y3-Sec A (CSE)'], hoursPerWeek: 2, venue: 'TB-105', group: 'Year 3 (5th Sem)' },
  { id: 'y3-cs1140-lb', year: 'Year 3', code: 'CS1140-L', title: 'Computer Network Lab', type: 'lab', teacher: 'Dr. Ankush Soni', sections: ['Y3-Sec B (CSE)'], hoursPerWeek: 2, venue: 'TB-105', group: 'Year 3 (5th Sem)' },
  { id: 'y3-cs3102-l', year: 'Year 3', code: 'CS3102', title: 'Full Stack Development', type: 'theory', teacher: 'Mr. Gaurav Raj', sections: ['Y3-Sec A (CSE)', 'Y3-Sec B (CSE)', 'Y3-Sec C (CSAI)', 'Y3-Sec D (CSAI)'], hoursPerWeek: 3, venue: 'TB-114', group: 'Year 3 (5th Sem)' },
  { id: 'y3-cs3102-p', year: 'Year 3', code: 'CS3102-L', title: 'Full Stack Development Lab', type: 'lab', teacher: 'Mr. Gaurav Raj', sections: ['Y3-Sec A (CSE)', 'Y3-Sec B (CSE)', 'Y3-Sec C (CSAI)', 'Y3-Sec D (CSAI)'], hoursPerWeek: 2, venue: 'TB-114', group: 'Year 3 (5th Sem)' },
  { id: 'y3-ai3101-c', year: 'Year 3', code: 'AI3101', title: 'Deep Learning', type: 'theory', teacher: 'Dr. Akshat Agarwal', sections: ['Y3-Sec C (CSAI)'], hoursPerWeek: 3, group: 'Year 3 (5th Sem)' },
  { id: 'y3-ai3101-d', year: 'Year 3', code: 'AI3101', title: 'Deep Learning', type: 'theory', teacher: 'Mr. Mayank Kundalwal', sections: ['Y3-Sec D (CSAI)'], hoursPerWeek: 3, group: 'Year 3 (5th Sem)' },
  { id: 'y3-ai3102-abd', year: 'Year 3', code: 'AI3102', title: 'Artificial Intelligence', type: 'theory', teacher: 'Dr. Akshat Agarwal', sections: ['Y3-Sec A (CSE)', 'Y3-Sec B (CSE)', 'Y3-Sec D (CSAI)'], hoursPerWeek: 3, venue: 'IET-AMP', group: 'Year 3 (5th Sem)' },
  { id: 'y3-ai3102-c', year: 'Year 3', code: 'AI3102', title: 'Artificial Intelligence', type: 'theory', teacher: 'Dr. Devisha Tiwari', sections: ['Y3-Sec C (CSAI)'], hoursPerWeek: 3, group: 'Year 3 (5th Sem)' },
  { id: 'y3-ma3101-ab', year: 'Year 3', code: 'MA3101', title: 'Discrete Mathematics', type: 'theory', teacher: 'Dr. Jaya Gupta', sections: ['Y3-Sec A (CSE)', 'Y3-Sec B (CSE)'], hoursPerWeek: 3, group: 'Year 3 (5th Sem)' },
  { id: 'y3-ma3101-c', year: 'Year 3', code: 'MA3101', title: 'Discrete Mathematics', type: 'theory', teacher: 'DR. SUPRITA TALNIKAR', sections: ['Y3-Sec C (CSAI)'], hoursPerWeek: 3, group: 'Year 3 (5th Sem)' },
  { id: 'y3-ma3101-d', year: 'Year 3', code: 'MA3101', title: 'Discrete Mathematics', type: 'theory', teacher: 'Dr. Richa Sharma', sections: ['Y3-Sec D (CSAI)'], hoursPerWeek: 3, group: 'Year 3 (5th Sem)' },
  { id: 'y3-hs3101-ac', year: 'Year 3', code: 'HS3101', title: 'Understanding & Managing Conflicts', type: 'theory', teacher: 'Mr. Aman Mishra', sections: ['Y3-Sec A (CSE)', 'Y3-Sec C (CSAI)'], hoursPerWeek: 2, group: 'Year 3 (5th Sem)' },
  { id: 'y3-hs3101-bd', year: 'Year 3', code: 'HS3101', title: 'Understanding & Managing Conflicts', type: 'theory', teacher: 'Dr. Vijaylakshmi', sections: ['Y3-Sec B (CSE)', 'Y3-Sec D (CSAI)'], hoursPerWeek: 2, group: 'Year 3 (5th Sem)' }
];

const Y3_ALL = ['Y3-Sec A (CSE)', 'Y3-Sec B (CSE)', 'Y3-Sec C (CSAI)', 'Y3-Sec D (CSAI)'].join(', ');
const Y3_ABD = ['Y3-Sec A (CSE)', 'Y3-Sec B (CSE)', 'Y3-Sec D (CSAI)'].join(', ');

// Exact Seeded Multi-Year Slots (including 100% faithful transcription of the 4-Page 5th Semester PDF!)
export const MULTI_YEAR_SEED_SLOTS = [
  // --- Year 1 Sub-Section Lab Split Demo for Sec J ---
  { day: 'Wednesday', time: '15:00', roomId: 'TB-106', title: 'Programming-1 Lab (CS1139)', courseCode: 'CS1139-L', teacher: 'Dr. Surbhi Chhabra', facultyId: 'fac-4', batch: 'Sec J', subSection: 'Sec J1', type: 'Lab' },
  { day: 'Wednesday', time: '15:00', roomId: 'TB-102', title: 'Fundamentals of E. & E. Engineering Lab (EE1118)', courseCode: 'EE1118-L', teacher: 'Dr. Devika Kataria', facultyId: 'fac-3', batch: 'Sec J', subSection: 'Sec J2', type: 'Lab' },
  { day: 'Wednesday', time: '16:00', roomId: 'TB-106', title: 'Programming-1 Lab (CS1139)', courseCode: 'CS1139-L', teacher: 'Dr. Surbhi Chhabra', facultyId: 'fac-4', batch: 'Sec J', subSection: 'Sec J1', type: 'Lab' },
  { day: 'Wednesday', time: '16:00', roomId: 'TB-102', title: 'Fundamentals of E. & E. Engineering Lab (EE1118)', courseCode: 'EE1118-L', teacher: 'Dr. Devika Kataria', facultyId: 'fac-3', batch: 'Sec J', subSection: 'Sec J2', type: 'Lab' },

  // --- Year 2 Core Sample ---
  { day: 'Monday', time: '09:00', roomId: 'EB1-201', title: 'Operating Systems (CS2101)', courseCode: 'CS2101', teacher: 'Dr. Ritu Sharma', facultyId: 'fac-29', batch: 'Y2-CS-A', type: 'Lecture' },
  { day: 'Wednesday', time: '09:00', roomId: 'EB1-201', title: 'Operating Systems (CS2101)', courseCode: 'CS2101', teacher: 'Dr. Ritu Sharma', facultyId: 'fac-29', batch: 'Y2-CS-A', type: 'Lecture' },
  { day: 'Friday', time: '09:00', roomId: 'EB1-201', title: 'Operating Systems (CS2101)', courseCode: 'CS2101', teacher: 'Dr. Ritu Sharma', facultyId: 'fac-29', batch: 'Y2-CS-A', type: 'Lecture' },
  { day: 'Monday', time: '10:00', roomId: 'EB1-201', title: 'Database Management Systems (CS2102)', courseCode: 'CS2102', teacher: 'Dr. Vikram Rathore', facultyId: 'fac-30', batch: 'Y2-CS-A', type: 'Lecture' },
  { day: 'Tuesday', time: '10:00', roomId: 'EB1-201', title: 'Database Management Systems (CS2102)', courseCode: 'CS2102', teacher: 'Dr. Vikram Rathore', facultyId: 'fac-30', batch: 'Y2-CS-A', type: 'Lecture' },
  { day: 'Thursday', time: '10:00', roomId: 'EB1-201', title: 'Database Management Systems (CS2102)', courseCode: 'CS2102', teacher: 'Dr. Vikram Rathore', facultyId: 'fac-30', batch: 'Y2-CS-A', type: 'Lecture' },
  { day: 'Tuesday', time: '14:00', roomId: 'TB-204', title: 'Operating Systems Lab (CS2101-L)', courseCode: 'CS2101-L', teacher: 'Dr. Ritu Sharma', facultyId: 'fac-29', batch: 'Y2-CS-A', subSection: 'Y2-CS-A1', type: 'Lab' },
  { day: 'Tuesday', time: '15:00', roomId: 'TB-204', title: 'Operating Systems Lab (CS2101-L)', courseCode: 'CS2101-L', teacher: 'Dr. Ritu Sharma', facultyId: 'fac-29', batch: 'Y2-CS-A', subSection: 'Y2-CS-A1', type: 'Lab' },
  { day: 'Tuesday', time: '14:00', roomId: 'TB-206', title: 'DBMS Lab (CS2102-L)', courseCode: 'CS2102-L', teacher: 'Dr. Vikram Rathore', facultyId: 'fac-30', batch: 'Y2-CS-A', subSection: 'Y2-CS-A2', type: 'Lab' },
  { day: 'Tuesday', time: '15:00', roomId: 'TB-206', title: 'DBMS Lab (CS2102-L)', courseCode: 'CS2102-L', teacher: 'Dr. Vikram Rathore', facultyId: 'fac-30', batch: 'Y2-CS-A', subSection: 'Y2-CS-A2', type: 'Lab' },
  { day: 'Monday', time: '10:00', roomId: 'EB1-202', title: 'Operating Systems (CS2101)', courseCode: 'CS2101', teacher: 'Dr. Ritu Sharma', facultyId: 'fac-29', batch: 'Y2-CS-B', type: 'Lecture' },
  { day: 'Wednesday', time: '10:00', roomId: 'EB1-202', title: 'Operating Systems (CS2101)', courseCode: 'CS2101', teacher: 'Dr. Ritu Sharma', facultyId: 'fac-29', batch: 'Y2-CS-B', type: 'Lecture' },
  { day: 'Monday', time: '09:00', roomId: 'EB1-203', title: 'Signals & Systems (EC2101)', courseCode: 'EC2101', teacher: 'Dr. Rashmi Kushwaha', facultyId: 'fac-6', batch: 'Y2-ECE-A', type: 'Lecture' },
  { day: 'Wednesday', time: '09:00', roomId: 'EB1-203', title: 'Signals & Systems (EC2101)', courseCode: 'EC2101', teacher: 'Dr. Rashmi Kushwaha', facultyId: 'fac-6', batch: 'Y2-ECE-A', type: 'Lecture' },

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

  // 3. Sec A (CSE) Specific Classes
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

  // 4. Sec B (CSE) Specific Classes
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

  // 5. Sec C (CSAI) Specific Classes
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
  { day: 'Thursday', time: '14:00', roomId: 'EB2-105', title: 'Discrete Mathematics (MA3101)', courseCode: 'MA3101', teacher: 'DR. SUPRITA TALNIKAR', facultyId: 'fac-23', batch: 'Y3-Sec C (CSAI)', type: 'Lecture' },
  { day: 'Friday', time: '09:00', roomId: 'EB1-104', title: 'Deep Learning (AI3101)', courseCode: 'AI3101', teacher: 'Dr. Akshat Agarwal', facultyId: 'fac-34', batch: 'Y3-Sec C (CSAI)', type: 'Lecture' },
  { day: 'Friday', time: '10:00', roomId: 'EB2-106', title: 'Discrete Mathematics Tutorial (MA3101-T)', courseCode: 'MA3101-T', teacher: 'Dr. Anshu Yadav', facultyId: 'fac-18', batch: 'Y3-Sec C (CSAI)', subSection: 'C1', type: 'Tutorial' },
  { day: 'Friday', time: '14:00', roomId: 'EB2-105', title: 'Discrete Mathematics Tutorial (MA3101-T)', courseCode: 'MA3101-T', teacher: 'DR. SUPRITA TALNIKAR', facultyId: 'fac-23', batch: 'Y3-Sec C (CSAI)', subSection: 'C2', type: 'Tutorial' },
  { day: 'Friday', time: '15:00', roomId: 'EB2-105', title: 'Artificial Intelligence (AI3102)', courseCode: 'AI3102', teacher: 'Dr. Devisha Tiwari', facultyId: 'fac-13', batch: 'Y3-Sec C (CSAI)', type: 'Lecture' },

  // 6. Sec D (CSAI) Specific Classes
  { day: 'Monday', time: '09:00', roomId: 'EB2-206', title: 'Deep Learning (AI3101)', courseCode: 'AI3101', teacher: 'Mr. Mayank Kundalwal', facultyId: 'fac-15', batch: 'Y3-Sec D (CSAI)', type: 'Lecture' },
  { day: 'Monday', time: '10:00', roomId: 'TB-114', title: 'Discrete Mathematics (MA3101)', courseCode: 'MA3101', teacher: 'Dr. Richa Sharma', facultyId: 'fac-36', batch: 'Y3-Sec D (CSAI)', type: 'Lecture' },
  { day: 'Monday', time: '14:00', roomId: 'BYOD', title: 'Deep Learning Lab (AI3101-L)', courseCode: 'AI3101-L', teacher: 'Mr. Mayank Kundalwal', facultyId: 'fac-15', batch: 'Y3-Sec D (CSAI)', type: 'Lab' },
  { day: 'Monday', time: '15:00', roomId: 'BYOD', title: 'Deep Learning Lab (AI3101-L)', courseCode: 'AI3101-L', teacher: 'Mr. Mayank Kundalwal', facultyId: 'fac-15', batch: 'Y3-Sec D (CSAI)', type: 'Lab' },
  { day: 'Tuesday', time: '09:00', roomId: 'EB2-206', title: 'Discrete Mathematics (MA3101)', courseCode: 'MA3101', teacher: 'Dr. Richa Sharma', facultyId: 'fac-36', batch: 'Y3-Sec D (CSAI)', type: 'Lecture' },
  { day: 'Tuesday', time: '15:00', roomId: 'EB1-104', title: 'Discrete Mathematics Tutorial (MA3101-T)', courseCode: 'MA3101-T', teacher: 'Dr. Richa Sharma', facultyId: 'fac-36', batch: 'Y3-Sec D (CSAI)', subSection: 'D1', type: 'Tutorial' },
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
  // Basket A Wednesday Practical/Theory slots (11:00 & 12:00)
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
  ])
];
