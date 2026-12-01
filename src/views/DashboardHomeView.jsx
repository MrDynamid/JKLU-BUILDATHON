import React, { useMemo, useState } from 'react';
import {
  Calendar,
  Search,
  BarChart3,
  ShieldCheck,
  Building2,
  Users,
  Layers,
  SlidersHorizontal,
  ArrowRight,
  ChevronRight
} from 'lucide-react';
import {
  ACADEMIC_YEARS,
  ELECTIVE_BASKETS,
  DAYS_OF_WEEK
} from '../data/campusData';

const SECTION_ROOM_HINTS = {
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

const YEAR_BADGE_STYLES = {
  'Year 1': { badge: 'bg-blue-50 text-blue-700 border-blue-200', semTag: '1st Sem' },
  'Year 2': { badge: 'bg-emerald-50 text-emerald-700 border-emerald-200', semTag: '3rd Sem' },
  'Year 3': { badge: 'bg-indigo-50 text-indigo-700 border-indigo-200', semTag: '5th Sem' },
  'Year 4': { badge: 'bg-amber-50 text-amber-800 border-amber-200', semTag: '7th Sem' }
};

export function DashboardHomeView({
  currentUser,
  venues = [],
  facultyList = [],
  freeVenuesCount = 0,
  unlockedSlotsCount = 0,
  pendingBookingsCount = 0,
  selectedDay = 'Monday',
  selectedTime = '11:00',
  onNavigateTab,
  onOpenGenerator,
  onOpenSectionTimetable
}) {
  const [yearFilter, setYearFilter] = useState('all');

  const blockedFacultyCount = useMemo(
    () =>
      facultyList.filter((f) =>
        DAYS_OF_WEEK.some((d) => (f.blockedSlots?.[d]?.length || 0) > 0)
      ).length,
    [facultyList]
  );

  const totalBlockedSlots = useMemo(
    () =>
      facultyList.reduce(
        (sum, f) =>
          sum + DAYS_OF_WEEK.reduce((dSum, d) => dSum + (f.blockedSlots?.[d]?.length || 0), 0),
        0
      ),
    [facultyList]
  );

  const onLeaveCount = useMemo(
    () => facultyList.filter((f) => f.onLeave).length,
    [facultyList]
  );

  const filteredYears = useMemo(
    () => (yearFilter === 'all' ? ACADEMIC_YEARS : ACADEMIC_YEARS.filter((y) => y.id === yearFilter)),
    [yearFilter]
  );

  const totalSections = ACADEMIC_YEARS.reduce((sum, y) => sum + y.sections.length, 0);
  const totalElectives = ELECTIVE_BASKETS.reduce((sum, b) => sum + b.electives.length, 0);

  return (
    <div className="flex-1 overflow-y-auto p-3 sm:p-6 max-w-7xl mx-auto w-full space-y-4 sm:space-y-5 font-sans">
      {/* Clean Light Institutional Header Card */}
      <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-blue-700 uppercase tracking-wider bg-blue-50 border border-blue-100 px-2.5 py-0.5 rounded-full">
            <span>JK Lakshmipat University · Session 2026–27</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Welcome, {currentUser?.displayName || 'Faculty Member'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Manage 1st, 3rd, 5th &amp; 7th semester timetables (Years 1–4), faculty availability constraints, teaching loads, and live campus venue bookings from one workspace.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenGenerator}
            className="col-span-2 sm:col-span-1 min-h-[42px] px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-2xs"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
            <span>{currentUser?.role === 'admin' ? 'Master Timetable Generator' : 'Upload Excel Schedule'}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('timetable')}
            className="min-h-[40px] px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
          >
            <Calendar className="w-3.5 h-3.5 text-blue-600 shrink-0" />
            <span>Timetables</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('faculty-load')}
            className="min-h-[40px] px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
          >
            <BarChart3 className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <span>Faculty Load</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('venues')}
            className="col-span-2 sm:col-span-1 min-h-[40px] px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
          >
            <Search className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <span>Find Venues</span>
          </button>
        </div>
      </section>

      {/* Clean Light Metrics Grid (2x2 on mobile, 4-col on desktop) */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
        <button
          type="button"
          onClick={() => onNavigateTab('venues')}
          className="text-left p-3.5 sm:p-4 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 shadow-2xs transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-[11px] sm:text-xs font-medium text-slate-500 gap-1">
            <span className="truncate">Free ({selectedDay.slice(0, 3)} {selectedTime})</span>
            <Building2 className="w-4 h-4 text-blue-600 shrink-0" />
          </div>
          <div className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
            {freeVenuesCount} <span className="text-xs sm:text-sm font-normal text-slate-400">/ {venues.length}</span>
          </div>
          <div className="text-[11px] text-blue-600 font-semibold mt-1 flex items-center gap-1 group-hover:underline">
            <span>Search rooms</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab('timetable')}
          className="text-left p-3.5 sm:p-4 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 shadow-2xs transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-[11px] sm:text-xs font-medium text-slate-500 gap-1">
            <span className="truncate">Active Sections</span>
            <Layers className="w-4 h-4 text-blue-600 shrink-0" />
          </div>
          <div className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
            {totalSections} Sections
          </div>
          <div className="text-[11px] text-slate-500 mt-1 truncate">
            {totalElectives} electives · {ELECTIVE_BASKETS.length} baskets
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab('faculty-load')}
          className="text-left p-3.5 sm:p-4 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 shadow-2xs transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-[11px] sm:text-xs font-medium text-slate-500 gap-1">
            <span className="truncate">Faculty Roster</span>
            <Users className="w-4 h-4 text-blue-600 shrink-0" />
          </div>
          <div className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
            {facultyList.length} Faculty
          </div>
          <div className="text-[11px] text-slate-500 mt-1 truncate">
            {blockedFacultyCount} blocked ({totalBlockedSlots}) · {onLeaveCount} leave ({unlockedSlotsCount})
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab(currentUser?.role === 'admin' ? 'admin' : 'excel-intake')}
          className="text-left p-3.5 sm:p-4 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 shadow-2xs transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-[11px] sm:text-xs font-medium text-slate-500 gap-1">
            <span className="truncate">{currentUser?.role === 'admin' ? 'Admin Queue' : 'Excel Schedule'}</span>
            <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
          </div>
          <div className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
            {currentUser?.role === 'admin' ? `${pendingBookingsCount} Pending` : '4 Templates'}
          </div>
          <div className="text-[11px] text-blue-600 font-semibold mt-1 flex items-center gap-1 group-hover:underline">
            <span>{currentUser?.role === 'admin' ? 'Open Admin Gate' : 'Upload Excel Sheet'}</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </button>
      </section>

      {/* Interactive Section Timetables — Balanced 2x2 Desktop Grid + Mobile Filter Pills */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
          <div>
            <h2 className="text-sm sm:text-base font-bold text-slate-900">Section Timetables (Semesters 1, 3, 5 &amp; 7)</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Tap any section to jump directly to its interactive timetable, sub-section splits, or 1-page landscape PDF export.
            </p>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 shrink-0">
            <button
              type="button"
              onClick={() => setYearFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors border ${
                yearFilter === 'all'
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              All Years
            </button>
            {ACADEMIC_YEARS.map((yr) => (
              <button
                key={yr.id}
                type="button"
                onClick={() => setYearFilter(yr.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors border ${
                  yearFilter === yr.id
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {YEAR_BADGE_STYLES[yr.id]?.semTag || yr.id}
              </button>
            ))}
          </div>
        </div>

        <div className={`grid grid-cols-1 ${filteredYears.length > 1 ? 'md:grid-cols-2' : ''} gap-3.5 sm:gap-4`}>
          {filteredYears.map((yr) => {
            const style = YEAR_BADGE_STYLES[yr.id] || YEAR_BADGE_STYLES['Year 1'];
            return (
              <div
                key={yr.id}
                className="rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-slate-50 p-3.5 sm:p-4 space-y-3 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className={`px-2 py-0.5 rounded-md border text-[10px] font-bold uppercase tracking-wide shrink-0 ${style.badge}`}>
                      {style.semTag}
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-slate-900 truncate">{yr.label}</span>
                  </div>
                  <span className="text-[11px] font-semibold text-slate-500 shrink-0">
                    {yr.sections.length} secs
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
                  {yr.sections.map((sec) => {
                    const roomHint = SECTION_ROOM_HINTS[sec];
                    return (
                      <button
                        key={sec}
                        type="button"
                        onClick={() => onOpenSectionTimetable(sec)}
                        className="group min-h-[40px] px-2.5 sm:px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-blue-400 hover:bg-blue-50/70 hover:text-blue-800 text-left flex items-center justify-between sm:justify-start gap-1.5 transition-all cursor-pointer shadow-2xs"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-slate-800 group-hover:text-blue-800 truncate">
                            {sec}
                          </div>
                          {roomHint && (
                            <div className="text-[10px] font-medium text-slate-400 group-hover:text-blue-600 leading-tight">
                              {roomHint}
                            </div>
                          )}
                        </div>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-blue-600 shrink-0" />
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Parallel Elective Baskets (5th & 7th Semester) */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              Parallel Elective Baskets (5th &amp; 7th Semesters)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Click any elective to inspect its timetable across CSE, CSAI &amp; ECE cohorts.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenGenerator}
            className="text-xs font-bold text-blue-600 hover:text-blue-700 cursor-pointer flex items-center gap-1 self-start sm:self-auto"
          >
            <span>{currentUser?.role === 'admin' ? 'Configure in Generator' : 'Upload Unavailable Hours via Excel'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {ELECTIVE_BASKETS.map((basket) => {
            const targetYearId = basket.yearLevels?.[0] || 'Year 3';
            const defaultBatch = ACADEMIC_YEARS.find((y) => y.id === targetYearId)?.sections?.[0] || 'Y3-Sec A (CSE)';
            return (
              <div key={basket.id} className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-900">{basket.id} — {basket.name}</span>
                  <span className="text-[11px] font-semibold text-slate-500 shrink-0">
                    {basket.electives.length} electives
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {basket.electives.map((el) => (
                    <button
                      key={el.code}
                      type="button"
                      onClick={() =>
                        onOpenSectionTimetable(defaultBatch, {
                          basketId: basket.id,
                          courseCode: el.code
                        })
                      }
                      className="min-h-[34px] px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-blue-400 hover:bg-blue-50 text-[11px] text-slate-700 hover:text-blue-800 transition-colors cursor-pointer text-left"
                    >
                      <strong className="font-mono text-blue-700">{el.shortCode}</strong> · {el.title} ({el.enrollmentCount})
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default DashboardHomeView;
