# JKLU VenueSense — System & Feature Documentation (Vice Chancellor Presentation Release)

## 1. Executive Summary

**JKLU VenueSense** is an Automated Academic Timetable Optimization, Campus Venue Discovery, and Faculty Workload Governance platform built specifically for **JK Lakshmipat University (JKLU)**.

Designed for institutional-scale academic operations across **1st, 2nd, and 3rd Year** engineering cohorts, VenueSense combines a dual-engine scheduling core (**Google OR-Tools CP-SAT Constraint Solver** + real-time **Client-Side Heuristic Constraint Solver**) with an executive-grade **React 19 + Tailwind CSS v4** workspace.

### Key Outcomes for University Leadership
- **Zero-Clash Institutional Timetabling:** Eliminates room conflicts, faculty double-bookings, student section/sub-section overlaps, and elective clashes across 23 campus venues (`EB1`, `EB2`, `TB`, and `IET Amphitheatre`).
- **One-Page Executive Print & PDF Standard:** Every generated section, sub-section, faculty, or room timetable fits strictly within **1 viewport (`100vh`)** and **1 landscape PDF page** (`@page { size: landscape; margin: 0.35in; }`) with concise code cells and an automatic code-to-name legend strip.
- **Zero Walking Delay:** Prioritizes home-floor classroom clustering (`EB1 Floor 1/2`, `EB2 Floor 1/2/3`) to minimize inter-building transit between consecutive lectures.
- **Multi-Year & Elective Basket Readiness:** Supports 12 parallel electives organized into 3 zero-clash Elective Baskets (`Basket A`, `Basket B`, `Basket C`) with automatic enrollment-based room capacity matching (`30`, `60`, and `200` seats).

---

## 2. Technology Stack & Architecture

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend UI** | React 19, Vite 8, Tailwind CSS v4, Lucide Icons | Single-page executive workspace, interactive matrix, print engine |
| **Client Heuristic Solver** | JavaScript (`src/utils/schedulingEngine.js`) | Real-time 5-day multi-year generation, venue ranking, reschedule/swap engine |
| **Backend Mathematical Solver** | Python + Google OR-Tools CP-SAT (`backend/timetable_solver.py`) | Exact integer constraint optimization (`X[c, v, d, t]`) & JSON export |
| **Campus Data Model** | Modular ES Datasets (`src/data/campusData.js`, `src/data/multiYearData.js`) | 23 venues, 35 faculty, 16 sections (Y1–Y3), 57 intake courses, 3 elective baskets |
| **Print & PDF Engine** | CSS `@page` Landscape + Pop-Out Print Renderer (`src/index.css`, `TimetableView.jsx`) | Strict 1-page landscape export with `break-inside: avoid` |

### Repository Module Map
- `src/App.jsx` — Root application state, local persistence (`v8_vc_multiyear_exec`), booking overlay engine, faculty availability & leave handlers.
- `src/views/TimetableView.jsx` — 1-page `100vh` & landscape PDF timetable matrix, compact short-code cell renderer, bottom legend strip, sub-section merged/split toggle, and Year 2/3 elective combination filter.
- `src/views/FacultyLoadView.jsx` — Dedicated **Faculty Load** dashboard tab displaying total weekly hours, lecture vs. lab hours breakdown, assigned sections, and assigned courses.
- `src/views/AdminGateView.jsx` — Admin booking approval queue, multi-year curriculum intake manager, **Edit Availability** blocked-hours trigger, elective basket capacity preview, and draft verification explorer.
- `src/components/FacultyAvailabilityModal.jsx` — Native `<dialog>` interactive 5-day × 7-slot faculty availability & blocked-hours editor.
- `src/views/VenueFinderView.jsx` & `src/views/FacultyLeaveView.jsx` — Natural-language venue discovery, Zero-Walk ranking, live faculty leave room unlocking, and class exchange workflows.
- `backend/timetable_solver.py` — Google OR-Tools CP-SAT solver enforcing hard unavailability constraints, sub-sections, parallel elective baskets, and enrollment capacity matching.

---

## 3. Core Platform Capabilities

