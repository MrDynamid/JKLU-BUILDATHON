import * as XLSX from 'xlsx';
import { getFacultyShortCode } from '../data/multiYearData.js';

const VALID_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const DAY_ALIASES = {
  mon: 'Monday',
  monday: 'Monday',
  tue: 'Tuesday',
  tues: 'Tuesday',
  tuesday: 'Tuesday',
  wed: 'Wednesday',
  wednesday: 'Wednesday',
  thu: 'Thursday',
  thur: 'Thursday',
  thurs: 'Thursday',
  thursday: 'Thursday',
  fri: 'Friday',
  friday: 'Friday'
};

const VALID_SLOT_HOURS = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00'];

const HEADER_ALIASES = {
  facultyname: 'facultyName',
  faculty: 'facultyName',
  teacher: 'facultyName',
  instructor: 'facultyName',
  facultycode: 'facultyCode',
  shortCode: 'facultyCode',
  shortcode: 'facultyCode',
  initials: 'facultyCode',
  coursename: 'courseName',
  subject: 'courseName',
  subjectname: 'courseName',
  coursetitle: 'courseName',
  coursecode: 'courseCode',
  subjectcode: 'courseCode',
  code: 'courseCode',
  lecturehours: 'lectureHours',
  lectures: 'lectureHours',
  lh: 'lectureHours',
  theoryhours: 'lectureHours',
  labhours: 'labHours',
  labs: 'labHours',
  practicalhours: 'labHours',
  assignedsections: 'assignedSections',
  sections: 'assignedSections',
  section: 'assignedSections',
  batch: 'assignedSections',
  batches: 'assignedSections',
  subsectionsplit: 'subSectionSplit',
  subsection: 'subSectionSplit',
  split: 'subSectionSplit',
  unavailableslots: 'unavailableSlots',
  unavailable: 'unavailableSlots',
  blockedslots: 'unavailableSlots',
  blockedhours: 'unavailableSlots',
  year: 'year',
  preferredvenue: 'preferredVenue',
  venue: 'preferredVenue',
  room: 'preferredVenue'
};

function normalizeHeaderKey(header) {
  const clean = String(header || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
  return HEADER_ALIASES[clean] || null;
}

function normalizeHourToken(rawToken) {
  const s = String(rawToken || '').trim().toUpperCase();
  const match = s.match(/^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)?$/);
  if (!match) return null;
  let hr = parseInt(match[1], 10);
  const ap = match[3];
  if (ap === 'PM' && hr < 12) hr += 12;
  if (ap === 'AM' && hr === 12) hr = 0;
  return hr;
}

/**
 * Parses human-readable unavailability strings like:
 * "Mon 09:00-11:00; Fri 15:00" or "Tuesday 14:00, Wednesday 10:00-12:00"
 * into { blockedSlots: { Monday: ['09:00', '10:00'], ... }, warnings: [] }
 */
export function parseUnavailableSlotsString(raw) {
  const blockedSlots = {};
  const warnings = [];
  if (!raw || !String(raw).trim()) {
    return { blockedSlots, warnings };
  }

  const segments = String(raw)
    .split(/[;\n,]+/)
    .map((x) => x.trim())
    .filter(Boolean);

  let currentDay = null;
  for (const seg of segments) {
    // Extract optional day prefix
    const tokens = seg.split(/\s+/);
    let rest = seg;
    if (tokens.length >= 2) {
      const maybeDay = tokens[0].toLowerCase().replace(/[^a-z]/g, '');
      if (DAY_ALIASES[maybeDay]) {
        currentDay = DAY_ALIASES[maybeDay];
        rest = tokens.slice(1).join(' ');
      }
    }

    if (!currentDay) {
      warnings.push(`Missing day prefix in unavailable slot "${seg}" (expected e.g. "Mon 09:00-11:00").`);
      continue;
    }

    const rangeMatch = rest.match(/(\d{1,2}(?::\d{2})?\s*(?:AM|PM)?)\s*[-–to]+\s*(\d{1,2}(?::\d{2})?\s*(?:AM|PM)?)/i);
    if (rangeMatch) {
      const startH = normalizeHourToken(rangeMatch[1]);
      const endH = normalizeHourToken(rangeMatch[2]);
      if (startH === null || endH === null || endH <= startH) {
        warnings.push(`Invalid time range "${seg}". Use HH:00-HH:00 (e.g. 09:00-11:00).`);
        continue;
      }
      if (!blockedSlots[currentDay]) blockedSlots[currentDay] = [];
      for (let h = startH; h < endH; h += 1) {
        const slotId = `${String(h).padStart(2, '0')}:00`;
        if (VALID_SLOT_HOURS.includes(slotId)) {
          if (!blockedSlots[currentDay].includes(slotId)) {
            blockedSlots[currentDay].push(slotId);
          }
        } else if (h !== 12) {
          warnings.push(`Hour "${slotId}" in "${seg}" is outside scheduled teaching hours (09:00-17:00).`);
        }
      }
      continue;
    }

    const singleMatch = rest.match(/(\d{1,2}(?::\d{2})?\s*(?:AM|PM)?)/i);
    if (singleMatch) {
      const h = normalizeHourToken(singleMatch[1]);
      if (h === null) {
        warnings.push(`Could not parse hour in "${seg}".`);
        continue;
      }
      const slotId = `${String(h).padStart(2, '0')}:00`;
      if (VALID_SLOT_HOURS.includes(slotId)) {
        if (!blockedSlots[currentDay]) blockedSlots[currentDay] = [];
        if (!blockedSlots[currentDay].includes(slotId)) {
          blockedSlots[currentDay].push(slotId);
        }
      } else {
        warnings.push(`Slot "${slotId}" in "${seg}" is outside scheduled hours (09:00-11:00, 13:00-16:00).`);
      }
    } else {
      warnings.push(`Unrecognized unavailable window "${seg}".`);
    }
  }

  return { blockedSlots, warnings };
}

