document.addEventListener("DOMContentLoaded", function () {
  const toggleInputs = document.querySelectorAll(
    'input[name="appointment-toggle"]'
  );
  const appointments = document.querySelectorAll(".appointment-card");

  function filterAppointments() {
    const selectedValue = document.querySelector(
      'input[name="appointment-toggle"]:checked'
    ).value;
    appointments.forEach((card) => {
      if (selectedValue === "upcoming") {
        if (card.classList.contains("upcoming")) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      } else if (selectedValue === "overdue") {
        if (card.classList.contains("overdue")) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      }
    });
  }

  // Add event listeners to both radio buttons
  toggleInputs.forEach((input) => {
    input.addEventListener("change", filterAppointments);
  });

  // Initial filter on page load
  filterAppointments();
});

// Get references to the button elements
const upcomingBtn = document.getElementById("upcomingBtn");
const overdueBtn = document.getElementById("overdueBtn");

// Variable to track the active state
let active = "upcoming";

function toggleButtons() {
  if (active === "upcoming") {
    // Switch to "Overdue"
    overdueBtn.classList.add("bg-red-600", "text-white", "shadow-md");
    overdueBtn.classList.remove("bg-transparent", "text-gray-800");
    upcomingBtn.classList.add("bg-transparent", "text-gray-800");
    upcomingBtn.classList.remove("bg-gray-800", "text-white", "shadow-md");
    active = "overdue";
  } else {
    // Switch back to "Upcoming"
    upcomingBtn.classList.add("bg-gray-800", "text-white", "shadow-md");
    upcomingBtn.classList.remove("bg-transparent", "text-gray-800");
    overdueBtn.classList.add("bg-transparent", "text-gray-800");
    overdueBtn.classList.remove("bg-red-600", "text-white", "shadow-md");
    active = "upcoming";
  }
}

// Toggle automatically every 1 second (faster)
setInterval(toggleButtons, 1000);

// Toggle 2
document.addEventListener("DOMContentLoaded", function () {
  const upcomingBtn2 = document.getElementById("upcomingBtn2");
  const overdueBtn2 = document.getElementById("overdueBtn2");

  // Function to toggle the active state for the second button
  const autoToggle = () => {
    // Check if the 'Upcoming' button is currently active
    const isUpcomingActive = upcomingBtn2.classList.contains("bg-gray-800");

    if (isUpcomingActive) {
      // Switch to 'Overdue'
      upcomingBtn2.classList.remove("bg-gray-800", "text-white", "shadow-md");
      upcomingBtn2.classList.add("bg-transparent", "text-gray-800");
      overdueBtn2.classList.remove("bg-transparent", "text-gray-800");
      // Change the background to red for the overdue button
      overdueBtn2.classList.add("bg-red-600", "text-white", "shadow-md");
    } else {
      // Switch back to 'Upcoming'
      // Remove the red background from the overdue button
      overdueBtn2.classList.remove("bg-red-600", "text-white", "shadow-md");
      overdueBtn2.classList.add("bg-transparent", "text-gray-800");
      upcomingBtn2.classList.remove("bg-transparent", "text-gray-800");
      upcomingBtn2.classList.add("bg-gray-800", "text-white", "shadow-md");
    }
  };

  // Set an interval to run the toggle function every 1 second
  setInterval(autoToggle, 1000);
});

// ===== INTEGRATED SWIPE FUNCTIONALITY FROM smartt.js =====

// Swipe functionality for service appointment cards
let activeCard = null;
const swipeContainers = document.querySelectorAll(".swipe-container");

swipeContainers.forEach((container) => {
  const cardContent = container.querySelector(".card-content");
  let startX = 0;
  let currentX = 0;
  let isDragging = false;

  cardContent.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
    isDragging = true;
  });

  cardContent.addEventListener("touchmove", (e) => {
    if (!isDragging) return;
    currentX = e.touches[0].clientX;
    const diff = startX - currentX;

    if (diff > 0) {
      cardContent.style.transform = `translateX(-${Math.min(diff, 168)}px)`;
    }
  });

  cardContent.addEventListener("touchend", () => {
    const diff = startX - currentX;
    if (diff > 80) {
      if (activeCard && activeCard !== container) {
        activeCard.classList.remove("active");
      }
      container.classList.add("active");
      activeCard = container;
    } else {
      container.classList.remove("active");
      cardContent.style.transform = "";
    }
    isDragging = false;
  });

  // Click to toggle
  cardContent.addEventListener("click", (e) => {
    if (e.target.closest(".call-btn") || e.target.closest(".edit-btn")) return;

    if (container.classList.contains("active")) {
      container.classList.remove("active");
      activeCard = null;
    } else {
      if (activeCard) {
        activeCard.classList.remove("active");
      }
      container.classList.add("active");
      activeCard = container;
    }
  });
});

// Call and Edit button actions for service appointments
document.querySelectorAll(".call-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    alert("Calling customer...");
  });
});

document.querySelectorAll(".edit-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    alert("Opening edit mode...");
  });
});

// Tab switching functionality (if using tabs)
const followUpsTab = document.getElementById("followUpsTab");
const serviceTab = document.getElementById("serviceTab");
const upcomingList = document.getElementById("upcomingList");
const overdueList = document.getElementById("overdueList");