### 3.1 Single-Section, Single-Page Timetable Layout & Print Engine
- **1-Page Strict Fit:** Engineered in `TimetableView.jsx` and `src/index.css` so that any selected Section, Sub-Section, Year/Group, Faculty, or Room schedule fits within **`100vh`** on desktop and prints cleanly onto **1 single landscape PDF page** (`@page { size: landscape; margin: 0.35in; }`, `break-inside: avoid`).
- **Compact Cell Design:** Every scheduled cell displays only concise, high-density identifiers:
  - **Subject Short Code** (e.g., `PCL` for Programming Lab, `CCCT` for Fundamentals of Professional Communication, `APHY`, `CALC`, `FEEE`, `OS`, `DBMS`, `CN`, `ML`)
  - **Assigned Room / Venue Number** (mandatory across 1st, 2nd, and 3rd Year — e.g., `TB-106`, `EB2-202`, `EB1-201`, `IET-AMP`)
  - **Faculty Short Code / Initials** (e.g., `ANP` for Dr. Amar Nath Patra, `DK` for Dr. Devika Kataria, `KRM` for Dr. Karan Malhotra)
- **Bottom Legend Strip:** Automatically computed from the active timetable matrix and rendered inside the single-page footer:
  1. `Subject Code → Full Course Name`
  2. `Faculty Code → Full Faculty Name`
- **Dual Print Workflows:** Supports both instant browser printing (`Print 1-Page PDF`) and a standalone formatted print window (`Pop-out Landscape PDF`) plus CSV / UTF-8 Excel exports.

