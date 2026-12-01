"""
JKLU Automated Multi-Year Master Timetable Solver (Zero-Walk Constraint Engine)
Powered by Google OR-Tools CP-SAT Solver

Solves 1st, 2nd, and 3rd Year university semester timetabling with:
- Zero room clashes, zero professor clashes, zero student section/sub-section clashes
- Strictly protected 12:00 - 1:00 PM lunch break
- Hard constraint X[c, v, d, t] == 0 during faculty blocked/unavailable hours
- Sub-section split support (e.g., Sec J1 & Sec J2, Y2-CS-A1 & Y2-CS-A2)
- Parallel Elective Basket synchronization (Basket A/B/C: zero elective-vs-elective or core clashes)
- Enrollment-based room capacity auto-allocation (e.g., 165+ students -> IET-AMP 200-seat)
- Floor-affinity optimization for Zero Walking Delay
"""

import argparse
import csv
import json
import os
import re
from ortools.sat.python import cp_model

DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]
TIME_SLOTS = ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00"]  # 12:00 lunch excluded
MAX_DAILY_FACULTY_HOURS = 4
MAX_CONSECUTIVE_FACULTY_HOURS = 2

VENUES = [
    {"id": "EB1-002", "name": "Classroom EB1-002", "building": "EB1", "floor": 0, "type": "Classroom", "capacity": 30},
    {"id": "EB1-007", "name": "Classroom EB1-007", "building": "EB1", "floor": 0, "type": "Classroom", "capacity": 60},
    {"id": "EB1-101", "name": "Classroom EB1-101", "building": "EB1", "floor": 1, "type": "Classroom", "capacity": 60},
    {"id": "EB1-102", "name": "Classroom EB1-102", "building": "EB1", "floor": 1, "type": "Classroom", "capacity": 60},
    {"id": "EB1-103", "name": "Classroom EB1-103", "building": "EB1", "floor": 1, "type": "Classroom", "capacity": 60},
    {"id": "EB1-104", "name": "Classroom EB1-104", "building": "EB1", "floor": 1, "type": "Classroom", "capacity": 60},
    {"id": "EB1-201", "name": "Classroom EB1-201", "building": "EB1", "floor": 2, "type": "Classroom", "capacity": 60},
    {"id": "EB1-202", "name": "Classroom EB1-202", "building": "EB1", "floor": 2, "type": "Classroom", "capacity": 60},
    {"id": "EB1-203", "name": "Classroom EB1-203", "building": "EB1", "floor": 2, "type": "Classroom", "capacity": 60},
    {"id": "EB1-204", "name": "Classroom EB1-204", "building": "EB1", "floor": 2, "type": "Classroom", "capacity": 60},
    {"id": "EB2-004", "name": "Classroom EB2-004", "building": "EB2", "floor": 0, "type": "Classroom", "capacity": 60},
    {"id": "EB2-101", "name": "Classroom EB2-101", "building": "EB2", "floor": 1, "type": "Classroom", "capacity": 60},
    {"id": "EB2-104", "name": "Classroom EB2-104", "building": "EB2", "floor": 1, "type": "Classroom", "capacity": 60},
    {"id": "EB2-105", "name": "Classroom EB2-105", "building": "EB2", "floor": 1, "type": "Classroom", "capacity": 60},
    {"id": "EB2-106", "name": "Classroom EB2-106", "building": "EB2", "floor": 1, "type": "Classroom", "capacity": 60},
    {"id": "EB2-202", "name": "Classroom EB2-202", "building": "EB2", "floor": 2, "type": "Classroom", "capacity": 60},
    {"id": "EB2-204", "name": "Classroom EB2-204", "building": "EB2", "floor": 2, "type": "Classroom", "capacity": 60},
    {"id": "EB2-205", "name": "Classroom EB2-205", "building": "EB2", "floor": 2, "type": "Classroom", "capacity": 60},
    {"id": "EB2-206", "name": "Classroom EB2-206", "building": "EB2", "floor": 2, "type": "Classroom", "capacity": 60},
    {"id": "EB2-207", "name": "Classroom EB2-207", "building": "EB2", "floor": 2, "type": "Classroom", "capacity": 60},
    {"id": "EB2-301", "name": "Classroom EB2-301", "building": "EB2", "floor": 3, "type": "Classroom", "capacity": 60},
    {"id": "EB2-302", "name": "Classroom EB2-302", "building": "EB2", "floor": 3, "type": "Classroom", "capacity": 60},
    {"id": "EB2-303", "name": "Classroom EB2-303", "building": "EB2", "floor": 3, "type": "Classroom", "capacity": 60},
    {"id": "LRC002", "name": "LRC-002 Lab", "building": "LRC", "floor": 0, "type": "Computer Lab", "capacity": 45},
    {"id": "LRC007", "name": "LRC-007 Lab", "building": "LRC", "floor": 0, "type": "Computer Lab", "capacity": 45},
    {"id": "TB-102", "name": "EE / Comp Lab", "building": "TB", "floor": 1, "type": "Hardware Lab", "capacity": 30},
    {"id": "TB-104", "name": "Classroom TB-104", "building": "TB", "floor": 1, "type": "Classroom", "capacity": 60},
    {"id": "TB-105", "name": "Computer Lab TB-105", "building": "TB", "floor": 1, "type": "Computer Lab", "capacity": 60},
    {"id": "TB-106", "name": "Programming Lab", "building": "TB", "floor": 1, "type": "Computer Lab", "capacity": 70},
    {"id": "TB-107", "name": "Classroom TB-107", "building": "TB", "floor": 1, "type": "Classroom", "capacity": 60},
    {"id": "TB-108", "name": "Computer Lab TB-108", "building": "TB", "floor": 1, "type": "Computer Lab", "capacity": 60},
    {"id": "TB-109", "name": "Big Data Lab TB-109", "building": "TB", "floor": 1, "type": "Computer Lab", "capacity": 60},
    {"id": "TB-110", "name": "Tutorial Room TB-110", "building": "TB", "floor": 1, "type": "Classroom", "capacity": 40},
    {"id": "TB-112", "name": "Hardware / EE Lab", "building": "TB", "floor": 1, "type": "Hardware Lab", "capacity": 60},
    {"id": "TB-114", "name": "Full Stack Hall TB-114", "building": "TB", "floor": 1, "type": "Classroom", "capacity": 120},
    {"id": "TB-204", "name": "Systems & Networks Lab", "building": "TB", "floor": 2, "type": "Computer Lab", "capacity": 60},
    {"id": "TB-206", "name": "VLSI & Embedded Lab", "building": "TB", "floor": 2, "type": "Hardware Lab", "capacity": 40},
    {"id": "BYOD", "name": "BYOD Studio", "building": "TB", "floor": 2, "type": "BYOD Lab", "capacity": 70},
    {"id": "IET-AMP", "name": "IET Amphitheatre", "building": "IET", "floor": 0, "type": "Auditorium", "capacity": 200},
]

