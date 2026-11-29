import React, { useMemo } from 'react';
import {
  Sparkles,
  Calendar,
  Search,
  BarChart3,
  ShieldCheck,
  Building2,
  Users,
  Layers,
  Lock,
  ArrowRight,
  CheckCircle2,
  Clock
} from 'lucide-react';
import {
  ACADEMIC_YEARS,
  ELECTIVE_BASKETS,
  DAYS_OF_WEEK,
  getSectionYear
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
    <div className="flex-1 overflow-y-auto p-4 sm:p-6 max-w-7xl mx-auto w-full space-y-5 font-sans">
      {/* Executive Hero Command Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white p-6 sm:p-8 shadow-xl border border-white/10">
        <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none" />
        <div className="absolute -left-16 -bottom-24 w-72 h-72 rounded-full bg-blue-500/15 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold text-indigo-200">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>JKLU VenueSense Command Hub · Academic Session 2026–27</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
              Welcome back, {currentUser?.displayName || 'Academic Leader'}
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Centralized institutional control for <strong>1st, 2nd &amp; 5th Semester</strong> master timetabling, Zero-Walk venue optimization, multi-faculty blocked-hour constraints, and 1-page landscape PDF distribution.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={onOpenGenerator}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-400 hover:to-violet-400 text-white text-xs font-bold flex items-center gap-2 shadow-lg shadow-indigo-950/50 cursor-pointer transition-all"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Launch Master Timetable Generator</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => onNavigateTab('timetable')}
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold flex items-center gap-2 cursor-pointer transition-colors"
              >
                <Calendar className="w-4 h-4 text-blue-300" />
                <span>1-Page Campus Timetables</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigateTab('faculty-load')}
                className="px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/15 text-slate-200 text-xs font-semibold flex items-center gap-2 cursor-pointer transition-colors"
              >
                <BarChart3 className="w-4 h-4 text-emerald-300" />
                <span>Faculty Load</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigateTab('venues')}
                className="px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/15 text-slate-200 text-xs font-semibold flex items-center gap-2 cursor-pointer transition-colors"
              >
                <Search className="w-4 h-4 text-amber-300" />
                <span>Find Free Venues</span>
              </button>
            </div>
          </div>

          {/* Right Live Solver Status Card */}
          <div className="lg:w-80 shrink-0 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="text-xs font-bold text-white">Constraint Solver Health</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-[10px] font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                <span>0 Clashes</span>
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="p-2.5 rounded-xl bg-black/25 border border-white/10">
                <div className="text-[10px] text-slate-400">Active Scope</div>
                <div className="font-bold text-white mt-0.5">Y1, Y2 &amp; 5th Sem</div>
              </div>
              <div className="p-2.5 rounded-xl bg-black/25 border border-white/10">
                <div className="text-[10px] text-slate-400">Zero-Walk Match</div>
                <div className="font-bold text-emerald-300 mt-0.5">93%+ Home Floor</div>
              </div>
              <div className="p-2.5 rounded-xl bg-black/25 border border-white/10">
                <div className="text-[10px] text-slate-400">Elective Baskets</div>
                <div className="font-bold text-violet-200 mt-0.5">{totalElectives} Parallel Electives</div>
              </div>
              <div className="p-2.5 rounded-xl bg-black/25 border border-white/10">
                <div className="text-[10px] text-slate-400">Blocked Rules</div>
                <div className="font-bold text-rose-200 mt-0.5">{totalBlockedSlots} Hard Locks</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Telemetry Bento Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => onNavigateTab('venues')}
          className="text-left p-4 rounded-2xl bg-white border border-zinc-200/90 hover:border-blue-300 shadow-2xs hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-500">Venues Free ({selectedDay} {selectedTime})</span>
            <Building2 className="w-4 h-4 text-blue-600 group-hover:scale-110 transition-transform" />
          </div>
          <div className="text-2xl font-extrabold text-zinc-900 mt-1.5">
            {freeVenuesCount} <span className="text-sm font-medium text-zinc-400">/ {venues.length}</span>
          </div>
          <div className="text-[11px] text-blue-700 font-semibold mt-1 flex items-center gap-1">
            <span>Open Venue Finder</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab('timetable')}
          className="text-left p-4 rounded-2xl bg-white border border-zinc-200/90 hover:border-indigo-300 shadow-2xs hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-500">Multi-Year Sections</span>
            <Layers className="w-4 h-4 text-indigo-600 group-hover:scale-110 transition-transform" />
          </div>
          <div className="text-2xl font-extrabold text-zinc-900 mt-1.5">
            {totalSections} Sections
          </div>
          <div className="text-[11px] text-indigo-700 font-semibold mt-1 flex items-center gap-1">
            <span>Merged &amp; Split Sub-Sections</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab('faculty-load')}
          className="text-left p-4 rounded-2xl bg-white border border-zinc-200/90 hover:border-violet-300 shadow-2xs hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-500">Faculty Roster &amp; Constraints</span>
            <Users className="w-4 h-4 text-violet-600 group-hover:scale-110 transition-transform" />
          </div>
          <div className="text-2xl font-extrabold text-zinc-900 mt-1.5">
            {facultyList.length} Faculty
          </div>
          <div className="text-[11px] text-zinc-600 font-medium mt-1">
            <strong className="text-rose-700">{blockedFacultyCount}</strong> with blocked hours · <strong className="text-amber-700">{onLeaveCount}</strong> on leave ({unlockedSlotsCount} freed)
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab('admin')}
          className="text-left p-4 rounded-2xl bg-white border border-zinc-200/90 hover:border-emerald-300 shadow-2xs hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-500">Admin Gate &amp; Solver</span>
            <ShieldCheck className="w-4 h-4 text-emerald-600 group-hover:scale-110 transition-transform" />
          </div>
          <div className="text-2xl font-extrabold text-zinc-900 mt-1.5">
            {pendingBookingsCount} Pending
          </div>
          <div className="text-[11px] text-emerald-700 font-semibold mt-1 flex items-center gap-1">
            <span>Approve Bookings &amp; Edit Rules</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </button>
      </section>

      {/* Quick-Jump Section Matrix (1-Click to 1-Page Printable Timetable) */}
      <section className="bg-white rounded-2xl border border-zinc-200/90 shadow-2xs p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 pb-3">
          <div>
            <h2 className="text-sm font-bold text-zinc-900 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-indigo-600" />
              <span>Quick-Launch 1-Page Section Timetables</span>
            </h2>
            <p className="text-xs text-zinc-500 mt-0.5">
              Click any section below to open its 1-page landscape-printable timetable with concise codes and bottom legend.
            </p>
          </div>
          <span className="text-[11px] font-semibold text-zinc-500 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            <span>100vh + 1-Page PDF Fit</span>
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {ACADEMIC_YEARS.map((yr) => (
            <div key={yr.id} className="rounded-xl border border-zinc-200/80 bg-zinc-50/60 p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-zinc-900">{yr.label}</span>
                <span className="px-2 py-0.5 rounded bg-white border border-zinc-200 text-[10px] font-bold text-zinc-600">
                  {yr.sections.length} Sections
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {yr.sections.map((sec) => {
                  const yearTag = getSectionYear(sec);
                  const badgeStyle =
                    yearTag === 'Year 3'
                      ? 'hover:bg-violet-600 hover:text-white hover:border-violet-600'
                      : yearTag === 'Year 2'
                      ? 'hover:bg-teal-600 hover:text-white hover:border-teal-600'
                      : 'hover:bg-blue-600 hover:text-white hover:border-blue-600';
                  return (
                    <button
                      key={sec}
                      type="button"
                      onClick={() => onOpenSectionTimetable(sec)}
                      className={`px-2.5 py-1.5 rounded-lg bg-white border border-zinc-200 text-xs font-bold text-zinc-800 shadow-2xs transition-colors cursor-pointer ${badgeStyle}`}
                    >
                      {sec}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Parallel Elective Baskets Overview */}
      <section className="bg-white rounded-2xl border border-zinc-200/90 shadow-2xs p-5 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-violet-600" />
            <h2 className="text-sm font-bold text-zinc-900">
              5th Semester Parallel Elective Baskets (Zero Clash Guarantee)
            </h2>
          </div>
          <button
            type="button"
            onClick={onOpenGenerator}
            className="text-xs font-bold text-indigo-600 hover:text-indigo-800 cursor-pointer flex items-center gap-1"
          >
            <span>Configure in Generator</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {ELECTIVE_BASKETS.map((basket) => (
            <div key={basket.id} className="rounded-xl border border-violet-200/70 bg-violet-50/30 p-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-violet-950">{basket.id} — {basket.name}</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white border border-violet-200 text-violet-800">
                  {basket.electives.length} Electives
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {basket.electives.map((el) => (
                  <span
                    key={el.code}
                    className="px-2 py-1 rounded-lg bg-white border border-violet-200/80 text-[11px] font-medium text-zinc-700"
                  >
                    <strong className="font-mono text-violet-900">{el.shortCode}</strong> · {el.title} ({el.enrollmentCount}s)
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