function inferYearFromSections(sections = [], explicitYear = '') {
  const yr = String(explicitYear || '').trim();
  if (/^(Year\s*)?1$/i.test(yr) || /1st|first/i.test(yr)) return 'Year 1';
  if (/^(Year\s*)?2$/i.test(yr) || /2nd|second|3rd\s*sem/i.test(yr)) return 'Year 2';
  if (/^(Year\s*)?3$/i.test(yr) || /3rd|third|5th\s*sem/i.test(yr)) return 'Year 3';
  if (/^(Year\s*)?4$/i.test(yr) || /4th|fourth|7th\s*sem/i.test(yr)) return 'Year 4';

  if (sections.some((s) => /^Y4-/i.test(s))) return 'Year 4';
  if (sections.some((s) => /^Y3-/i.test(s))) return 'Year 3';
  if (sections.some((s) => /^Y2-/i.test(s))) return 'Year 2';
  return 'Year 1';
}

function parseSplitFlag(raw) {
  const val = String(raw ?? '').trim().toLowerCase();
  if (!val || val === '1' || val === 'no' || val === 'false' || val === 'merged' || val === 'none') {
    return false;
  }
  if (val === '2' || val === 'yes' || val === 'true' || val === 'split') {
    return true;
  }
  return null;
}

/**
 * Parses an Excel (.xlsx/.xls) or CSV File / ArrayBuffer into structured rows,
 * intake courses, faculty availability overrides, and validation diagnostics.
 */
