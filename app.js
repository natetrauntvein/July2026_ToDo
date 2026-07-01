const DEFAULT_TASKS = [
  {
    "id": 1,
    "week": "June 29\u2013July 5",
    "workstream": "Accreditation + Program Quality",
    "title": "Complete one major COSMA section",
    "priority": true,
    "done": false
  },
  {
    "id": 2,
    "week": "June 29\u2013July 5",
    "workstream": "Accreditation + Program Quality",
    "title": "Move COAPRT update forward",
    "priority": true,
    "done": false
  },
  {
    "id": 3,
    "week": "June 29\u2013July 5",
    "workstream": "Accreditation + Program Quality",
    "title": "Draft RAM advisory board structure",
    "priority": false,
    "done": false
  },
  {
    "id": 4,
    "week": "June 29\u2013July 5",
    "workstream": "Recruitment + Enrollment",
    "title": "Create course recruitment list for RAM 1000, 1500, 1700, 1888, 2000, 2250, 2500, 4400",
    "priority": true,
    "done": false
  },
  {
    "id": 5,
    "week": "June 29\u2013July 5",
    "workstream": "Recruitment + Enrollment",
    "title": "Draft advisor handout / RAM pathways messaging",
    "priority": true,
    "done": false
  },
  {
    "id": 6,
    "week": "June 29\u2013July 5",
    "workstream": "Recruitment + Enrollment",
    "title": "Reach out to exploratory advising and OPDD",
    "priority": false,
    "done": false
  },
  {
    "id": 7,
    "week": "June 29\u2013July 5",
    "workstream": "Course Redesign + Teaching",
    "title": "Choose first course redesign priority: RAM 4900, RAM 1000, or RAM 1500",
    "priority": true,
    "done": false
  },
  {
    "id": 8,
    "week": "June 29\u2013July 5",
    "workstream": "Leadership + Governance",
    "title": "Outline Faculty Senate communication and listening plan",
    "priority": true,
    "done": false
  },
  {
    "id": 9,
    "week": "June 29\u2013July 5",
    "workstream": "Dean\u2019s Leadership Fellow",
    "title": "Organize fellowship interview/listening notes",
    "priority": false,
    "done": false
  },
  {
    "id": 10,
    "week": "June 29\u2013July 5",
    "workstream": "Personal + Family",
    "title": "Complete 4 workouts and plan one family activity",
    "priority": true,
    "done": false
  },
  {
    "id": 11,
    "week": "July 6\u2013July 12",
    "workstream": "Course Redesign + Teaching",
    "title": "Redesign RAM 4900 structure and major assignments",
    "priority": true,
    "done": false
  },
  {
    "id": 12,
    "week": "July 6\u2013July 12",
    "workstream": "Recruitment + Enrollment",
    "title": "Meet or schedule meetings with statewide advisors",
    "priority": true,
    "done": false
  },
  {
    "id": 13,
    "week": "July 6\u2013July 12",
    "workstream": "Dean\u2019s Leadership Fellow",
    "title": "Conduct 1\u20132 fellowship interviews",
    "priority": true,
    "done": false
  },
  {
    "id": 14,
    "week": "July 6\u2013July 12",
    "workstream": "Leadership + Governance",
    "title": "Meet with Jesse and define a clear ownership win",
    "priority": true,
    "done": false
  },
  {
    "id": 15,
    "week": "July 6\u2013July 12",
    "workstream": "Statewide + University Relationships",
    "title": "Schedule campus visits for Price, Uintah Basin, Blanding, or Monument Valley",
    "priority": true,
    "done": false
  },
  {
    "id": 16,
    "week": "July 6\u2013July 12",
    "workstream": "Recruitment + Enrollment",
    "title": "Prepare RAM 1500/RAM 2250 materials for campus drop-offs",
    "priority": false,
    "done": false
  },
  {
    "id": 17,
    "week": "July 6\u2013July 12",
    "workstream": "Personal + Family",
    "title": "Golf or activity with James/Steve; one home project",
    "priority": false,
    "done": false
  },
  {
    "id": 18,
    "week": "July 13\u2013July 19",
    "workstream": "Statewide + University Relationships",
    "title": "Complete or prepare Campus Visit #1: Price or Uintah Basin",
    "priority": true,
    "done": false
  },
  {
    "id": 19,
    "week": "July 13\u2013July 19",
    "workstream": "Statewide + University Relationships",
    "title": "Meet faculty, admin, and advisors during visit",
    "priority": true,
    "done": false
  },
  {
    "id": 20,
    "week": "July 13\u2013July 19",
    "workstream": "Recruitment + Enrollment",
    "title": "Distribute RAM 1500/RAM 2250 materials",
    "priority": true,
    "done": false
  },
  {
    "id": 21,
    "week": "July 13\u2013July 19",
    "workstream": "Accreditation + Program Quality",
    "title": "Continue COSMA writing",
    "priority": true,
    "done": false
  },
  {
    "id": 22,
    "week": "July 13\u2013July 19",
    "workstream": "Course Redesign + Teaching",
    "title": "Course redesign block for RAM 1000 or RAM 1500",
    "priority": false,
    "done": false
  },
  {
    "id": 23,
    "week": "July 13\u2013July 19",
    "workstream": "Statewide + University Relationships",
    "title": "Contact Weber, Utah, UVU, Snow, SLCC, SUU, BYU, Utah Tech",
    "priority": false,
    "done": false
  },
  {
    "id": 24,
    "week": "July 13\u2013July 19",
    "workstream": "Personal + Family",
    "title": "Protect evenings where possible and maintain workouts",
    "priority": true,
    "done": false
  },
  {
    "id": 25,
    "week": "July 20\u2013July 23",
    "workstream": "Statewide + University Relationships",
    "title": "Complete or prepare Campus Visit #2: Blanding or Monument Valley",
    "priority": true,
    "done": false
  },
  {
    "id": 26,
    "week": "July 20\u2013July 23",
    "workstream": "Leadership + Governance",
    "title": "Set Athletics Council priorities",
    "priority": true,
    "done": false
  },
  {
    "id": 27,
    "week": "July 20\u2013July 23",
    "workstream": "Leadership + Governance",
    "title": "Finalize Faculty Senate caucus/committee planning before travel",
    "priority": true,
    "done": false
  },
  {
    "id": 28,
    "week": "July 20\u2013July 23",
    "workstream": "Accreditation + Program Quality",
    "title": "Download/print offline COSMA and COAPRT materials",
    "priority": true,
    "done": false
  },
  {
    "id": 29,
    "week": "July 20\u2013July 23",
    "workstream": "Course Redesign + Teaching",
    "title": "Download/print course materials for offline redesign",
    "priority": true,
    "done": false
  },
  {
    "id": 30,
    "week": "July 20\u2013July 23",
    "workstream": "Dean\u2019s Leadership Fellow",
    "title": "Prepare offline fellowship synthesis notes",
    "priority": false,
    "done": false
  },
  {
    "id": 31,
    "week": "July 20\u2013July 23",
    "workstream": "Personal + Family",
    "title": "Prepare for trip and be present with family",
    "priority": true,
    "done": false
  },
  {
    "id": 32,
    "week": "July 24\u2013August 2",
    "workstream": "Accreditation + Program Quality",
    "title": "Offline: read, annotate, and write COSMA/COAPRT sections",
    "priority": true,
    "done": false
  },
  {
    "id": 33,
    "week": "July 24\u2013August 2",
    "workstream": "Course Redesign + Teaching",
    "title": "Offline: sketch RAM 1000, RAM 1500, and RAM 4900 learning progressions",
    "priority": true,
    "done": false
  },
  {
    "id": 34,
    "week": "July 24\u2013August 2",
    "workstream": "Leadership + Governance",
    "title": "Offline: write Faculty Senate vision and listening strategy",
    "priority": true,
    "done": false
  },
  {
    "id": 35,
    "week": "July 24\u2013August 2",
    "workstream": "Dean\u2019s Leadership Fellow",
    "title": "Offline: draft instructor support framework",
    "priority": true,
    "done": false
  },
  {
    "id": 36,
    "week": "July 24\u2013August 2",
    "workstream": "Recruitment + Enrollment",
    "title": "Offline: refine RAM pathways and advisor messaging",
    "priority": false,
    "done": false
  },
  {
    "id": 37,
    "week": "July 24\u2013August 2",
    "workstream": "Personal + Family",
    "title": "Offline: rest, journal, read, and be fully present",
    "priority": true,
    "done": false
  }
];