SECTION_PREFERRED_FLOORS = {
    "Sec A": ("EB1", 1),
    "Sec B": ("EB1", 1),
    "Sec C": ("EB1", 1),
    "Sec D": ("EB1", 1),
    "Sec E": ("EB2", 1),
    "Sec F": ("EB2", 1),
    "Sec G": ("EB2", 1),
    "Sec H": ("EB2", 2),
    "Sec I": ("EB2", 2),
    "Sec J": ("EB2", 2),
    "Y2-CS-A": ("EB1", 2),
    "Y2-CS-B": ("EB1", 2),
    "Y2-ECE-A": ("EB1", 2),
    "Y3-Sec A (CSE)": ("EB2", 2),
    "Y3-Sec B (CSE)": ("EB2", 2),
    "Y3-Sec C (CSAI)": ("EB2", 1),
    "Y3-Sec D (CSAI)": ("EB1", 1),
}

# Example Faculty Unavailability / Blocked Windows (enforced as hard constraints)
DEFAULT_FACULTY_BLOCKED_SLOTS = {
    "Dr. Amar Nath Patra": {"Monday": ["09:00", "10:00"]},
    "Dr. Ritu Sharma": {"Friday": ["15:00", "16:00"]},
}

DEFAULT_INTAKE = [
    # 1st Year Core + Split Sub-Section Labs
    {"code": "CS1139", "short": "PROG1", "title": "Programming-1", "type": "theory", "teacher": "Dr. Amar Nath Patra", "sections": ["Sec A", "Sec I"], "hours": 3, "enrollment": 60},
    {"code": "CS1139-L", "short": "PCL", "title": "Programming Lab", "type": "lab", "teacher": "Dr. Amar Nath Patra", "sections": ["Sec A", "Sec I"], "hours": 2, "split_subsections": True, "enrollment": 30},
    {"code": "CS1139", "short": "PROG1", "title": "Programming-1", "type": "theory", "teacher": "Dr. Surbhi Chhabra", "sections": ["Sec B", "Sec J"], "hours": 3, "enrollment": 60},
    {"code": "EE1118", "short": "FEEE", "title": "EE Engineering", "type": "theory", "teacher": "Dr. Rashmi Kushwaha", "sections": ["Sec A", "Sec C", "Sec E"], "hours": 3, "enrollment": 60},
    {"code": "EE1118-L", "short": "FEEE-L", "title": "EE Lab", "type": "lab", "teacher": "Dr. Devika Kataria", "sections": ["Sec J"], "hours": 2, "split_subsections": True, "enrollment": 30},
    {"code": "MA1101", "short": "CALC", "title": "Applied Math", "type": "theory", "teacher": "Prof. Devendra Bhavsar", "sections": ["Sec B", "Sec D", "Sec F"], "hours": 3, "enrollment": 60},
    # 2nd Year Core + Split Sub-Section Labs
    {"code": "CS2101", "short": "OS", "title": "Operating Systems", "type": "theory", "teacher": "Dr. Ritu Sharma", "sections": ["Y2-CS-A", "Y2-CS-B"], "hours": 3, "enrollment": 60},
    {"code": "CS2101-L", "short": "OS-L", "title": "Operating Systems Lab", "type": "lab", "teacher": "Dr. Ritu Sharma", "sections": ["Y2-CS-A"], "hours": 2, "split_subsections": True, "enrollment": 30},
    {"code": "CS2102", "short": "DBMS", "title": "Database Management Systems", "type": "theory", "teacher": "Dr. Vikram Rathore", "sections": ["Y2-CS-A", "Y2-CS-B"], "hours": 3, "enrollment": 60},
    # 3rd Year (5th Sem Official PDF Core + Sub-Section Tutorials)
    {"code": "CS1140", "short": "CN", "title": "Computer Network", "type": "theory", "teacher": "Mr. Devendra Bhavsar", "sections": ["Y3-Sec A (CSE)", "Y3-Sec B (CSE)"], "hours": 3, "enrollment": 60},
    {"code": "CS3102", "short": "FSD", "title": "Full Stack Development", "type": "theory", "teacher": "Mr. Gaurav Raj", "sections": ["Y3-Sec A (CSE)", "Y3-Sec B (CSE)", "Y3-Sec C (CSAI)", "Y3-Sec D (CSAI)"], "hours": 3, "enrollment": 60},
    {"code": "MA3101", "short": "DM", "title": "Discrete Mathematics", "type": "theory", "teacher": "Dr. Jaya Gupta", "sections": ["Y3-Sec A (CSE)", "Y3-Sec B (CSE)"], "hours": 3, "enrollment": 60},
    {"code": "MA3101-T", "short": "DM-T", "title": "Discrete Mathematics Tutorial", "type": "theory", "teacher": "DR. SUPRITA TALNIKAR", "sections": ["Y3-Sec A (CSE)", "Y3-Sec B (CSE)"], "hours": 1, "split_subsections": True, "enrollment": 30},
    {"code": "AI3101", "short": "DL", "title": "Deep Learning", "type": "theory", "teacher": "Dr. Akshat Agarwal", "sections": ["Y3-Sec C (CSAI)"], "hours": 3, "enrollment": 60},
    {"code": "AI3102", "short": "AI", "title": "Artificial Intelligence", "type": "theory", "teacher": "Dr. Akshat Agarwal", "sections": ["Y3-Sec A (CSE)", "Y3-Sec B (CSE)", "Y3-Sec D (CSAI)"], "hours": 3, "enrollment": 180},
    # 4th Year (7th Sem Sample Core)
    {"code": "CS4102", "short": "DIST", "title": "Distributed Systems", "type": "theory", "teacher": "Dr. Deepika Prakash", "sections": ["Y4-Sec A (CSE)", "Y4-Sec B (CSAI)"], "hours": 3, "enrollment": 60},
]