### 3.2 Sub-Section Handling (Merged Default + Separate View Toggle)
- Every academic section across 1st, 2nd, and 3rd Year supports **2 sub-sections** (e.g., `Sec J1` & `Sec J2`, `Sec A1` & `Sec A2`, `Y2-CS-A1` & `Y2-CS-A2`) for split lab/tutorial sessions occurring 1–2 times per week.
- **Default Merged View:** Shared whole-section lectures render normally, while split sub-section labs are tagged inline on the cell block (e.g., `PCL · TB-106 · SBC (J1)` stacked with `FEEE-L · TB-102 · DK (J2)`), keeping the entire section timetable on **one single page**.
- **Separate Sub-Section Toggle:** Switching to **Split** mode generates **2 individual sub-section timetables** (each inheriting shared lectures plus only its own sub-section's labs/tutorials), viewable individually or as 2 separate single-page sheets (`page-break-after: always`) for distribution to students.

### 3.3 Dedicated "Faculty Load" Dashboard Tab
- Isolated in its own standalone **`Faculty Load`** navigation tab (`src/views/FacultyLoadView.jsx`) so workload analytics never clutter the printable student/faculty timetable grid.
- Computes real-time weekly metrics from the live master schedule for every faculty member:
  - **Faculty Full Name & Short Code** (with department & active blocked-slot count)
  - **Total Weekly Teaching Hours**
  - **Lecture Hours vs. Lab Hours Breakdown** (numeric counts + proportional visual bar)
  - **Assigned Sections & Courses** (concise badges across 1st, 2nd, and 3rd Year)
- Includes executive KPI summary cards, department filters, multi-column sorting, Table/Card layout switcher, one-click jump to a faculty member's timetable, and CSV workload report export.

### 3.4 Manual Faculty Availability / Blocked-Hours Editor
- Integrated into the **Master Timetable Generator** panel (`AdminGateView.jsx`) via an **Edit Availability** button next to each faculty member and in the Availability Setup Bar.
- Opens an accessible native `<dialog>` matrix (`FacultyAvailabilityModal.jsx`) with a 5-day × 7-slot interactive grid (`09:00`–`16:00`, excluding the protected `12:00` Lunch Break) plus one-click presets (e.g., **Block Mon 9–11 AM**, **Block All 9–11 AM**, **Block 3–5 PM**, **Clear All**).
- **Hard Constraint Enforcement:** Blocked slots are persisted on `facultyList` and enforced as hard constraints in:
  1. **Client Heuristic Scheduler (`schedulingEngine.js`)** — `isTeacherFree()` and `findTopRescheduleOptions()` reject any slot present in `faculty.blockedSlots[day]`.
  2. **Python OR-Tools CP-SAT Solver (`backend/timetable_solver.py`)** — explicitly enforces `model.Add(x[(i, v, d, s)] == 0)` for all tasks taught by the faculty during blocked `(day, slot)` windows.

### 3.5 Multi-Year Support (1st, 2nd & 3rd Year / 5th Semester) & Elective Basket Architecture
- **Multi-Year Coverage:**
  - **1st Year:** `Sec A`–`Sec J` (Group 1: DTAI & EVS; Group 2: Applied Physics & IKS; Common Core + Compulsory Coding Hours) on `EB1` Floor 1, `EB2` Floors 1–2, and `TB-102/106/112`.
  - **2nd Year:** `Y2-CS-A`, `Y2-CS-B`, `Y2-ECE-A` on `EB1` Floor 2 (`EB1-201..203`) and `TB-204/206`.
  - **3rd Year (Official 5th Semester CSE & CSAI):** `Y3-Sec A (CSE)`, `Y3-Sec B (CSE)`, `Y3-Sec C (CSAI)`, `Y3-Sec D (CSAI)` — featuring exact core subjects (`CN`, `FSD`, `DL`, `DM`, `UMC`, `AI`, `CODE`), sub-section Discrete Math tutorials (`A1/A2`, `B1/B2`, `C1/C2`, `D1/D2`), and the official 5th-semester timing structure (`9:00–12:50` + `1:00–2:00 PM` Lunch + `2:00–4:50 PM`).
  - Every slot across all 3 years carries a **mandatory Room / Venue Number**.
- **Parallel Elective Basket Architecture (10 Electives across 2 Baskets in 5th Sem):**
  - **Basket A (Open / Math & Management Basket — 12:00–12:50 PM + Wed Lab):** `ASTAT` (Advanced Stats → `EB1-101`/`TB-105`), `MC` (Matrix Computations → `EB1-102`), `ADE` (Advanced Differential Equation → `EB1-103`), `DIP` (Digital Image Processing → `EB2-105`/`BYOD`), `CF` (Computational Finance → `EB2-004`), `ED` (Entrepreneurship Development → `EB2-101`).
  - **Basket B (Program Specialization Basket — 4:00–4:50 PM + Fri Lab):** `ICS` (Intro to Cyber Security → `EB2-205`/`EB2-202`/`TB-105`), `IDS` (Intro to Data Science → 200-seat `IET-AMP`), `BDA` (Big Data Analytics with Hadoop & Spark → `EB1-002`/`TB-109`), `PCC` (Principles of Cloud Computing → `TB-114`/`BYOD`).
- **Zero-Clash Synchronization:** All electives inside a Basket run in parallel during dedicated Basket time slots across participating sections, guaranteeing **zero elective-vs-elective clashes** and **zero elective-vs-core clashes**.
- **Enrollment-Based Room Auto-Allocation:** `autoAllocateElectiveRoom()` and CP-SAT capacity constraints (`venue["capacity"] >= task["enrollment"]`) automatically route high-enrollment courses (e.g., 165-student `IDS` / `AI`) to the 200-seat `IET Amphitheatre` and smaller cohorts to 30–60-seat classrooms.
- **Dual View Support:** In `TimetableView`, Year 3 schedules display the **Master Basket Mapping** (`Basket A: ASTAT [EB1-101] / MC [EB1-102]...`) by default, while the **Elective Combination Filter** allows filtering down to any individual student's specific elective choices.

### 3.6 Excel / CSV Bulk Intake Parser & Sample Templates (`src/utils/excelIntakeParser.js`, `src/components/ExcelIntakePanel.jsx`)
- **File Upload & SheetJS Parsing:** Supports `.xlsx`, `.xls`, and `.csv` uploads directly from both **Admin View** (`Admin & Generator`) and **Faculty View** (`Excel Schedule`).
- **Expected Columns:** Tolerant header mapping for `Faculty Name`, `Faculty Code`, `Course Name`, `Course Code`, `Lecture Hours`, `Lab Hours`, `Assigned Sections`, `Sub-Section Split` (`1`/`2` or `Yes`/`No`), and `Unavailable Slots` (e.g., `Mon 09:00-11:00; Thu 15:00`).
- **Validation & 3 Sample `.xlsx` Templates:** Row-level `Valid`, `Warning`, and `Error` badges validate missing fields, invalid hour values, and blocked windows before scheduling. Includes 3 ready-to-download `.xlsx` workbooks in `public/templates/` (`1st_Year_BTech_Faculty_Intake.xlsx`, `5th_Sem_CSE_CSAI_Intake.xlsx`, `Single_Faculty_Custom_Timetable.xlsx`).

### 3.7 Role-Gated Authentication (`src/components/LoginPortal.jsx`, `src/components/Header.jsx`, `src/components/Sidebar.jsx`)
- Replaces static demo buttons with realistic institutional `@jklu.edu.in` login validation (`type="email"`, deferred post-interaction error states) across two access levels:
  - **Faculty View:** Workspace Overview, Campus Timetable (merged + `J1`/`J2` split toggle), **Excel Schedule** personal uploader, Find Venues, Faculty Load, and Faculty on Leave.
  - **Admin View:** Unlocks `Admin & Generator` for approval queues, multi-faculty unavailable-slot blocking, and master timetable generation.

### 3.8 Venue Discovery, Leave Reallocation & Governance
- **Smart Venue Finder:** Natural language query parsing (capacity, display tech, power sockets, day, time, section across Y1–Y3) + continuous free hours + Zero Walking Delay ranking.
- **Faculty on Leave & Class Exchange:** Marking a faculty member on leave immediately unlocks their classrooms for ad-hoc bookings; mutual section class exchange & optimal clash-free reschedule suggestions prevent student conflicts.
- **Admin Gate:** Governance queue for approving single-day or permanent master timetable bookings.

---

## 4. OR-Tools CP-SAT Mathematical Formulation (`backend/timetable_solver.py`)

Let binary decision variable $X_{i, v, d, s} \in \{0, 1\}$ denote whether task $i$ is assigned to venue $v$ on day $d$ in time slot $s$ (excluding protected `12:00` lunch):

1. **Task Completeness:** $\sum_{v, d, s} X_{i, v, d, s} = 1 \quad \forall i$
2. **Venue Exclusivity:** $\sum_{i} X_{i, v, d, s} \le 1 \quad \forall v, d, s$
3. **Faculty Exclusivity:** $\sum_{i \in T(f), v} X_{i, v, d, s} \le 1 \quad \forall f, d, s$
4. **Faculty Unavailability (Hard Block):** $X_{i, v, d, s} = 0 \quad \forall i \in T(f),\ (d, s) \in \text{Blocked}(f)$
5. **Sub-Section & Section Clash-Freedom:** For every sub-section $\sigma$ of section $S$, whole-section core tasks, $\sigma$-specific split lab tasks, and at most one representative slot per parallel Elective Basket affecting $S$ satisfy $\sum_{i, v} X_{i, v, d, s} \le 1$.
6. **Parallel Elective Basket Synchronization:** For every basket hour group $(b, h)$ and pair $(e_1, e_k)$ in that basket, $\sum_v X_{e_1, v, d, s} = \sum_v X_{e_k, v, d, s} \quad \forall d, s$.
7. **Capacity & Room Type Pruning:** Variables with $\text{cap}(v) < \text{enrollment}(i)$ or mismatched lab/theory room type are excluded from the domain.
8. **Objective:** Maximize home-floor affinity score (Zero Walking Delay) + tight room-capacity utilization for electives.

---

## 5. Local Development & Verification

```bash
# Install frontend dependencies & run dev server
npm install
npm run dev

# Production build & lint check
npm run build
npm run lint

# Run Python OR-Tools CP-SAT Master Solver (default or with uploaded sheet)
python backend/timetable_solver.py
python backend/timetable_solver.py --intake public/templates/1st_Year_BTech_Faculty_Intake.xlsx
```
