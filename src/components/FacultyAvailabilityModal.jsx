import React, { useEffect, useRef, useState } from 'react';
import { Lock, CheckCircle2, X, RotateCcw, Clock } from 'lucide-react';
import { DAYS_OF_WEEK, TIME_SLOTS, getFacultyShortCode } from '../data/campusData';

const ACADEMIC_TIME_SLOTS = TIME_SLOTS.filter((s) => s.id !== '12:00');

export function FacultyAvailabilityModal({
  faculty,
  isOpen,
  onClose,
  onSave
}) {
  const dialogRef = useRef(null);
  const [draftBlocked, setDraftBlocked] = useState({});

  useEffect(() => {
    if (faculty && isOpen) {
      const init = {};
      DAYS_OF_WEEK.forEach((d) => {
        init[d] = [...(faculty.blockedSlots?.[d] || [])];
      });
      setDraftBlocked(init);
    }
  }, [faculty, isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && faculty) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen, faculty]);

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

  const toggleSlot = (day, timeId) => {
    setDraftBlocked((prev) => {
      const dayArr = prev[day] || [];
      const exists = dayArr.includes(timeId);
      return {
        ...prev,
        [day]: exists ? dayArr.filter((t) => t !== timeId) : [...dayArr, timeId]
      };
    });
  };

  const applyPreset = (type) => {
    setDraftBlocked((prev) => {
      const next = { ...prev };
      if (type === 'mon-morning') {
        next.Monday = Array.from(new Set([...(next.Monday || []), '09:00', '10:00']));
      } else if (type === 'mornings') {
        DAYS_OF_WEEK.forEach((d) => {
          next[d] = Array.from(new Set([...(next[d] || []), '09:00', '10:00']));
        });
      } else if (type === 'afternoons') {
        DAYS_OF_WEEK.forEach((d) => {
          next[d] = Array.from(new Set([...(next[d] || []), '15:00', '16:00']));
        });
      } else if (type === 'clear') {
        DAYS_OF_WEEK.forEach((d) => {
          next[d] = [];
        });
      }
      return next;
    });
  };

  const totalBlockedCount = DAYS_OF_WEEK.reduce(
    (sum, d) => sum + (draftBlocked[d]?.length || 0),
    0
  );

  const handleSave = () => {
    if (faculty) {
      onSave(faculty.id, draftBlocked);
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
      className="m-auto rounded-2xl border border-zinc-200 bg-white p-0 shadow-2xl max-w-2xl w-[94vw] text-zinc-900"
    >
      {faculty && (
        <div className="p-5 space-y-4 font-sans">
          {/* Header */}
          <div className="flex items-start justify-between gap-3 border-b border-zinc-100 pb-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-zinc-900 text-white font-mono text-xs font-bold">
                  {faculty.shortCode || getFacultyShortCode(faculty.name)}
                </span>
                <h1 id="avail-dialog-title" className="text-sm font-bold text-zinc-900">
                  Edit Faculty Availability — {faculty.name}
                </h1>
              </div>
              <p className="text-[11px] text-zinc-500 mt-1">
                Click slots to block unavailable hours. Enforced as hard constraints (<code>X[c,v,d,t] == 0</code>) in both the client heuristic and OR-Tools CP-SAT solver.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close availability editor"
              className="p-1 rounded-lg text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Presets */}
          <div className="flex flex-wrap items-center justify-between gap-2 bg-zinc-50 p-2.5 rounded-xl border border-zinc-200/80 text-[11px]">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-semibold text-zinc-500 mr-1">Quick Rules:</span>
              <button
                type="button"
                onClick={() => applyPreset('mon-morning')}
                className="px-2 py-1 rounded-lg bg-white border border-zinc-200 hover:bg-rose-50 hover:border-rose-200 text-zinc-700 font-semibold cursor-pointer"
              >
                Block Mon 9–11 AM
              </button>
              <button
                type="button"
                onClick={() => applyPreset('mornings')}
                className="px-2 py-1 rounded-lg bg-white border border-zinc-200 hover:bg-rose-50 hover:border-rose-200 text-zinc-700 font-semibold cursor-pointer"
              >
                Block All 9–11 AM
              </button>
              <button
                type="button"
                onClick={() => applyPreset('afternoons')}
                className="px-2 py-1 rounded-lg bg-white border border-zinc-200 hover:bg-rose-50 hover:border-rose-200 text-zinc-700 font-semibold cursor-pointer"
              >
                Block 3–5 PM
              </button>
            </div>

            <button
              type="button"
              onClick={() => applyPreset('clear')}
              className="px-2 py-1 rounded-lg text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200/60 font-semibold flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Clear All</span>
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
                      const isBlocked = (draftBlocked[day] || []).includes(slot.id);
                      return (
                        <td key={day} className="p-1 border border-zinc-200 text-center">
                          <button
                            type="button"
                            onClick={() => toggleSlot(day, slot.id)}
                            aria-pressed={isBlocked}
                            className={`w-full py-1.5 px-2 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                              isBlocked
                                ? 'bg-rose-100 text-rose-800 border border-rose-300 hover:bg-rose-200'
                                : 'bg-emerald-50/50 text-emerald-700 border border-emerald-200/60 hover:bg-emerald-100/70'
                            }`}
                          >
                            {isBlocked ? (
                              <>
                                <Lock className="w-3 h-3" />
                                <span>Blocked</span>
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

          {/* Footer */}
          <div className="flex items-center justify-between pt-2 border-t border-zinc-100 text-xs">
            <div className="text-zinc-600 font-medium">
              Selected Constraints:{' '}
              <strong className={totalBlockedCount > 0 ? 'text-rose-700' : 'text-emerald-700'}>
                {totalBlockedCount} blocked slot(s)
              </strong>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-3 py-1.5 rounded-xl border border-zinc-200 hover:bg-zinc-50 text-zinc-700 font-semibold cursor-pointer"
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
                <span>Save Availability</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

export default FacultyAvailabilityModal;
