/* =========================================================
   ADDREX SOLUTION — INTERNSHIP PORTAL SCRIPT
   Handles Course Catalog, Lookup, Registration, Dashboard & Classes
   ========================================================= */

const INTERNSHIP_COURSES = [
  { title: "Web Development", desc: "Front-End & Full-Stack Development: HTML, CSS, JavaScript, React & Deployment." },
  { title: "AI Learning & Automation", desc: "Practical training in AI tools, automation workflows, and intelligent agents." },
  { title: "Digital Marketing", desc: "Website planning, social media growth, campaigns, and performance analytics." },
  { title: "Python Programming", desc: "Core Python logic, data structures, scripting, and real-world problem solving." },
  { title: "Data Science & Analytics", desc: "Statistics, Python data analysis, visualization, and reporting workflows." },
  { title: "Microsoft Office", desc: "Word, Excel, and PowerPoint for structured documentation and data sheets." },
  { title: "Skill Development", desc: "Career-focused practical skill modules and structured workplace readiness." },
  { title: "IT and Computer", desc: "Foundational computer systems, operating environments, and digital tools." },
  { title: "Digital Accounting", desc: "Modern digital bookkeeping and online commerce accounting essentials." },
  { title: "Tally & Accounting", desc: "Hands-on Tally workflows, ledgers, billing, and accounting fundamentals." },
  { title: "Graphics & Design", desc: "Visual design layouts, social graphics, and brand presentation basics." },
  { title: "Web Concepts", desc: "Hosting, domains, HTTP/APIs, client-server flow, and web architecture." },
  { title: "Computer Fundamentals", desc: "Hardware units, memory, file systems, and everyday computing basics." },
  { title: "Software & Hardware", desc: "OS troubleshooting, system diagnostics, and routine hardware maintenance." },
  { title: "Personality Development", desc: "Communication clarity, presentation skills, and professional confidence." },
  { title: "Employability Skills", desc: "Resume structure, interview preparation, workplace etiquette, and teamwork." },
  { title: "Industrial Training", desc: "Real-world project workflows, deliverables, and team execution habits." },
  { title: "SEO & Growth", desc: "On-page optimization, search visibility, and organic traffic fundamentals." }
];

const DEFAULT_STUDENTS = {
  "ADDREX2026": {
    refNo: "ADDREX2026",
    rollNo: "22019482",
    name: "Alok Kumar",
    email: "alok@addrexsolution.in",
    phone: "9123456780",
    college: "Lalit Narayan Mithila University",
    course: "Web Development",
    duration: "2 Months (60 Days)",
    date: "14 Dec 2026"
  }
};

let currentStudent = null;

document.addEventListener("DOMContentLoaded", () => {
  renderCourses(INTERNSHIP_COURSES);
  populateCourseDropdown();
});

function renderCourses(list) {
  const grid = document.getElementById("courseGrid");
  grid.innerHTML = list.map((course) => `
    <div class="course-card">
      <div>
        <h4>${escapeHtml(course.title)}</h4>
        <p>${escapeHtml(course.desc)}</p>
      </div>
      <button class="btn btn-outline btn-sm" onclick="enrollFromCourse('${escapeJs(course.title)}')">
        Enroll Now &rarr;
      </button>
    </div>
  `).join("");
}

function filterCourses() {
  const query = document.getElementById("courseSearch").value.toLowerCase().trim();
  const filtered = INTERNSHIP_COURSES.filter((c) =>
    c.title.toLowerCase().includes(query) || c.desc.toLowerCase().includes(query)
  );
  renderCourses(filtered);
}

function populateCourseDropdown() {
  const select = document.getElementById("regCourse");
  select.innerHTML = INTERNSHIP_COURSES.map((c) =>
    `<option value="${escapeHtml(c.title)}">${escapeHtml(c.title)}</option>`
  ).join("");
}

