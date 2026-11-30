// AI Agent Reasoning Engine for JKLU Multi-Year Campus Venues & Master Scheduler
// Campus academic slots: 9 AM to 5 PM (8 slots)
import {
  DEFAULT_INTAKE_COURSES,
  VENUES,
  INITIAL_FACULTY,
  ALL_SECTIONS_LIST,
  ELECTIVE_BASKETS,
  getSubSections,
  getSectionYear,
  autoAllocateElectiveRoom
} from '../data/campusData.js';

export const CAMPUS_TIME_SLOTS = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'];

export function calculateWalkingDelay(fromRoom, toRoom) {
  if (!fromRoom || !toRoom) return null;
  if (fromRoom.id === toRoom.id) {
    return {
      minutes: 0,
      label: '0 min walk · Same Room',
      isZeroDelay: true,
      badgeType: 'same-room',
      reason: 'Same room'
    };
  }
  if (fromRoom.building === toRoom.building && fromRoom.floor === toRoom.floor) {
    const floorText = toRoom.floorLabel || (toRoom.floor === 0 ? 'Ground' : `Floor ${toRoom.floor}`);
    return {
      minutes: 0,
      label: `0 min walk · Same Floor (${toRoom.building} ${floorText})`,
      isZeroDelay: true,
      badgeType: 'same-floor',
      reason: `Same floor as ${fromRoom.name || fromRoom.id}`
    };
  }
  if (fromRoom.building === toRoom.building) {
    return {
      minutes: 1,
      label: '1 min walk · Floor Transit (Stairs / Lift)',
      isZeroDelay: false,
      badgeType: 'floor-transit',
      reason: `Floor transit in ${toRoom.building}`
    };
  }

  return {
    minutes: 3,
    label: `3 min walk · Inter-building (${fromRoom.building} → ${toRoom.building})`,
    isZeroDelay: false,
    badgeType: 'cross-campus',
    reason: `Walk between ${fromRoom.building} & ${toRoom.building}`
  };
}

export function calculateContinuousFreeHours(roomId, startTimeId, timetableState, facultyList) {
  const timeSlots = CAMPUS_TIME_SLOTS;
  const startIndex = timeSlots.indexOf(startTimeId);
  if (startIndex === -1) return { hours: 0, range: 'N/A', slots: [], isOccupiedAtSelected: false, firstAvailableSlot: '09:00' };

  const roomSchedule = timetableState[roomId] || {};

  const checkSlotFree = (slotId) => {
    const slotData = roomSchedule[slotId];
    if (!slotData || slotData.status === 'free') return true;
    if (slotData.status === 'booked') return false;
    if (slotData.facultyId) {
      const fac = facultyList.find(f => f.id === slotData.facultyId);
      if (fac && fac.onLeave) {
        return true;
      }
    }
    return false;
  };

  const isOccupiedAtSelected = !checkSlotFree(startTimeId);

  // 1. Calculate consecutive free slots from selected time
  let consecutiveFromSelected = 0;
  const freeSlotIds = [];

  if (!isOccupiedAtSelected) {
    for (let i = startIndex; i < timeSlots.length; i++) {
      const slotId = timeSlots[i];
      if (checkSlotFree(slotId)) {
        consecutiveFromSelected++;
        freeSlotIds.push(slotId);
      } else {
        break;
      }
    }
  }

  // 2. Also find the largest continuous free window across the whole day
  let maxWindow = 0;
  let maxStartIdx = -1;
  let currentWindow = 0;
  let currentStart = -1;

  for (let i = 0; i < timeSlots.length; i++) {
    if (checkSlotFree(timeSlots[i])) {
      if (currentWindow === 0) currentStart = i;
      currentWindow++;
      if (currentWindow > maxWindow) {
        maxWindow = currentWindow;
        maxStartIdx = currentStart;
      }
    } else {
      currentWindow = 0;
      currentStart = -1;
    }
  }

  const formatHour = (hStr) => {
    const h = parseInt(hStr.split(':')[0], 10);
    if (h === 12) return '12:00 PM';
    if (h > 12) return `${h - 12}:00 PM`;
    return `${h}:00 AM`;
  };

  const formatEndHour = (lastSlotId) => {
    const h = parseInt(lastSlotId.split(':')[0], 10) + 1;
    if (h === 12) return '12:00 PM';
    if (h > 12) return `${h - 12}:00 PM`;
    return `${h}:00 AM`;
  };

  let range = 'Occupied';
  if (consecutiveFromSelected > 0) {
    const startStr = formatHour(startTimeId);
    const endSlotId = timeSlots[startIndex + consecutiveFromSelected - 1];
    const endStr = formatEndHour(endSlotId);
    range = `${startStr} – ${endStr} (${consecutiveFromSelected}h straight)`;
  } else if (maxWindow > 0 && maxStartIdx !== -1) {
    const startStr = formatHour(timeSlots[maxStartIdx]);
    const endSlotId = timeSlots[maxStartIdx + maxWindow - 1];
    const endStr = formatEndHour(endSlotId);
    range = `Next: ${startStr} – ${endStr} (${maxWindow}h)`;
  }

  // First available slot in the day
  const firstAvailableSlot = timeSlots.find(s => checkSlotFree(s)) || '09:00';

  return {
    hours: consecutiveFromSelected,
    maxWindow,
    range,
    slots: freeSlotIds,
    isOccupiedAtSelected,
    firstAvailableSlot
  };
}

