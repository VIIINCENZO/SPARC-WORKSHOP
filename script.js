
/* ==========================================
   SPARC INTERNATIONAL WORKSHOP
   COMPLETE WEBSITE JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", function () {


    /* ======================================
       1. AUTOMATIC COPYRIGHT YEAR
    ====================================== */

    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    /* ======================================
       2. MOBILE NAVIGATION
    ====================================== */

    const menuToggle = document.getElementById("menuToggle");

    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("show");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

            const menuSymbol = menuToggle.querySelector(".menu-symbol");

            if (menuSymbol) {
                menuSymbol.textContent = isOpen ? "✕" : "☰";
            }

        });


        // Close menu when a navigation link is selected

        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("show");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );

                const menuSymbol =
                    menuToggle.querySelector(".menu-symbol");

                if (menuSymbol) {
                    menuSymbol.textContent = "☰";
                }

            });

        });


        // Close menu when clicking outside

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

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );

                const menuSymbol =
                    menuToggle.querySelector(".menu-symbol");

                if (menuSymbol) {
                    menuSymbol.textContent = "☰";
                }

            }

        });

    }


    /* ======================================
       3. FAQ ACCORDION
       Native HTML DETAILS/SUMMARY
    ====================================== */

    const faqItems = document.querySelectorAll(
        "#faqs details.faq-item"
    );

    faqItems.forEach(function (item) {

        item.addEventListener("toggle", function () {

            // Keep only one FAQ open at a time

            if (item.open) {

                faqItems.forEach(function (otherItem) {

                    if (otherItem !== item) {
                        otherItem.open = false;
                    }

                });

            }

        });

    });


    /* ======================================
       4. SMOOTH NAVIGATION
    ====================================== */

    document.querySelectorAll('a[href^="#"]').forEach(
        function (link) {

            link.addEventListener("click", function (event) {

                const targetId = this.getAttribute("href");

                if (!targetId || targetId === "#") {
                    return;
                }

                const targetElement =
                    document.querySelector(targetId);

                if (targetElement) {

                    event.preventDefault();

                    targetElement.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                    history.replaceState(
                        null,
                        "",
                        targetId
                    );

                }

            });

        }
    );


});