function enrollFromCourse(courseTitle) {
  showView("registerView");
  document.getElementById("regCourse").value = courseTitle;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showView(viewId) {
  document.querySelectorAll(".view-section").forEach((sec) => sec.classList.remove("active"));
  document.getElementById(viewId).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openLookupModal(mode) {
  const modal = document.getElementById("lookupModal");
  const tag = document.getElementById("modalModeTag");
  const title = document.getElementById("modalTitle");

  if (mode === "login") {
    tag.textContent = "EXISTING STUDENT LOGIN";
    title.textContent = "Access Student Dashboard & Classes";
  } else {
    tag.textContent = "INTERNSHIP PROCESS VERIFICATION";
    title.textContent = "Enter Reference or University Roll Number";
  }

  document.getElementById("lookupInput").value = "";
  modal.classList.add("open");
}

function closeLookupModal() {
  document.getElementById("lookupModal").classList.remove("open");
}

function startNewRegistration() {
  closeLookupModal();
  showView("registerView");
}

function handleLookupSubmit(e) {
  e.preventDefault();
  const rawInput = document.getElementById("lookupInput").value.trim().toUpperCase();
  if (!rawInput) return;

  const savedStudents = JSON.parse(localStorage.getItem("addrex_students") || "{}");
  const allRecords = { ...DEFAULT_STUDENTS, ...savedStudents };

  const matched = Object.values(allRecords).find(
    (s) => s.refNo.toUpperCase() === rawInput || s.rollNo.toUpperCase() === rawInput
  );

  if (matched) {
    closeLookupModal();
    loadStudentDashboard(matched);
  } else {
    alert(
      `No record found for "${rawInput}".\n\nTry demo ID "ADDREX2026" or "22019482", or click "New Applicant? Register Here".`
    );
  }
}

function handleRegistrationSubmit(e) {
  e.preventDefault();

  const randomNum = Math.floor(1000 + Math.random() * 9000);
  const newRef = `AX2026-${randomNum}`;
  const today = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });

  const studentData = {
    refNo: newRef,
    rollNo: document.getElementById("regRoll").value.trim(),
    name: document.getElementById("regName").value.trim(),
    email: document.getElementById("regEmail").value.trim(),
    phone: document.getElementById("regPhone").value.trim(),
    college: document.getElementById("regCollege").value.trim(),
    course: document.getElementById("regCourse").value,
    duration: document.getElementById("regDuration").value,
    date: today
  };

  const savedStudents = JSON.parse(localStorage.getItem("addrex_students") || "{}");
  savedStudents[newRef] = studentData;
  localStorage.setItem("addrex_students", JSON.stringify(savedStudents));

  alert(`Registration Successful!\nYour Reference Number is: ${newRef}`);
  loadStudentDashboard(studentData);
}

function loadStudentDashboard(student) {
  currentStudent = student;

  document.getElementById("dashStudentName").textContent = `Welcome, ${student.name}`;
  document.getElementById("dashMetaInfo").textContent =
    `Reference No: ${student.refNo}  |  University Roll No: ${student.rollNo}  |  ${student.college}`;

  document.getElementById("statRef").textContent = student.refNo;
  document.getElementById("statRoll").textContent = student.rollNo;
  document.getElementById("statCourse").textContent = student.course;

  document.getElementById("recRef").textContent = student.refNo;
  document.getElementById("recDate").textContent = student.date;
  document.getElementById("recName").textContent = student.name;
  document.getElementById("recRoll").textContent = student.rollNo;
  document.getElementById("recCollege").textContent = student.college;
  document.getElementById("recCourse").textContent = student.course;
  document.getElementById("recDuration").textContent = student.duration;

  renderClassSchedule(student.course);
  showView("dashboardView");
}