const ROADMAP = [
  {week: "June 29–July 5", theme: "Build systems", secondary: "Start recruitment outreach"},
  {week: "July 6–July 12", theme: "Relationships", secondary: "Course redesign"},
  {week: "July 13–July 19", theme: "Statewide visibility", secondary: "Accreditation progress"},
  {week: "July 20–July 23", theme: "Finish internet-dependent work", secondary: "Prepare for travel"},
  {week: "July 24–August 2", theme: "Offline writing and reflection", secondary: "Personal renewal"}
];

let tasks = JSON.parse(localStorage.getItem("julyDashboardTasks") || "null") || DEFAULT_TASKS;

function save() {
  localStorage.setItem("julyDashboardTasks", JSON.stringify(tasks));
}

function resetData() {
  if (confirm("Reset all progress?")) {
    tasks = DEFAULT_TASKS.map(t => ({...t, done: false}));
    save();
    render();
  }
}

function percent(done, total) {
  return total === 0 ? 0 : Math.round((done / total) * 100);
}

function renderStats() {
  const total = tasks.length;
  const completed = tasks.filter(t => t.done).length;
  document.getElementById("overallPercent").textContent = percent(completed, total) + "%";
  document.getElementById("completedCount").textContent = completed;
  document.getElementById("remainingCount").textContent = total - completed;
  document.getElementById("priorityCount").textContent = tasks.filter(t => t.priority && !t.done).length;
}