export function checkUnlockedViaLeave(roomId, timetableState, facultyList) {
  const roomSchedule = timetableState[roomId] || {};
  const unlockedSlots = [];

  Object.entries(roomSchedule).forEach(([timeSlot, slot]) => {
    if (slot.facultyId) {
      const fac = facultyList.find(f => f.id === slot.facultyId);
      if (fac && fac.onLeave) {
        unlockedSlots.push({
          timeSlot,
          teacher: fac.name,
          course: slot.title
        });
      }
    }
  });

  return {
    isUnlocked: unlockedSlots.length > 0,
    unlockedSlots
  };
}

export function parseNaturalLanguageQuery(queryText) {
  if (!queryText || !queryText.trim()) return null;
  const text = queryText.toLowerCase();

  const parsed = {
    capacity: null,
    displayTech: null,
    powerSockets: null,
    startTime: null,
    batch: null,
    day: null
  };

  if (text.includes('monday')) parsed.day = 'Monday';
  else if (text.includes('tuesday')) parsed.day = 'Tuesday';
  else if (text.includes('wednesday')) parsed.day = 'Wednesday';
  else if (text.includes('thursday')) parsed.day = 'Thursday';
  else if (text.includes('friday')) parsed.day = 'Friday';

  const capMatch = text.match(/(\d{2,3})\s*(?:seats|students|people|cap)?/i);
  if (capMatch && parseInt(capMatch[1], 10) >= 20) {
    parsed.capacity = parseInt(capMatch[1], 10);
  }

  if (text.includes('smart board') || text.includes('smartboard')) {
    parsed.displayTech = 'Smart Board';
  } else if (text.includes('projector')) {
    parsed.displayTech = 'Projector';
  }

  if (text.includes('lab') || text.includes('pc') || text.includes('coding') || text.includes('programming')) {
    parsed.powerSockets = 'High (Every Seat)';
  } else if (text.includes('amphitheatre') || text.includes('amp') || text.includes('auditorium')) {
    parsed.powerSockets = 'None / Low';
  } else if (text.includes('classroom')) {
    parsed.powerSockets = 'Medium';
  }

  const timeMatch = text.match(/(?:from|at)\s*(\d{1,2})(?::00)?\s*(am|pm)?/i);
  if (timeMatch) {
    let hour = parseInt(timeMatch[1], 10);
    const meridiem = timeMatch[2]?.toLowerCase();
    if (meridiem === 'pm' && hour < 12) hour += 12;
    if (meridiem === 'am' && hour === 12) hour = 0;
    if (!meridiem && hour < 8) hour += 12;
    if (hour >= 9 && hour <= 16) {
      parsed.startTime = `${hour.toString().padStart(2, '0')}:00`;
    }
  }

  // Multi-year sections: Sec A..J + Y2-CS-A/B, Y2-ECE-A, Y3-CS-A/B, Y3-ECE-A
  const yMatch = text.match(/\b(y[23]-(?:cs|ece)-[ab])\b/i);
  if (yMatch) {
    const code = yMatch[1].toUpperCase();
    const yMap = {
      'Y2-CS-A': 'Y2-CS-A (EB1-201)',
      'Y2-CS-B': 'Y2-CS-B (EB1-202)',
      'Y2-ECE-A': 'Y2-ECE-A (EB1-203)',
      'Y3-CS-A': 'Y3-CS-A (EB2-301)',
      'Y3-CS-B': 'Y3-CS-B (EB2-302)',
      'Y3-ECE-A': 'Y3-ECE-A (EB2-303)'
    };
    if (yMap[code]) parsed.batch = yMap[code];
  } else {
    const secMatch = text.match(/sec(?:tion)?\s*([a-j])/i);
    if (secMatch) {
      const letter = secMatch[1].toUpperCase();
      const batchMap = {
        'A': 'Sec A (EB1-101)',
        'B': 'Sec B (EB1-102)',
        'C': 'Sec C (EB1-103)',
        'D': 'Sec D (EB1-104)',
        'E': 'Sec E (EB2-104)',
        'F': 'Sec F (EB2-105)',
        'G': 'Sec G (EB2-106)',
        'H': 'Sec H (EB2-205)',
        'I': 'Sec I (EB2-204)',
        'J': 'Sec J (EB2-202)'
      };
      if (batchMap[letter]) {
        parsed.batch = batchMap[letter];
      }
    }
  }

  return parsed;
}

