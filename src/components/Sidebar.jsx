import React from 'react';
import {
  LayoutDashboard,
  Search,
  UserX,
  ShieldCheck,
  Calendar,
  BarChart3,
  Sparkles
} from 'lucide-react';

export function Sidebar({
  activeTab,
  setActiveTab,
  facultyOnLeaveCount,
  pendingBookingsCount,
  freeVenuesCount,
  totalVenuesCount,
  unlockedSlotsCount,
  facultyCount = 0,
  onOpenGenerator
}) {
  const navGroups = [
    {
      label: 'Command Center',
      items: [
        {
          id: 'home',
          label: 'Overview Hub',
          icon: LayoutDashboard,
          badge: 'Home',
          badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200'
        },
        {
          id: 'timetable',
          label: 'Campus Timetable',
          icon: Calendar,
          badge: '1-Page',
          badgeColor: 'bg-blue-50 text-blue-800 border-blue-200'
        }
      ]
    },
    {
      label: 'Academic Operations',
      items: [
        {
          id: 'venues',
          label: 'Find Venues',
          icon: Search,
          badge: null
        },
        {
          id: 'faculty-load',
          label: 'Faculty Load',
          icon: BarChart3,
          badge: facultyCount > 0 ? `${facultyCount}` : null,
          badgeColor: 'bg-violet-50 text-violet-800 border-violet-200'
        },
        {
          id: 'leave',
          label: 'Faculty on Leave',
          icon: UserX,
          badge: facultyOnLeaveCount > 0 ? `${facultyOnLeaveCount} leave` : null,
          badgeColor: 'bg-amber-100 text-amber-900 border-amber-200'
        }
      ]
    },
    {
      label: 'Governance & Solver',
      items: [
        {
          id: 'admin',
          label: 'Admin & Generator',
          icon: ShieldCheck,
          badge: pendingBookingsCount > 0 ? pendingBookingsCount : null,
          badgeColor: 'bg-rose-50 text-rose-800 border-rose-200'
        }
      ]
    }
  ];

  return (
    <aside className="no-print w-56 bg-white/95 backdrop-blur-xs text-zinc-700 flex flex-col shrink-0 border-r border-zinc-200/80 h-full overflow-y-auto font-sans select-none">
      {/* Navigation Groups */}
      <div className="p-3 space-y-4">
        {navGroups.map((group) => (
          <div key={group.label}>
            <div className="px-2.5 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-zinc-400">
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
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full text-left px-2.5 py-2 rounded-xl text-xs transition-all flex items-center justify-between cursor-pointer ${
                      isActive
                        ? 'bg-zinc-900 text-white font-bold shadow-xs'
                        : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100/80 font-medium'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-indigo-300' : 'text-zinc-400'}`} />
                      <span className="truncate">{item.label}</span>
                    </div>
                    {item.badge && (
                      <span
                        className={`text-[10px] px-1.5 py-0.2 rounded-md font-mono font-bold border shrink-0 ${
                          isActive
                            ? 'bg-white/15 text-white border-white/20'
                            : item.badgeColor
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        ))}

        {/* Quick Solver Shortcut */}
        {onOpenGenerator && (
          <div className="pt-1">
            <button
              type="button"
              onClick={onOpenGenerator}
              className="w-full px-3 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm cursor-pointer transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Master Generator</span>
            </button>
          </div>
        )}
      </div>

      {/* Live Telemetry Footer */}
      <div className="mt-auto p-3.5 m-2.5 rounded-xl bg-slate-50 border border-zinc-200/80 text-xs space-y-1.5">
        <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
          Live Campus Pulse
        </div>
        <div className="flex items-center justify-between text-zinc-600">
          <span>Available Now</span>
          <span className="font-mono font-bold text-emerald-700">
            {freeVenuesCount} / {totalVenuesCount}
          </span>
        </div>
        <div className="flex items-center justify-between text-zinc-600">
          <span>Freed via Leave</span>
          <span className="font-mono font-bold text-amber-700">{unlockedSlotsCount} slots</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
