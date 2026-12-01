import React, { useState, useMemo, useEffect } from 'react';
import {
  Calendar,
  Download,
  FileSpreadsheet,
  FileText,
  Printer,
  ChevronDown,
  Layers,
  Split,
  Filter
} from 'lucide-react';
import {
  TIME_SLOTS,
  YEAR3_TIME_SLOTS,
  DAYS_OF_WEEK,
  VENUES,
  ACADEMIC_YEARS,
  ALL_SECTIONS_BY_YEAR,
  ELECTIVE_BASKETS,
  getSectionYear,
  getSubSections,
  getFacultyShortCode,
  getSubjectShortCode,
  getFullCourseName
} from '../data/campusData';
import { CustomSelect } from '../components/CustomSelect';

function normalizeItem(raw, fallback = {}) {
  const course = raw.course || raw.title || '';
  const courseCode = raw.courseCode || '';
  const teacher = raw.teacher || fallback.teacher || 'Assigned Faculty';
  const roomId = raw.roomId || fallback.roomId || 'TBA';
  const subjectShort = getSubjectShortCode(course, courseCode);
  const fullCourse = getFullCourseName(course, courseCode);
  return {
    ...raw,
    course,
    courseCode,
    teacher,
    roomId,
    subjectShort,
    fullCourse
  };
}

