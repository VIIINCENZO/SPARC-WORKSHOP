
// ==================================
// SPARC WORKSHOP WEBSITE JAVASCRIPT
// ==================================


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("show");

    const menuOpen = navLinks.classList.contains("show");

    menuToggle.setAttribute("aria-expanded", menuOpen);

    menuToggle.textContent = menuOpen ? "✕ Close" : "☰ Menu";

});


// CLOSE MENU WHEN A NAVIGATION LINK IS CLICKED

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰ Menu";

    });

});


// CLOSE MENU WHEN CLICKING OUTSIDE

document.addEventListener("click", function(event) {

    const clickedMenu = navLinks.contains(event.target);
    const clickedButton = menuToggle.contains(event.target);

    if (!clickedMenu && !clickedButton) {

        navLinks.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰ Menu";

    }

});


// AUTOMATIC COPYRIGHT YEAR

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}

