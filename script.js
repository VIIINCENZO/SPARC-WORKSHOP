
// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("show");

    const isOpen = navLinks.classList.contains("show");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});


// PROGRAMME DAY TABS

const tabButtons = document.querySelectorAll(".tab-button");
const scheduleDays = document.querySelectorAll(".schedule-day");

tabButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Remove active class from all buttons

        tabButtons.forEach(function(tab) {
            tab.classList.remove("active");
        });

        // Hide all schedule days

        scheduleDays.forEach(function(day) {
            day.classList.remove("active");
        });

        // Activate selected button

        button.classList.add("active");

        // Display selected schedule

        const selectedDay = button.getAttribute("data-day");

        document.getElementById(selectedDay).classList.add("active");

    });

});


// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();
