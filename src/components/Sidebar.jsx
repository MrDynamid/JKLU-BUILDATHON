import React, { useEffect } from 'react';
import {
  LayoutDashboard,
  Search,
  UserX,
  ShieldCheck,
  Calendar,
  BarChart3,
  FileSpreadsheet,
  X
} from 'lucide-react';

export function Sidebar({
  activeTab,
  setActiveTab,
  userRole = 'professor',
  facultyOnLeaveCount,
  pendingBookingsCount,
  freeVenuesCount,
  totalVenuesCount,
  unlockedSlotsCount,
  isMobileOpen = false,
  onCloseMobile
}) {
  const navGroups = [
    {
      label: 'Workspace',
      items: [
        { id: 'home', label: 'Overview', icon: LayoutDashboard },
        { id: 'timetable', label: 'Campus Timetable', icon: Calendar },
        { id: 'excel-intake', label: 'Excel Schedule', icon: FileSpreadsheet },
        { id: 'venues', label: 'Find Venues', icon: Search },
        { id: 'faculty-load', label: 'Faculty Load', icon: BarChart3 },
        {
          id: 'leave',
          label: 'Faculty on Leave',
          icon: UserX,
          dotCount: facultyOnLeaveCount
        }
      ]
    },
    ...(userRole === 'admin'
      ? [
          {
            label: 'Administration',
            items: [
              {
                id: 'admin',
                label: 'Admin & Generator',
                icon: ShieldCheck,
                dotCount: pendingBookingsCount
              }
            ]
          }
        ]
      : [])
  ];

  useEffect(() => {
    if (!isMobileOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape' && onCloseMobile) onCloseMobile();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isMobileOpen, onCloseMobile]);

  const handleSelect = (id) => {
    setActiveTab(id);
    if (onCloseMobile) onCloseMobile();
  };

  const navContent = (
    <div className="flex flex-col h-full">
      <div className="p-3 space-y-5 flex-1 overflow-y-auto">
        {navGroups.map((group) => (
          <div key={group.label}>
            <div className="px-2.5 mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              {group.label}
            </div>
            <nav className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    className={`w-full text-left px-2.5 py-2 rounded-lg text-xs transition-colors flex items-center justify-between cursor-pointer ${
                      isActive
                        ? 'bg-blue-50 text-blue-700 font-semibold border border-blue-200/70'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 font-medium border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                      <span className="truncate">{item.label}</span>
                    </div>
                    {item.dotCount > 0 && (
                      <span className="text-[10px] font-mono font-semibold px-1.5 py-0.2 rounded bg-amber-100 text-amber-800">
                        {item.dotCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        ))}
      </div>

      {/* Subtle Campus Status Footer */}
      <div className="p-3 m-3 rounded-xl bg-slate-50 border border-slate-200/80 text-[11px] space-y-1.5">
        <div className="flex items-center justify-between text-slate-500">
          <span>Venues Available</span>
          <span className="font-mono font-semibold text-slate-900">
            {freeVenuesCount}/{totalVenuesCount}
          </span>
        </div>
        <div className="flex items-center justify-between text-slate-500">
          <span>Freed via Leave</span>
          <span className="font-mono font-semibold text-amber-700">
            {unlockedSlotsCount} slots
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="no-print hidden md:flex w-52 bg-white text-slate-700 flex-col shrink-0 border-r border-slate-200 h-full font-sans select-none">
        {navContent}
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {isMobileOpen && (
        <div className="no-print fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/25 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-64 max-w-[82vw] bg-white h-full border-r border-slate-200 shadow-xl flex flex-col font-sans">
            <div className="h-14 px-4 border-b border-slate-200 flex items-center justify-between">
              <span className="text-sm font-bold text-slate-900">JKLU VenueSense</span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close navigation menu"
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
}

export default Sidebar;