DEFAULT_ELECTIVE_BASKETS = [
    {
        "id": "Basket A",
        "target_sections": ["Y3-Sec A (CSE)", "Y3-Sec B (CSE)", "Y3-Sec C (CSAI)", "Y3-Sec D (CSAI)"],
        "hours": 3,
        "electives": [
            {"code": "EL-ASTAT", "short": "ASTAT", "title": "Advanced Stats", "teacher": "Dr. Jaya Gupta", "enrollment": 55},
            {"code": "EL-MC", "short": "MC", "title": "Matrix Computations", "teacher": "Dr. Rabia Kamra", "enrollment": 48},
            {"code": "EL-ADE", "short": "ADE", "title": "Advanced Differential Equation", "teacher": "Dr. Anant Pratap Singh", "enrollment": 45},
            {"code": "EL-DIP", "short": "DIP", "title": "Digital Image Processing", "teacher": "Dr. Tapas Kumar", "enrollment": 52},
            {"code": "EL-CF", "short": "CF", "title": "Computational Finance", "teacher": "Dr. Vijaysekhar Chellaboina", "enrollment": 40},
            {"code": "EL-ED", "short": "ED", "title": "Entrepreneurship Development", "teacher": "Dr. Monika Soni", "enrollment": 50},
        ],
    },
    {
        "id": "Basket B",
        "target_sections": ["Y3-Sec A (CSE)", "Y3-Sec B (CSE)", "Y3-Sec C (CSAI)", "Y3-Sec D (CSAI)"],
        "hours": 3,
        "electives": [
            {"code": "EL-ICS", "short": "ICS", "title": "Introduction to Cyber Security", "teacher": "Mr. Devendra Bhavsar", "enrollment": 54},
            {"code": "EL-IDS", "short": "IDS", "title": "Introduction to Data Science", "teacher": "DR. MANJU RANA", "enrollment": 165},
            {"code": "EL-BDA", "short": "BDA", "title": "Big Data Analytics with Hadoop & Spark", "teacher": "Dr. Deepika Prakash", "enrollment": 46},
            {"code": "EL-PCC", "short": "PCC", "title": "Principles of Cloud Computing", "teacher": "Dr. Satveer Singh", "enrollment": 58},
        ],
    },
]