function renderWorkstreams() {
  const container = document.getElementById("workstreamProgress");
  const streams = [...new Set(tasks.map(t => t.workstream))];
  container.innerHTML = streams.map(stream => {
    const group = tasks.filter(t => t.workstream === stream);
    const done = group.filter(t => t.done).length;
    const pct = percent(done, group.length);
    return `<div class="workstream-row">
      <div class="workstream-label"><span>${stream}</span><span>${pct}%</span></div>
      <div class="bar"><div class="fill" style="width:${pct}%"></div></div>
    </div>`;
  }).join("");
}

function renderCalendar() {
  document.getElementById("calendarRoadmap").innerHTML = ROADMAP.map(r => `
    <div class="calendar-card">
      <h3>${r.week}</h3>
      <p><strong>Primary:</strong> ${r.theme}</p>
      <p><strong>Secondary:</strong> ${r.secondary}</p>
    </div>`).join("");
}

function setupFilters() {
  const streamFilter = document.getElementById("streamFilter");
  const current = streamFilter.value;
  const streams = [...new Set(tasks.map(t => t.workstream))];
  streamFilter.innerHTML = `<option value="All">All workstreams</option>` + streams.map(s => `<option value="${s}">${s}</option>`).join("");
  streamFilter.value = current || "All";

  const weekSelect = document.getElementById("weekSelect");
  const weekCurrent = weekSelect.value;
  const weeks = [...new Set(tasks.map(t => t.week))];
  weekSelect.innerHTML = weeks.map(w => `<option value="${w}">${w}</option>`).join("");
  if (weekCurrent) weekSelect.value = weekCurrent;
}

function renderWeeklyTasks() {
  const week = document.getElementById("weekSelect").value;
  const group = tasks.filter(t => t.week === week);
  document.getElementById("weeklyTasks").innerHTML = group.map(t => `
    <div class="week-task">
      <label><input type="checkbox" ${t.done ? "checked" : ""} onchange="toggleTask(${t.id})" /> <strong>${t.title}</strong></label>
      <div class="meta">${t.workstream} ${t.priority ? '<span class="priority"> • Priority</span>' : ''}</div>
    </div>`).join("");
}

function renderTaskList() {
  const stream = document.getElementById("streamFilter").value;
  const status = document.getElementById("statusFilter").value;
  let list = tasks;
  if (stream !== "All") list = list.filter(t => t.workstream === stream);
  if (status === "Complete") list = list.filter(t => t.done);
  if (status === "Incomplete") list = list.filter(t => !t.done);

  document.getElementById("taskList").innerHTML = list.map(t => `
    <div class="task">
      <input type="checkbox" ${t.done ? "checked" : ""} onchange="toggleTask(${t.id})" />
      <div>
        <div class="task-title">${t.title}</div>
        <div class="meta">${t.week} • ${t.workstream}${t.priority ? ' <span class="priority">• Priority</span>' : ''}</div>
      </div>
    </div>`).join("");
}

function toggleTask(id) {
  tasks = tasks.map(t => t.id === id ? {...t, done: !t.done} : t);
  save();
  render();
}

function render() {
  setupFilters();
  renderStats();
  renderWorkstreams();
  renderCalendar();
  renderWeeklyTasks();
  renderTaskList();
}

document.getElementById("streamFilter").addEventListener("change", renderTaskList);
document.getElementById("statusFilter").addEventListener("change", renderTaskList);
document.getElementById("weekSelect").addEventListener("change", renderWeeklyTasks);
render();