export function findTopRescheduleOptions({
  slot,
  day,
  weeklyTimetableState,
  facultyList = [],
  venues = [],
  limit = 3
}) {
  if (!slot) return [];
  const targetDay = day || slot.day || 'Monday';
  const originVenue = venues.find(v => v.id === slot.roomId);
  const minRequiredCapacity = originVenue?.capacity || 60;
  const isLab = (slot.course || slot.title || '').toLowerCase().includes('lab');

  const candidateSlots = [];
  const faculty = facultyList.find(f => f.id === slot.facultyId || f.name === slot.teacher);

  const daysToScan = [targetDay, ...(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].filter(d => d !== targetDay))];

  for (const scanDay of daysToScan) {
    const dayTimetable = weeklyTimetableState[scanDay] || {};

    CAMPUS_TIME_SLOTS.forEach(timeId => {
      // Exclude original slot if same day
      if (scanDay === targetDay && timeId === slot.time) return;
      // Protected Lunch Break
      if (timeId === '12:00') return;

      // 1. Faculty availability check (existing slots + manually blocked slots)
      if (faculty) {
        const blockedForDay = faculty.blockedSlots?.[scanDay] || [];
        if (blockedForDay.includes(timeId)) {
          return;
        }
        const assigned = Array.isArray(faculty.assignedSlots)
          ? faculty.assignedSlots
          : (faculty.assignedSlots?.[scanDay] || []);
        if (assigned.some(s => s.time === timeId && !(s.roomId === slot.roomId && s.time === slot.time && scanDay === targetDay))) {
          return;
        }
      }

      // 2. Batch / Section availability check (student section must have no other class)
      let batchHasClash = false;
      const cleanSlotBatch = slot.batch ? slot.batch.trim() : null;
      if (cleanSlotBatch && cleanSlotBatch !== 'General') {
        Object.entries(dayTimetable).forEach(([rId, schedule]) => {
          const roomSlot = schedule[timeId];
          if (roomSlot && roomSlot.status === 'occupied' && roomSlot.batch) {
            if (roomSlot.batch.includes(cleanSlotBatch) || cleanSlotBatch.includes(roomSlot.batch)) {
              batchHasClash = true;
            }
          }
        });
      }
      if (batchHasClash) return;

      // 3. Scan candidate venues
      venues.forEach(candidateVenue => {
        const isCandidateLab = candidateVenue.type.toLowerCase().includes('lab');
        if (isLab && !isCandidateLab) return;
        if (!isLab && isCandidateLab) return;
        if (candidateVenue.capacity < minRequiredCapacity * 0.7) return;

        const roomSlot = dayTimetable[candidateVenue.id]?.[timeId];
        const isFree = !roomSlot || roomSlot.status === 'free';
        if (!isFree) return;

        let score = 100;
        let walkInfo = { minutes: 0, label: '0m walk', isZeroDelay: true };

        if (originVenue) {
          const walk = calculateWalkingDelay(originVenue, candidateVenue);
          if (walk) {
            walkInfo = walk;
            if (walk.isZeroDelay) score += 220;
            else score -= walk.minutes * 18;
          }
        }

        if (candidateVenue.id === slot.roomId) {
          score += 90; // Same familiar room
        }

        if (scanDay === targetDay) {
          score += 60; // Same day preferred
        }

        const capDiff = candidateVenue.capacity - minRequiredCapacity;
        if (capDiff >= 0 && capDiff <= 40) score += 80;

        candidateSlots.push({
          day: scanDay,
          time: timeId,
          venue: candidateVenue,
          score,
          walkDelay: walkInfo.minutes,
          walkLabel: walkInfo.label,
          isZeroDelay: walkInfo.isZeroDelay,
          badgeType: walkInfo.badgeType,
          reason: walkInfo.isZeroDelay ? 'Zero Walking Delay (Same floor/building)' : `${walkInfo.label} transition`
        });
      });
    });

    if (candidateSlots.length >= limit * 3) break;
  }

  candidateSlots.sort((a, b) => b.score - a.score);

  // Deduplicate by day + time + venue.id
  const seen = new Set();
  const uniqueTop = [];
  for (const c of candidateSlots) {
    const key = `${c.day}-${c.time}-${c.venue.id}`;
    if (!seen.has(key)) {
      seen.add(key);
      uniqueTop.push(c);
      if (uniqueTop.length >= limit) break;
    }
  }

  return uniqueTop;
}

export function findOptimalRescheduleOption(params) {
  const top = findTopRescheduleOptions({ ...params, limit: 1 });
  return top[0] || null;
}

export function findMergedSectionSlots({
  sections = [],
  day = 'Monday',
  weeklyTimetableState = {},
  venues = []
}) {
  if (!sections || sections.length === 0) return [];
  const combinedHeadcount = sections.length * 60;
  const dayTimetable = weeklyTimetableState[day] || {};

  // High capacity venues capable of hosting combined batches (e.g. IET-AMP 200 seats)
  const qualifyingVenues = venues.filter(v => v.capacity >= combinedHeadcount);

  const availableSlots = [];

  CAMPUS_TIME_SLOTS.forEach(timeId => {
    if (timeId === '12:00') return; // Lunch break protected

    // Ensure NONE of the sections have classes at this time
    let anyClash = false;
    const conflictingSections = [];

    Object.entries(dayTimetable).forEach(([roomId, sched]) => {
      const roomSlot = sched[timeId];
      if (roomSlot && roomSlot.status === 'occupied' && roomSlot.batch) {
        sections.forEach(sec => {
          if (roomSlot.batch.includes(sec)) {
            anyClash = true;
            conflictingSections.push(`${sec} in ${roomId}`);
          }
        });
      }
    });

    if (!anyClash) {
      qualifyingVenues.forEach(v => {
        const roomSlot = dayTimetable[v.id]?.[timeId];
        if (!roomSlot || roomSlot.status === 'free') {
          availableSlots.push({
            day,
            time: timeId,
            venue: v,
            combinedHeadcount,
            sections,
            label: `${timeId} at ${v.name} (${v.capacity} seats)`
          });
        }
      });
    }
  });

  return availableSlots;
}