function renderClassSchedule(courseName) {
  const sessions = [
    {
      no: "Class 01",
      topic: `${courseName} — Orientation, Workflow & Setup`,
      dateTime: "Today • 06:00 PM – 07:30 PM IST",
      mentor: "AddreX Technical Team",
      status: "Live Now",
      isLive: true
    },
    {
      no: "Class 02",
      topic: `${courseName} — Core Concepts & Practical Lab 1`,
      dateTime: "16 Dec 2026 • 06:00 PM – 07:30 PM IST",
      mentor: "AddreX Technical Team",
      status: "Upcoming",
      isLive: false
    },
    {
      no: "Class 03",
      topic: `${courseName} — Applied Project & Implementation`,
      dateTime: "18 Dec 2026 • 06:00 PM – 07:30 PM IST",
      mentor: "AddreX Technical Team",
      status: "Upcoming",
      isLive: false
    },
    {
      no: "Class 04",
      topic: `${courseName} — Doubt Session & Review`,
      dateTime: "20 Dec 2026 • 05:00 PM – 06:30 PM IST",
      mentor: "AddreX Technical Team",
      status: "Upcoming",
      isLive: false
    }
  ];

  const tbody = document.getElementById("classScheduleBody");
  tbody.innerHTML = sessions.map((s) => `
    <tr>
      <td><strong>${escapeHtml(s.no)}</strong></td>
      <td>${escapeHtml(s.topic)}</td>
      <td>${escapeHtml(s.dateTime)}</td>
      <td>${escapeHtml(s.mentor)}</td>
      <td>
        <span class="${s.isLive ? "badge-live" : "badge-upcoming"}">${escapeHtml(s.status)}</span>
      </td>
      <td>
        <button class="btn ${s.isLive ? "btn-primary" : "btn-dark"} btn-sm"
          onclick="joinOnlineClass('${escapeJs(s.topic)}', '${escapeJs(s.mentor)}')">
          Join Class
        </button>
      </td>
    </tr>
  `).join("");
}

function openClassesTabFromBanner() {
  const classTabBtn = document.querySelectorAll(".dash-tab")[1];
  if (classTabBtn) {
    switchDashTab("classesTab", classTabBtn);
  }
}

function joinOnlineClass(topic, mentor) {
  if (!currentStudent) return;
  document.getElementById("classroomTopic").textContent = topic;
  document.getElementById("classroomMeta").textContent = `Mentor: ${mentor} • AddreX Solution Live Classroom`;
  document.getElementById("classroomStudentBadge").textContent =
    `${currentStudent.name} (${currentStudent.refNo})`;
  document.getElementById("classroomModal").classList.add("open");
}

function closeClassroomModal() {
  document.getElementById("classroomModal").classList.remove("open");
}

function switchDashTab(tabId, btnEl) {
  document.querySelectorAll(".dash-tab").forEach((b) => b.classList.remove("active"));
  document.querySelectorAll(".dash-tab-content").forEach((c) => c.classList.remove("active"));

  btnEl.classList.add("active");
  document.getElementById(tabId).classList.add("active");
}

function printReceipt() {
  window.print();
}

function downloadMockFile(filename) {
  if (!currentStudent) return;
  const content = [
    "ADDREX SOLUTION — OFFICIAL INTERNSHIP DOCUMENT",
    `Student: ${currentStudent.name}`,
    `Reference No: ${currentStudent.refNo}`,
    `Roll No: ${currentStudent.rollNo}`,
    `Domain: ${currentStudent.course}`,
    `Generated on: ${new Date().toLocaleString()}`
  ].join("\n");

  const blob = new Blob([content], { type: "text/plain" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
}

function openWhatsAppChannel() {
  alert("Opening AddreX Solution Official WhatsApp Channel...");
}

function openPolicyModal(title) {
  alert(
    `${title} — AddreX Solution Internship Division:\n\n1. Seats are allotted after Reference or Roll Number verification.\n2. Attendance and project report submission are required for completion records.\n3. Registration fees are non-refundable once the reference ID is issued.`
  );
}

function logoutStudent() {
  currentStudent = null;
  showView("homeView");
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeJs(str) {
  return String(str).replace(/\\/g, "\\\\").replace(/'/g, "\\'");
}