import React from 'react';
import { LogOut, Menu, X } from 'lucide-react';

export function Header({
  activeTab,
  setActiveTab,
  activeRole,
  setActiveRole,
  currentUser,
  onLogout,
  isMobileNavOpen,
  setIsMobileNavOpen
}) {
  const isAdminActive = activeTab === 'admin' || activeRole === 'admin';

  return (
    <header className="no-print h-14 bg-white border-b border-slate-200 px-3 sm:px-6 flex items-center justify-between gap-2 z-30 shrink-0 select-none font-sans">
      {/* Left: Mobile Drawer Button + Brand */}
      <div className="flex items-center gap-2.5 min-w-0">
        <button
          type="button"
          onClick={() => setIsMobileNavOpen && setIsMobileNavOpen((prev) => !prev)}
          aria-label={isMobileNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMobileNavOpen}
          className="md:hidden p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 cursor-pointer"
        >
          {isMobileNavOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('home')}
          className="flex items-center tracking-tight cursor-pointer hover:opacity-85 transition-opacity min-w-0"
          title="Go to Overview"
        >
          <span className="text-lg sm:text-xl font-black text-slate-900 tracking-tighter">
            jklu
          </span>
          <div className="relative flex items-center ml-0.5">
            <span className="text-lg sm:text-xl font-extrabold text-blue-600">i</span>
            <div className="relative mx-0.5 flex items-center justify-center">
              <span className="text-lg sm:text-xl font-black text-slate-900">O</span>
              <div className="absolute top-1 w-0.5 h-1.5 bg-rose-500 rounded-full" />
            </div>
            <span className="text-lg sm:text-xl font-black text-slate-900">N</span>
          </div>
          <span className="h-5 w-px bg-slate-200 mx-2.5 hidden sm:inline-block" />
          <div className="hidden sm:flex flex-col text-left">
            <span className="text-xs font-bold text-slate-900 tracking-tight leading-none">
              VenueSense
            </span>
            <span className="text-[10px] font-medium text-slate-400 leading-none mt-0.5">
              Campus Timetable &amp; Venues
            </span>
          </div>
        </button>
      </div>

      {/* Right: Clean Role Switcher + User Profile */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        {currentUser?.role === 'admin' ? (
          <div className="flex items-center p-0.5 bg-slate-100 rounded-lg text-[11px] sm:text-xs font-medium border border-slate-200/80">
            <button
              type="button"
              onClick={() => {
                setActiveRole('professor');
                if (activeTab === 'admin') {
                  setActiveTab('home');
                }
              }}
              className={`px-2 sm:px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                !isAdminActive
                  ? 'bg-white text-blue-700 font-semibold shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span className="sm:hidden">Faculty</span>
              <span className="hidden sm:inline">Faculty View</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveRole('admin');
                setActiveTab('admin');
              }}
              className={`px-2 sm:px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                isAdminActive
                  ? 'bg-white text-blue-700 font-semibold shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span className="sm:hidden">Admin</span>
              <span className="hidden sm:inline">Admin View</span>
            </button>
          </div>
        ) : (
          <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 border border-blue-200 text-[11px] font-bold">
            Faculty View
          </span>
        )}

        {currentUser && (
          <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
            <div className="hidden lg:flex flex-col text-right">
              <span className="text-xs font-semibold text-slate-800 leading-tight">
                {currentUser.displayName || 'Faculty Member'}
              </span>
              <span className="text-[10px] text-slate-400 font-medium">
                {currentUser.roleLabel || (isAdminActive ? 'Administrator' : 'Faculty')}
              </span>
            </div>
            <button
              type="button"
              onClick={onLogout}
              title="Sign Out"
              className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg text-slate-600 hover:text-rose-600 hover:bg-rose-50 border border-slate-200 transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-medium"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
