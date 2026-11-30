# JKLU VenueSense (Vice Chancellor Presentation Release)

AI-assisted **Campus Venue Discovery, Multi-Year Master Timetable Optimization & Faculty Workload Governance** platform for JK Lakshmipat University (JKLU).

## Highlights
- **1-Page Strict Fit Timetable & Print Engine:** Fits completely within `100vh` and prints onto **1 single landscape PDF page** (`@page { size: landscape; margin: 0.35in; }`, `break-inside: avoid`) with concise short codes (`Subject · Room · Faculty`) and a dynamic multi-column code-to-name legend strip.
- **Sub-Section Split Handling:** Default merged section view with inline sub-section tags (`J1`/`J2`, `A1`/`A2`) plus a toggle to generate 2 individual sub-section timetables.
- **Dedicated Faculty Load Dashboard:** Standalone `Faculty Load` tab tracking total weekly hours, lecture vs. lab breakdown, assigned sections, and assigned courses.
- **Manual Faculty Availability Editor:** Block unavailable day/time slots per faculty member, enforced as hard constraints (`X[c, v, d, t] == 0`) in both the client heuristic scheduler and the Python OR-Tools CP-SAT solver.
- **1st, 2nd & 3rd Year + Parallel Elective Baskets:** Electives organized into zero-clash parallel baskets (`Basket A`, `Basket B`) with enrollment-based room auto-allocation (`30`, `60`, and `200`-seat `IET-AMP`) and personalized elective combination filtering.
- **Excel / CSV Bulk Intake Parser (`xlsx` / SheetJS):** Drag-and-drop or browse `.xlsx`/`.csv` workbooks (including 3 ready-to-download templates in `public/templates/`), validate parsed rows (`Valid`/`Warning`/`Error`), extract `Unavailable Slots`, and generate clash-free timetables in both Faculty View (`Excel Schedule`) and Admin View (`Admin & Generator`), plus `--intake` CLI support in `backend/timetable_solver.py`.
- **Role-Gated Institutional Login:** Realistic JKLU `@jklu.edu.in` login with explicit **Faculty View** and **Admin View** access levels.

## Documentation
See the full executive specification in [JKLU_VenueSense_System_Documentation.md](./JKLU_VenueSense_System_Documentation.md).

## Commands
```bash
npm install
npm run dev
npm run build
npm run lint
python backend/timetable_solver.py
python backend/timetable_solver.py --intake public/templates/1st_Year_BTech_Faculty_Intake.xlsx
```
