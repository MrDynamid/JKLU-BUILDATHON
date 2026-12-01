import React, { useState, useMemo } from 'react';
import {
  Users,
  Clock,
  BookOpen,
  FlaskConical,
  Search,
  Download,
  Calendar,
  ShieldAlert,
  LayoutGrid,
  Table as TableIcon,
  ArrowUpDown,
  X
} from 'lucide-react';
import {
  DAYS_OF_WEEK,
  TIME_SLOTS,
  YEAR3_TIME_SLOTS,
  getFacultyShortCode,
  getSubjectShortCode,
  getFullCourseName
} from '../data/campusData';
import { MAX_DAILY_FACULTY_HOURS, MAX_CONSECUTIVE_FACULTY_HOURS } from '../utils/schedulingEngine';
import { CustomSelect } from '../components/CustomSelect';

const DEPT_FILTERS = [
  { id: 'all', label: 'All Departments' },
  { id: 'Computer Science', label: 'CSE' },
  { id: 'AI & Data', label: 'AI & Data Science' },
  { id: 'Electrical', label: 'Electrical Eng' },
  { id: 'Math', label: 'Mathematics' },
  { id: 'Physics', label: 'Physics' },
  { id: 'Communication', label: 'Comm & IKS' },
  { id: 'Design|Environmental', label: 'Design & EVS' }
];

