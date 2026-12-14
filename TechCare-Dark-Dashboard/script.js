
/* =========================================
   1. HELPER FUNCTIONS
========================================= */

// Get HTML element using its ID
const $ = id => document.getElementById(id);


/* =========================================
   2. SAMPLE PATIENT DATA
========================================= */

const seed = [
    {
        id: "TC1001",
        name: "Jessica Taylor",
        age: 28,
        gender: "Female",
        department: "Cardiology",
        lastVisit: "Oct 28, 2026",
        status: "Active",
        phone: "555-0101",
        sys: [118, 120, 122, 119, 124, 120],
        dia: [78, 80, 81, 79, 82, 80],
        heart: [70, 72, 74, 71, 75, 72],
        glucose: [92, 94, 96, 93, 98, 95]
    },

    {
        id: "TC1002",
        name: "Michael Chen",
        age: 35,
        gender: "Male",
        department: "Neurology",
        lastVisit: "Oct 27, 2026",
        status: "Recovering",
        phone: "555-0102",
        sys: [125, 127, 124, 130, 126, 128],
        dia: [82, 83, 80, 85, 82, 84],
        heart: [76, 78, 77, 80, 79, 78],
        glucose: [99, 102, 98, 105, 101, 100]
    },

    {
        id: "TC1003",
        name: "Emily Johnson",
        age: 42,
        gender: "Female",
        department: "Orthopedics",
        lastVisit: "Oct 26, 2026",
        status: "Active",
        phone: "555-0103",
        sys: [118, 121, 119, 123, 120, 122],
        dia: [76, 78, 77, 80, 78, 79],
        heart: [68, 70, 72, 69, 71, 70],
        glucose: [90, 92, 91, 94, 93, 92]
    },

    {
        id: "TC1004",
        name: "Robert Williams",
        age: 51,
        gender: "Male",
        department: "General",
        lastVisit: "Oct 24, 2026",
        status: "Review",
        phone: "555-0104",
        sys: [132, 130, 135, 133, 136, 134],
        dia: [86, 84, 88, 87, 89, 86],
        heart: [82, 84, 83, 86, 85, 84],
        glucose: [110, 112, 108, 115, 113, 111]
    },

    {
        id: "TC1005",
        name: "Sophia Martinez",
        age: 31,
        gender: "Female",
        department: "Cardiology",
        lastVisit: "Oct 22, 2026",
        status: "Active",
        phone: "555-0105",
        sys: [115, 117, 116, 119, 118, 117],
        dia: [74, 75, 76, 77, 76, 75],
        heart: [72, 73, 71, 74, 72, 73],
        glucose: [88, 90, 89, 91, 90, 89]
    },

    {
        id: "TC1006",
        name: "Daniel Brown",
        age: 46,
        gender: "Male",
        department: "Neurology",
        lastVisit: "Oct 20, 2026",
        status: "Recovering",
        phone: "555-0106",
        sys: [128, 126, 129, 127, 130, 128],
        dia: [83, 82, 84, 83, 85, 84],
        heart: [78, 77, 80, 79, 81, 79],
        glucose: [103, 101, 105, 104, 106, 102]
    }
];


/* =========================================
   3. SAMPLE APPOINTMENT DATA
========================================= */

const apptSeed = [
    {
        id: "AP001",
        patient: "Jessica Taylor",
        doctor: "Dr. Alex Morgan",
        date: "2026-10-30",
        time: "09:00",
        department: "Cardiology",
        status: "Scheduled"
    },

    {
        id: "AP002",
        patient: "Michael Chen",
        doctor: "Dr. Sarah Lee",
        date: "2026-10-30",
        time: "10:30",
        department: "Neurology",
        status: "Scheduled"
    },

    {
        id: "AP003",
        patient: "Emily Johnson",
        doctor: "Dr. Alex Morgan",
        date: "2026-10-30",
        time: "11:30",
        department: "Orthopedics",
        status: "Completed"
    },

    {
        id: "AP004",
        patient: "Robert Williams",
        doctor: "Dr. James Wilson",
        date: "2026-10-31",
        time: "13:00",
        department: "General",
        status: "Scheduled"
    },

    {
        id: "AP005",
        patient: "Sophia Martinez",
        doctor: "Dr. Alex Morgan",
        date: "2026-11-01",
        time: "14:30",
        department: "Cardiology",
        status: "Scheduled"
    }
];


