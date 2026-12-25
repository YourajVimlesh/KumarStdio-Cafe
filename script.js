
/* =========================================
   KUMAR TECH HUB - MAIN JAVASCRIPT
   WhatsApp + Search + Filters + Booking
   Navigation + Tracking + Back to Top
========================================= */


// WHATSAPP CONFIGURATION
const WHATSAPP_NUMBER = "919060836330";
const BUSINESS_NAME = "Kumar Tech Hub";

// Generate WhatsApp chat link
function whatsappURL(message) {
    const encodedMessage = encodeURIComponent(message);

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
}

// Open WhatsApp chat in the current tab
function openWhatsApp(message) {
    const url = whatsappURL(message);
    window.location.href = url;
}

// Set WhatsApp buttons
function setupWhatsApp() {
    const defaultMessage =
        `Hello ${BUSINESS_NAME}, I want information about your services.`;

    const whatsappLink = whatsappURL(defaultMessage);

    const contactButton = document.getElementById("contactWhatsApp");
    const floatingButton = document.getElementById("floatingWhatsApp");

    [contactButton, floatingButton].forEach(button => {
        if (button) {
            button.href = whatsappLink;
            button.target = "_blank";
            button.rel = "noopener noreferrer";
        }
    });
}


// Mobile navigation
function setupNavigation() {
    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    if (!menuToggle || !mainNav) return;

    menuToggle.addEventListener("click", () => {
        const opened = mainNav.classList.toggle("open");

        menuToggle.textContent = opened ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", opened);
    });

    mainNav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            mainNav.classList.remove("open");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

// Service search and category filters
function setupServiceFilters() {
    const search = document.getElementById("serviceSearch");
    const grid = document.getElementById("serviceGrid");
    const filters = document.getElementById("serviceFilters");
    const emptyMessage = document.getElementById("emptyServices");

    if (!grid) return;

    let activeCategory = "all";

    function filterServices() {
        const query = search ? search.value.toLowerCase().trim() : "";
        let visible = 0;

        grid.querySelectorAll(".service-card").forEach(card => {
            const category = card.dataset.category || "";
            const name = (
                (card.dataset.name || "") + " " + card.textContent
            ).toLowerCase();

            const categoryMatch =
                activeCategory === "all" || category === activeCategory;

            const searchMatch = name.includes(query);

            card.hidden = !(categoryMatch && searchMatch);

            if (!card.hidden) visible++;
        });

        if (emptyMessage) {
            emptyMessage.hidden = visible !== 0;
        }
    }

    if (search) {
        search.addEventListener("input", filterServices);
    }

    if (filters) {
        filters.addEventListener("click", event => {
            const button = event.target.closest("[data-filter]");
            if (!button) return;

            activeCategory = button.dataset.filter;

            filters.querySelectorAll(".filter").forEach(item => {
                item.classList.toggle("active", item === button);
            });

            filterServices();
        });
    }

    filterServices();
}

// Automatically select service when clicking Enquire Now
function setupServiceSelection() {
    const serviceSelect = document.getElementById("bookingService");

    if (!serviceSelect) return;

    document.addEventListener("click", event => {
        const link = event.target.closest("[data-service]");
        if (!link) return;

        const serviceName = link.dataset.service;
        if (!serviceName) return;

        let option = [...serviceSelect.options].find(item =>
            item.value.toLowerCase() === serviceName.toLowerCase() ||
            item.textContent.trim().toLowerCase() === serviceName.toLowerCase()
        );

        if (!option) {
            option = document.createElement("option");
            option.value = serviceName;
            option.textContent = serviceName;
            serviceSelect.add(option);
        }

        serviceSelect.value = option.value;
    });
}

// WhatsApp booking form
function setupBookingForm() {
    const form = document.getElementById("bookingForm");
    const feedback = document.getElementById("bookingFeedback");
    const dateInput = document.getElementById("eventDate");

    if (dateInput) {
        const today = new Date();
        const localDate = [
            today.getFullYear(),
            String(today.getMonth() + 1).padStart(2, "0"),
            String(today.getDate()).padStart(2, "0")
        ].join("-");

        dateInput.min = localDate;
    }

    if (!form) return;

    form.addEventListener("submit", event => {
        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const data = new FormData(form);

        const name = (data.get("name") || "").trim();
        const phone = (data.get("phone") || "").replace(/\D/g, "");
        const email = (data.get("email") || "").trim();
        const service = (data.get("service") || "").trim();

        if (!/^[0-9]{10}$/.test(phone)) {
            if (feedback) {
                feedback.textContent = "Please enter a valid 10-digit mobile number.";
            }
            return;
        }

        const message = `
Hello ${BUSINESS_NAME},

I want to enquire about your services.

CUSTOMER DETAILS
-------------------------
Name: ${name}
Mobile: ${phone}
Email: ${email || "Not provided"}

SERVICE DETAILS
-------------------------
Service: ${service}
Event Date: ${data.get("eventDate") || "Not provided"}
Location: ${data.get("location") || "Not provided"}
Start Time: ${data.get("eventTime") || "Not provided"}
Duration: ${data.get("duration") || "Not provided"}

Equipment / Additional Services:
${data.get("equipment") || "Not provided"}

Additional Details:
${data.get("details") || "Not provided"}

This is an enquiry, not a confirmed booking.

Thank you.
        `.trim();

        if (feedback) {
            feedback.textContent =
                "WhatsApp is opening. Please press SEND in WhatsApp to submit your enquiry.";
        }

        openWhatsApp(message);
    });
}

// Demo enquiry tracking
function setupTracking() {
    const input = document.getElementById("trackingId");
    const button = document.getElementById("trackButton");
    const result = document.getElementById("trackResult");

    if (!input || !button || !result) return;

    const demoData = {
        "KTH-1001": ["Received (Demo)", "Sample enquiry received."],
        "KTH-1002": ["Under Discussion (Demo)", "Sample request under discussion."],
        "KTH-1003": ["Completed (Demo)", "Sample request completed."],
        "KTH-1004": ["Received (Demo)", "Sample enquiry received."]
    };

    function checkTracking() {
        const id = input.value.trim().toUpperCase();

        result.replaceChildren();

        if (!id) {
            result.textContent = "Please enter your reference ID.";
            return;
        }

        if (!demoData[id]) {
            result.textContent =
                "Reference not found. This tracking system currently uses demo data.";
            return;
        }

        const status = document.createElement("span");
        status.className = "status-pill";
        status.textContent = demoData[id][0];

        const detail = document.createElement("div");
        detail.className = "status-line";
        detail.textContent = demoData[id][1];

        result.append(status, detail);
    }

    button.addEventListener("click", checkTracking);

    input.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            event.preventDefault();
            checkTracking();
        }
    });
}

// Back to top
function setupBackToTop() {
    const button = document.getElementById("backTop");

    if (!button) return;

    window.addEventListener("scroll", () => {
        button.classList.toggle("show", window.scrollY > 450);
    });

    button.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// Automatic footer year
function setupYear() {
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }
}

// Start all website functions
document.addEventListener("DOMContentLoaded", () => {
    setupWhatsApp();
    setupNavigation();
    setupServiceFilters();
    setupServiceSelection();
    setupBookingForm();
    setupTracking();
    setupBackToTop();
    setupYear();

    console.log("Kumar Tech Hub website JavaScript loaded successfully.");
});