def get_sub_sections(section):
    if section.startswith("Sec "):
        letter = section.replace("Sec ", "").strip()
        return [f"Sec {letter}1", f"Sec {letter}2"]
    return [f"{section}1", f"{section}2"]


def solve_timetable(
    intake=DEFAULT_INTAKE,
    faculty_blocked_slots=DEFAULT_FACULTY_BLOCKED_SLOTS,
    elective_baskets=DEFAULT_ELECTIVE_BASKETS,
):
    print("=" * 72)
    print("🚀 Initializing Google OR-Tools CP-SAT Multi-Year Timetable Solver")
    print("=" * 72)

    model = cp_model.CpModel()

    tasks = []
    task_id = 0

    # 1. Expand core & lab intake (including sub-section splits)
    for item in intake:
        is_lab = item["type"] == "lab" or "lab" in item["title"].lower()
        split_subs = item.get("split_subsections", False)
        enrollment = item.get("enrollment", 30 if split_subs else 60)

        for sec in item["sections"]:
            sub_targets = get_sub_sections(sec) if split_subs else [None]
            for sub_sec in sub_targets:
                for h in range(item["hours"]):
                    tasks.append({
                        "id": task_id,
                        "code": item["code"],
                        "short": item.get("short", item["code"]),
                        "title": item["title"],
                        "teacher": item["teacher"],
                        "section": sec,
                        "sub_section": sub_sec,
                        "target_sections": [sec],
                        "is_lab": is_lab,
                        "is_elective": False,
                        "basket_id": None,
                        "enrollment": enrollment,
                        "hour": h,
                    })
                    task_id += 1

    # 2. Expand parallel Elective Baskets
    basket_hour_groups = {}  # (basket_id, hour) -> list of task_ids that MUST run simultaneously
    for basket in elective_baskets:
        b_id = basket["id"]
        b_secs = basket["target_sections"]
        b_hours = basket.get("hours", 3)
        for h in range(b_hours):
            basket_hour_groups[(b_id, h)] = []

        for el in basket["electives"]:
            for h in range(b_hours):
                t_idx = task_id
                tasks.append({
                    "id": t_idx,
                    "code": el["code"],
                    "short": el.get("short", el["code"]),
                    "title": el["title"],
                    "teacher": el["teacher"],
                    "section": ", ".join(b_secs),
                    "sub_section": None,
                    "target_sections": b_secs,
                    "is_lab": False,
                    "is_elective": True,
                    "basket_id": b_id,
                    "enrollment": el["enrollment"],
                    "hour": h,
                })
                basket_hour_groups[(b_id, h)].append(t_idx)
                task_id += 1

    num_tasks = len(tasks)
    num_venues = len(VENUES)
    num_days = len(DAYS)
    num_slots = len(TIME_SLOTS)

    print(f"📊 Total tasks (core + sub-sections + 12 electives): {num_tasks}")

    # Decision variables: x[task_idx, venue_idx, day_idx, slot_idx] in {0, 1}
    x = {}
    blocked_enforced_count = 0

    for i in range(num_tasks):
        t = tasks[i]
        teacher_blocks = faculty_blocked_slots.get(t["teacher"], {})

        for v in range(num_venues):
            venue = VENUES[v]
            is_venue_lab = "lab" in venue["type"].lower()

            # Domain pruning: labs in labs, theory/electives in classrooms/auditorium
            if t["is_lab"] and not is_venue_lab:
                continue
            if not t["is_lab"] and is_venue_lab:
                continue

            # Enrollment-Based Room Capacity Constraint (hard constraint)
            if venue["capacity"] < t["enrollment"]:
                continue

            for d in range(num_days):
                day_name = DAYS[d]
                blocked_day_slots = teacher_blocks.get(day_name, [])

                for s in range(num_slots):
                    slot_time = TIME_SLOTS[s]
                    var = model.NewBoolVar(f"x_{i}_{v}_{d}_{s}")
                    x[(i, v, d, s)] = var

                    # Hard Constraint: Faculty Unavailability / Blocked Hours
                    # Enforce X[c, v, d, t] == 0 during blocked slots
                    if slot_time in blocked_day_slots:
                        model.Add(var == 0)
                        blocked_enforced_count += 1

    print(f"🔒 Hard Faculty Unavailability Constraints Applied: {blocked_enforced_count} variable-slot locks")

    # Constraint 1: Every task must be scheduled in exactly one (venue, day, slot)
    for i in range(num_tasks):
        assigned_vars = [
            x[(i, v, d, s)]
            for v in range(num_venues)
            for d in range(num_days)
            for s in range(num_slots)
            if (i, v, d, s) in x
        ]
        model.Add(sum(assigned_vars) == 1)

    # Constraint 2: No venue clash (at most 1 task per venue per day per slot)
    for v in range(num_venues):
        for d in range(num_days):
            for s in range(num_slots):
                venue_slot_vars = [x[(i, v, d, s)] for i in range(num_tasks) if (i, v, d, s) in x]
                if venue_slot_vars:
                    model.Add(sum(venue_slot_vars) <= 1)

    # Constraint 3: No teacher clash + Strict Faculty Fatigue Limits
    # - Max 1 class at any time slot across all years/sections
    # - Max 4 total teaching hours per day (2-hr lab = 2 hrs toward daily cap)
    # - Max 2 consecutive teaching hours per day (no 3 adjacent clock hours)
    slot_hours = [int(t.split(":")[0]) for t in TIME_SLOTS]
    teachers = sorted(set(t["teacher"] for t in tasks))
    for teacher in teachers:
        teacher_tasks = [i for i in range(num_tasks) if tasks[i]["teacher"] == teacher]
        for d in range(num_days):
            day_hour_exprs = {}
            for s in range(num_slots):
                teacher_slot_vars = [
                    x[(i, v, d, s)]
                    for i in teacher_tasks
                    for v in range(num_venues)
                    if (i, v, d, s) in x
                ]
                if teacher_slot_vars:
                    model.Add(sum(teacher_slot_vars) <= 1)
                    day_hour_exprs[slot_hours[s]] = sum(teacher_slot_vars)

            # Daily Cap: <= 4 hours/day
            if day_hour_exprs:
                model.Add(sum(day_hour_exprs.values()) <= MAX_DAILY_FACULTY_HOURS)

            # Consecutive Cap: <= 2 consecutive clock hours (forbid any h, h+1, h+2 triple)
            for h_start in range(9, 15):
                window_terms = [
                    day_hour_exprs[h]
                    for h in (h_start, h_start + 1, h_start + 2)
                    if h in day_hour_exprs
                ]
                if len(window_terms) >= 3:
                    model.Add(sum(window_terms) <= MAX_CONSECUTIVE_FACULTY_HOURS)

    # Constraint 4: Sub-section & Section clash-freedom
    # A sub-section (e.g. Sec J1) cannot attend two classes at once:
    # - Whole-section core courses block both J1 and J2
    # - Elective Basket tasks: within a single basket hour group, all electives run in parallel
    #   (counted once per basket hour), while no core course or OTHER basket can clash!
    all_base_sections = sorted(set(sec for t in tasks for sec in t["target_sections"]))
    for sec in all_base_sections:
        for sub_sec in get_sub_sections(sec):
            # Core & sub-section tasks affecting this sub_sec
            core_tasks_for_sub = [
                i for i in range(num_tasks)
                if not tasks[i]["is_elective"]
                and sec in tasks[i]["target_sections"]
                and (tasks[i]["sub_section"] is None or tasks[i]["sub_section"] == sub_sec)
            ]
            # Representative 1st elective from each basket hour affecting this section
            basket_rep_tasks = [
                group_ids[0]
                for (b_id, _h), group_ids in basket_hour_groups.items()
                if group_ids and sec in tasks[group_ids[0]]["target_sections"]
            ]

            combined = core_tasks_for_sub + basket_rep_tasks
            for d in range(num_days):
                for s in range(num_slots):
                    slot_vars = [
                        x[(i, v, d, s)]
                        for i in combined
                        for v in range(num_venues)
                        if (i, v, d, s) in x
                    ]
                    if slot_vars:
                        model.Add(sum(slot_vars) <= 1)

    # Constraint 5: Parallel Elective Basket Synchronization
    # All electives inside the same (basket_id, hour) must run at the exact same (day, slot)
    for (b_id, h), group_ids in basket_hour_groups.items():
        if len(group_ids) <= 1:
            continue
        rep = group_ids[0]
        for other in group_ids[1:]:
            for d in range(num_days):
                for s in range(num_slots):
                    rep_active = sum(x[(rep, v, d, s)] for v in range(num_venues) if (rep, v, d, s) in x)
                    other_active = sum(x[(other, v, d, s)] for v in range(num_venues) if (other, v, d, s) in x)
                    model.Add(rep_active == other_active)

    # Constraint 6: Spread constraint (at most 1 theory/elective or 2 lab hours per course/basket per day)
    for sec in all_base_sections:
        sec_codes = set(tasks[i]["code"] for i in range(num_tasks) if sec in tasks[i]["target_sections"] and not tasks[i]["is_elective"])
        for code in sec_codes:
            target_tasks = [i for i in range(num_tasks) if sec in tasks[i]["target_sections"] and tasks[i]["code"] == code]
            max_per_day = 2 if tasks[target_tasks[0]]["is_lab"] else 1
            for d in range(num_days):
                day_vars = [
                    x[(i, v, d, s)]
                    for i in target_tasks
                    for v in range(num_venues)
                    for s in range(num_slots)
                    if (i, v, d, s) in x
                ]
                if day_vars:
                    model.Add(sum(day_vars) <= max_per_day)

    # Spread each Elective Basket across distinct days
    for basket in elective_baskets:
        b_id = basket["id"]
        rep_tasks = [group_ids[0] for (bid, _h), group_ids in basket_hour_groups.items() if bid == b_id and group_ids]
        for d in range(num_days):
            day_vars = [
                x[(i, v, d, s)]
                for i in rep_tasks
                for v in range(num_venues)
                for s in range(num_slots)
                if (i, v, d, s) in x
            ]
            if day_vars:
                model.Add(sum(day_vars) <= 1)

    # Constraint 7: Symmetry-breaking across identical course hours / basket hours
    # Order hour 0 < hour 1 < hour 2 by global slot index (d * num_slots + s)
    # without restricting any valid schedule (cuts duplicate permutations).
    course_task_groups = {}
    for i in range(num_tasks):
        t = tasks[i]
        if not t["is_elective"]:
            key = (t["code"], t["section"], t["sub_section"])
            course_task_groups.setdefault(key, []).append(i)
    for key, t_ids in course_task_groups.items():
        if len(t_ids) <= 1:
            continue
        t_ids.sort(key=lambda idx: tasks[idx]["hour"])
        for k in range(len(t_ids) - 1):
            t1, t2 = t_ids[k], t_ids[k + 1]
            pos1 = sum((d * num_slots + s) * x[(t1, v, d, s)] for v in range(num_venues) for d in range(num_days) for s in range(num_slots) if (t1, v, d, s) in x)
            pos2 = sum((d * num_slots + s) * x[(t2, v, d, s)] for v in range(num_venues) for d in range(num_days) for s in range(num_slots) if (t2, v, d, s) in x)
            model.Add(pos1 < pos2)

    for b in elective_baskets:
        b_id = b["id"]
        b_hours = b.get("hours", 3)
        for h in range(b_hours - 1):
            g1 = basket_hour_groups.get((b_id, h), [])
            g2 = basket_hour_groups.get((b_id, h + 1), [])
            if g1 and g2:
                r1, r2 = g1[0], g2[0]
                pos1 = sum((d * num_slots + s) * x[(r1, v, d, s)] for v in range(num_venues) for d in range(num_days) for s in range(num_slots) if (r1, v, d, s) in x)
                pos2 = sum((d * num_slots + s) * x[(r2, v, d, s)] for v in range(num_venues) for d in range(num_days) for s in range(num_slots) if (r2, v, d, s) in x)
                model.Add(pos1 < pos2)

    # Objective: Maximize Zero Walking Delay / Floor Affinity + Tight Room Capacity Fit
    objective_terms = []
    for i in range(num_tasks):
        t = tasks[i]
        pref = SECTION_PREFERRED_FLOORS.get(t["section"])

        for v in range(num_venues):
            venue = VENUES[v]
            bonus = 10
            if pref:
                pref_building, pref_floor = pref
                if venue["building"] == pref_building and venue["floor"] == pref_floor:
                    bonus = 100
                elif venue["building"] == pref_building:
                    bonus = 40

            # Reward tighter room capacity fit for electives (avoid wasting 200-seat hall on 25 students)
            if t["is_elective"]:
                slack = venue["capacity"] - t["enrollment"]
                bonus += max(0, 50 - slack // 4)

            for d in range(num_days):
                for s in range(num_slots):
                    if (i, v, d, s) in x:
                        objective_terms.append(bonus * x[(i, v, d, s)])

    model.Maximize(sum(objective_terms))

    # Solve
    solver = cp_model.CpSolver()
    solver.parameters.max_time_in_seconds = 30.0
    solver.parameters.num_workers = 4
    status = solver.Solve(model)

    if status in (cp_model.OPTIMAL, cp_model.FEASIBLE):
        print(f"✅ Solver Status: {'OPTIMAL' if status == cp_model.OPTIMAL else 'FEASIBLE'}")
        print(f"🏆 Objective Value (Zero-Walk + Capacity Fit): {solver.ObjectiveValue()}")

        schedule = {d: {v["id"]: {s: None for s in TIME_SLOTS} for v in VENUES} for d in DAYS}
        faculty_load = {}
        zero_walk_count = 0
        total_assigned = 0
        blocked_violations = 0

        for (i, v, d, s), var in x.items():
            if solver.Value(var) == 1:
                task = tasks[i]
                venue = VENUES[v]
                day = DAYS[d]
                slot = TIME_SLOTS[s]

                if slot in faculty_blocked_slots.get(task["teacher"], {}).get(day, []):
                    blocked_violations += 1

                schedule[day][venue["id"]][slot] = {
                    "code": task["code"],
                    "short": task["short"],
                    "title": task["title"],
                    "teacher": task["teacher"],
                    "section": task["section"],
                    "sub_section": task["sub_section"],
                    "basket_id": task["basket_id"],
                    "enrollment": task["enrollment"],
                    "is_lab": task["is_lab"],
                    "is_elective": task["is_elective"],
                }
                total_assigned += 1

                fl = faculty_load.setdefault(task["teacher"], {"total": 0, "lecture": 0, "lab": 0, "courses": set(), "sections": set()})
                fl["total"] += 1
                if task["is_lab"]:
                    fl["lab"] += 1
                else:
                    fl["lecture"] += 1
                fl["courses"].add(task["short"])
                for sec in task["target_sections"]:
                    fl["sections"].add(sec)

                pref = SECTION_PREFERRED_FLOORS.get(task["section"])
                if pref and venue["building"] == pref[0] and venue["floor"] == pref[1]:
                    zero_walk_count += 1

        zero_walk_percentage = round((zero_walk_count / total_assigned) * 100, 1) if total_assigned else 100

        # Verify daily & consecutive faculty fatigue limits across output
        max_daily_hours = 0
        max_consecutive_hours = 0
        for teacher in teachers:
            for d in range(num_days):
                day_slots_taught = []
                for s in range(num_slots):
                    for v in range(num_venues):
                        for i in range(num_tasks):
                            if tasks[i]["teacher"] == teacher and (i, v, d, s) in x and solver.Value(x[(i, v, d, s)]) == 1:
                                day_slots_taught.append(slot_hours[s])
                day_unique = sorted(set(day_slots_taught))
                max_daily_hours = max(max_daily_hours, len(day_unique))
                hour_set = set(day_unique)
                run = 0
                for h in range(9, 17):
                    if h in hour_set:
                        run += 1
                        max_consecutive_hours = max(max_consecutive_hours, run)
                    else:
                        run = 0

        serializable_load = {
            k: {**v, "courses": sorted(v["courses"]), "sections": sorted(v["sections"])}
            for k, v in sorted(faculty_load.items())
        }

        print(f"🎯 Tasks Scheduled: {total_assigned} / {num_tasks}")
        print(f"🚶 Zero Walking Delay Match: {zero_walk_percentage}%")
        print(f"🚫 Blocked-Slot Violations: {blocked_violations}")
        print(f"⏱️ Faculty Fatigue Bounds: max {max_daily_hours}h/day (<=4h), max {max_consecutive_hours}h consecutive (<=2h)")
        print("🍽️ Lunch Hour (12:00 - 1:00 PM): 100% Protected (0 clashes)")

        output_data = {
            "status": "success",
            "solver": "Google OR-Tools CP-SAT",
            "total_assigned": total_assigned,
            "zero_walk_percentage": zero_walk_percentage,
            "blocked_violations": blocked_violations,
            "max_daily_faculty_hours": max_daily_hours,
            "max_consecutive_faculty_hours": max_consecutive_hours,
            "fatigue_compliant": max_daily_hours <= MAX_DAILY_FACULTY_HOURS and max_consecutive_hours <= MAX_CONSECUTIVE_FACULTY_HOURS,
            "lunch_protected": True,
            "faculty_load": serializable_load,
            "schedule": schedule,
        }

        with open("master_timetable_generated.json", "w", encoding="utf-8") as f:
            json.dump(output_data, f, indent=2)

        print("📁 Result saved to master_timetable_generated.json")
        return output_data
    else:
        print("❌ No feasible schedule found within constraints.")
        return {"status": "infeasible"}


def _parse_unavailable_slots(raw_str):
    blocked = {}
    if not raw_str:
        return blocked
    day_map = {
        "mon": "Monday", "monday": "Monday",
        "tue": "Tuesday", "tues": "Tuesday", "tuesday": "Tuesday",
        "wed": "Wednesday", "wednesday": "Wednesday",
        "thu": "Thursday", "thur": "Thursday", "thurs": "Thursday", "thursday": "Thursday",
        "fri": "Friday", "friday": "Friday",
    }
    current_day = None
    for seg in re.split(r"[;\n,]+", str(raw_str)):
        seg = seg.strip()
        if not seg:
            continue
        parts = seg.split()
        rest = seg
        if len(parts) >= 2:
            key = re.sub(r"[^a-z]", "", parts[0].lower())
            if key in day_map:
                current_day = day_map[key]
                rest = " ".join(parts[1:])
        if not current_day:
            continue
        m_range = re.search(r"(\d{1,2})(?::\d{2})?\s*[-–to]+\s*(\d{1,2})(?::\d{2})?", rest, re.I)
        if m_range:
            h1, h2 = int(m_range.group(1)), int(m_range.group(2))
            for h in range(h1, h2):
                slot_id = f"{h:02d}:00"
                if slot_id in TIME_SLOTS:
                    blocked.setdefault(current_day, [])
                    if slot_id not in blocked[current_day]:
                        blocked[current_day].append(slot_id)
            continue
        m_single = re.search(r"(\d{1,2})(?::\d{2})?", rest)
        if m_single:
            slot_id = f"{int(m_single.group(1)):02d}:00"
            if slot_id in TIME_SLOTS:
                blocked.setdefault(current_day, [])
                if slot_id not in blocked[current_day]:
                    blocked[current_day].append(slot_id)
    return blocked


def load_intake_from_file(path):
    """Load structured course intake and faculty blocked hours from JSON, CSV, or XLSX."""
    ext = os.path.splitext(path)[1].lower()
    if ext == ".json":
        with open(path, "r", encoding="utf-8") as f:
            payload = json.load(f)
        if isinstance(payload, list):
            return payload, {}, []
        return (
            payload.get("intake", DEFAULT_INTAKE),
            payload.get("faculty_blocked_slots", {}),
            payload.get("elective_baskets", []),
        )

    rows = []
    if ext == ".csv":
        with open(path, "r", encoding="utf-8-sig", newline="") as f:
            rows = list(csv.DictReader(f))
    elif ext in (".xlsx", ".xls"):
        try:
            import openpyxl
        except ImportError as exc:
            raise RuntimeError("openpyxl is required to read .xlsx files in Python CLI.") from exc
        wb = openpyxl.load_workbook(path, data_only=True)
        ws = wb.active
        headers = [str(cell.value or "").strip() for cell in next(ws.iter_rows(min_row=1, max_row=1))]
        for r in ws.iter_rows(min_row=2, values_only=True):
            if any(r):
                rows.append({headers[i]: (r[i] if i < len(r) else "") for i in range(len(headers))})
    else:
        raise ValueError(f"Unsupported intake extension '{ext}'. Expected .json, .csv, or .xlsx.")

    intake = []
    blocked_slots = {}
    for row in rows:
        norm = {re.sub(r"[^a-z0-9]", "", str(k).lower()): v for k, v in row.items()}
        teacher = str(norm.get("facultyname") or norm.get("faculty") or "").strip()
        course_name = str(norm.get("coursename") or norm.get("subject") or "").strip()
        course_code = str(norm.get("coursecode") or norm.get("code") or "").strip().upper()
        sections = [s.strip() for s in re.split(r"[,;|]+", str(norm.get("assignedsections") or norm.get("sections") or "")) if s.strip()]
        lec_hrs = int(float(norm.get("lecturehours") or norm.get("lectures") or 0))
        lab_hrs = int(float(norm.get("labhours") or norm.get("labs") or 0))
        split_val = str(norm.get("subsectionsplit") or norm.get("split") or "1").strip().lower()
        split_subs = split_val in ("2", "yes", "true", "split")

        if not (teacher and course_name and course_code and sections):
            continue
        if lec_hrs > 0:
            intake.append({
                "code": course_code,
                "short": course_code,
                "title": course_name,
                "type": "theory",
                "teacher": teacher,
                "sections": sections,
                "hours": lec_hrs,
            })
        if lab_hrs > 0:
            lab_code = course_code if course_code.endswith("-L") else f"{course_code}-L"
            intake.append({
                "code": lab_code,
                "short": lab_code,
                "title": course_name if "lab" in course_name.lower() else f"{course_name} Lab",
                "type": "lab",
                "teacher": teacher,
                "sections": sections,
                "hours": lab_hrs,
                "split_subsections": split_subs,
            })
        fac_block = _parse_unavailable_slots(norm.get("unavailableslots") or norm.get("unavailable") or "")
        for d, slots in fac_block.items():
            blocked_slots.setdefault(teacher, {}).setdefault(d, [])
            for s in slots:
                if s not in blocked_slots[teacher][d]:
                    blocked_slots[teacher][d].append(s)

    return intake, blocked_slots, []


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="JKLU VenueSense Multi-Year OR-Tools CP-SAT Solver")
    parser.add_argument("--intake", help="Optional path to .json, .csv, or .xlsx intake sheet", default=None)
    args = parser.parse_args()
    if args.intake:
        loaded_intake, loaded_blocks, loaded_baskets = load_intake_from_file(args.intake)
        solve_timetable(
            intake=loaded_intake,
            faculty_blocked_slots=loaded_blocks,
            elective_baskets=loaded_baskets,
        )
    else:
        solve_timetable()
