
/* ==========================================
   SPARC INTERNATIONAL WORKSHOP
   COMPLETE WEBSITE JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", function () {


    // ======================================
    // 1. AUTOMATIC COPYRIGHT YEAR
    // ======================================

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // ======================================
    // 2. MOBILE NAVIGATION
    // ======================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        function closeMenu() {

            navLinks.classList.remove("show");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            menuToggle.textContent = "☰ Menu";

        }


        function openOrCloseMenu() {

            const isOpen = navLinks.classList.toggle("show");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.textContent = isOpen
                ? "✕ Close"
                : "☰ Menu";

        }


        // Toggle navigation menu

        menuToggle.addEventListener(
            "click",
            openOrCloseMenu
        );


        // Close after selecting a navigation link

        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", closeMenu);

        });


        // Close when clicking outside

        document.addEventListener("click", function (event) {

            const clickedInsideMenu =
                navLinks.contains(event.target);

            const clickedToggle =
                menuToggle.contains(event.target);

            if (!clickedInsideMenu && !clickedToggle) {
                closeMenu();
            }

        });


        // Close menu when Escape is pressed

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {
                closeMenu();
            }

        });


        // Close menu when window is resized to desktop

        window.addEventListener("resize", function () {

            if (window.innerWidth > 768) {
                closeMenu();
            }

        });

    }


    // ======================================
    // 3. ENQUIRY FORM VALIDATION
    // ======================================

    const enquiryForm = document.getElementById("enquiryForm");

    if (enquiryForm) {

        enquiryForm.addEventListener("submit", function (event) {

            if (!enquiryForm.checkValidity()) {

                event.preventDefault();

                enquiryForm.reportValidity();

                return;

            }

            const submitButton =
                enquiryForm.querySelector('button[type="submit"]');

            if (submitButton) {

                submitButton.disabled = true;

                submitButton.innerHTML = "Submitting...";

            }

            // The browser submits the form to Formspree.
            // Do not prevent the normal form submission.

        });

    }


    // ======================================
    // 4. IMAGE ERROR HANDLING
    // ======================================

    document.querySelectorAll("img").forEach(function (img) {

        img.addEventListener("error", function () {

            console.warn(
                "Image could not be loaded:",
                img.getAttribute("src")
            );

        });

    });


});