/* =========================================
   4. LOCAL STORAGE AND APP STATE
========================================= */

// Load saved data from Local Storage
function load(key, data) {
    try {
        return JSON.parse(localStorage.getItem(key)) || structuredClone(data);
    } catch {
        return structuredClone(data);
    }
}

let patients = load("tc-dark-patients", seed);

let appointments = load("tc-dark-appts", apptSeed);

let notifications = load("tc-dark-notices", [
    {
        title: "New patient registered",
        message: "Sophia Martinez was added to the directory.",
        time: "10 minutes ago",
        unread: true,
        icon: "♙"
    },

    {
        title: "Appointment reminder",
        message: "Jessica Taylor has an appointment scheduled.",
        time: "30 minutes ago",
        unread: true,
        icon: "▣"
    },

    {
        title: "Review required",
        message: "Robert Williams has a pending review.",
        time: "1 hour ago",
        unread: true,
        icon: "◷"
    }
]);


// Chart and modal variables
let activityChart;
let departmentChart;
let healthChart;
let modalMode = "";


/* =========================================
   5. COMMON UTILITY FUNCTIONS
========================================= */

// Escape HTML characters
const esc = value =>
    String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[char]));


// Generate initials from a name
const initials = name =>
    name.split(" ")
        .map(x => x[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();


// Save data to Local Storage
const save = () => {
    localStorage.setItem(
        "tc-dark-patients",
        JSON.stringify(patients)
    );

    localStorage.setItem(
        "tc-dark-appts",
        JSON.stringify(appointments)
    );

    localStorage.setItem(
        "tc-dark-notices",
        JSON.stringify(notifications)
    );
};


// Display toast messages
function toast(message) {
    let notification = document.createElement("div");

    notification.className = "toast";
    notification.textContent = message;

    $("toasts").append(notification);

    setTimeout(() => notification.remove(), 3000);
}


// Format dates
function dateFmt(date) {
    return date
        ? new Date(date + "T00:00:00").toLocaleDateString(
            "en-US",
            {
                month: "short",
                day: "numeric",
                year: "numeric"
            }
        )
        : "—";
}


// Generate status badges
function badge(status) {
    return `
        <span class="status ${status.toLowerCase()}-status">
            ${esc(status)}
        </span>
    `;
}


/* =========================================
   6. PAGE NAVIGATION
========================================= */

const titles = {
    dashboard: "Dashboard overview",
    patients: "Patient directory",
    appointments: "Appointments",
    analytics: "Health analytics"
};


function go(page) {

    // Hide all pages
    document.querySelectorAll(".page").forEach(element => {
        element.classList.remove("show");
    });

    // Remove active navigation
    document.querySelectorAll("[data-page]").forEach(element => {
        element.classList.remove("active");
    });

    // Show selected page
    $(page).classList.add("show");

    document.querySelector(
        `[data-page="${page}"]`
    ).classList.add("active");

    // Update heading and breadcrumb
    $("heading").textContent = titles[page];
    $("crumb").textContent = titles[page];

    // Close mobile sidebar
    $("sidebar").classList.remove("open");

    // Load page-specific data
    if (page === "patients") {
        renderPatients();
    }

    if (page === "appointments") {
        renderAppointments();
    }

    if (page === "analytics") {
        populatePatients();
        renderHealth();
    }
}


// Navigation button events
document.querySelectorAll("[data-page]").forEach(button => {
    button.onclick = () => go(button.dataset.page);
});


// Dashboard shortcut navigation
document.querySelectorAll("[data-go]").forEach(button => {
    button.onclick = () => go(button.dataset.go);
});


// Mobile menu
$("menu").onclick = () => {
    $("sidebar").classList.toggle("open");
};


/* =========================================
   7. DASHBOARD RENDERING
========================================= */

function renderDashboard() {

    // Update statistics
    $("patientTotal").textContent = patients.length;

    $("apptTotal").textContent = appointments.length;

    $("reviews").textContent = String(
        patients.filter(patient => patient.status === "Review").length
    ).padStart(2, "0");


    // Display recent patients
    $("recentPatients").innerHTML = patients
        .slice(0, 4)
        .map(patient => `
            <tr>
                <td>
                    <div class="patient-cell">

                        <span class="mini-avatar">
                            ${esc(initials(patient.name))}
                        </span>

                        <div>
                            <b>${esc(patient.name)}</b>
                            <small>${esc(patient.id)}</small>
                        </div>

                    </div>
                </td>

                <td>${esc(patient.department)}</td>

                <td>${badge(patient.status)}</td>
            </tr>
        `)
        .join("");


    // Upcoming appointments
    let upcomingAppointments = appointments
        .filter(appointment => appointment.status === "Scheduled")
        .sort((a, b) =>
            (a.date + a.time).localeCompare(b.date + b.time)
        )
        .slice(0, 4);


    $("upcoming").innerHTML = upcomingAppointments.length
        ? upcomingAppointments.map(appointment => `
            <div class="visit">

                <div class="visit-time">
                    ${esc(appointment.time)}
                </div>

                <div>
                    <b>${esc(appointment.patient)}</b>

                    <small>
                        ${esc(appointment.department)}
                        ·
                        ${esc(dateFmt(appointment.date))}
                    </small>
                </div>

            </div>
        `).join("")
        : "<p>No upcoming appointments.</p>";


    // Render dashboard charts
    drawActivity();
    drawDepartments();
}


/* =========================================
   8. PATIENT ACTIVITY CHART
========================================= */

function drawActivity() {

    let number = +$("activityRange").value;

    let labels = [
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct"
    ].slice(-number);

    let values = [
        28,
        35,
        31,
        48,
        42,
        57,
        63
    ].slice(-number);


    // Destroy previous chart
    if (activityChart) {
        activityChart.destroy();
    }


    // Create new line chart
    activityChart = new Chart(
        $("activityChart"),
        {
            type: "line",

            data: {
                labels: labels,

                datasets: [
                    {
                        label: "Patient visits",
                        data: values,
                        borderColor: "#35c7b3",
                        backgroundColor: "#35c7b322",
                        fill: true,
                        tension: 0.4,
                        pointRadius: 3
                    }
                ]
            },

            options: chartOptions(false)
        }
    );
}


/* =========================================
   9. PATIENT DISTRIBUTION CHART
========================================= */

function drawDepartments() {

    if (departmentChart) {
        departmentChart.destroy();
    }

    departmentChart = new Chart(
        $("departmentChart"),
        {
            type: "doughnut",

            data: {
                labels: [
                    "Cardiology",
                    "Neurology",
                    "Orthopedics",
                    "General"
                ],

                datasets: [
                    {
                        data: [38, 26, 21, 15],

                        backgroundColor: [
                            "#35c7b3",
                            "#9d89ef",
                            "#e7a14e",
                            "#df7895"
                        ],

                        borderWidth: 0
                    }
                ]
            },

            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: "72%",

                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        }
    );
}


/* =========================================
   10. COMMON CHART OPTIONS
========================================= */

function chartOptions(legend) {

    return {
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
            legend: {
                display: legend,

                labels: {
                    color: "#a7bac2"
                }
            }
        },

        scales: {
            y: {
                grid: {
                    color: "#91a4ad20"
                },

                ticks: {
                    color: "#91a4ad"
                }
            },

            x: {
                grid: {
                    display: false
                },

                ticks: {
                    color: "#91a4ad"
                }
            }
        }
    };
}


// Activity chart filter
$("activityRange").onchange = drawActivity;


/* =========================================
   11. PATIENT DIRECTORY
========================================= */

function renderPatients() {

    let search = $("patientSearch").value.toLowerCase();

    let department = $("departmentFilter").value;

    let status = $("statusFilter").value;


    // Filter patients
    let list = patients.filter(patient =>
        patient.name.toLowerCase().includes(search) &&
        (!department || patient.department === department) &&
        (!status || patient.status === status)
    );


    // Display patient table
    $("patientTable").innerHTML = list
        .map(patient => `
            <tr>

                <td>
                    <div class="patient-cell">

                        <span class="mini-avatar">
                            ${esc(initials(patient.name))}
                        </span>

                        <div>
                            <b>${esc(patient.name)}</b>

                            <small>
                                ${esc(patient.gender)}
                                ·
                                ${esc(patient.age)} years
                            </small>
                        </div>

                    </div>
                </td>

                <td>${esc(patient.id)}</td>

                <td>${esc(patient.department)}</td>

                <td>${esc(patient.lastVisit)}</td>

                <td>${badge(patient.status)}</td>

                <td>
                    <button
                        class="action"
                        data-view="${esc(patient.id)}"
                    >
                        View
                    </button>
                </td>

            </tr>
        `)
        .join("") ||
        '<tr><td colspan="6">No matching patients.</td></tr>';


    // Update patient count
    $("patientCount").textContent =
        `Showing ${list.length} of ${patients.length} patients`;
}


// Patient search and filters
[
    "patientSearch",
    "departmentFilter",
    "statusFilter"
].forEach(id => {

    $(id).addEventListener("input", renderPatients);

    $(id).addEventListener("change", renderPatients);

});


/* =========================================
   12. VIEW PATIENT DETAILS
========================================= */

$("patientTable").onclick = event => {

    let button = event.target.closest("[data-view]");

    if (!button) return;

    let patient = patients.find(
        item => item.id === button.dataset.view
    );


    openModal(
        "Patient details",
        `Profile for ${patient.name}`,

        `
            <div class="field full">
                <label>Name</label>
                <input value="${esc(patient.name)}" disabled>
            </div>

            <div class="field">
                <label>Patient ID</label>
                <input value="${esc(patient.id)}" disabled>
            </div>

            <div class="field">
                <label>Age</label>
                <input value="${patient.age}" disabled>
            </div>

            <div class="field">
                <label>Gender</label>
                <input value="${esc(patient.gender)}" disabled>
            </div>

            <div class="field">
                <label>Department</label>
                <input value="${esc(patient.department)}" disabled>
            </div>

            <div class="field">
                <label>Phone</label>
                <input value="${esc(patient.phone)}" disabled>
            </div>

            <div class="field">
                <label>Status</label>
                <input value="${esc(patient.status)}" disabled>
            </div>
        `,

        "Close"
    );
};


/* =========================================
   13. DYNAMIC FORM FIELD FUNCTIONS
========================================= */

// Create input fields
function inputField(name, label, type = "text", required = true) {

    return `
        <div class="field">

            <label for="f-${name}">
                ${label}
            </label>

            <input
                id="f-${name}"
                name="${name}"
                type="${type}"
                ${required ? "required" : ""}
                ${type === "number" ? 'min="1" max="120"' : ""}
            >

        </div>
    `;
}


// Create select fields
function selectField(name, label, options) {

    return `
        <div class="field">

            <label for="f-${name}">
                ${label}
            </label>

            <select
                id="f-${name}"
                name="${name}"
                required
            >
                ${options.map(option => `
                    <option>${option}</option>
                `).join("")}
            </select>

        </div>
    `;
}


/* =========================================
   14. ADD NEW PATIENT
========================================= */

$("addPatient").onclick = () => {

    modalMode = "patient";

    openModal(
        "Add patient",
        "Enter patient information.",

        inputField("name", "Full name") +

        inputField("age", "Age", "number") +

        selectField(
            "gender",
            "Gender",
            ["Female", "Male", "Other"]
        ) +

        selectField(
            "department",
            "Department",
            [
                "Cardiology",
                "Neurology",
                "Orthopedics",
                "General"
            ]
        ) +

        inputField("phone", "Phone", "tel") +

        selectField(
            "status",
            "Status",
            ["Active", "Recovering", "Review"]
        )
    );
};


/* =========================================
   15. APPOINTMENT MANAGEMENT
========================================= */

function renderAppointments() {

    let search = $("appointmentSearch").value.toLowerCase();

    let status = $("appointmentStatus").value;


    // Filter appointments
    let list = appointments.filter(appointment =>

        (
            appointment.patient.toLowerCase().includes(search) ||
            appointment.doctor.toLowerCase().includes(search)
        ) &&

        (!status || appointment.status === status)

    );


    // Display appointment table
    $("appointmentTable").innerHTML = list
        .map(appointment => `
            <tr>

                <td>${esc(appointment.patient)}</td>

                <td>${esc(appointment.doctor)}</td>

                <td>${esc(dateFmt(appointment.date))}</td>

                <td>${esc(appointment.time)}</td>

                <td>${esc(appointment.department)}</td>

                <td>${badge(appointment.status)}</td>

                <td>
                    ${
                        appointment.status === "Scheduled"
                            ? `
                                <button
                                    class="action"
                                    data-complete="${esc(appointment.id)}"
                                >
                                    Complete
                                </button>
                            `
                            : "—"
                    }
                </td>

            </tr>
        `)
        .join("") ||
        '<tr><td colspan="7">No appointments found.</td></tr>';


    // Update appointment statistics
    $("allAppts").textContent = appointments.length;

    $("scheduled").textContent = appointments.filter(
        appointment => appointment.status === "Scheduled"
    ).length;

    $("completed").textContent = appointments.filter(
        appointment => appointment.status === "Completed"
    ).length;
}


// Appointment search and filters
[
    "appointmentSearch",
    "appointmentStatus"
].forEach(id => {

    $(id).addEventListener("input", renderAppointments);

    $(id).addEventListener("change", renderAppointments);

});


/* =========================================
   16. MARK APPOINTMENT AS COMPLETED
========================================= */

$("appointmentTable").onclick = event => {

    let button = event.target.closest("[data-complete]");

    if (!button) return;

    let appointment = appointments.find(
        item => item.id === button.dataset.complete
    );

    appointment.status = "Completed";

    save();

    renderAppointments();

    renderDashboard();

    toast("Appointment marked completed");
};


/* =========================================
   17. SCHEDULE APPOINTMENT
========================================= */

function appointmentForm() {

    modalMode = "appointment";


    // Generate patient options
    let options = patients
        .map(patient => `
            <option>${esc(patient.name)}</option>
        `)
        .join("");


    openModal(
        "Schedule appointment",
        "Add a clinic appointment.",

        `
            <div class="field full">

                <label>Patient</label>

                <select name="patient" required>
                    ${options}
                </select>

            </div>
        ` +

        inputField("doctor", "Doctor name") +

        inputField("date", "Date", "date") +

        inputField("time", "Time", "time") +

        selectField(
            "department",
            "Department",
            [
                "Cardiology",
                "Neurology",
                "Orthopedics",
                "General"
            ]
        )
    );


    // Prevent past dates
    $("f-date").min = new Date().toISOString().slice(0, 10);
}


// Appointment buttons
$("schedule").onclick = appointmentForm;

$("newAppointment").onclick = appointmentForm;


/* =========================================
   18. MODAL FUNCTIONS
========================================= */

// Open modal
function openModal(title, description, html, button = "Save") {

    $("modalTitle").textContent = title;

    $("modalDesc").textContent = description;

    $("modalFields").innerHTML = html;

    $("saveModal").style.display =
        button === "Close" ? "none" : "";

    $("cancelModal").textContent =
        button === "Close" ? "Close" : "Cancel";

    $("modalBackdrop").classList.add("open");
}


// Close modal
function closeModal() {

    $("modalBackdrop").classList.remove("open");

    $("modalForm").reset();

    modalMode = "";
}


// Modal button events
$("closeModal").onclick = closeModal;

$("cancelModal").onclick = closeModal;


// Close modal when clicking outside
$("modalBackdrop").onclick = event => {

    if (event.target === $("modalBackdrop")) {
        closeModal();
    }
};


/* =========================================
   19. SAVE PATIENT AND APPOINTMENT FORMS
========================================= */

$("modalForm").onsubmit = event => {

    event.preventDefault();

    let data = Object.fromEntries(
        new FormData(event.target)
    );


    // Add new patient
    if (modalMode === "patient") {

        patients.unshift({

            ...data,

            id: "TC" + Date.now().toString().slice(-6),

            age: +data.age,

            lastVisit: "Not visited yet",

            sys: [120, 121, 119, 122, 120, 120],

            dia: [80, 79, 81, 80, 82, 80],

            heart: [72, 73, 71, 74, 72, 73],

            glucose: [95, 94, 96, 95, 97, 95]

        });


        addNotice(
            "New patient added",
            data.name + " was added to the directory.",
            "♙"
        );

        toast("Patient added");
    }


    // Add new appointment
    if (modalMode === "appointment") {

        appointments.push({

            ...data,

            id: "AP" + Date.now().toString().slice(-6),

            status: "Scheduled"

        });


        addNotice(
            "Appointment scheduled",
            data.patient + " has a new appointment.",
            "▣"
        );

        toast("Appointment scheduled");
    }


    // Save and refresh
    save();

    closeModal();

    renderDashboard();

    renderPatients();

    renderAppointments();
};


/* =========================================
   20. ANALYTICS PATIENT SELECTION
========================================= */

function populatePatients() {

    let old = $("analyticsPatient").value;

    $("analyticsPatient").innerHTML = patients
        .map(patient => `
            <option value="${esc(patient.id)}">
                ${esc(patient.name)}
            </option>
        `)
        .join("");


    // Preserve previous selection
    if (patients.some(patient => patient.id === old)) {
        $("analyticsPatient").value = old;
    }
}


/* =========================================
   21. HEALTH ANALYTICS CHART
========================================= */

function renderHealth() {

    let patient = patients.find(
        item => item.id === $("analyticsPatient").value
    ) || patients[0];

    if (!patient) return;


    let number = +$("range").value;

    let labels = [
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct"
    ].slice(-number);


    let metric = $("metric").value;

    let datasets;
    let title;


    // Blood pressure
    if (metric === "bp") {

        title = "Blood pressure trends";

        datasets = [
            {
                label: "Systolic",
                data: patient.sys.slice(-number),
                borderColor: "#35c7b3"
            },

            {
                label: "Diastolic",
                data: patient.dia.slice(-number),
                borderColor: "#9d89ef"
            }
        ];


        $("sys").textContent = patient.sys.at(-1);

        $("dia").textContent = patient.dia.at(-1);

    }


    // Heart rate
    else if (metric === "heart") {

        title = "Heart rate trends";

        datasets = [
            {
                label: "Heart rate (bpm)",
                data: patient.heart.slice(-number),
                borderColor: "#df7895"
            }
        ];

    }


    // Glucose
    else {

        title = "Glucose trends";

        datasets = [
            {
                label: "Glucose (mg/dL)",
                data: patient.glucose.slice(-number),
                borderColor: "#e7a14e"
            }
        ];

    }


    // Update health statistics
    $("healthTitle").textContent = title;

    $("hr").textContent = patient.heart.at(-1);

    $("glu").textContent = patient.glucose.at(-1);


    // Destroy previous chart
    if (healthChart) {
        healthChart.destroy();
    }


    // Create health chart
    healthChart = new Chart(
        $("healthChart"),
        {
            type: "line",

            data: {
                labels: labels,

                datasets: datasets.map(item => ({
                    ...item,
                    fill: false,
                    tension: 0.35,
                    pointRadius: 4,
                    borderWidth: 2
                }))
            },

            options: chartOptions(true)
        }
    );
}


// Analytics filters
[
    "analyticsPatient",
    "metric",
    "range"
].forEach(id => {

    $(id).onchange = renderHealth;

});


/* =========================================
   22. DOWNLOAD CSV REPORT
========================================= */

$("download").onclick = () => {

    let patient = patients.find(
        item => item.id === $("analyticsPatient").value
    );

    if (!patient) {
        return toast("Select a patient");
    }


    // CSV data
    let rows = [

        ["TechCare demo patient report"],

        ["Patient", patient.name],

        ["ID", patient.id],

        ["Department", patient.department],

        [],

        [
            "Month",
            "Systolic",
            "Diastolic",
            "Heart rate",
            "Glucose"
        ],

        ...[
            "May",
            "Jun",
            "Jul",
            "Aug",
            "Sep",
            "Oct"
        ].map((month, index) => [
            month,
            patient.sys[index],
            patient.dia[index],
            patient.heart[index],
            patient.glucose[index]
        ])

    ];


    // Convert data into CSV format
    let csv = rows
        .map(row =>
            row.map(value =>
                '"' + String(value ?? "").replace(/"/g, '""') + '"'
            ).join(",")
        )
        .join("\n");


    // Create downloadable file
    let url = URL.createObjectURL(
        new Blob(
            [csv],
            {
                type: "text/csv"
            }
        )
    );


    let link = document.createElement("a");

    link.href = url;

    link.download = `TechCare-${patient.id}-report.csv`;

    link.click();

    URL.revokeObjectURL(url);

    toast("CSV report downloaded");
};


/* =========================================
   23. NOTIFICATION MANAGEMENT
========================================= */

// Add new notification
function addNotice(title, message, icon) {

    notifications.unshift({

        title,
        message,
        icon,

        time: "Just now",

        unread: true

    });

    save();

    renderNotifications();
}


// Display notifications
function renderNotifications() {

    let count = notifications.filter(
        notification => notification.unread
    ).length;


    $("unreadCount").textContent = count;

    $("unreadCount").style.display = count ? "" : "none";


    $("notificationList").innerHTML = notifications
        .map(notification => `
            <div class="notice ${notification.unread ? "unread" : ""}">

                <span class="notice-icon">
                    ${esc(notification.icon)}
                </span>

                <div>

                    <b>${esc(notification.title)}</b>

                    <p>${esc(notification.message)}</p>

                    <small>${esc(notification.time)}</small>

                </div>

            </div>
        `)
        .join("") || "<p>You're all caught up.</p>";
}


// Open notification drawer
function openDrawer() {

    renderNotifications();

    $("drawerBackdrop").classList.add("open");
}


// Notification buttons
$("bell").onclick = openDrawer;

$("notificationsNav").onclick = openDrawer;


// Close notification drawer
$("closeDrawer").onclick = () => {
    $("drawerBackdrop").classList.remove("open");
};


// Close drawer when clicking outside
$("drawerBackdrop").onclick = event => {

    if (event.target === $("drawerBackdrop")) {
        $("drawerBackdrop").classList.remove("open");
    }
};


// Mark all notifications as read
$("markRead").onclick = () => {

    notifications.forEach(notification => {
        notification.unread = false;
    });

    save();

    renderNotifications();

    toast("Notifications marked as read");
};


/* =========================================
   24. DARK AND LIGHT THEME
========================================= */

function theme(light) {

    document.body.classList.toggle("light", light);

    $("themeToggle").textContent = light
        ? "☾　Dark mode"
        : "☀　Light mode";


    // Save theme preference
    localStorage.setItem(
        "tc-theme",
        light ? "light" : "dark"
    );
}


// Theme toggle button
$("themeToggle").onclick = () => {

    theme(
        !document.body.classList.contains("light")
    );

};


/* =========================================
   25. SUPPORT BUTTON
========================================= */

$("support").onclick = () => {

    toast("Demo support: support@techcare.example");

};


/* =========================================
   26. CURRENT DATE
========================================= */

$("today").textContent = new Date().toLocaleDateString(
    "en-US",
    {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric"
    }
);


/* =========================================
   27. INITIALIZE APPLICATION
========================================= */

// Load saved theme
theme(localStorage.getItem("tc-theme") === "light");

// Render dashboard
renderDashboard();

// Render patient directory
renderPatients();

// Render appointments
renderAppointments();

// Render notifications
renderNotifications();
