/**
 * IRIS INDUSTRIES - Project APEX Global Launch & VIP RSVP System
 * Pure Vanilla JavaScript (Clean, Minimal, Well-Commented for 1st Year B.Tech CSE)
 */

// ==========================================================================
// 1. CONSTANTS & EVENT CONFIGURATION
// ==========================================================================

// Official summit date: 05 December 2026 at 09:30 AM IST
const EVENT_DATE = new Date("2026-12-05T09:30:00+05:30");

// VIP Invitation Access Codes (Unlocks VIP Front-Row Badge & Founder Lounge)
const VALID_VIP_CODES = ["IRISVIP2026", "IRISVIP", "APEXVIP2026", "VIP2026", "APEXVIP2025"];

// Seed delegates for the register (pre-loaded to demonstrate immediately)
const SAMPLE_GUESTS = [
  {
    id: "IRIS-VIP-101",
    fullName: "Vikram Malhotra",
    email: "v.malhotra@apexsystems.in",
    company: "Apex Strategic Systems",
    designation: "Chief Technology Officer",
    attendanceMode: "In-Person",
    dietary: "Vegetarian",
    tier: "VIP",
    token: "84A1C9"
  },
  {
    id: "IRIS-DEL-102",
    fullName: "Dr. Meera Sen",
    email: "meera.sen@iitd.ac.in",
    company: "IIT Delhi & Quantum Labs",
    designation: "Head of Autonomous Systems",
    attendanceMode: "In-Person",
    dietary: "Jain / Vegan",
    tier: "Standard",
    token: "29F8D3"
  },
  {
    id: "IRIS-VIP-103",
    fullName: "Aryan Kapoor",
    email: "kapoor@defence-dynamics.org",
    company: "National Defense Dynamics",
    designation: "Executive Director",
    attendanceMode: "Virtual Live",
    dietary: "Non-Vegetarian",
    tier: "VIP",
    token: "53B2E7"
  }
];

// ==========================================================================
// 2. DOM ELEMENT REFERENCES
// ==========================================================================

// Countdown elements
const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

// Form & input elements
const rsvpForm = document.getElementById("rsvpForm");
const fullNameInput = document.getElementById("fullName");
const workEmailInput = document.getElementById("workEmail");
const companyInput = document.getElementById("company");
const designationInput = document.getElementById("designation");
const attendanceModeInput = document.getElementById("attendanceMode");
const dietaryInput = document.getElementById("dietary");
const vipCodeInput = document.getElementById("vipCode");
const verifyCodeBtn = document.getElementById("verifyCodeBtn");
const codeStatusEl = document.getElementById("codeStatus");

// Ticket display elements
const ticketSection = document.getElementById("ticketSection");
const ticketCard = document.getElementById("printableTicket");
const ticketTierBadge = document.getElementById("ticketTierBadge");
const ticketName = document.getElementById("ticketName");
const ticketRole = document.getElementById("ticketRole");
const ticketFormat = document.getElementById("ticketFormat");
const ticketSeat = document.getElementById("ticketSeat");
const ticketId = document.getElementById("ticketId");
const ticketToken = document.getElementById("ticketToken");

// Action buttons
const printTicketBtn = document.getElementById("printTicketBtn");
const newRsvpBtn = document.getElementById("newRsvpBtn");
const copyCodeChip = document.getElementById("copyCode");

// Stats & counters
const registeredCountEl = document.getElementById("registeredCount");
const remainingSeatsEl = document.getElementById("remainingSeats");

