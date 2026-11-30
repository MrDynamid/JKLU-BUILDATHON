import React, { useMemo } from 'react';
import {
  Calendar,
  Search,
  BarChart3,
  ShieldCheck,
  Building2,
  Users,
  Layers,
  SlidersHorizontal,
  ArrowRight
} from 'lucide-react';
import {
  ACADEMIC_YEARS,
  ELECTIVE_BASKETS,
  DAYS_OF_WEEK
} from '../data/campusData';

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

  const totalSections = ACADEMIC_YEARS.reduce((sum, y) => sum + y.sections.length, 0);
  const totalElectives = ELECTIVE_BASKETS.reduce((sum, b) => sum + b.electives.length, 0);

  return (
    <div className="flex-1 overflow-y-auto p-3 sm:p-6 max-w-7xl mx-auto w-full space-y-4 sm:space-y-5 font-sans">
      {/* Clean Light Institutional Header Card */}
      <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="text-[11px] font-semibold text-blue-700 uppercase tracking-wider">
            JK Lakshmipat University · Academic Session 2026–27
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Welcome, {currentUser?.displayName || 'Faculty Member'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
            Manage 1st, 2nd &amp; 5th semester timetables, faculty availability rules, teaching loads, and live campus venue bookings from one workspace.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenGenerator}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-2 cursor-pointer transition-colors shadow-2xs"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>{currentUser?.role === 'admin' ? 'Master Timetable Generator' : 'Upload Excel Schedule'}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('timetable')}
            className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <Calendar className="w-3.5 h-3.5 text-blue-600" />
            <span>Campus Timetables</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('faculty-load')}
            className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <BarChart3 className="w-3.5 h-3.5 text-slate-500" />
            <span>Faculty Load</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('venues')}
            className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <Search className="w-3.5 h-3.5 text-slate-500" />
            <span>Find Venues</span>
          </button>
        </div>
      </section>

      {/* Clean Light Metrics Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <button
          type="button"
          onClick={() => onNavigateTab('venues')}
          className="text-left p-4 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 shadow-2xs transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Free Venues ({selectedDay} {selectedTime})</span>
            <Building2 className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 mt-1.5">
            {freeVenuesCount} <span className="text-sm font-normal text-slate-400">/ {venues.length}</span>
          </div>
          <div className="text-[11px] text-blue-600 font-medium mt-1.5 flex items-center gap-1 group-hover:underline">
            <span>Search available rooms</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab('timetable')}
          className="text-left p-4 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 shadow-2xs transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Active Sections &amp; Baskets</span>
            <Layers className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 mt-1.5">
            {totalSections} Sections
          </div>
          <div className="text-[11px] text-slate-500 mt-1.5">
            {totalElectives} parallel electives across {ELECTIVE_BASKETS.length} baskets
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab('faculty-load')}
          className="text-left p-4 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 shadow-2xs transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Faculty Roster &amp; Constraints</span>
            <Users className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 mt-1.5">
            {facultyList.length} Faculty
          </div>
          <div className="text-[11px] text-slate-500 mt-1.5">
            {blockedFacultyCount} with blocked hours ({totalBlockedSlots} slots) · {onLeaveCount} on leave ({unlockedSlotsCount} freed)
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab(currentUser?.role === 'admin' ? 'admin' : 'excel-intake')}
          className="text-left p-4 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 shadow-2xs transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>{currentUser?.role === 'admin' ? 'Pending Booking Approvals' : 'Personal Excel Schedule'}</span>
            <ShieldCheck className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 mt-1.5">
            {currentUser?.role === 'admin' ? `${pendingBookingsCount} Pending` : '3 Templates'}
          </div>
          <div className="text-[11px] text-blue-600 font-medium mt-1.5 flex items-center gap-1 group-hover:underline">
            <span>{currentUser?.role === 'admin' ? 'Open Admin Gate' : 'Upload Excel Sheet'}</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </button>
      </section>

      {/* Section Quick-Jump Grid */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-slate-100 pb-3">
          <div>
            <h2 className="text-sm font-bold text-slate-900">Section Timetables</h2>
            <p className="text-xs text-slate-500">
              Select a section to view its weekly schedule or export a single-page landscape PDF.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {ACADEMIC_YEARS.map((yr) => (
            <div key={yr.id} className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800">{yr.label}</span>
                <span className="text-[11px] font-medium text-slate-500">
                  {yr.sections.length} sections
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {yr.sections.map((sec) => (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => onOpenSectionTimetable(sec)}
                    className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
                  >
                    {sec}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5th Semester Elective Baskets */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-4 sm:p-5 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              5th Semester Elective Baskets
            </h2>
            <p className="text-xs text-slate-500">
              Parallel elective slots scheduled simultaneously across CSE and CSAI sections.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenGenerator}
            className="text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer flex items-center gap-1 self-start sm:self-auto"
          >
            <span>{currentUser?.role === 'admin' ? 'Configure in Generator' : 'Upload Unavailable Hours via Excel'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {ELECTIVE_BASKETS.map((basket) => (
            <div key={basket.id} className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-900">{basket.id} — {basket.name}</span>
                <span className="text-[11px] font-medium text-slate-500 shrink-0">
                  {basket.electives.length} electives
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {basket.electives.map((el) => (
                  <span
                    key={el.code}
                    className="px-2 py-1 rounded-lg bg-white border border-slate-200 text-[11px] text-slate-700"
                  >
                    <strong className="font-mono text-blue-700">{el.shortCode}</strong> · {el.title} ({el.enrollmentCount})
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default DashboardHomeView;
