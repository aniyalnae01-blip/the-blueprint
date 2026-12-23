
// ===================================
// THE BLUEPRINT
// Dashboard Functionality
// ===================================

// Display today's date
function displayDate() {
    const dateElement = document.getElementById("current-date");

    if (dateElement) {
        const today = new Date();

        dateElement.textContent = today.toLocaleDateString(
            "en-US",
            {
                weekday: "long",
                month: "long",
                day: "numeric",
                year: "numeric"
            }
        );
    }
}

// Save daily focus checklist
function setupFocusTracker() {
    const checkboxes = document.querySelectorAll(
        '.focus-list input[type="checkbox"]'
    );

    checkboxes.forEach((checkbox, index) => {
        const saved = localStorage.getItem(
            `blueprint-focus-${index}`
        );

        checkbox.checked = saved === "true";

        checkbox.addEventListener("change", () => {
            localStorage.setItem(
                `blueprint-focus-${index}`,
                checkbox.checked
            );
        });
    });
}

// Start dashboard
document.addEventListener("DOMContentLoaded", () => {
    displayDate();
    setupFocusTracker();
});