// Modal & directory elements
const guestModal = document.getElementById("guestModal");
const viewGuestsBtn = document.getElementById("viewGuestsBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const guestTableBody = document.getElementById("guestTableBody");
const emptyStateMsg = document.getElementById("emptyStateMsg");
const resetSampleDataBtn = document.getElementById("resetSampleDataBtn");
const clearDataBtn = document.getElementById("clearDataBtn");
const toastEl = document.getElementById("toast");

// ==========================================================================
// 3. MINIMAL ELEGANT COUNTDOWN TIMER
// ==========================================================================

/**
 * Calculates remaining time until 05 December 2026
 */
function updateCountdown() {
  const now = new Date().getTime();
  const timeDifference = EVENT_DATE.getTime() - now;

  if (timeDifference <= 0) {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    return;
  }

  const days = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeDifference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((timeDifference % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((timeDifference % (1000 * 60)) / 1000);

  daysEl.textContent = String(days).padStart(2, "0");
  hoursEl.textContent = String(hours).padStart(2, "0");
  minutesEl.textContent = String(minutes).padStart(2, "0");
  secondsEl.textContent = String(seconds).padStart(2, "0");
}

// Tick timer every 1000ms
setInterval(updateCountdown, 1000);
updateCountdown();

// ==========================================================================
// 4. VIP CODE VERIFICATION
// ==========================================================================

/**
 * Validates entered VIP code against accepted authorization keys
 */
function checkVipCode() {
  const enteredCode = vipCodeInput.value.trim().toUpperCase();

  if (!enteredCode) {
    codeStatusEl.textContent = "";
    codeStatusEl.className = "code-status";
    return false;
  }

  if (VALID_VIP_CODES.includes(enteredCode)) {
    codeStatusEl.textContent = "[AUTHENTICATED] Clearance A1: VIP Front Pavilion & Founder Lounge Granted.";
    codeStatusEl.className = "code-status valid";
    return true;
  } else {
    codeStatusEl.textContent = "[UNVERIFIED CODE] Standard Delegate Pass will be provisioned.";
    codeStatusEl.className = "code-status invalid";
    return false;
  }
}

// Button click for verifying code
verifyCodeBtn.addEventListener("click", () => {
  const isValid = checkVipCode();
  if (isValid) {
    showToast("VIP Clearance Code Authenticated.");
  } else if (vipCodeInput.value.trim()) {
    showToast("Unverified Code. Standard Pass applies.");
  }
});

// Click-to-autofill VIP code chip
if (copyCodeChip) {
  copyCodeChip.addEventListener("click", () => {
    vipCodeInput.value = "IRISVIP2026";
    checkVipCode();
    showToast("VIP Passcode applied to form.");
  });
}

// ==========================================================================
// 5. LOCAL STORAGE DATA PERSISTENCE
// ==========================================================================

function getStoredGuests() {
  const data = localStorage.getItem("iris_summit_guests_2026");
  if (!data) {
    localStorage.setItem("iris_summit_guests_2026", JSON.stringify(SAMPLE_GUESTS));
    return SAMPLE_GUESTS;
  }
  try {
    return JSON.parse(data);
  } catch (err) {
    return SAMPLE_GUESTS;
  }
}

function saveGuests(guestList) {
  localStorage.setItem("iris_summit_guests_2026", JSON.stringify(guestList));
  updateStats();
}

function updateStats() {
  const guests = getStoredGuests();
  const vipCount = guests.filter(g => g.tier === "VIP").length;
  
  registeredCountEl.textContent = guests.length + 140;
  const remaining = Math.max(0, 25 - vipCount);
  remainingSeatsEl.textContent = remaining;
}

// ==========================================================================
// 6. FORM VALIDATION & REGISTRATION
// ==========================================================================

function validateForm() {
  let isValid = true;

  // Name check
  const nameError = document.getElementById("nameError");
  if (!fullNameInput.value.trim()) {
    nameError.style.display = "block";
    isValid = false;
  } else {
    nameError.style.display = "none";
  }

  // Email format check
  const emailError = document.getElementById("emailError");
  const emailVal = workEmailInput.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(emailVal)) {
    emailError.style.display = "block";
    isValid = false;
  } else {
    emailError.style.display = "none";
  }

  // Company check
  const companyError = document.getElementById("companyError");
  if (!companyInput.value.trim()) {
    companyError.style.display = "block";
    isValid = false;
  } else {
    companyError.style.display = "none";
  }

  // Designation check
  const titleError = document.getElementById("titleError");
  if (!designationInput.value.trim()) {
    titleError.style.display = "block";
    isValid = false;
  } else {
    titleError.style.display = "none";
  }

  return isValid;
}

rsvpForm.addEventListener("submit", function(event) {
  event.preventDefault();

  if (!validateForm()) {
    showToast("Please complete all mandatory credential fields.");
    return;
  }

  const isVip = checkVipCode();
  const tier = isVip ? "VIP" : "Standard";

  const randomNum = Math.floor(1000 + Math.random() * 9000);
  const passId = isVip ? `IRIS-VIP-${randomNum}` : `IRIS-DEL-${randomNum}`;
  const token = Math.random().toString(16).substring(2, 8).toUpperCase();

  const newGuest = {
    id: passId,
    fullName: fullNameInput.value.trim(),
    email: workEmailInput.value.trim(),
    company: companyInput.value.trim(),
    designation: designationInput.value.trim(),
    attendanceMode: attendanceModeInput.value,
    dietary: dietaryInput.value,
    tier: tier,
    token: token
  };

  const currentList = getStoredGuests();
  currentList.unshift(newGuest);
  saveGuests(currentList);

  renderTicket(newGuest);

  showToast(isVip ? "VIP Accreditation Pass Issued." : "Standard Delegate Credential Issued.");

  ticketSection.style.display = "block";
  ticketSection.scrollIntoView({ behavior: "smooth" });
});

// ==========================================================================
// 7. DYNAMIC DIGITAL PASS RENDERER
// ==========================================================================

function renderTicket(guest) {
  ticketName.textContent = guest.fullName;
  ticketRole.textContent = `${guest.designation} \u2022 ${guest.company}`;
  ticketFormat.textContent = `${guest.attendanceMode} \u2022 ${guest.dietary}`;
  ticketId.textContent = guest.id;
  ticketToken.textContent = guest.token;

  if (guest.tier === "VIP") {
    ticketCard.classList.remove("standard-tier");
    ticketTierBadge.textContent = "VIP PASS";
    ticketSeat.textContent = "Section A \u2022 VIP Front Pavilion";
  } else {
    ticketCard.classList.add("standard-tier");
    ticketTierBadge.textContent = "DELEGATE PASS";
    ticketSeat.textContent = guest.attendanceMode === "Virtual Live" ? "Secure Digital Access Link" : "Section B \u2022 General Pavilion";
  }
}

printTicketBtn.addEventListener("click", () => {
  window.print();
});

newRsvpBtn.addEventListener("click", () => {
  rsvpForm.reset();
  codeStatusEl.textContent = "";
  codeStatusEl.className = "code-status";
  document.getElementById("rsvp").scrollIntoView({ behavior: "smooth" });
  showToast("Ready for next registration.");
});

// ==========================================================================
// 8. ROSTER DIRECTORY MODAL
// ==========================================================================

function populateGuestTable() {
  const guests = getStoredGuests();
  guestTableBody.innerHTML = "";

  if (guests.length === 0) {
    emptyStateMsg.style.display = "block";
    return;
  } else {
    emptyStateMsg.style.display = "none";
  }

  guests.forEach((guest, index) => {
    const row = document.createElement("tr");
    const tierClass = guest.tier === "VIP" ? "vip" : "standard";

    row.innerHTML = `
      <td><code>${guest.id}</code></td>
      <td>
        <strong>${escapeHtml(guest.fullName)}</strong><br>
        <small style="color: var(--sand-dim);">${escapeHtml(guest.designation)}</small>
      </td>
      <td>${escapeHtml(guest.company)}</td>
      <td><span class="tier-pill ${tierClass}">${guest.tier}</span></td>
      <td>${guest.attendanceMode}</td>
      <td>
        <button class="btn-delete-row" title="Delete record" onclick="deleteGuestEntry(${index})">
          &times;
        </button>
      </td>
    `;

    guestTableBody.appendChild(row);
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

window.deleteGuestEntry = function(index) {
  const guests = getStoredGuests();
  guests.splice(index, 1);
  saveGuests(guests);
  populateGuestTable();
  showToast("Record removed from roster.");
};

viewGuestsBtn.addEventListener("click", () => {
  populateGuestTable();
  guestModal.classList.add("active");
});

closeModalBtn.addEventListener("click", () => {
  guestModal.classList.remove("active");
});

guestModal.addEventListener("click", (e) => {
  if (e.target === guestModal) {
    guestModal.classList.remove("active");
  }
});

resetSampleDataBtn.addEventListener("click", () => {
  localStorage.setItem("iris_summit_guests_2026", JSON.stringify(SAMPLE_GUESTS));
  populateGuestTable();
  updateStats();
  showToast("Sample roster records restored.");
});

clearDataBtn.addEventListener("click", () => {
  if (confirm("Confirm clearing all summit attendee records?")) {
    saveGuests([]);
    populateGuestTable();
    showToast("All attendee records cleared.");
  }
});

// ==========================================================================
// 8.5 TEAM CONTRIBUTORS MODAL
// ==========================================================================

const teamModal = document.getElementById("teamModal");
const viewTeamBtn = document.getElementById("viewTeamBtn");
const viewTeamFooterBtn = document.getElementById("viewTeamFooterBtn");
const closeTeamModalBtn = document.getElementById("closeTeamModalBtn");
const closeTeamFooterBtn = document.getElementById("closeTeamFooterBtn");

function openTeamModal() {
  if (teamModal) teamModal.classList.add("active");
}

function closeTeamModal() {
  if (teamModal) teamModal.classList.remove("active");
}

if (viewTeamBtn) viewTeamBtn.addEventListener("click", openTeamModal);
if (viewTeamFooterBtn) viewTeamFooterBtn.addEventListener("click", openTeamModal);
if (closeTeamModalBtn) closeTeamModalBtn.addEventListener("click", closeTeamModal);
if (closeTeamFooterBtn) closeTeamFooterBtn.addEventListener("click", closeTeamModal);

if (teamModal) {
  teamModal.addEventListener("click", (e) => {
    if (e.target === teamModal) closeTeamModal();
  });
}

// ==========================================================================
// 9. TOAST NOTIFICATION UTILITY
// ==========================================================================

let toastTimer = null;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.style.display = "block";

  if (toastTimer) clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toastEl.style.display = "none";
  }, 3200);
}

// ==========================================================================
// 10. INITIALIZATION
// ==========================================================================
updateStats();