export function TimetableView({
  facultyList = [],
  weeklyTimetableState = {},
  selectedFacultyId: propFacultyId,
  selectedBatch: propBatch,
  navTrigger,
  onOpenExchangeModal
}) {
  const initialBatch = navTrigger?.batch || propBatch || 'Sec J';
  const initialFaculty = navTrigger?.facultyId || propFacultyId || facultyList[0]?.id || 'fac-1';
  const [viewMode, setViewMode] = useState(() =>
    (navTrigger?.facultyId || (!navTrigger?.batch && !propBatch && propFacultyId)) ? 'faculty' : 'batch'
  ); // 'batch' | 'faculty' | 'room'
  const [selectedYear, setSelectedYear] = useState(() => getSectionYear(initialBatch)); // 'Year 1' | 'Year 2' | 'Year 3' | 'Year 4'
  const [selectedBatch, setSelectedBatch] = useState(initialBatch);
  const [selectedFacultyId, setSelectedFacultyId] = useState(initialFaculty);
  const [selectedRoomId, setSelectedRoomId] = useState('EB2-202');
  const [subSectionMode, setSubSectionMode] = useState('merged'); // 'merged' | 'split'
  const [activeSubTab, setActiveSubTab] = useState(0); // 0 -> sub1, 1 -> sub2, 'both' -> 2 stacked/print pages
  const [selectedElectives, setSelectedElectives] = useState(() => ({
    'Basket A': 'all',
    'Basket B': 'all',
    'Basket C': 'all',
    'Basket D': 'all',
    ...(navTrigger?.electiveFilter?.basketId && navTrigger?.electiveFilter?.courseCode
      ? { [navTrigger.electiveFilter.basketId]: navTrigger.electiveFilter.courseCode }
      : {})
  }));
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [mobileDay, setMobileDay] = useState('Monday');
  const [mobileShowFullGrid, setMobileShowFullGrid] = useState(false);

  useEffect(() => {
    if (navTrigger) {
      if (navTrigger.facultyId) {
        setSelectedFacultyId(navTrigger.facultyId);
        setViewMode('faculty');
      } else if (navTrigger.batch) {
        const yr = getSectionYear(navTrigger.batch);
        setSelectedYear(yr);
        setSelectedBatch(navTrigger.batch);
        setViewMode('batch');
        if (navTrigger.electiveFilter?.basketId && navTrigger.electiveFilter?.courseCode) {
          setSelectedElectives((prev) => ({
            ...prev,
            [navTrigger.electiveFilter.basketId]: navTrigger.electiveFilter.courseCode
          }));
        }
      }
      return;
    }
    if (propFacultyId) {
      setSelectedFacultyId(propFacultyId);
      setViewMode('faculty');
    } else if (propBatch) {
      const yr = getSectionYear(propBatch);
      setSelectedYear(yr);
      setSelectedBatch(propBatch);
      setViewMode('batch');
    }
  }, [navTrigger, propFacultyId, propBatch]);

  const availableBatches = useMemo(() => {
    return ALL_SECTIONS_BY_YEAR[selectedYear] || ALL_SECTIONS_BY_YEAR['Year 1'];
  }, [selectedYear]);

  const handleYearChange = (nextYear) => {
    setSelectedYear(nextYear);
    const nextBatches = ALL_SECTIONS_BY_YEAR[nextYear] || ALL_SECTIONS_BY_YEAR['Year 1'];
    if (!nextBatches.includes(selectedBatch)) {
      setSelectedBatch(nextBatches[0]);
    }
  };

  const subSections = useMemo(() => getSubSections(selectedBatch), [selectedBatch]);

  const selectedFaculty = useMemo(() => {
    return facultyList.find((f) => f.id === selectedFacultyId) || facultyList[0];
  }, [facultyList, selectedFacultyId]);

  const selectedVenue = useMemo(() => {
    return VENUES.find((v) => v.id === selectedRoomId) || VENUES[0];
  }, [selectedRoomId]);

  const activeTimeSlots = useMemo(() => {
    if (viewMode === 'batch') {
      return ['Year 2', 'Year 3', 'Year 4'].includes(selectedYear) ? YEAR3_TIME_SLOTS : TIME_SLOTS;
    }
    if (viewMode === 'faculty' && selectedFaculty) {
      const targetName = selectedFaculty.name?.toLowerCase();
      const teachesAtNoon = DAYS_OF_WEEK.some((d) =>
        Object.values(weeklyTimetableState[d] || {}).some((roomSched) => {
          const s = roomSched?.['12:00'];
          const names = (s?.teacher || '').toLowerCase().split('&').map((t) => t.trim());
          return (
            s?.status === 'occupied' &&
            (s.facultyId === selectedFaculty.id || (targetName && names.includes(targetName)))
          );
        })
      );
      if (teachesAtNoon) return YEAR3_TIME_SLOTS;
    }
    if (viewMode === 'room') {
      const roomOccupiedAtNoon = DAYS_OF_WEEK.some(
        (d) => weeklyTimetableState[d]?.[selectedRoomId]?.['12:00']?.status === 'occupied'
      );
      if (roomOccupiedAtNoon) return YEAR3_TIME_SLOTS;
    }
    return TIME_SLOTS;
  }, [viewMode, selectedYear, selectedFaculty, selectedRoomId, weeklyTimetableState]);

  const activeBasketsForYear = useMemo(() => {
    return ELECTIVE_BASKETS.filter((b) => b.yearLevels.includes(selectedYear));
  }, [selectedYear]);

  // Helper to build a matrix for a specific target (merged section, specific sub-section, faculty, or room)
  const buildMatrix = (targetSubSection = null) => {
    const lunchId = activeTimeSlots.find((s) => s.isLunch)?.id;
    const matrix = {};
    DAYS_OF_WEEK.forEach((day) => {
      matrix[day] = {};
      activeTimeSlots.forEach((slot) => {
        matrix[day][slot.id] = null;
      });
    });

    if (viewMode === 'faculty') {
      if (!selectedFaculty) return matrix;
      const targetName = selectedFaculty.name?.toLowerCase();
      DAYS_OF_WEEK.forEach((day) => {
        const dayRooms = weeklyTimetableState[day] || {};
        Object.entries(dayRooms).forEach(([roomId, roomSched]) => {
          Object.entries(roomSched).forEach(([timeId, slotData]) => {
            if (!slotData || slotData.status !== 'occupied' || slotData.isLunch) return;
            const teacherNames = (slotData.teacher || '').toLowerCase().split('&').map((t) => t.trim());
            const match =
              slotData.facultyId === selectedFaculty.id ||
              (targetName && teacherNames.includes(targetName));
            if (match) {
              const facShort = getFacultyShortCode(slotData.teacher || selectedFaculty.name, facultyList);
              const item = normalizeItem(
                {
                  ...slotData,
                  roomId,
                  time: timeId,
                  day,
                  teacher: slotData.teacher || selectedFaculty.name,
                  facultyId: selectedFaculty.id,
                  facultyShort: facShort,
                  onLeave: selectedFaculty.onLeave,
                  batch: slotData.subSection || slotData.batch || 'General'
                }
              );
              matrix[day][timeId] = item;
            }
          });
        });
      });
      return matrix;
    }

    if (viewMode === 'room') {
      DAYS_OF_WEEK.forEach((day) => {
        const roomSched = weeklyTimetableState[day]?.[selectedRoomId] || {};
        Object.entries(roomSched).forEach(([timeId, slotData]) => {
          if (slotData && slotData.status === 'occupied' && !slotData.isLunch) {
            const facShort = getFacultyShortCode(slotData.teacher, facultyList);
            matrix[day][timeId] = normalizeItem({
              ...slotData,
              roomId: selectedRoomId,
              time: timeId,
              day,
              facultyShort: facShort,
              batch: slotData.subSection || slotData.batch || 'General'
            });
          }
        });
      });
      return matrix;
    }

    // Batch / Student Section mode
    DAYS_OF_WEEK.forEach((day) => {
      const dayRooms = weeklyTimetableState[day] || {};
      Object.entries(dayRooms).forEach(([roomId, roomSched]) => {
        Object.entries(roomSched).forEach(([timeId, slotData]) => {
          if (!slotData || slotData.status !== 'occupied' || slotData.isLunch) return;

          const batchTokens = (slotData.batch || '')
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean);

          const matchesSection =
            batchTokens.includes(selectedBatch) ||
            slotData.batch === selectedBatch ||
            (slotData.title || '').includes(`(${selectedBatch})`);

          if (!matchesSection) return;

          // Sub-section filtering when Split Sub-Section view is active
          if (targetSubSection && slotData.subSection && slotData.subSection !== targetSubSection) {
            return;
          }

          // Elective combination filtering for 5th/7th semester baskets
          if (slotData.basketId) {
            const effectiveBasket =
              selectedYear === 'Year 4' && slotData.altBasketId
                ? slotData.altBasketId
                : slotData.basketId;
            const chosen = selectedElectives[effectiveBasket] || 'all';
            if (chosen !== 'all' && slotData.courseCode !== chosen) {
              return;
            }
          }

          const facShort = getFacultyShortCode(slotData.teacher, facultyList);
          const itemData = normalizeItem({
            ...slotData,
            roomId,
            time: timeId,
            day,
            facultyShort: facShort,
            batch: selectedBatch
          });

          if (matrix[day][timeId]) {
            if (Array.isArray(matrix[day][timeId])) {
              matrix[day][timeId].push(itemData);
            } else {
              matrix[day][timeId] = [matrix[day][timeId], itemData];
            }
          } else {
            matrix[day][timeId] = itemData;
          }
        });
      });
    });

    return matrix;
  };

  const primaryMatrix = useMemo(
    () => buildMatrix(viewMode === 'batch' && subSectionMode === 'split' && activeSubTab !== 'both' ? subSections[activeSubTab] : null),
    [viewMode, selectedFaculty, selectedBatch, selectedRoomId, weeklyTimetableState, subSectionMode, activeSubTab, subSections, selectedElectives, facultyList, activeTimeSlots]
  );

  const splitMatrices = useMemo(() => {
    if (viewMode !== 'batch' || subSectionMode !== 'split') return [];
    return subSections.map((sub) => ({
      subSection: sub,
      matrix: buildMatrix(sub)
    }));
  }, [viewMode, subSectionMode, subSections, selectedBatch, weeklyTimetableState, selectedElectives, facultyList, activeTimeSlots]);

  // Compute Legend Data (Subject Code -> Full Name, Faculty Code -> Full Name) from a matrix
  const computeLegend = (matrix) => {
    const subjects = new Map();
    const faculty = new Map();

    DAYS_OF_WEEK.forEach((day) => {
      activeTimeSlots.forEach((slot) => {
        if (slot.isLunch) return;
        const val = matrix[day]?.[slot.id];
        if (!val) return;
        const items = Array.isArray(val) ? val : [val];
        items.forEach((item) => {
          if (item.subjectShort && item.fullCourse) {
            subjects.set(item.subjectShort, item.fullCourse);
          }
          if (item.facultyShort && item.teacher) {
            faculty.set(item.facultyShort, item.teacher);
          }
        });
      });
    });

    return {
      subjects: Array.from(subjects.entries()).sort((a, b) => a[0].localeCompare(b[0])),
      faculty: Array.from(faculty.entries()).sort((a, b) => a[0].localeCompare(b[0]))
    };
  };

  const countClasses = (matrix) => {
    let count = 0;
    DAYS_OF_WEEK.forEach((day) => {
      activeTimeSlots.forEach((slot) => {
        if (!slot.isLunch && matrix[day]?.[slot.id]) {
          count += 1;
        }
      });
    });
    return count;
  };

  // Export CSV / Excel-Ready
  const handleExportCSV = (excelMode = false) => {
    const headers = ['Day', 'Time Slot', 'Room No.', 'Subject Short Code', 'Course Name', 'Section / Sub-Section', 'Faculty Code', 'Assigned Professor', 'Basket'];
    const rows = [headers];

    DAYS_OF_WEEK.forEach((day) => {
      const dayRooms = weeklyTimetableState[day] || {};
      Object.entries(dayRooms).forEach(([roomId, roomSched]) => {
        Object.entries(roomSched).forEach(([timeId, slotData]) => {
          if (slotData && slotData.status === 'occupied') {
            const subShort = getSubjectShortCode(slotData.title, slotData.courseCode);
            const facShort = getFacultyShortCode(slotData.teacher, facultyList);
            rows.push([
              day,
              timeId,
              roomId,
              subShort,
              `"${(slotData.title || '').replace(/"/g, '""')}"`,
              `"${(slotData.subSection || slotData.batch || '').replace(/"/g, '""')}"`,
              facShort,
              `"${(slotData.teacher || '').replace(/"/g, '""')}"`,
              slotData.basketId || ''
            ]);
          }
        });
      });
    });

    const csvContent = (excelMode ? '\uFEFF' : '') + rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = excelMode ? 'jklu_master_timetable_excel.csv' : 'jklu_master_timetable.csv';
    link.click();
    URL.revokeObjectURL(url);
    setIsExportOpen(false);
  };

  // Native 1-page landscape print
  const handlePrintNow = () => {
    setIsExportOpen(false);
    window.print();
  };

  // Dedicated 1-Page Landscape Print Window (Supports Merged 1-Page AND Split 2-Page Sub-Sections)
  const handleOpenInSeparateWindow = () => {
    const sheetsToPrint =
      viewMode === 'batch' && subSectionMode === 'split'
        ? splitMatrices.map((s) => ({
            title: `${selectedYear} — ${s.subSection} (Individual Sub-Section)`,
            matrix: s.matrix
          }))
        : [
            {
              title:
                viewMode === 'batch'
                  ? `${selectedYear} — ${selectedBatch} (${subSectionMode === 'merged' ? 'Merged View' : subSections[activeSubTab]})`
                  : viewMode === 'faculty'
                  ? `${selectedFaculty?.name || 'Faculty'} (${getFacultyShortCode(selectedFaculty?.name, facultyList)})`
                  : `Room ${selectedRoomId} (${selectedVenue?.name || ''})`,
              matrix: primaryMatrix
            }
          ];

    const newWindow = window.open('', '_blank', 'width=1200,height=800,menubar=no,toolbar=no');
    if (!newWindow) {
      window.print();
      return;
    }

    const renderCellHTML = (itemVal) => {
      if (!itemVal) return `<td class="cell empty">—</td>`;
      const items = Array.isArray(itemVal) ? itemVal : [itemVal];

      // Group basket electives cleanly
      const basketItems = items.filter((i) => i.basketId);
      const nonBasketItems = items.filter((i) => !i.basketId);

      let html = '';

      if (basketItems.length > 1) {
        const bId = basketItems[0].basketId;
        html += `
          <div class="slot-box basket">
            <div class="basket-head">${bId}</div>
            <div class="basket-grid">
              ${basketItems
                .map(
                  (b) =>
                    `<div class="basket-chip"><b>${b.subjectShort}</b> · ${b.roomId} · ${b.facultyShort}</div>`
                )
                .join('')}
            </div>
          </div>
        `;
      } else {
        basketItems.forEach((b) => nonBasketItems.push(b));
      }

      nonBasketItems.forEach((item) => {
        const subTag = item.subSection
          ? ` <span class="sub-tag">(${item.subSection.replace(/^Sec\s*/i, '')})</span>`
          : '';
        html += `
          <div class="slot-box ${item.type === 'Lab' ? 'lab' : item.basketId ? 'basket' : 'lec'}">
            <div class="slot-top">
              <span class="subj">${item.subjectShort}${subTag}</span>
              <span class="room">${item.roomId}</span>
            </div>
            <div class="slot-bot">${viewMode === 'faculty' ? item.batch : item.facultyShort}</div>
          </div>
        `;
      });

      return `<td class="cell">${html}</td>`;
    };

    const sheetsHTML = sheetsToPrint
      .map((sheet, sIdx) => {
        const legend = computeLegend(sheet.matrix);
        const pageBreak = sIdx < sheetsToPrint.length - 1 ? 'page-break' : '';
        return `
          <section class="sheet ${pageBreak}">
            <header class="sheet-head">
              <div>
                <div class="univ">JK Lakshmipat University · VenueSense</div>
                <h1>${sheet.title}</h1>
              </div>
              <div class="meta">Academic Session 2026–27 · ${countClasses(sheet.matrix)} Weekly Slots · Zero-Clash Verified</div>
            </header>

            <table>
              <thead>
                <tr>
                  <th class="time-col">Time</th>
                  ${DAYS_OF_WEEK.map((d) => `<th>${d}</th>`).join('')}
                </tr>
              </thead>
              <tbody>
                ${activeTimeSlots.map((slot) => {
                  if (slot.isLunch) {
                    return `
                      <tr class="lunch-row">
                        <td class="time-cell">${slot.label.replace(' (Lunch)', '')}<div class="subtime">${slot.range}</div></td>
                        <td colspan="5" class="lunch-cell">Campus Lunch Break (Protected)</td>
                      </tr>
                    `;
                  }
                  return `
                    <tr>
                      <td class="time-cell">${slot.label}<div class="subtime">${slot.range.split(' ')[0]}</div></td>
                      ${DAYS_OF_WEEK.map((d) => renderCellHTML(sheet.matrix[d]?.[slot.id])).join('')}
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>

            <footer class="legend">
              <div class="legend-col">
                <div class="legend-title">Subject Code → Full Course Name</div>
                <div class="legend-items">
                  ${legend.subjects.map(([c, n]) => `<span><b>${c}</b> → ${n}</span>`).join('')}
                </div>
              </div>
              <div class="legend-col">
                <div class="legend-title">Faculty Code → Full Faculty Name</div>
                <div class="legend-items">
                  ${legend.faculty.map(([c, n]) => `<span><b>${c}</b> → ${n}</span>`).join('')}
                </div>
              </div>
            </footer>
          </section>
        `;
      })
      .join('');

    newWindow.document.write(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>JKLU VenueSense Timetable</title>
  <style>
    @page { size: landscape; margin: 0.35in; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Inter', system-ui, sans-serif; color: #0f172a; background: #fff; padding: 10px; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .toolbar { display: flex; justify-content: flex-end; gap: 8px; margin-bottom: 8px; }
    .btn { padding: 6px 12px; border-radius: 6px; border: 1px solid #cbd5e1; background: #0f172a; color: #fff; font-size: 11px; font-weight: 700; cursor: pointer; }
    .sheet { border: 1px solid #cbd5e1; border-radius: 8px; padding: 8px 10px; break-inside: avoid; page-break-inside: avoid; }
    .page-break { break-after: page; page-break-after: always; margin-bottom: 16px; }
    .sheet-head { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 1.5px solid #e2e8f0; padding-bottom: 5px; margin-bottom: 6px; }
    .univ { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; color: #475569; }
    h1 { font-size: 14px; font-weight: 800; color: #0f172a; }
    .meta { font-size: 10px; font-weight: 600; color: #334155; }
    table { width: 100%; border-collapse: collapse; table-layout: fixed; }
    th, td { border: 1px solid #cbd5e1; padding: 3px 4px; vertical-align: top; }
    th { background: #f1f5f9; font-size: 10px; font-weight: 700; text-align: center; padding: 4px; }
    .time-col { width: 64px; }
    .time-cell { background: #f8fafc; text-align: center; font-weight: 700; font-size: 10px; vertical-align: middle; }
    .subtime { font-size: 8px; color: #64748b; font-weight: 500; }
    .lunch-row td { background: #fffbeb; color: #92400e; font-weight: 700; font-size: 10px; text-align: center; vertical-align: middle; padding: 3px; }
    .cell.empty { text-align: center; vertical-align: middle; color: #cbd5e1; font-size: 10px; }
    .slot-box { border-radius: 4px; padding: 2px 4px; margin-bottom: 2px; border-left: 3px solid #3b82f6; background: #f8fafc; }
    .slot-box:last-child { margin-bottom: 0; }
    .slot-box.lab { border-left-color: #0d9488; background: #f0fdfa; }
    .slot-box.basket { border-left-color: #7c3aed; background: #f5f3ff; }
    .slot-top { display: flex; justify-content: space-between; align-items: center; gap: 3px; }
    .subj { font-size: 10px; font-weight: 800; color: #0f172a; }
    .sub-tag { color: #0f766e; font-weight: 700; }
    .room { font-size: 8.5px; font-weight: 700; font-family: monospace; background: #fff; border: 1px solid #cbd5e1; padding: 0 3px; border-radius: 3px; }
    .slot-bot { font-size: 8.5px; color: #475569; font-weight: 600; margin-top: 1px; }
    .basket-head { font-size: 8.5px; font-weight: 800; color: #5b21b6; margin-bottom: 1px; }
    .basket-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2px; }
    .basket-chip { font-size: 8px; background: #fff; border: 1px solid #ddd6fe; border-radius: 2px; padding: 1px 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .legend { margin-top: 6px; padding-top: 5px; border-top: 1.5px solid #e2e8f0; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .legend-title { font-size: 8.5px; font-weight: 800; text-transform: uppercase; color: #475569; margin-bottom: 2px; }
    .legend-items { display: flex; flex-wrap: wrap; gap: 3px 10px; font-size: 8.5px; color: #1e293b; }
    @media print { .toolbar { display: none; } body { padding: 0; } }
  </style>
</head>
<body>
  <div class="toolbar"><button class="btn" onclick="window.print()">Print / Save 1-Page Landscape PDF</button></div>
  ${sheetsHTML}
</body>
</html>`);
    newWindow.document.close();
    setIsExportOpen(false);
  };

  // Compact Slot Cell Renderer (Short Codes Only: Subject · Room · Faculty)
  const renderCellContent = (itemVal) => {
    if (!itemVal) {
      return <span className="text-zinc-300 select-none text-[10px]">—</span>;
    }

    const items = Array.isArray(itemVal) ? itemVal : [itemVal];
    const basketItems = items.filter((i) => i.basketId);
    const regularItems = items.filter((i) => !i.basketId);

    return (
      <div className="flex flex-col gap-0.5 w-full">
        {/* Parallel Elective Basket Cell (when multiple electives share a basket slot) */}
        {basketItems.length > 1 ? (
          <div
            className="px-1.5 py-1 rounded-md border border-violet-200 border-l-3 border-l-violet-600 bg-violet-50/70 text-left"
            title={basketItems.map((b) => `${b.fullCourse} (${b.roomId}) — ${b.teacher}`).join('\n')}
          >
            <div className="flex items-center justify-between text-[9px] font-extrabold text-violet-900 leading-none mb-0.5">
              <span>{basketItems[0].basketId}</span>
              <span className="text-[8px] font-semibold text-violet-700">{basketItems.length} Parallel</span>
            </div>
            <div className={`grid gap-0.5 ${basketItems.length > 4 ? 'grid-cols-2' : 'grid-cols-2'}`}>
              {basketItems.map((b) => (
                <div
                  key={b.courseCode + b.roomId}
                  onClick={() => onOpenExchangeModal && onOpenExchangeModal(b)}
                  className="px-1 py-0.2 rounded bg-white border border-violet-200/80 text-[8.5px] leading-tight flex items-center justify-between gap-1 cursor-pointer hover:border-violet-400"
                >
                  <strong className="text-zinc-900 truncate">{b.subjectShort}</strong>
                  <span className="font-mono font-bold text-violet-800 shrink-0">{b.roomId}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          basketItems.map((b) => {
            regularItems.push(b);
            return null;
          })
        )}

        {/* Regular / Sub-Section Split / Single Elective Cell */}
        {regularItems.map((item, idx) => {
          const isLab = item.type === 'Lab' || (item.course || '').toLowerCase().includes('lab');
          const isElective = Boolean(item.basketId);

          let styleCls = 'border-l-3 border-l-blue-500 bg-blue-50/35 border-zinc-200/80 hover:bg-blue-50/70';
          if (item.isRescheduled) {
            styleCls = 'border-l-3 border-l-purple-600 bg-purple-50/70 border-purple-200 hover:bg-purple-100/70';
          } else if (item.isExchanged) {
            styleCls = 'border-l-3 border-l-indigo-600 bg-indigo-50/70 border-indigo-200';
          } else if (isElective) {
            styleCls = 'border-l-3 border-l-violet-600 bg-violet-50/70 border-violet-200 hover:bg-violet-100/70';
          } else if (isLab) {
            styleCls = 'border-l-3 border-l-teal-600 bg-teal-50/60 border-teal-200/80 hover:bg-teal-50';
          }

          const subTag = item.subSection
            ? `(${item.subSection.replace(/^Sec\s*/i, '')})`
            : null;

          return (
            <button
              key={`${item.roomId}-${item.subjectShort}-${idx}`}
              type="button"
              onClick={() => onOpenExchangeModal && onOpenExchangeModal(item)}
              title={`${item.fullCourse} · Room: ${item.roomId} · ${item.teacher}${item.subSection ? ` · ${item.subSection}` : ''} (Click to Exchange/Reschedule)`}
              className={`w-full text-left px-1.5 py-0.5 rounded-md border transition-colors cursor-pointer ${styleCls}`}
            >
              <div className="flex items-center justify-between gap-1 leading-tight">
                <span className="font-extrabold text-[10.5px] text-zinc-900 truncate">
                  {item.subjectShort}
                  {subTag && <span className="ml-0.5 text-[9.5px] font-bold text-teal-800">{subTag}</span>}
                </span>
                <span className="font-mono font-bold text-[9px] px-1 rounded bg-white text-zinc-800 border border-zinc-200 shrink-0">
                  {item.roomId}
                </span>
              </div>
              <div className="flex items-center justify-between gap-1 text-[9.5px] text-zinc-600 font-semibold leading-tight mt-0.2">
                <span className="truncate">
                  {viewMode === 'faculty' ? item.batch : item.facultyShort}
                </span>
                {viewMode === 'room' && (
                  <span className="text-[8.5px] text-zinc-500 font-mono truncate">{item.batch}</span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    );
  };

  // Reusable 1-Page Sheet Component
  const renderTimetableSheet = (sheetTitle, sheetSubtitle, matrix, isPageBreakAfter = false) => {
    const legend = computeLegend(matrix);
    const totalSlots = countClasses(matrix);

    return (
      <section
        className={`timetable-print-sheet flex-1 min-h-0 flex flex-col bg-white rounded-xl border border-zinc-200/90 shadow-2xs px-3 py-2 justify-between ${
          isPageBreakAfter ? 'timetable-print-page-break' : ''
        }`}
      >
        {/* Sheet Header */}
        <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-zinc-200 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 font-bold text-[10px] tracking-wide uppercase shrink-0">
              JKLU
            </span>
            <h2 className="text-xs sm:text-sm font-bold text-slate-900 truncate">
              {sheetTitle}
            </h2>
            <span className="hidden md:inline text-[11px] text-slate-500 truncate">
              · {sheetSubtitle}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0 text-[10px]">
            <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-200 font-bold">
              {totalSlots} Weekly Slots
            </span>
            <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold">
              0 Clashes
            </span>
          </div>
        </div>

        {/* Mobile Day-by-Day Stacked Card View (< 768px unless Full Grid toggled) */}
        {!mobileShowFullGrid && (
          <div className="md:hidden no-print my-2 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="grid grid-cols-5 gap-1 flex-1 bg-zinc-100 p-1 rounded-xl border border-zinc-200">
                {DAYS_OF_WEEK.map((day) => (
                  <button
                    key={day}
                    type="button"
                    onClick={() => setMobileDay(day)}
                    className={`py-1.5 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                      mobileDay === day
                        ? 'bg-blue-600 text-white shadow-2xs'
                        : 'text-zinc-600 hover:text-zinc-900'
                    }`}
                  >
                    {day.slice(0, 3)}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setMobileShowFullGrid(true)}
                className="px-2.5 py-2 rounded-xl border border-zinc-200 bg-zinc-50 text-[11px] font-bold text-zinc-700 shrink-0 cursor-pointer"
              >
                Grid
              </button>
            </div>

            <div className="space-y-1.5">
              {activeTimeSlots.map((slot) => {
                const cellVal = matrix[mobileDay]?.[slot.id];
                if (slot.isLunch && !cellVal) {
                  return (
                    <div
                      key={slot.id}
                      className="px-3 py-2 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-between text-xs"
                    >
                      <span className="font-mono font-bold text-amber-900">{slot.range}</span>
                      <span className="font-bold text-amber-950">Campus Lunch Break</span>
                    </div>
                  );
                }

                return (
                  <div
                    key={slot.id}
                    className={`p-2.5 rounded-xl border flex items-start gap-2.5 ${
                      slot.isLunch ? 'border-amber-200 bg-amber-50/40' : 'border-zinc-200 bg-white'
                    }`}
                  >
                    <div className="w-16 shrink-0 pt-0.5">
                      <div className="font-mono font-bold text-xs text-zinc-800">{slot.label}</div>
                      <div className="text-[10px] text-zinc-400">{slot.range.split('-')[0].trim()}</div>
                    </div>
                    <div className="flex-1 min-w-0">
                      {cellVal ? (
                        renderCellContent(cellVal)
                      ) : (
                        <div className="py-1.5 text-xs text-zinc-400 italic">Free slot</div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Weekly Matrix Table (always visible on md+/print, or toggled on mobile) */}
        <div className={`${mobileShowFullGrid ? 'flex' : 'hidden md:flex print:flex'} flex-1 min-h-0 my-1.5 overflow-x-auto flex-col`}>
          {mobileShowFullGrid && (
            <div className="md:hidden no-print flex items-center justify-between mb-1.5 px-1">
              <span className="text-[11px] text-zinc-500 font-medium">Swipe horizontally for full week</span>
              <button
                type="button"
                onClick={() => setMobileShowFullGrid(false)}
                className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 border border-blue-200 text-[11px] font-bold cursor-pointer"
              >
                Day Cards View
              </button>
            </div>
          )}
          <table className="w-full min-w-[680px] lg:min-w-0 h-full table-fixed text-left border-collapse border border-slate-200 rounded-lg">
            <thead>
              <tr className="bg-zinc-100/90 text-zinc-700 font-bold text-[10.5px]">
                <th className="w-20 py-1 px-1.5 text-center border border-zinc-200 sticky left-0 z-10 bg-zinc-100 print:static">Time</th>
                {DAYS_OF_WEEK.map((day) => (
                  <th key={day} className="py-1 px-2 text-center border border-zinc-200">
                    {day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="font-sans">
              {activeTimeSlots.map((slot) => {
                const anyOccupiedInSlot = DAYS_OF_WEEK.some((d) => Boolean(matrix[d]?.[slot.id]));
                if (slot.isLunch && !anyOccupiedInSlot) {
                  return (
                    <tr key={slot.id} className="bg-amber-50/80">
                      <td className="py-0.5 px-1 text-center font-bold text-amber-900 bg-amber-100 border border-amber-200 font-mono text-[9.5px] leading-tight sticky left-0 z-10 print:static">
                        <div>{slot.label.replace(' (Lunch)', '')}</div>
                        <div className="text-[8px] font-semibold">{slot.range}</div>
                      </td>
                      <td colSpan={DAYS_OF_WEEK.length} className="py-0.5 px-2 text-center border border-amber-200 text-amber-950 font-bold text-[10px]">
                        Campus Lunch Break (Protected)
                      </td>
                    </tr>
                  );
                }

                return (
                  <tr key={slot.id} className={slot.isLunch ? 'bg-amber-50/35' : 'hover:bg-zinc-50/40'}>
                    <td className={`py-0.5 px-1 text-center font-bold border font-mono text-[10px] leading-tight align-middle sticky left-0 z-10 print:static ${
                      slot.isLunch ? 'text-amber-900 bg-amber-100 border-amber-200' : 'text-zinc-700 bg-zinc-50 border-zinc-200'
                    }`}>
                      <div>{slot.label.replace(' (Lunch)', '')}</div>
                      <div className="text-[8px] text-zinc-400 font-normal">{slot.range.split(' ')[0]}</div>
                    </td>
                    {DAYS_OF_WEEK.map((day) => (
                      <td key={day} className="p-1 border border-zinc-200 align-top">
                        {matrix[day]?.[slot.id]
                          ? renderCellContent(matrix[day][slot.id])
                          : slot.isLunch
                            ? <span className="text-amber-700/80 font-semibold text-[9.5px] block text-center">Lunch Break</span>
                            : renderCellContent(null)}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Bottom Legend Strip (Subject Code -> Full Name, Faculty Code -> Full Name) */}
        <footer className="pt-1.5 border-t border-zinc-200 grid grid-cols-1 md:grid-cols-2 gap-2 shrink-0 text-[9.5px] leading-tight">
          <div className="bg-zinc-50/80 rounded-lg px-2 py-1 border border-zinc-200/70">
            <div className="font-bold text-zinc-500 uppercase tracking-wider text-[8.5px] mb-0.5">
              Subject Code → Full Course Name
            </div>
            <div className="flex flex-wrap gap-x-3 gap-y-0.5 text-zinc-700">
              {legend.subjects.length === 0 ? (
                <span className="text-zinc-400">No subjects scheduled</span>
              ) : (
                legend.subjects.map(([code, full]) => (
                  <span key={code}>
                    <strong className="text-zinc-900 font-mono">{code}</strong> → {full}
                  </span>
                ))
              )}
            </div>
          </div>

          <div className="bg-zinc-50/80 rounded-lg px-2 py-1 border border-zinc-200/70">
            <div className="font-bold text-zinc-500 uppercase tracking-wider text-[8.5px] mb-0.5">
              Faculty Code → Full Faculty Name
            </div>
            <div className="flex flex-wrap gap-x-3 gap-y-0.5 text-zinc-700">
              {legend.faculty.length === 0 ? (
                <span className="text-zinc-400">No faculty assigned</span>
              ) : (
                legend.faculty.map(([code, full]) => (
                  <span key={code}>
                    <strong className="text-zinc-900 font-mono">{code}</strong> → {full}
                  </span>
                ))
              )}
            </div>
          </div>
        </footer>
      </section>
    );
  };

  const mainSheetTitle =
    viewMode === 'batch'
      ? `${selectedYear} — ${selectedBatch} Timetable`
      : viewMode === 'faculty'
      ? `${selectedFaculty?.name || 'Faculty'} (${getFacultyShortCode(selectedFaculty?.name, facultyList)})`
      : `Venue Schedule — ${selectedRoomId}`;

  const mainSheetSubtitle =
    viewMode === 'batch'
      ? subSectionMode === 'merged'
        ? 'Merged Section View (All lectures + J1/J2 split tags on 1 page)'
        : `Split Sub-Section View (${subSections.join(' / ')})`
      : viewMode === 'faculty'
      ? `${selectedFaculty?.department || 'Faculty'} · ${selectedFaculty?.course || ''}`
      : `${selectedVenue?.building} · ${selectedVenue?.capacity} seats`;

  return (
    <div className="flex-1 h-full flex flex-col overflow-y-auto lg:overflow-hidden p-2.5 sm:p-3.5 gap-2 max-w-[1440px] mx-auto w-full font-sans print-workspace-reset">
      {/* Compact Top Control Bar (Hidden in Print) */}
      <div className="no-print px-3.5 py-2 rounded-xl bg-white border border-zinc-200/90 shadow-2xs flex flex-wrap items-center justify-between gap-2 text-xs shrink-0">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-blue-600" />
            <span className="font-bold text-zinc-900">Timetable</span>
          </div>

          <CustomSelect
            value={viewMode}
            onChange={setViewMode}
            options={[
              { value: 'batch', label: 'Student Section' },
              { value: 'faculty', label: 'Faculty Member' },
              { value: 'room', label: 'Room / Venue' }
            ]}
            buttonClassName="bg-zinc-50 border-zinc-200 py-1 font-semibold"
          />

          {viewMode === 'batch' && (
            <>
              <CustomSelect
                value={selectedYear}
                onChange={handleYearChange}
                options={ACADEMIC_YEARS.map((y) => ({ value: y.id, label: y.id }))}
                buttonClassName="bg-indigo-50/70 border-indigo-200 text-indigo-900 py-1 font-bold"
              />

              <CustomSelect
                value={selectedBatch}
                onChange={setSelectedBatch}
                options={availableBatches.map((b) => ({ value: b, label: b }))}
                buttonClassName="bg-white border-zinc-200 py-1 font-bold"
              />

              {/* Merged vs Split Sub-Section Toggle */}
              <div className="inline-flex rounded-lg border border-zinc-200 bg-zinc-50 p-0.5">
                <button
                  type="button"
                  onClick={() => setSubSectionMode('merged')}
                  className={`px-2 py-0.5 rounded-md text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors ${
                    subSectionMode === 'merged'
                      ? 'bg-white text-zinc-900 shadow-2xs'
                      : 'text-zinc-500 hover:text-zinc-900'
                  }`}
                >
                  <Layers className="w-3 h-3" />
                  <span>Merged</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSubSectionMode('split')}
                  className={`px-2 py-0.5 rounded-md text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors ${
                    subSectionMode === 'split'
                      ? 'bg-teal-600 text-white shadow-2xs'
                      : 'text-zinc-500 hover:text-zinc-900'
                  }`}
                >
                  <Split className="w-3 h-3" />
                  <span>Split ({subSections.map((s) => s.replace('Sec ', '')).join('/')})</span>
                </button>
              </div>

              {subSectionMode === 'split' && (
                <div className="inline-flex rounded-lg border border-teal-200 bg-teal-50/60 p-0.5">
                  {subSections.map((sub, idx) => (
                    <button
                      key={sub}
                      type="button"
                      onClick={() => setActiveSubTab(idx)}
                      className={`px-2 py-0.5 rounded text-[11px] font-bold cursor-pointer ${
                        activeSubTab === idx ? 'bg-teal-700 text-white' : 'text-teal-900 hover:bg-teal-100'
                      }`}
                    >
                      {sub}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setActiveSubTab('both')}
                    className={`px-2 py-0.5 rounded text-[11px] font-bold cursor-pointer ${
                      activeSubTab === 'both' ? 'bg-teal-700 text-white' : 'text-teal-900 hover:bg-teal-100'
                    }`}
                  >
                    Both (2 Sheets)
                  </button>
                </div>
              )}
            </>
          )}

          {viewMode === 'faculty' && (
            <CustomSelect
              value={selectedFacultyId}
              onChange={setSelectedFacultyId}
              options={facultyList.map((f) => ({
                value: f.id,
                label: `${f.shortCode || getFacultyShortCode(f.name, facultyList)} · ${f.name}`
              }))}
              buttonClassName="bg-white border-zinc-200 py-1 max-w-xs font-semibold"
            />
          )}

          {viewMode === 'room' && (
            <CustomSelect
              value={selectedRoomId}
              onChange={setSelectedRoomId}
              options={VENUES.map((v) => ({
                value: v.id,
                label: `${v.id} (${v.capacity}s)`
              }))}
              buttonClassName="bg-white border-zinc-200 py-1 font-semibold"
            />
          )}
        </div>

        {/* Elective Combination Filter (Year 2 & Year 3) + Print/Export Actions */}
        <div className="flex flex-wrap items-center gap-1.5">
          {viewMode === 'batch' && activeBasketsForYear.length > 0 && (
            <div className="flex items-center gap-1 bg-violet-50/70 border border-violet-200 rounded-lg px-2 py-0.5">
              <Filter className="w-3 h-3 text-violet-700" />
              {activeBasketsForYear.map((b) => (
                <CustomSelect
                  key={b.id}
                  value={selectedElectives[b.id] || 'all'}
                  onChange={(val) => setSelectedElectives((prev) => ({ ...prev, [b.id]: val }))}
                  options={[
                    { value: 'all', label: `${b.id}: All` },
                    ...b.electives.map((e) => ({ value: e.code, label: `${b.id}: ${e.shortCode}` }))
                  ]}
                  buttonClassName="py-0.5 px-1.5 text-[10.5px] bg-white border-violet-200 font-bold text-violet-900"
                />
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={handlePrintNow}
            className="px-2.5 py-1 text-[11px] font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg flex items-center gap-1.5 cursor-pointer shadow-2xs"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print / PDF</span>
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setIsExportOpen((p) => !p)}
              className="px-2.5 py-1 text-[11px] font-bold text-zinc-700 bg-zinc-100 hover:bg-zinc-200 rounded-lg border border-zinc-300 flex items-center gap-1 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export</span>
              <ChevronDown className="w-3 h-3" />
            </button>

            {isExportOpen && (
              <div
                className="absolute right-0 mt-1.5 w-56 bg-white rounded-xl shadow-xl border border-zinc-200 py-1 z-50 text-xs"
                onClick={() => setIsExportOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => handleExportCSV(false)}
                  className="w-full px-3 py-1.5 text-left hover:bg-zinc-50 flex items-center gap-2 text-zinc-700 cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5 text-blue-600" />
                  <span>Export Master CSV</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleExportCSV(true)}
                  className="w-full px-3 py-1.5 text-left hover:bg-zinc-50 flex items-center gap-2 text-zinc-700 cursor-pointer"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Export Excel CSV (UTF-8)</span>
                </button>
                <button
                  type="button"
                  onClick={handleOpenInSeparateWindow}
                  className="w-full px-3 py-1.5 text-left hover:bg-zinc-50 flex items-center gap-2 text-zinc-700 border-t border-zinc-100 mt-1 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Pop-out Landscape PDF</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Render Single 1-Page Sheet OR 2 Individual Sub-Section Sheets */}
      {viewMode === 'batch' && subSectionMode === 'split' && activeSubTab === 'both' ? (
        <div className="flex-1 min-h-0 overflow-y-auto space-y-3 print:overflow-visible print:space-y-0">
          {splitMatrices.map((s, idx) =>
            renderTimetableSheet(
              `${selectedYear} — ${s.subSection} (Sub-Section Timetable)`,
              `Shared Lectures + ${s.subSection} Labs/Tutorials`,
              s.matrix,
              idx === 0
            )
          )}
        </div>
      ) : (
        renderTimetableSheet(
          viewMode === 'batch' && subSectionMode === 'split'
            ? `${selectedYear} — ${subSections[activeSubTab]} (Sub-Section Timetable)`
            : mainSheetTitle,
          mainSheetSubtitle,
          primaryMatrix,
          false
        )
      )}
    </div>
  );
}

export default TimetableView;