export function FacultyLoadView({
  facultyList = [],
  weeklyTimetableState = {},
  onOpenTimetable
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [deptFilter, setDeptFilter] = useState('all');
  const [sortBy, setSortBy] = useState('total_desc'); // 'total_desc' | 'lecture_desc' | 'lab_desc' | 'name_asc'
  const [layoutMode, setLayoutMode] = useState('table'); // 'table' | 'cards'

  // Compute authoritative weekly teaching load per faculty from weeklyTimetableState + facultyList
  const facultyLoadRows = useMemo(() => {
    const loadMap = new Map();

    facultyList.forEach((f) => {
      const blockedCount = DAYS_OF_WEEK.reduce(
        (sum, d) => sum + (f.blockedSlots?.[d]?.length || 0),
        0
      );
      loadMap.set(f.id, {
        id: f.id,
        name: f.name,
        shortCode: f.shortCode || getFacultyShortCode(f.name, facultyList),
        department: f.department || 'Academic Faculty',
        primaryCourse: f.course || '',
        onLeave: Boolean(f.onLeave),
        blockedCount,
        blockedSlots: f.blockedSlots || {},
        totalHours: 0,
        lectureHours: 0,
        labHours: 0,
        electiveHours: 0,
        sectionsSet: new Set(),
        coursesMap: new Map(), // shortCode -> fullName
        seenKeys: new Set(), // day|time|roomId deduplication
        dailySlotsMap: { Monday: new Set(), Tuesday: new Set(), Wednesday: new Set(), Thursday: new Set(), Friday: new Set() }
      });
    });

    // Scan master weeklyTimetableState across Monday–Friday (09:00–16:00 including 12:00 senior classes)
    const ALL_DAILY_SLOTS = YEAR3_TIME_SLOTS;
    DAYS_OF_WEEK.forEach((day) => {
      const dayRooms = weeklyTimetableState[day] || {};
      Object.entries(dayRooms).forEach(([roomId, roomSched]) => {
        ALL_DAILY_SLOTS.forEach((ts) => {
          const slot = roomSched?.[ts.id];
          if (!slot || slot.status !== 'occupied' || slot.isLunch) return;

          const lowerTeacher = (slot.teacher || '').toLowerCase();
          const teacherNames = lowerTeacher && !lowerTeacher.includes('coding mentor')
            ? lowerTeacher.split('&').map((t) => t.trim()).filter(Boolean)
            : [];

          const matchedFacultyList = [];
          if (slot.facultyId) {
            const byId = facultyList.find((f) => f.id === slot.facultyId);
            if (byId) matchedFacultyList.push(byId);
          }
          teacherNames.forEach((tName) => {
            const byName = facultyList.find((f) => f.name?.toLowerCase() === tName);
            if (byName && !matchedFacultyList.some((x) => x.id === byName.id)) {
              matchedFacultyList.push(byName);
            }
          });
          if (matchedFacultyList.length === 0) return;

          const lowerTitle = (slot.title || '').toLowerCase();
          const isLab = slot.type === 'Lab' || lowerTitle.includes('lab') || lowerTitle.includes('coding hours');
          const isElective = slot.type === 'Elective' || Boolean(slot.basketId);
          const short = getSubjectShortCode(slot.title, slot.courseCode);
          const full = getFullCourseName(slot.title, slot.courseCode);
          const dedupKey = `${day}|${ts.id}|${roomId}`;

          matchedFacultyList.forEach((matchedFac) => {
            const rec = loadMap.get(matchedFac.id);
            if (!rec || rec.seenKeys.has(dedupKey)) return;
            rec.seenKeys.add(dedupKey);

            rec.totalHours += 1;
            rec.dailySlotsMap[day].add(ts.id);

            if (isLab) {
              rec.labHours += 1;
            } else {
              rec.lectureHours += 1;
            }
            if (isElective) {
              rec.electiveHours += 1;
            }

            if (slot.subSection) {
              rec.sectionsSet.add(slot.subSection);
            } else if (slot.batch) {
              slot.batch.split(',').forEach((b) => {
                const clean = b.trim();
                if (clean && clean !== 'General') rec.sectionsSet.add(clean);
              });
            }

            if (short) rec.coursesMap.set(short, full);
          });
        });
      });
    });

    return Array.from(loadMap.values()).map((r) => {
      let peakDailyHours = 0;
      let maxConsecutiveHours = 0;
      const dailySummary = [];

      DAYS_OF_WEEK.forEach((d) => {
        const hrs = r.dailySlotsMap[d].size;
        if (hrs > peakDailyHours) peakDailyHours = hrs;
        if (hrs > 0) dailySummary.push(`${d.slice(0, 3)}: ${hrs}h`);

        const hourNums = new Set(Array.from(r.dailySlotsMap[d]).map((s) => parseInt(s.split(':')[0], 10)));
        let run = 0;
        for (let h = 9; h <= 16; h++) {
          if (hourNums.has(h)) {
            run++;
            if (run > maxConsecutiveHours) maxConsecutiveHours = run;
          } else {
            run = 0;
          }
        }
      });

      const isFatigueCompliant =
        peakDailyHours <= MAX_DAILY_FACULTY_HOURS &&
        maxConsecutiveHours <= MAX_CONSECUTIVE_FACULTY_HOURS;

      return {
        ...r,
        peakDailyHours,
        maxConsecutiveHours,
        dailySummary,
        isFatigueCompliant,
        sections: Array.from(r.sectionsSet).sort(),
        courses: Array.from(r.coursesMap.entries()).map(([short, full]) => ({ short, full }))
      };
    });
  }, [facultyList, weeklyTimetableState]);

  // Filter & sort
  const filteredRows = useMemo(() => {
    const filtered = facultyLoadRows.filter((row) => {
      if (deptFilter !== 'all') {
        const reg = new RegExp(deptFilter, 'i');
        if (!reg.test(row.department)) return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hit =
          row.name.toLowerCase().includes(q) ||
          row.shortCode.toLowerCase().includes(q) ||
          row.department.toLowerCase().includes(q) ||
          row.sections.some((s) => s.toLowerCase().includes(q)) ||
          row.courses.some((c) => c.short.toLowerCase().includes(q) || c.full.toLowerCase().includes(q));
        if (!hit) return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'lecture_desc') return b.lectureHours - a.lectureHours || b.totalHours - a.totalHours;
      if (sortBy === 'lab_desc') return b.labHours - a.labHours || b.totalHours - a.totalHours;
      if (sortBy === 'name_asc') return a.name.localeCompare(b.name);
      return b.totalHours - a.totalHours || a.name.localeCompare(b.name);
    });
  }, [facultyLoadRows, deptFilter, searchQuery, sortBy]);

  // Summary KPIs
  const summaryStats = useMemo(() => {
    const activeFaculty = facultyLoadRows.filter((r) => r.totalHours > 0).length;
    const totalHours = facultyLoadRows.reduce((s, r) => s + r.totalHours, 0);
    const totalLectures = facultyLoadRows.reduce((s, r) => s + r.lectureHours, 0);
    const totalLabs = facultyLoadRows.reduce((s, r) => s + r.labHours, 0);
    const blockedFacultyCount = facultyLoadRows.filter((r) => r.blockedCount > 0).length;
    const avgLoad = activeFaculty > 0 ? (totalHours / activeFaculty).toFixed(1) : '0.0';
    return { activeFaculty, totalHours, totalLectures, totalLabs, blockedFacultyCount, avgLoad };
  }, [facultyLoadRows]);

  const handleExportCSV = () => {
    const headers = [
      'Faculty Code',
      'Faculty Full Name',
      'Department',
      'Total Weekly Hours',
      'Lecture Hours',
      'Lab Hours',
      'Peak Daily Hours',
      'Max Consecutive Hours',
      'Assigned Sections',
      'Assigned Courses',
      'Blocked Slots Count'
    ];
    const rows = [headers];
    filteredRows.forEach((r) => {
      rows.push([
        r.shortCode,
        `"${r.name.replace(/"/g, '""')}"`,
        `"${r.department.replace(/"/g, '""')}"`,
        r.totalHours,
        r.lectureHours,
        r.labHours,
        `${r.peakDailyHours}h/${MAX_DAILY_FACULTY_HOURS}h`,
        `${r.maxConsecutiveHours}h/${MAX_CONSECUTIVE_FACULTY_HOURS}h`,
        `"${r.sections.join(', ')}"`,
        `"${r.courses.map((c) => `${c.short} (${c.full})`).join('; ')}"`,
        r.blockedCount
      ]);
    });
    const csv = '\uFEFF' + rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'jklu_faculty_teaching_load_report.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-6 max-w-7xl mx-auto w-full space-y-4 font-sans">
      {/* Header Banner */}
      <div className="bg-white p-5 rounded-2xl border border-zinc-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-200/70">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-zinc-900 tracking-tight">
              Faculty Teaching Load &amp; Allocation Analytics
            </h2>
            <p className="text-xs text-zinc-500 mt-0.5">
              Weekly lecture vs. lab hours, assigned sections &amp; fatigue limits across 1st, 2nd, 3rd &amp; 4th Year schedules
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="inline-flex rounded-xl border border-zinc-200 bg-zinc-50 p-1">
            <button
              type="button"
              onClick={() => setLayoutMode('table')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
                layoutMode === 'table' ? 'bg-white text-zinc-900 shadow-2xs' : 'text-zinc-500 hover:text-zinc-900'
              }`}
            >
              <TableIcon className="w-3.5 h-3.5" />
              <span>Table</span>
            </button>
            <button
              type="button"
              onClick={() => setLayoutMode('cards')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
                layoutMode === 'cards' ? 'bg-white text-zinc-900 shadow-2xs' : 'text-zinc-500 hover:text-zinc-900'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Cards</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleExportCSV}
            className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-2xs transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Load CSV</span>
          </button>
        </div>
      </div>

      {/* Executive KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="p-4 rounded-2xl bg-white border border-zinc-200/90 shadow-2xs">
          <div className="text-xs text-zinc-500 font-medium">Active Teaching Faculty</div>
          <div className="text-2xl font-bold text-zinc-900 mt-1">
            {summaryStats.activeFaculty} <span className="text-xs font-normal text-zinc-400">/ {facultyLoadRows.length}</span>
          </div>
          <div className="text-[11px] text-zinc-500 mt-0.5">Avg {summaryStats.avgLoad} hrs/week per active faculty</div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-zinc-200/90 shadow-2xs">
          <div className="text-xs text-zinc-500 font-medium flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-blue-600" />
            <span>Weekly Lecture Hours</span>
          </div>
          <div className="text-2xl font-bold text-blue-700 mt-1">{summaryStats.totalLectures} hrs</div>
          <div className="text-[11px] text-zinc-500 mt-0.5">Theory &amp; Elective Basket sessions</div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-zinc-200/90 shadow-2xs">
          <div className="text-xs text-zinc-500 font-medium flex items-center gap-1.5">
            <FlaskConical className="w-3.5 h-3.5 text-teal-600" />
            <span>Weekly Lab Hours</span>
          </div>
          <div className="text-2xl font-bold text-teal-700 mt-1">{summaryStats.totalLabs} hrs</div>
          <div className="text-[11px] text-zinc-500 mt-0.5">Includes sub-section split labs</div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-zinc-200/90 shadow-2xs">
          <div className="text-xs text-zinc-500 font-medium flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
            <span>Fatigue &amp; Blocked Rules</span>
          </div>
          <div className="text-2xl font-bold text-zinc-900 mt-1">Max {MAX_DAILY_FACULTY_HOURS}h/day · {MAX_CONSECUTIVE_FACULTY_HOURS}h streak</div>
          <div className="text-[11px] text-zinc-500 mt-0.5">
            2h lab = 2h daily cap · {summaryStats.blockedFacultyCount} faculty blocked-slot rules
          </div>
        </div>
      </div>

      {/* Filters & Sort Toolbar */}
      <div className="bg-white p-3.5 rounded-2xl border border-zinc-200/90 shadow-2xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {DEPT_FILTERS.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setDeptFilter(d.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  deptFilter === d.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-zinc-50 text-zinc-600 hover:bg-zinc-100 border border-zinc-200/70'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <CustomSelect
              value={sortBy}
              onChange={setSortBy}
              icon={ArrowUpDown}
              options={[
                { value: 'total_desc', label: 'Sort: Total Hours (High → Low)' },
                { value: 'lecture_desc', label: 'Sort: Lecture Hours' },
                { value: 'lab_desc', label: 'Sort: Lab Hours' },
                { value: 'name_asc', label: 'Sort: Name (A → Z)' }
              ]}
              buttonClassName="bg-zinc-50 border-zinc-200 py-1 font-semibold"
            />
          </div>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by faculty name, initials code (e.g., ANP), section (Sec J, Y3-CS-A), or course..."
            className="w-full pl-9 pr-9 py-2 text-xs rounded-xl border border-zinc-200 focus:border-zinc-900 focus:outline-hidden bg-zinc-50/50 focus:bg-white transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Content: Structured Responsive Table OR Cards */}
      {layoutMode === 'table' ? (
        <div className="bg-white rounded-2xl border border-zinc-200 shadow-2xs overflow-hidden">
          <div
            tabIndex={0}
            role="region"
            aria-labelledby="faculty-load-caption"
            className="table-wrapper max-h-[62vh]"
          >
            <table className="w-full text-left text-xs border-separate border-spacing-0">
              <caption id="faculty-load-caption" className="sr-only">
                Faculty weekly teaching hours, lecture vs lab breakdown, assigned sections, and courses
              </caption>
              <thead className="sticky top-0 z-10 bg-zinc-100 text-zinc-700 font-bold">
                <tr>
                  <th scope="col" className="py-3 px-4 border-b border-zinc-200 sticky left-0 bg-zinc-100 z-20 min-w-[220px]">
                    Faculty &amp; Short Code
                  </th>
                  <th scope="col" className="py-3 px-3 border-b border-zinc-200 text-center whitespace-nowrap">
                    Total Hours
                  </th>
                  <th scope="col" className="py-3 px-4 border-b border-zinc-200 min-w-[180px]">
                    Lecture vs. Lab Breakdown
                  </th>
                  <th scope="col" className="py-3 px-4 border-b border-zinc-200 min-w-[180px]">
                    Assigned Sections
                  </th>
                  <th scope="col" className="py-3 px-4 border-b border-zinc-200 min-w-[200px]">
                    Assigned Courses
                  </th>
                  <th scope="col" className="py-3 px-4 border-b border-zinc-200 text-right">
                    Schedule
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {filteredRows.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-10 text-center text-zinc-400">
                      No faculty records match your filter.
                    </td>
                  </tr>
                ) : (
                  filteredRows.map((row) => {
                    const lecPct = row.totalHours > 0 ? Math.round((row.lectureHours / row.totalHours) * 100) : 0;
                    const labPct = row.totalHours > 0 ? 100 - lecPct : 0;
                    return (
                      <tr key={row.id} className="hover:bg-zinc-50/70 transition-colors">
                        <th scope="row" className="py-3 px-4 font-normal sticky left-0 bg-white border-b border-zinc-100 align-top">
                          <div className="flex items-start gap-2.5">
                            <span className="px-2 py-1 rounded-lg bg-blue-50 text-blue-800 border border-blue-200 font-mono font-bold text-[11px] shrink-0">
                              {row.shortCode}
                            </span>
                            <div className="min-w-0">
                              <div className="font-bold text-zinc-900 flex items-center gap-1.5 flex-wrap">
                                <span>{row.name}</span>
                                {row.onLeave && (
                                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-100 text-amber-800 font-bold">
                                    On Leave
                                  </span>
                                )}
                                {row.blockedCount > 0 && (
                                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-rose-50 text-rose-700 border border-rose-200 font-semibold">
                                    {row.blockedCount} blocked
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] text-zinc-500">{row.department}</div>
                            </div>
                          </div>
                        </th>

                        <td className="py-3 px-3 text-center border-b border-zinc-100 align-top">
                          <div className="flex flex-col items-center gap-1">
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-800 border border-indigo-200 font-mono font-bold">
                              <Clock className="w-3 h-3" />
                              <span>{row.totalHours} hrs</span>
                            </span>
                            {row.totalHours > 0 && (
                              <span
                                title={row.dailySummary.join(' · ')}
                                className={`text-[10px] px-1.5 py-0.5 rounded font-semibold border ${
                                  row.isFatigueCompliant
                                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                    : 'bg-rose-50 text-rose-700 border-rose-200'
                                }`}
                              >
                                Peak {row.peakDailyHours}h/4h · Streak {row.maxConsecutiveHours}h/2h
                              </span>
                            )}
                          </div>
                        </td>

                        <td className="py-3 px-4 border-b border-zinc-100 align-top">
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between text-[11px] font-semibold">
                              <span className="text-blue-700">Lec: {row.lectureHours}h</span>
                              <span className="text-teal-700">Lab: {row.labHours}h</span>
                            </div>
                            <div className="w-full h-2 rounded-full bg-zinc-100 overflow-hidden flex">
                              {row.totalHours > 0 ? (
                                <>
                                  <div
                                    style={{ width: `${lecPct}%` }}
                                    className="bg-blue-500 h-full"
                                    title={`Lecture: ${row.lectureHours} hrs`}
                                  />
                                  <div
                                    style={{ width: `${labPct}%` }}
                                    className="bg-teal-500 h-full"
                                    title={`Lab: ${row.labHours} hrs`}
                                  />
                                </>
                              ) : (
                                <div className="w-full bg-zinc-200 h-full" />
                              )}
                            </div>
                          </div>
                        </td>

                        <td className="py-3 px-4 border-b border-zinc-100 align-top">
                          {row.sections.length === 0 ? (
                            <span className="text-zinc-400 italic">Unassigned</span>
                          ) : (
                            <div className="flex flex-wrap gap-1">
                              {row.sections.map((sec) => (
                                <span
                                  key={sec}
                                  className="px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-700 border border-zinc-200/80 font-mono text-[10px] font-semibold"
                                >
                                  {sec}
                                </span>
                              ))}
                            </div>
                          )}
                        </td>

                        <td className="py-3 px-4 border-b border-zinc-100 align-top">
                          {row.courses.length === 0 ? (
                            <span className="text-zinc-400 text-[11px]">{row.primaryCourse || '—'}</span>
                          ) : (
                            <div className="flex flex-wrap gap-1">
                              {row.courses.map((c) => (
                                <span
                                  key={c.short}
                                  title={c.full}
                                  className="px-1.5 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-200/80 text-[10px] font-bold"
                                >
                                  {c.short}
                                </span>
                              ))}
                            </div>
                          )}
                        </td>

                        <td className="py-3 px-4 border-b border-zinc-100 text-right align-top">
                          <button
                            type="button"
                            onClick={() => onOpenTimetable && onOpenTimetable(row.id)}
                            className="px-2.5 py-1 rounded-lg border border-zinc-200 hover:bg-zinc-100 text-zinc-700 font-semibold text-[11px] inline-flex items-center gap-1 cursor-pointer transition-colors"
                          >
                            <Calendar className="w-3 h-3" />
                            <span>Timetable</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredRows.map((row) => {
            const lecPct = row.totalHours > 0 ? Math.round((row.lectureHours / row.totalHours) * 100) : 0;
            const labPct = row.totalHours > 0 ? 100 - lecPct : 0;
            return (
              <div
                key={row.id}
                className="bg-white rounded-2xl border border-zinc-200/90 p-4 shadow-2xs flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="px-2 py-1 rounded-lg bg-blue-50 text-blue-800 border border-blue-200 font-mono font-bold text-xs shrink-0">
                        {row.shortCode}
                      </span>
                      <div className="min-w-0">
                        <div className="font-bold text-sm text-zinc-900 truncate">{row.name}</div>
                        <div className="text-[11px] text-zinc-500 truncate">{row.department}</div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1 shrink-0">
                      <span className="px-2 py-0.5 rounded-lg bg-indigo-50 text-indigo-800 border border-indigo-200 font-mono font-bold text-xs">
                        {row.totalHours}h/wk
                      </span>
                      {row.totalHours > 0 && (
                        <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold border ${
                          row.isFatigueCompliant
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : 'bg-rose-50 text-rose-700 border-rose-200'
                        }`}>
                          Peak {row.peakDailyHours}h/4h · Max {row.maxConsecutiveHours}h seq
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-3 space-y-1">
                    <div className="flex items-center justify-between text-[11px] font-semibold">
                      <span className="text-blue-700">Lecture: {row.lectureHours} hrs</span>
                      <span className="text-teal-700">Lab: {row.labHours} hrs</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-zinc-100 overflow-hidden flex">
                      {row.totalHours > 0 && (
                        <>
                          <div style={{ width: `${lecPct}%` }} className="bg-blue-500 h-full" />
                          <div style={{ width: `${labPct}%` }} className="bg-teal-500 h-full" />
                        </>
                      )}
                    </div>
                  </div>

                  <div className="mt-3 space-y-1.5 text-[11px]">
                    <div className="text-zinc-500 font-semibold">Sections:</div>
                    <div className="flex flex-wrap gap-1">
                      {row.sections.length > 0 ? (
                        row.sections.map((s) => (
                          <span key={s} className="px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-700 font-mono text-[10px] font-semibold">
                            {s}
                          </span>
                        ))
                      ) : (
                        <span className="text-zinc-400 italic">None assigned</span>
                      )}
                    </div>
                  </div>

                  <div className="mt-2.5 space-y-1.5 text-[11px]">
                    <div className="text-zinc-500 font-semibold">Courses:</div>
                    <div className="flex flex-wrap gap-1">
                      {row.courses.map((c) => (
                        <span
                          key={c.short}
                          className="px-1.5 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-200 text-[10px] font-bold"
                          title={c.full}
                        >
                          {c.short} · {c.full}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-2.5 border-t border-zinc-100 flex items-center justify-between">
                  {row.blockedCount > 0 ? (
                    <span className="text-[10px] font-semibold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
                      {row.blockedCount} blocked slot(s)
                    </span>
                  ) : (
                    <span className="text-[10px] text-emerald-700 font-medium">Full week available</span>
                  )}
                  <button
                    type="button"
                    onClick={() => onOpenTimetable && onOpenTimetable(row.id)}
                    className="px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-semibold cursor-pointer"
                  >
                    View Schedule
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default FacultyLoadView;