// Only add tab switching if elements exist
if (followUpsTab && serviceTab) {
  followUpsTab.addEventListener("click", () => {
    followUpsTab.classList.add("text-gray-900", "font-semibold");
    followUpsTab.classList.remove("text-gray-400", "font-medium");
    followUpsTab.innerHTML =
      '<span class="border-b-2 border-gray-900 pb-2">Follow-ups</span>';

    serviceTab.classList.remove("text-gray-900", "font-semibold");
    serviceTab.classList.add("text-gray-400", "font-medium");
    serviceTab.innerHTML = "Service Appointments";
  });

  serviceTab.addEventListener("click", () => {
    serviceTab.classList.add("text-gray-900", "font-semibold");
    serviceTab.classList.remove("text-gray-400", "font-medium");
    serviceTab.innerHTML =
      '<span class="border-b-2 border-gray-900 pb-2">Service Appointments</span>';

    followUpsTab.classList.remove("text-gray-900", "font-semibold");
    followUpsTab.classList.add("text-gray-400", "font-medium");
    followUpsTab.innerHTML = "Follow-ups";
  });
}

// Sub-tab switching for upcoming/overdue
if (upcomingBtn && overdueBtn && upcomingList && overdueList) {
  upcomingBtn.addEventListener("click", () => {
    upcomingBtn.classList.add("bg-gray-800", "text-white");
    upcomingBtn.classList.remove("bg-transparent", "text-gray-800");
    overdueBtn.classList.remove("bg-red-500", "text-white");
    overdueBtn.classList.add("bg-transparent", "text-gray-800");
    upcomingList.classList.remove("hidden");
    overdueList.classList.add("hidden");
  });

  overdueBtn.addEventListener("click", () => {
    overdueBtn.classList.add("bg-red-500", "text-white");
    overdueBtn.classList.remove("bg-transparent", "text-gray-800");
    upcomingBtn.classList.remove("bg-gray-800", "text-white");
    upcomingBtn.classList.add("bg-transparent", "text-gray-800");
    overdueList.classList.remove("hidden");
    upcomingList.classList.add("hidden");
  });
}

// Call Analysis Interactive Script
document.addEventListener("DOMContentLoaded", function () {
  const svg = document.querySelector(".line-chart");
  const dot = document.querySelector(".interactive-dot");
  const indicator = document.querySelector(".vertical-indicator");
  const tooltip = document.getElementById("chartTooltip");

  // Sample data for 9 AM to 9 PM only (13 hours)
  const hourlyData = [
    { time: "9 AM", all: 10, connected: 8 },
    { time: "10 AM", all: 12, connected: 9 },
    { time: "11 AM", all: 14, connected: 11 },
    { time: "12 PM", all: 11, connected: 8 },
    { time: "1 PM", all: 16, connected: 13 },
    { time: "2 PM", all: 18, connected: 15 },
    { time: "3 PM", all: 17, connected: 14 },
    { time: "4 PM", all: 15, connected: 12 },
    { time: "5 PM", all: 12, connected: 10 },
    { time: "6 PM", all: 14, connected: 11 },
    { time: "7 PM", all: 10, connected: 7 },
    { time: "8 PM", all: 8, connected: 6 },
    { time: "9 PM", all: 6, connected: 4 },
  ];

  if (svg) {
    svg.addEventListener("mousemove", function (e) {
      const rect = svg.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const svgX = (x / rect.width) * 800;

      // Calculate which hour based on position (13 hours total)
      const hourIndex = Math.floor((svgX / 800) * 13);
      const data = hourlyData[Math.min(hourIndex, 12)];

      // Update dot and indicator position
      dot.setAttribute("cx", svgX);
      indicator.setAttribute("x1", svgX);
      indicator.setAttribute("x2", svgX);

      // Update tooltip
      tooltip.querySelector(".tooltip-time").textContent = data.time;
      tooltip.querySelectorAll(".tooltip-value")[0].textContent = data.all;
      tooltip.querySelectorAll(".tooltip-value")[1].textContent =
        data.connected;

      // Position tooltip
      const tooltipX = e.clientX;
      const tooltipY = e.clientY - 120;
      tooltip.style.left = tooltipX + "px";
      tooltip.style.top = tooltipY + "px";
      tooltip.classList.add("active");
    });

    svg.addEventListener("mouseleave", function () {
      tooltip.classList.remove("active");
    });
  }

  // Add SVG gradients programmatically
  const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");

  const gradientAll = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "linearGradient"
  );
  gradientAll.setAttribute("id", "gradient-all");
  gradientAll.setAttribute("x1", "0%");
  gradientAll.setAttribute("y1", "0%");
  gradientAll.setAttribute("x2", "0%");
  gradientAll.setAttribute("y2", "100%");
  gradientAll.innerHTML = `
        <stop offset="0%" style="stop-color:#7c3aed;stop-opacity:0.4" />
        <stop offset="100%" style="stop-color:#7c3aed;stop-opacity:0" />
      `;

  const gradientConnected = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "linearGradient"
  );
  gradientConnected.setAttribute("id", "gradient-connected");
  gradientConnected.setAttribute("x1", "0%");
  gradientConnected.setAttribute("y1", "0%");
  gradientConnected.setAttribute("x2", "0%");
  gradientConnected.setAttribute("y2", "100%");
  gradientConnected.innerHTML = `
        <stop offset="0%" style="stop-color:#4c1d95;stop-opacity:0.4" />
        <stop offset="100%" style="stop-color:#4c1d95;stop-opacity:0" />
      `;

  defs.appendChild(gradientAll);
  defs.appendChild(gradientConnected);
  svg.insertBefore(defs, svg.firstChild);
});

// analytics for service

// Handle filter button active state
const filters = document.querySelectorAll(".filter");
filters.forEach((btn) => {
  btn.addEventListener("click", () => {
    filters.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  });
});

// Handle tab active state
const tabs = document.querySelectorAll(".tab");
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
  });
});