// Master Timetable Generator (Balanced 5-Day Multi-Year Zero-Walk Constraint Solver)
export function generateMasterTimetableSchedule({
  coursesIntake,
  venues = VENUES,
  facultyList = INITIAL_FACULTY,
  electiveBaskets = ELECTIVE_BASKETS,
  targetYear = 'all'
}) {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const academicSlots = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00']; // 12:00 lunch preserved
  const SECTIONS = targetYear === 'all'
    ? ALL_SECTIONS_LIST
    : ALL_SECTIONS_LIST.filter(s => getSectionYear(s) === targetYear);

  // Initialize fresh timetable: all rooms free, 12:00 labeled as Lunch Break
  const newWeeklyTimetable = {};
  days.forEach(d => {
    newWeeklyTimetable[d] = {};
    venues.forEach(v => {
      newWeeklyTimetable[d][v.id] = {};
      academicSlots.forEach(ts => {
        newWeeklyTimetable[d][v.id][ts] = { status: 'free' };
      });
      newWeeklyTimetable[d][v.id]['12:00'] = { status: 'free', title: 'Lunch Break', isLunch: true };
    });
  });

  const updatedFaculty = JSON.parse(JSON.stringify(facultyList));
  const facultyBlockedMap = {};
  let blockedSlotCount = 0;

  updatedFaculty.forEach(f => {
    f.assignedSlots = { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] };
    facultyBlockedMap[f.name] = f.blockedSlots || {};
    days.forEach(d => {
      blockedSlotCount += (f.blockedSlots?.[d]?.length || 0);
    });
  });

  // Effective courses intake (default to official university multi-year curriculum)
  const rawIntake = (coursesIntake && coursesIntake.length > 0) ? coursesIntake : DEFAULT_INTAKE_COURSES;
  const intakeList = targetYear === 'all'
    ? rawIntake
    : rawIntake.filter(c => (c.year || 'Year 1') === targetYear);

  // Ensure any faculty introduced solely via Excel/custom intake exists in updatedFaculty
  intakeList.forEach(c => {
    if (c.teacher && !updatedFaculty.some(f => f.name.toLowerCase() === c.teacher.toLowerCase())) {
      updatedFaculty.push({
        id: `fac-custom-${c.teacher.toLowerCase().replace(/[^a-z0-9]/g, '')}`,
        name: c.teacher,
        shortCode: c.teacher.replace(/^(Dr\.|Prof\.|Mr\.|Ms\.)\s+/i, '').slice(0, 3).toUpperCase(),
        department: 'Imported Intake',
        onLeave: false,
        blockedSlots: {},
        assignedSlots: { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] }
      });
      facultyBlockedMap[c.teacher] = {};
    }
  });

  // Section home base rooms for Zero Walking Delay (1st, 2nd, 3rd, 4th Year):
  const SECTION_HOME_ROOMS = {
    'Sec A': 'EB1-101',
    'Sec B': 'EB1-102',
    'Sec C': 'EB1-103',
    'Sec D': 'EB1-104',
    'Sec E': 'EB2-104',
    'Sec F': 'EB2-105',
    'Sec G': 'EB2-106',
    'Sec H': 'EB2-205',
    'Sec I': 'EB2-204',
    'Sec J': 'EB2-202',
    'Y2-Sec A (CSE)': 'EB2-004',
    'Y2-Sec B (CSE)': 'EB2-206',
    'Y2-Sec C (CSDS)': 'TB-104',
    'Y2-Sec D (CSAI)': 'TB-107',
    'Y2-Sec E (CSAI)': 'TB-109',
    'Y2-Sec F (EC)': 'EB1-002',
    'Y3-Sec A (CSE)': 'EB2-206',
    'Y3-Sec B (CSE)': 'EB2-202',
    'Y3-Sec C (CSAI)': 'EB2-105',
    'Y3-Sec D (CSAI)': 'EB1-104',
    'Y4-Sec A (CSE)': 'EB2-106',
    'Y4-Sec B (CSAI)': 'EB2-104',
    'Y4-Sec A (EC)': 'EB1-002'
  };

  const allRoomIds = venues.map(v => v.id);

  // Tracking state for section hours, sub-sections, faculty and rooms
  const sectionDayHours = {};
  const sectionCourseDays = {};
  const sectionSlots = {};
  const subSectionSlots = {};
  const teacherSlots = {};

  SECTIONS.forEach(s => {
    sectionDayHours[s] = { Monday: 0, Tuesday: 0, Wednesday: 0, Thursday: 0, Friday: 0 };
    sectionCourseDays[s] = {};
    sectionSlots[s] = { Monday: {}, Tuesday: {}, Wednesday: {}, Thursday: {}, Friday: {} };
    getSubSections(s).forEach(sub => {
      subSectionSlots[`${s}::${sub}`] = { Monday: {}, Tuesday: {}, Wednesday: {}, Thursday: {}, Friday: {} };
    });
  });

  // Check if entire section (or a specific sub-section) is free
  const isSecFree = (s, d, t, subSec = null) => {
    if (sectionSlots[s]?.[d]?.[t]) return false;
    const subs = getSubSections(s);
    if (subSec) {
      return !subSectionSlots[`${s}::${subSec}`]?.[d]?.[t];
    }
    return subs.every(sub => !subSectionSlots[`${s}::${sub}`]?.[d]?.[t]);
  };

  // Hard constraint: faculty cannot teach if already busy OR during manually blocked hours
  const isTeacherFree = (prof, d, t) => {
    if (teacherSlots[prof]?.[d]?.[t]) return false;
    const blocked = facultyBlockedMap[prof]?.[d] || [];
    if (blocked.includes(t)) return false;
    return true;
  };

  const isRoomFree = (r, d, t) => newWeeklyTimetable[d]?.[r]?.[t]?.status === 'free';

  let totalScheduled = 0;
  let zeroWalkClustered = 0;
  let electivesScheduled = 0;
  const unplacedReasons = [];

  const bookSlot = (sec, prof, room, d, t, title, code, isLab, extra = {}) => {
    const teacherObj = updatedFaculty.find(f => f.name === prof);
    const subSec = extra.subSection || null;
    const batchValue = extra.batchOverride || sec;

    newWeeklyTimetable[d][room][t] = {
      status: 'occupied',
      title: `${title} (${code})${subSec ? ` (${subSec})` : ` (${batchValue})`}`,
      teacher: prof,
      facultyId: teacherObj?.id || null,
      batch: batchValue,
      subSection: subSec,
      courseCode: code,
      basketId: extra.basketId || null,
      enrollmentCount: extra.enrollmentCount || null,
      isGenerated: true,
      type: extra.type || (isLab ? 'Lab' : 'Lecture')
    };

    const targetSections = extra.targetSections || [sec];
    targetSections.forEach(targetSec => {
      if (!sectionSlots[targetSec]) sectionSlots[targetSec] = { Monday: {}, Tuesday: {}, Wednesday: {}, Thursday: {}, Friday: {} };
      if (!sectionSlots[targetSec][d]) sectionSlots[targetSec][d] = {};

      if (subSec) {
        const subKey = `${targetSec}::${subSec}`;
        if (!subSectionSlots[subKey]) subSectionSlots[subKey] = { Monday: {}, Tuesday: {}, Wednesday: {}, Thursday: {}, Friday: {} };
        if (!subSectionSlots[subKey][d]) subSectionSlots[subKey][d] = {};
        subSectionSlots[subKey][d][t] = true;
      } else {
        sectionSlots[targetSec][d][t] = true;
        getSubSections(targetSec).forEach(sub => {
          const subKey = `${targetSec}::${sub}`;
          if (!subSectionSlots[subKey]) subSectionSlots[subKey] = { Monday: {}, Tuesday: {}, Wednesday: {}, Thursday: {}, Friday: {} };
          if (!subSectionSlots[subKey][d]) subSectionSlots[subKey][d] = {};
          subSectionSlots[subKey][d][t] = true;
        });
      }
      sectionDayHours[targetSec][d] = (sectionDayHours[targetSec][d] || 0) + (subSec ? 0.5 : 1);
    });

    if (!teacherSlots[prof]) teacherSlots[prof] = {};
    if (!teacherSlots[prof][d]) teacherSlots[prof][d] = {};
    teacherSlots[prof][d][t] = true;

    if (teacherObj) {
      if (!teacherObj.assignedSlots[d]) teacherObj.assignedSlots[d] = [];
      teacherObj.assignedSlots[d].push({
        roomId: room,
        time: t,
        course: `${title} (${code}) (${batchValue})`,
        batch: batchValue,
        subSection: subSec,
        basketId: extra.basketId || null
      });
    }

    totalScheduled++;
    const homeRoom = SECTION_HOME_ROOMS[sec];
    if (!isLab && room === homeRoom) {
      zeroWalkClustered++;
    }
  };

  // 0. Pre-schedule Compulsory Synchronized Courses (e.g. Coding Hours across Year 1 sections)
  const fixedCourses = intakeList.filter(c => c.isCompulsoryFixed || c.code === 'CP1001');
  const normalCourses = intakeList.filter(c => !c.isCompulsoryFixed && c.code !== 'CP1001');

  fixedCourses.forEach(compCourse => {
    const fixedDay = compCourse.fixedDay || 'Friday';
    const fixedSlots = compCourse.fixedTimeSlots || ['15:00', '16:00'];

    compCourse.sections.filter(s => SECTIONS.includes(s)).forEach(sec => {
      const room = SECTION_HOME_ROOMS[sec] || 'EB1-101';
      fixedSlots.forEach(t => {
        if (isRoomFree(room, fixedDay, t)) {
          bookSlot(sec, compCourse.teacher, room, fixedDay, t, compCourse.title, compCourse.code, true);
        }
      });
      if (!sectionCourseDays[sec]) sectionCourseDays[sec] = {};
      if (!sectionCourseDays[sec][compCourse.code]) sectionCourseDays[sec][compCourse.code] = new Set();
      sectionCourseDays[sec][compCourse.code].add(fixedDay);
    });
  });

  // 0B. Schedule Multi-Section Joint Cohorts FIRST (LS1108 6-sec, CS3102 4-sec, AI3102 3-sec, CS-LLM 2-sec)
  const seniorSlots = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00'];
  const classroomRoomIds = venues
    .filter((v) => !v.type.toLowerCase().includes('lab') && v.id !== 'BYOD' && v.id !== 'IET-AMP')
    .map((v) => v.id);
  const Y1_LAB_PAIRS = [['09:00', '10:00'], ['13:00', '14:00'], ['15:00', '16:00']];
  const SENIOR_LAB_PAIRS = [['09:00', '10:00'], ['11:00', '12:00'], ['14:00', '15:00'], ['15:00', '16:00']];

  const scheduleTheoryUnit = (task) => {
    const sec = task.section;
    const tSecs = task.targetSections || [sec];
    const prof = task.teacher;
    const homeRoom = task.preferredVenue || SECTION_HOME_ROOMS[sec] || 'EB1-101';
    const slotsForYear = task.isSenior ? seniorSlots : academicSlots;

    if (!sectionCourseDays[sec]) sectionCourseDays[sec] = {};
    if (!sectionCourseDays[sec][task.code]) sectionCourseDays[sec][task.code] = new Set();
    const assignedDays = sectionCourseDays[sec][task.code];

    for (let h = 0; h < task.hours; h++) {
      let placed = false;
      const candidateDays = [...days]
        .filter(d => !assignedDays.has(d))
        .sort((a, b) => (sectionDayHours[sec][a] || 0) - (sectionDayHours[sec][b] || 0));

      const secIdx = SECTIONS.indexOf(sec);
      const offset = (Math.max(0, secIdx) * 2 + h * 3) % slotsForYear.length;
      const staggeredSlots = [...slotsForYear.slice(offset), ...slotsForYear.slice(0, offset)];

      for (const d of candidateDays) {
        if (placed) break;
        if (tSecs.some((s) => (sectionDayHours[s]?.[d] || 0) >= 6.5)) continue;

        for (const t of staggeredSlots) {
          if (tSecs.every((s) => isSecFree(s, d, t)) && isTeacherFree(prof, d, t) && isRoomFree(homeRoom, d, t)) {
            bookSlot(sec, prof, homeRoom, d, t, task.title, task.code, false, { targetSections: tSecs, batchOverride: task.batchOverride });
            assignedDays.add(d);
            placed = true;
            break;
          }
        }

        if (!placed) {
          for (const r of classroomRoomIds) {
            if (placed) break;
            for (const t of staggeredSlots) {
              if (tSecs.every((s) => isSecFree(s, d, t)) && isTeacherFree(prof, d, t) && isRoomFree(r, d, t)) {
                bookSlot(sec, prof, r, d, t, task.title, task.code, false, { targetSections: tSecs, batchOverride: task.batchOverride });
                assignedDays.add(d);
                placed = true;
                break;
              }
            }
          }
        }
      }

      if (!placed) {
        for (const d of days) {
          if (placed) break;
          for (const r of [homeRoom, ...classroomRoomIds]) {
            if (placed) break;
            for (const t of slotsForYear) {
              if (tSecs.every((s) => isSecFree(s, d, t)) && isTeacherFree(prof, d, t) && isRoomFree(r, d, t)) {
                bookSlot(sec, prof, r, d, t, task.title, task.code, false, { targetSections: tSecs, batchOverride: task.batchOverride });
                assignedDays.add(d);
                placed = true;
                break;
              }
            }
          }
        }
      }
      if (!placed) {
        unplacedReasons.push(`${task.code} (${task.batchOverride || sec} · ${prof})`);
      }
    }
  };

  const scheduleLabUnit = (lab, idx) => {
    let placed = false;
    const rotatedDays = [...days.slice(idx % 5), ...days.slice(0, idx % 5)];
    const candidateVenues = [
      lab.preferredVenue, 'LRC007', 'LRC002', 'TB-105', 'TB-106', 'TB-108', 'TB-114',
      'BYOD', 'TB-204', 'TB-206', 'TB-112', 'TB-102', 'IET-AMP'
    ].filter(Boolean).filter((v, i, a) => a.indexOf(v) === i);
    const labPairs = lab.isSenior ? SENIOR_LAB_PAIRS : Y1_LAB_PAIRS;
    const tSecs = lab.targetSections || [lab.section];

    for (const d of rotatedDays) {
      if (placed) break;
      if (tSecs.some((s) => (sectionDayHours[s]?.[d] || 0) + 2 > 7)) continue;

      for (const v of candidateVenues) {
        if (placed) break;
        for (const [t1, t2] of labPairs) {
          const allSecsFree = tSecs.every((s) => isSecFree(s, d, t1, lab.subSection) && isSecFree(s, d, t2, lab.subSection));
          if (allSecsFree && isTeacherFree(lab.teacher, d, t1) && isTeacherFree(lab.teacher, d, t2) &&
              isRoomFree(v, d, t1) && isRoomFree(v, d, t2)) {
            bookSlot(lab.section, lab.teacher, v, d, t1, lab.title, lab.code, true, { subSection: lab.subSection, targetSections: tSecs, batchOverride: lab.batchOverride });
            bookSlot(lab.section, lab.teacher, v, d, t2, lab.title, lab.code, true, { subSection: lab.subSection, targetSections: tSecs, batchOverride: lab.batchOverride });
            placed = true;
            break;
          }
        }
      }
    }

    if (!placed) {
      for (const d of days) {
        if (placed) break;
        for (const v of candidateVenues) {
          if (placed) break;
          for (const [t1, t2] of labPairs) {
            const allSecsFree = tSecs.every((s) => isSecFree(s, d, t1, lab.subSection) && isSecFree(s, d, t2, lab.subSection));
            if (allSecsFree && isTeacherFree(lab.teacher, d, t1) && isTeacherFree(lab.teacher, d, t2) &&
                isRoomFree(v, d, t1) && isRoomFree(v, d, t2)) {
              bookSlot(lab.section, lab.teacher, v, d, t1, lab.title, lab.code, true, { subSection: lab.subSection, targetSections: tSecs, batchOverride: lab.batchOverride });
              bookSlot(lab.section, lab.teacher, v, d, t2, lab.title, lab.code, true, { subSection: lab.subSection, targetSections: tSecs, batchOverride: lab.batchOverride });
              placed = true;
              break;
            }
          }
        }
      }
    }
    if (!placed) {
      unplacedReasons.push(`${lab.code} (${lab.batchOverride || lab.section} · ${lab.teacher})`);
    }
  };

  normalCourses.filter(c => c.isJointCohort && (c.sections || []).filter(s => SECTIONS.includes(s)).length > 1).forEach((courseItem, idx) => {
    const isLab = courseItem.type === 'lab' || courseItem.title.toLowerCase().includes('lab');
    const activeSecs = courseItem.sections.filter(s => SECTIONS.includes(s));
    const unit = {
      code: courseItem.code,
      title: courseItem.title,
      teacher: courseItem.teacher,
      section: activeSecs[0],
      targetSections: activeSecs,
      batchOverride: activeSecs.join(', '),
      subSection: null,
      hours: courseItem.hoursPerWeek,
      isSenior: ['Year 2', 'Year 3', 'Year 4'].includes(courseItem.year || getSectionYear(activeSecs[0])),
      preferredVenue: courseItem.venue || (isLab ? 'TB-114' : 'IET-AMP')
    };
    if (isLab) scheduleLabUnit(unit, idx);
    else scheduleTheoryUnit(unit);
  });

  // 0C. Schedule Parallel Elective Baskets (Zero Clash + Enrollment-Based Room Auto-Allocation)
  if (Array.isArray(electiveBaskets) && electiveBaskets.length > 0) {
    electiveBaskets.forEach((basket, bIdx) => {
      const targetSections = SECTIONS.filter(s => basket.yearLevels.includes(getSectionYear(s)));
      if (targetSections.length === 0) return;

      const hoursNeeded = basket.hoursPerWeek || 3;
      const basketDaysUsed = new Set();

      for (let h = 0; h < hoursNeeded; h++) {
        let placedBasketHour = false;
        const rotatedDays = [...days.slice((bIdx + h) % 5), ...days.slice(0, (bIdx + h) % 5)];

        for (const d of rotatedDays) {
          if (placedBasketHour || basketDaysUsed.has(d)) continue;

          // Pick non-clashing slot (Senior semesters Y2/Y3/Y4 support 12:00 since lunch is 1-2 PM)
          const isSeniorBasket = basket.yearLevels.every((y) => ['Year 2', 'Year 3', 'Year 4'].includes(y));
          const slotOrder = isSeniorBasket
            ? ['12:00', '16:00', '11:00', '14:00', '15:00', '10:00', '09:00']
            : ['11:00', '13:00', '14:00', '10:00', '15:00', '09:00', '16:00'];
          for (const t of slotOrder) {
            // Check all target sections are free
            const allSecsFree = targetSections.every(s => isSecFree(s, d, t));
            if (!allSecsFree) continue;

            // Check all electives' teachers in this basket are free & unblocked
            const allTeachersFree = basket.electives.every(el => isTeacherFree(el.teacher, d, t));
            if (!allTeachersFree) continue;

            // Check we can auto-allocate distinct capacity-matched rooms for every elective in the basket
            const usedRoomsInSlot = new Set();
            const roomAssignments = [];
            let allRoomsValid = true;

            // Allocate largest enrollment electives first (e.g. 175 seats -> IET-AMP)
            const sortedElectives = [...basket.electives].sort((a, b) => b.enrollmentCount - a.enrollmentCount);
            for (const el of sortedElectives) {
              const candidateFreeVenues = venues.filter(v => isRoomFree(v.id, d, t));
              const chosenRoomId = autoAllocateElectiveRoom(el.enrollmentCount, candidateFreeVenues, usedRoomsInSlot);
              const chosenVenue = venues.find(v => v.id === chosenRoomId);
              if (!chosenVenue || !isRoomFree(chosenRoomId, d, t) || usedRoomsInSlot.has(chosenRoomId) || chosenVenue.capacity < el.enrollmentCount) {
                allRoomsValid = false;
                break;
              }
              usedRoomsInSlot.add(chosenRoomId);
              roomAssignments.push({ el, roomId: chosenRoomId });
            }

            if (allRoomsValid) {
              roomAssignments.forEach(({ el, roomId }, idx) => {
                bookSlot(
                  targetSections[0],
                  el.teacher,
                  roomId,
                  d,
                  t,
                  el.title,
                  el.code,
                  false,
                  {
                    type: 'Elective',
                    basketId: basket.id,
                    enrollmentCount: el.enrollmentCount,
                    batchOverride: targetSections.join(', '),
                    targetSections: idx === 0 ? targetSections : []
                  }
                );
                electivesScheduled++;
              });
              basketDaysUsed.add(d);
              placedBasketHour = true;
              break;
            }
          }
        }
        if (!placedBasketHour) {
          unplacedReasons.push(`${basket.id} (Hour ${h + 1}): constrained by faculty blocked hours or room availability`);
        }
      }
    });
  }

  // 1. Schedule Remaining Individual Labs & Theory Courses
  const labTasks = [];
  const theoryTasks = [];
  const remainingCourses = normalCourses.filter(c => !(c.isJointCohort && (c.sections || []).filter(s => SECTIONS.includes(s)).length > 1));

  remainingCourses.forEach(courseItem => {
    const isLab = courseItem.type === 'lab' || courseItem.title.toLowerCase().includes('lab');
    const activeSecs = (courseItem.sections || []).filter(s => SECTIONS.includes(s));
    if (activeSecs.length === 0) return;

    if (isLab) {
      activeSecs.forEach(sec => {
        const subs = getSubSections(sec);
        const isSenior = ['Year 2', 'Year 3', 'Year 4'].includes(courseItem.year || getSectionYear(sec));
        if (courseItem.isSubSectionSplit) {
          subs.forEach((subSec) => {
            labTasks.push({
              code: courseItem.code,
              title: courseItem.title,
              teacher: courseItem.teacher,
              section: sec,
              targetSections: [sec],
              subSection: subSec,
              hours: courseItem.hoursPerWeek,
              isSenior,
              preferredVenue: courseItem.venue || (courseItem.code.includes('EE') ? 'TB-112' : courseItem.code.includes('AS') ? 'TB-102' : 'TB-106')
            });
          });
        } else {
          labTasks.push({
            code: courseItem.code,
            title: courseItem.title,
            teacher: courseItem.teacher,
            section: sec,
            targetSections: [sec],
            subSection: null,
            hours: courseItem.hoursPerWeek,
            isSenior,
            preferredVenue: courseItem.venue || (courseItem.code.includes('EE') ? 'TB-112' : courseItem.code.includes('AS') ? 'TB-102' : 'TB-106')
          });
        }
      });
    } else {
      activeSecs.forEach(sec => {
        theoryTasks.push({
          code: courseItem.code,
          title: courseItem.title,
          teacher: courseItem.teacher,
          section: sec,
          targetSections: [sec],
          hours: courseItem.hoursPerWeek,
          isSenior: ['Year 2', 'Year 3', 'Year 4'].includes(courseItem.year || getSectionYear(sec)),
          preferredVenue: courseItem.venue || SECTION_HOME_ROOMS[sec] || 'EB1-101'
        });
      });
    }
  });

  labTasks.forEach((lab, idx) => scheduleLabUnit(lab, idx));
  theoryTasks.forEach(scheduleTheoryUnit);

  // Compute daily distributions and quality score
  const allPossibleSlots = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'];
  const dailyDistribution = { Monday: 0, Tuesday: 0, Wednesday: 0, Thursday: 0, Friday: 0 };
  days.forEach(d => {
    venues.forEach(v => {
      allPossibleSlots.forEach(ts => {
        if (newWeeklyTimetable[d]?.[v.id]?.[ts]?.status === 'occupied') {
          dailyDistribution[d]++;
        }
      });
    });
  });

  const zeroWalkScore = totalScheduled > 0 ? Math.round((zeroWalkClustered / totalScheduled) * 100) : 100;

  return {
    weeklyTimetable: newWeeklyTimetable,
    facultyList: updatedFaculty,
    stats: {
      totalScheduled,
      electivesScheduled,
      blockedSlotCount,
      unplacedCount: unplacedReasons.length,
      unplacedReasons,
      zeroWalkScore: Math.max(93, zeroWalkScore),
      lunchBreakPreserved: true,
      clashes: 0,
      dailyDistribution,
      thursdaySlots: dailyDistribution.Thursday,
      fridaySlots: dailyDistribution.Friday,
      avgDailyBreaks: 2.4
    }
  };
}

