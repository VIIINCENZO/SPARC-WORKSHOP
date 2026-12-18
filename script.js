
/* ==========================================
   SPARC INTERNATIONAL WORKSHOP
   COMPLETE WEBSITE JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // ======================================
    // COPYRIGHT YEAR
    // ======================================

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // ======================================
    // MOBILE NAVIGATION
    // ======================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");


    if (menuToggle && navLinks) {

        // OPEN AND CLOSE MENU

        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("show");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.textContent = isOpen
                ? "✕ Close"
                : "☰ Menu";

        });


        // CLOSE MENU AFTER CLICKING A LINK

        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("show");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menuToggle.textContent = "☰ Menu";

            });

        });


        // CLOSE MENU WHEN CLICKING OUTSIDE

        document.addEventListener("click", function (event) {

            const clickedInsideMenu =
                navLinks.contains(event.target);

            const clickedToggle =
                menuToggle.contains(event.target);

            if (!clickedInsideMenu && !clickedToggle) {

                navLinks.classList.remove("show");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menuToggle.textContent = "☰ Menu";

            }

        });

    }


    // ======================================
    // SMOOTH SCROLLING
    // ======================================

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

                // Update URL hash without jumping again
                history.replaceState(null, "", targetId);

            }

        });

    });


    // ======================================
    // ENQUIRY FORM BASIC VALIDATION
    // ======================================

    const enquiryForm = document.getElementById("enquiryForm");

    if (enquiryForm) {

        enquiryForm.addEventListener("submit", function (event) {

            if (!enquiryForm.checkValidity()) {

                event.preventDefault();

                enquiryForm.reportValidity();

            }

        });

    }

});