export function parseScheduleWorkbookBuffer(arrayBuffer, fileName = 'upload.xlsx') {
  const workbook = XLSX.read(arrayBuffer, { type: 'array' });
  const sheetName = workbook.SheetNames[0];
  if (!sheetName) {
    return {
      fileName,
      sheetName: '',
      rows: [],
      intakeCourses: [],
      facultyOverrides: [],
      errorsCount: 1,
      warningsCount: 0,
      globalErrors: ['Workbook contains no readable worksheets.']
    };
  }

  const sheet = workbook.Sheets[sheetName];
  const rawObjects = XLSX.utils.sheet_to_json(sheet, { defval: '' });

  if (!rawObjects.length) {
    return {
      fileName,
      sheetName,
      rows: [],
      intakeCourses: [],
      facultyOverrides: [],
      errorsCount: 1,
      warningsCount: 0,
      globalErrors: ['The uploaded sheet is empty. Add at least one course row below the column headers.']
    };
  }

  // Validate presence of core expected columns from first row keys
  const detectedFields = new Set(Object.keys(rawObjects[0]).map(normalizeHeaderKey).filter(Boolean));
  const missingColumns = [];
  if (!detectedFields.has('facultyName')) missingColumns.push('Faculty Name');
  if (!detectedFields.has('courseName')) missingColumns.push('Course Name');
  if (!detectedFields.has('courseCode')) missingColumns.push('Course Code');
  if (!detectedFields.has('assignedSections')) missingColumns.push('Assigned Sections');

  const globalErrors = missingColumns.length
    ? [`Missing required column header(s): ${missingColumns.join(', ')}. Download a sample template for exact headers.`]
    : [];

  const parsedRows = [];
  const intakeCourses = [];
  const facultyMap = new Map();

  rawObjects.forEach((rawRow, idx) => {
    const mapped = {};
    Object.entries(rawRow).forEach(([col, val]) => {
      const canonical = normalizeHeaderKey(col);
      if (canonical) mapped[canonical] = val;
    });

    const rowNumber = idx + 2; // 1-indexed header at row 1
    const errors = [];
    const warnings = [];

    const facultyName = String(mapped.facultyName || '').trim();
    const rawFacultyCode = String(mapped.facultyCode || '').trim();
    const courseName = String(mapped.courseName || '').trim();
    const courseCode = String(mapped.courseCode || '').trim().toUpperCase();
    const lectureHoursRaw = mapped.lectureHours === '' || mapped.lectureHours === undefined ? 0 : Number(mapped.lectureHours);
    const labHoursRaw = mapped.labHours === '' || mapped.labHours === undefined ? 0 : Number(mapped.labHours);
    const sections = String(mapped.assignedSections || '')
      .split(/[,;|]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    const preferredVenue = String(mapped.preferredVenue || '').trim();

    if (!facultyName) errors.push('Missing Faculty Name');
    if (!courseName) errors.push('Missing Course Name');
    if (!courseCode) errors.push('Missing Course Code');
    if (!sections.length) errors.push('No Assigned Sections provided');

    if (Number.isNaN(lectureHoursRaw) || lectureHoursRaw < 0 || !Number.isFinite(lectureHoursRaw)) {
      errors.push('Lecture Hours must be a non-negative number');
    }
    if (Number.isNaN(labHoursRaw) || labHoursRaw < 0 || !Number.isFinite(labHoursRaw)) {
      errors.push('Lab Hours must be a non-negative number');
    }
    const lectureHours = Number.isFinite(lectureHoursRaw) && lectureHoursRaw > 0 ? Math.round(lectureHoursRaw) : 0;
    const labHours = Number.isFinite(labHoursRaw) && labHoursRaw > 0 ? Math.round(labHoursRaw) : 0;

    if (lectureHours === 0 && labHours === 0) {
      errors.push('Total Lecture Hours + Lab Hours must be > 0');
    }

    const parsedSplit = parseSplitFlag(mapped.subSectionSplit);
    let isSubSectionSplit = false;
    if (parsedSplit === null) {
      warnings.push(`Unrecognized Sub-Section Split "${mapped.subSectionSplit}"; defaulted to 1 (Merged).`);
    } else {
      isSubSectionSplit = parsedSplit;
    }

    if (!rawFacultyCode && facultyName) {
      warnings.push(`Faculty Code missing; auto-generated "${getFacultyShortCode(facultyName)}".`);
    }

    const { blockedSlots, warnings: blockWarnings } = parseUnavailableSlotsString(mapped.unavailableSlots);
    warnings.push(...blockWarnings);

    if (labHours > 0 && labHours % 2 !== 0) {
      warnings.push(`Lab Hours (${labHours}) is odd; paired lab scheduling works best in 2-hour blocks.`);
    }

    const facultyCode = (rawFacultyCode || getFacultyShortCode(facultyName)).toUpperCase();
    const year = inferYearFromSections(sections, mapped.year);

    const status = errors.length > 0 ? 'error' : warnings.length > 0 ? 'warning' : 'valid';

    parsedRows.push({
      rowNumber,
      facultyName,
      facultyCode,
      courseName,
      courseCode,
      lectureHours,
      labHours,
      sections,
      isSubSectionSplit,
      blockedSlots,
      unavailableRaw: String(mapped.unavailableSlots || '').trim(),
      preferredVenue,
      year,
      status,
      errors,
      warnings
    });

    if (errors.length === 0) {
      if (lectureHours > 0) {
        intakeCourses.push({
          id: `xl-${rowNumber}-lec-${courseCode.toLowerCase()}`,
          year,
          code: courseCode,
          title: courseName,
          type: 'theory',
          teacher: facultyName,
          sections,
          hoursPerWeek: lectureHours,
          venue: preferredVenue || undefined,
          group: year === 'Year 1' ? 'Imported Group' : `${year} Imported`
        });
      }
      if (labHours > 0) {
        const labCode = courseCode.endsWith('-L') ? courseCode : `${courseCode}-L`;
        intakeCourses.push({
          id: `xl-${rowNumber}-lab-${courseCode.toLowerCase()}`,
          year,
          code: labCode,
          title: courseName.toLowerCase().includes('lab') ? courseName : `${courseName} Lab`,
          type: 'lab',
          teacher: facultyName,
          sections,
          hoursPerWeek: labHours,
          venue: preferredVenue || 'TB-106',
          isSubSectionSplit,
          group: year === 'Year 1' ? 'Imported Group' : `${year} Imported`
        });
      }

      const facKey = facultyName.toLowerCase();
      if (!facultyMap.has(facKey)) {
        facultyMap.set(facKey, {
          name: facultyName,
          shortCode: facultyCode,
          blockedSlots: {}
        });
      }
      const facEntry = facultyMap.get(facKey);
      VALID_DAYS.forEach((day) => {
        if (blockedSlots[day]?.length) {
          if (!facEntry.blockedSlots[day]) facEntry.blockedSlots[day] = [];
          blockedSlots[day].forEach((t) => {
            if (!facEntry.blockedSlots[day].includes(t)) facEntry.blockedSlots[day].push(t);
          });
        }
      });
    }
  });

  const errorsCount = globalErrors.length + parsedRows.filter((r) => r.status === 'error').length;
  const warningsCount = parsedRows.filter((r) => r.status === 'warning').length;

  return {
    fileName,
    sheetName,
    rows: parsedRows,
    intakeCourses,
    facultyOverrides: Array.from(facultyMap.values()),
    errorsCount,
    warningsCount,
    globalErrors
  };
}

export async function parseScheduleFile(file) {
  const buffer = await file.arrayBuffer();
  return parseScheduleWorkbookBuffer(buffer, file.name);
}

/**
 * Sample template datasets that match the official column specification
 */
export const SAMPLE_TEMPLATE_CATALOG = [
  {
    key: '1st_year_faculty',
    fileName: '1st_Year_BTech_Faculty_Intake.xlsx',
    publicPath: '/templates/1st_Year_BTech_Faculty_Intake.xlsx',
    title: '1st Year B.Tech Bulk Intake (Sec A-J)',
    description: 'Multi-section first-year load with Sec J1/J2 split labs and faculty unavailable slots.',
    rows: [
      {
        'Faculty Name': 'Dr. Devika Kataria',
        'Faculty Code': 'DK',
        'Course Name': 'Fundamentals of E. & E. Engineering',
        'Course Code': 'EE1118',
        'Lecture Hours': 3,
        'Lab Hours': 2,
        'Assigned Sections': 'Sec G, Sec J',
        'Sub-Section Split': '2',
        'Unavailable Slots': 'Mon 09:00-11:00; Thu 15:00'
      },
      {
        'Faculty Name': 'Dr. Surbhi Chhabra',
        'Faculty Code': 'SBC',
        'Course Name': 'Programming-1',
        'Course Code': 'CS1139',
        'Lecture Hours': 3,
        'Lab Hours': 2,
        'Assigned Sections': 'Sec H, Sec J',
        'Sub-Section Split': '1',
        'Unavailable Slots': 'Tue 14:00-16:00'
      },
      {
        'Faculty Name': 'Ms. Shobha Mangal',
        'Faculty Code': 'SBM',
        'Course Name': 'Calculus and Differential Equations',
        'Course Code': 'AS1109',
        'Lecture Hours': 4,
        'Lab Hours': 0,
        'Assigned Sections': 'Sec F, Sec J',
        'Sub-Section Split': '2',
        'Unavailable Slots': 'Wed 14:00-16:00'
      },
      {
        'Faculty Name': 'Dr. Abhinav Kumar Khorwal',
        'Faculty Code': 'AKK',
        'Course Name': 'Applied Physics',
        'Course Code': 'AS1108',
        'Lecture Hours': 3,
        'Lab Hours': 2,
        'Assigned Sections': 'Sec F, Sec J',
        'Sub-Section Split': '2',
        'Unavailable Slots': 'Fri 09:00-11:00'
      },
      {
        'Faculty Name': 'Dr. Akshay',
        'Faculty Code': 'AKY',
        'Course Name': 'Fundamentals of Prof. Communication',
        'Course Code': 'CC1110',
        'Lecture Hours': 3,
        'Lab Hours': 0,
        'Assigned Sections': 'Sec H, Sec J',
        'Sub-Section Split': '1',
        'Unavailable Slots': ''
      }
    ]
  },
  {
    key: '5th_sem_cse_csai',
    fileName: '5th_Sem_CSE_CSAI_Intake.xlsx',
    publicPath: '/templates/5th_Sem_CSE_CSAI_Intake.xlsx',
    title: '3rd Year (5th Sem) CSE & CSAI Intake',
    description: 'Core + split tutorial courses across Y3-Sec A/B (CSE) & Y3-Sec C/D (CSAI) with blocked windows.',
    rows: [
      {
        'Faculty Name': 'Mr. Gaurav Raj',
        'Faculty Code': 'GRJ',
        'Course Name': 'Algorithms & Competitive Programming',
        'Course Code': 'CS1140',
        'Lecture Hours': 3,
        'Lab Hours': 2,
        'Assigned Sections': 'Y3-Sec A (CSE), Y3-Sec B (CSE)',
        'Sub-Section Split': '1',
        'Unavailable Slots': 'Mon 13:00-15:00'
      },
      {
        'Faculty Name': 'Dr. Richa Sharma',
        'Faculty Code': 'RCS',
        'Course Name': 'Full Stack Web Development',
        'Course Code': 'CS3102',
        'Lecture Hours': 3,
        'Lab Hours': 2,
        'Assigned Sections': 'Y3-Sec A (CSE), Y3-Sec C (CSAI)',
        'Sub-Section Split': '1',
        'Unavailable Slots': 'Thu 09:00-11:00'
      },
      {
        'Faculty Name': 'Dr. Ashish Jain',
        'Faculty Code': 'ASJ',
        'Course Name': 'Machine Learning & Pattern Recognition',
        'Course Code': 'AI3102',
        'Lecture Hours': 3,
        'Lab Hours': 0,
        'Assigned Sections': 'Y3-Sec A (CSE), Y3-Sec B (CSE), Y3-Sec D (CSAI)',
        'Sub-Section Split': '1',
        'Unavailable Slots': 'Wed 09:00-10:00'
      },
      {
        'Faculty Name': 'Dr. Jaya Gupta',
        'Faculty Code': 'JYG',
        'Course Name': 'Discrete Mathematics',
        'Course Code': 'MA3101',
        'Lecture Hours': 3,
        'Lab Hours': 0,
        'Assigned Sections': 'Y3-Sec C (CSAI), Y3-Sec D (CSAI)',
        'Sub-Section Split': '2',
        'Unavailable Slots': 'Fri 14:00-16:00'
      },
      {
        'Faculty Name': 'Dr. Monika Soni',
        'Faculty Code': 'MNS',
        'Course Name': 'Innovation & Entrepreneurship',
        'Course Code': 'HS3101',
        'Lecture Hours': 2,
        'Lab Hours': 0,
        'Assigned Sections': 'Y3-Sec B (CSE), Y3-Sec D (CSAI)',
        'Sub-Section Split': '1',
        'Unavailable Slots': ''
      }
    ]
  },
  {
    key: 'single_faculty',
    fileName: 'Single_Faculty_Custom_Timetable.xlsx',
    publicPath: '/templates/Single_Faculty_Custom_Timetable.xlsx',
    title: 'Single-Faculty Personal Schedule Sheet',
    description: 'Compact faculty-submitted Excel sheet to auto-generate one professor’s personal timetable without clashes.',
    rows: [
      {
        'Faculty Name': 'Dr. Amar Nath Patra',
        'Faculty Code': 'ANP',
        'Course Name': 'Programming-1',
        'Course Code': 'CS1139',
        'Lecture Hours': 3,
        'Lab Hours': 2,
        'Assigned Sections': 'Sec A, Sec I',
        'Sub-Section Split': '1',
        'Unavailable Slots': 'Mon 09:00-11:00; Wed 15:00'
      },
      {
        'Faculty Name': 'Dr. Amar Nath Patra',
        'Faculty Code': 'ANP',
        'Course Name': 'Data Structures & Problem Solving',
        'Course Code': 'CS2104',
        'Lecture Hours': 3,
        'Lab Hours': 2,
        'Assigned Sections': 'Y2-CS-A',
        'Sub-Section Split': '2',
        'Unavailable Slots': 'Mon 09:00-11:00; Wed 15:00'
      }
    ]
  }
];

export function downloadSampleExcelTemplate(templateKey = '1st_year_faculty') {
  const tpl = SAMPLE_TEMPLATE_CATALOG.find((t) => t.key === templateKey) || SAMPLE_TEMPLATE_CATALOG[0];
  const ws = XLSX.utils.json_to_sheet(tpl.rows);
  ws['!cols'] = [
    { wch: 28 }, // Faculty Name
    { wch: 14 }, // Faculty Code
    { wch: 36 }, // Course Name
    { wch: 14 }, // Course Code
    { wch: 14 }, // Lecture Hours
    { wch: 12 }, // Lab Hours
    { wch: 28 }, // Assigned Sections
    { wch: 18 }, // Sub-Section Split
    { wch: 28 }  // Unavailable Slots
  ];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Faculty_Intake');
  XLSX.writeFile(wb, tpl.fileName);
  return tpl.fileName;
}
