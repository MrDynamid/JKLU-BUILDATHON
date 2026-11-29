import React, { useEffect, useRef, useState, useMemo } from 'react';
import { Lock, CheckCircle2, X, RotateCcw, Clock, Search, Users, Check } from 'lucide-react';
import { DAYS_OF_WEEK, TIME_SLOTS, getFacultyShortCode } from '../data/campusData';

const ACADEMIC_TIME_SLOTS = TIME_SLOTS.filter((s) => s.id !== '12:00');

export function FacultyAvailabilityModal({
  facultyList = [],
  initialSelectedIds = [],
  isOpen,
  onClose,
  onSaveBatch
}) {
  const dialogRef = useRef(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [draftByFaculty, setDraftByFaculty] = useState({});

  useEffect(() => {
    if (isOpen && facultyList.length > 0) {
      const initialMap = {};
      facultyList.forEach((f) => {
        const copy = {};
        DAYS_OF_WEEK.forEach((d) => {
          copy[d] = [...(f.blockedSlots?.[d] || [])];
        });
        initialMap[f.id] = copy;
      });
      setDraftByFaculty(initialMap);

      const validInit = (initialSelectedIds || []).filter((id) =>
        facultyList.some((f) => f.id === id)
      );
      setSelectedIds(validInit.length > 0 ? validInit : [facultyList[0].id]);
      setSearchQuery('');
    }
  }, [isOpen, facultyList, initialSelectedIds]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Light-dismiss fallback for browsers without native closedby="any"
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    const onDown = (e) => {
      pressedOutside = outside(e);
    };
    const onUp = (e) => {
      if (pressedOutside && outside(e)) onClose();
    };
    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, [onClose]);

  const filteredFaculty = useMemo(() => {
    if (!searchQuery.trim()) return facultyList;
    const q = searchQuery.toLowerCase();
    return facultyList.filter((f) => {
      const code = (f.shortCode || getFacultyShortCode(f.name, facultyList)).toLowerCase();
      return (
        f.name.toLowerCase().includes(q) ||
        code.includes(q) ||
        (f.department || '').toLowerCase().includes(q)
      );
    });
  }, [facultyList, searchQuery]);

  const toggleFacultySelection = (facId) => {
    setSelectedIds((prev) => {
      if (prev.includes(facId)) {
        return prev.length > 1 ? prev.filter((id) => id !== facId) : prev;
      }
      return [...prev, facId];
    });
  };

  const selectAllFiltered = () => {
    const ids = filteredFaculty.map((f) => f.id);
    if (ids.length > 0) setSelectedIds(ids);
  };

  const selectOnlyFirst = () => {
    if (facultyList[0]) setSelectedIds([facultyList[0].id]);
  };

  // Get state of a (day, slot) across ALL currently selected faculty ('all' | 'partial' | 'none')
  const getSlotState = (day, timeId) => {
    if (selectedIds.length === 0) return 'none';
    let blockedCount = 0;
    selectedIds.forEach((id) => {
      if ((draftByFaculty[id]?.[day] || []).includes(timeId)) {
        blockedCount++;
      }
    });
    if (blockedCount === 0) return 'none';
    if (blockedCount === selectedIds.length) return 'all';
    return 'partial';
  };

  const toggleSlotForSelected = (day, timeId) => {
    const state = getSlotState(day, timeId);
    const shouldBlock = state !== 'all';

    setDraftByFaculty((prev) => {
      const next = { ...prev };
      selectedIds.forEach((id) => {
        const facMap = { ...(next[id] || {}) };
        const dayArr = facMap[day] || [];
        if (shouldBlock) {
          facMap[day] = Array.from(new Set([...dayArr, timeId]));
        } else {
          facMap[day] = dayArr.filter((t) => t !== timeId);
        }
        next[id] = facMap;
      });
      return next;
    });
  };

  const applyPresetToSelected = (type) => {
    setDraftByFaculty((prev) => {
      const next = { ...prev };
      selectedIds.forEach((id) => {
        const facMap = { ...(next[id] || {}) };
        if (type === 'mon-morning') {
          facMap.Monday = Array.from(new Set([...(facMap.Monday || []), '09:00', '10:00']));
        } else if (type === 'mornings') {
          DAYS_OF_WEEK.forEach((d) => {
            facMap[d] = Array.from(new Set([...(facMap[d] || []), '09:00', '10:00']));
          });
        } else if (type === 'afternoons') {
          DAYS_OF_WEEK.forEach((d) => {
            facMap[d] = Array.from(new Set([...(facMap[d] || []), '15:00', '16:00']));
          });
        } else if (type === 'clear') {
          DAYS_OF_WEEK.forEach((d) => {
            facMap[d] = [];
          });
        }
        next[id] = facMap;
      });
      return next;
    });
  };

  const selectedFacultyObjects = useMemo(
    () => facultyList.filter((f) => selectedIds.includes(f.id)),
    [facultyList, selectedIds]
  );

  const totalModifiedBlocked = useMemo(() => {
    let count = 0;
    Object.values(draftByFaculty).forEach((facMap) => {
      DAYS_OF_WEEK.forEach((d) => {
        count += facMap?.[d]?.length || 0;
      });
    });
    return count;
  }, [draftByFaculty]);

  const handleSave = () => {
    if (onSaveBatch) {
      onSaveBatch(draftByFaculty);
    }
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      aria-labelledby="avail-dialog-title"
      className="m-auto rounded-2xl border border-zinc-200 bg-white p-0 shadow-2xl max-w-4xl w-[95vw] text-zinc-900"
    >
      <div className="p-5 space-y-4 font-sans">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-zinc-100 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-md bg-rose-600 text-white font-bold text-[10px] uppercase tracking-wider">
                Multi-Faculty Studio
              </span>
              <h1 id="avail-dialog-title" className="text-sm sm:text-base font-bold text-zinc-900">
                Manual Faculty Availability &amp; Blocked-Hours Editor
              </h1>
            </div>
            <p className="text-[11px] text-zinc-500 mt-1">
              Select <strong>1 or multiple faculty members</strong> on the left, then toggle unavailable slots on the grid. Enforced as hard constraints (<code>X[c,v,d,t] == 0</code>) in both solvers.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close availability editor"
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Two-Pane Multi-Faculty Editor */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Left Pane: Multi-Select Faculty Checklist */}
          <div className="md:col-span-4 border border-zinc-200 rounded-xl bg-zinc-50/70 flex flex-col overflow-hidden max-h-[410px]">
            <div className="p-2.5 border-b border-zinc-200 bg-white space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-zinc-800 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Select Faculty ({selectedIds.length})</span>
                </span>
                <div className="flex items-center gap-1.5 text-[10px]">
                  <button
                    type="button"
                    onClick={selectAllFiltered}
                    className="font-bold text-indigo-600 hover:underline cursor-pointer"
                  >
                    All
                  </button>
                  <span className="text-zinc-300">|</span>
                  <button
                    type="button"
                    onClick={selectOnlyFirst}
                    className="font-semibold text-zinc-500 hover:text-zinc-800 cursor-pointer"
                  >
                    Single
                  </button>
                </div>
              </div>

              <div className="relative">
                <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search faculty or code..."
                  className="w-full pl-8 pr-2.5 py-1 text-xs rounded-lg border border-zinc-200 bg-zinc-50 focus:bg-white focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-1.5 space-y-1">
              {filteredFaculty.map((f) => {
                const isSelected = selectedIds.includes(f.id);
                const code = f.shortCode || getFacultyShortCode(f.name, facultyList);
                const blockedCount = DAYS_OF_WEEK.reduce(
                  (sum, d) => sum + (draftByFaculty[f.id]?.[d]?.length || 0),
                  0
                );
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => toggleFacultySelection(f.id)}
                    className={`w-full px-2.5 py-1.5 rounded-lg text-left text-xs flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-indigo-600 text-white shadow-2xs'
                        : 'bg-white hover:bg-zinc-100 text-zinc-700 border border-zinc-200/60'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                          isSelected ? 'bg-white text-indigo-700 border-white' : 'border-zinc-300 bg-zinc-50'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                      </span>
                      <span className={`font-mono text-[10px] font-bold px-1 rounded shrink-0 ${isSelected ? 'bg-indigo-800 text-indigo-100' : 'bg-zinc-100 text-zinc-700'}`}>
                        {code}
                      </span>
                      <span className="truncate font-semibold">{f.name}</span>
                    </div>
                    {blockedCount > 0 && (
                      <span
                        className={`text-[10px] px-1.5 py-0.2 rounded font-mono font-bold shrink-0 ${
                          isSelected ? 'bg-rose-500 text-white' : 'bg-rose-100 text-rose-700'
                        }`}
                      >
                        {blockedCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Pane: Batch 5x7 Grid */}
          <div className="md:col-span-8 space-y-3">
            {/* Active Selected Faculty Chips */}
            <div className="flex flex-wrap items-center gap-1.5 p-2.5 rounded-xl bg-indigo-50/50 border border-indigo-200/70 text-[11px]">
              <span className="font-bold text-indigo-950 mr-1">Editing ({selectedFacultyObjects.length}):</span>
              {selectedFacultyObjects.slice(0, 6).map((f) => (
                <span
                  key={f.id}
                  className="px-2 py-0.5 rounded-md bg-white border border-indigo-200 text-indigo-900 font-semibold flex items-center gap-1"
                >
                  <strong className="font-mono text-[10px]">
                    {f.shortCode || getFacultyShortCode(f.name, facultyList)}
                  </strong>
                  <span className="truncate max-w-[120px]">{f.name}</span>
                </span>
              ))}
              {selectedFacultyObjects.length > 6 && (
                <span className="px-2 py-0.5 rounded-md bg-indigo-600 text-white font-bold">
                  +{selectedFacultyObjects.length - 6} more
                </span>
              )}
            </div>

            {/* Quick Presets */}
            <div className="flex flex-wrap items-center justify-between gap-2 bg-zinc-50 p-2 rounded-xl border border-zinc-200/80 text-[11px]">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-semibold text-zinc-500 mr-1">Batch Presets:</span>
                <button
                  type="button"
                  onClick={() => applyPresetToSelected('mon-morning')}
                  className="px-2 py-1 rounded-lg bg-white border border-zinc-200 hover:bg-rose-50 hover:border-rose-200 text-zinc-700 font-semibold cursor-pointer"
                >
                  Block Mon 9–11 AM
                </button>
                <button
                  type="button"
                  onClick={() => applyPresetToSelected('mornings')}
                  className="px-2 py-1 rounded-lg bg-white border border-zinc-200 hover:bg-rose-50 hover:border-rose-200 text-zinc-700 font-semibold cursor-pointer"
                >
                  Block All 9–11 AM
                </button>
                <button
                  type="button"
                  onClick={() => applyPresetToSelected('afternoons')}
                  className="px-2 py-1 rounded-lg bg-white border border-zinc-200 hover:bg-rose-50 hover:border-rose-200 text-zinc-700 font-semibold cursor-pointer"
                >
                  Block 3–5 PM
                </button>
              </div>

              <button
                type="button"
                onClick={() => applyPresetToSelected('clear')}
                className="px-2 py-1 rounded-lg text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200/60 font-semibold flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Clear Selected</span>
              </button>
            </div>

            {/* Interactive 5x7 Grid */}
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse border border-zinc-200 rounded-xl overflow-hidden">
                <thead>
                  <tr className="bg-zinc-100 text-zinc-700 font-bold text-[11px]">
                    <th className="py-2 px-2 border border-zinc-200 text-center w-24">Time Slot</th>
                    {DAYS_OF_WEEK.map((d) => (
                      <th key={d} className="py-2 px-2 border border-zinc-200 text-center">
                        {d.slice(0, 3)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ACADEMIC_TIME_SLOTS.map((slot) => (
                    <tr key={slot.id}>
                      <td className="py-1.5 px-2 border border-zinc-200 bg-zinc-50 font-mono text-[11px] font-bold text-zinc-700 text-center">
                        <div>{slot.label}</div>
                        <div className="text-[9px] text-zinc-400 font-normal">{slot.id}</div>
                      </td>
                      {DAYS_OF_WEEK.map((day) => {
                        const state = getSlotState(day, slot.id);
                        return (
                          <td key={day} className="p-1 border border-zinc-200 text-center">
                            <button
                              type="button"
                              onClick={() => toggleSlotForSelected(day, slot.id)}
                              aria-pressed={state === 'all'}
                              className={`w-full py-1.5 px-1.5 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                                state === 'all'
                                  ? 'bg-rose-100 text-rose-800 border border-rose-300 hover:bg-rose-200'
                                  : state === 'partial'
                                  ? 'bg-amber-100 text-amber-900 border border-amber-300 hover:bg-amber-200'
                                  : 'bg-emerald-50/50 text-emerald-700 border border-emerald-200/60 hover:bg-emerald-100/70'
                              }`}
                            >
                              {state === 'all' ? (
                                <>
                                  <Lock className="w-3 h-3" />
                                  <span>Blocked</span>
                                </>
                              ) : state === 'partial' ? (
                                <>
                                  <Lock className="w-3 h-3" />
                                  <span>Mixed</span>
                                </>
                              ) : (
                                <>
                                  <Clock className="w-3 h-3 opacity-60" />
                                  <span>Open</span>
                                </>
                              )}
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-zinc-100 text-xs">
          <div className="text-zinc-600 font-medium">
            Total Blocked-Slot Constraints Across Roster:{' '}
            <strong className={totalModifiedBlocked > 0 ? 'text-rose-700' : 'text-emerald-700'}>
              {totalModifiedBlocked} slot(s)
            </strong>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 rounded-xl border border-zinc-200 hover:bg-zinc-50 text-zinc-700 font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              autofocus
              onClick={handleSave}
              className="px-4 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Save All Availability Rules</span>
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}

export default FacultyAvailabilityModal;
