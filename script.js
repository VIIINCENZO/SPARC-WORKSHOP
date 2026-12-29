
document.addEventListener("DOMContentLoaded", function () {

    // MOBILE NAVIGATION

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";

    });


    // CLOSE MOBILE MENU AFTER CLICKING A LINK

    const navigationLinks = document.querySelectorAll(".nav-links a");

    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";

        });

    });


    // FAQ ACCORDION

    const faqQuestions = document.querySelectorAll(".faq-question");

    faqQuestions.forEach(function (question) {

        question.addEventListener("click", function () {

            const currentItem = question.closest(".faq-item");
            const isCurrentlyOpen = currentItem.classList.contains("active");

            // Close all other FAQ items

            document.querySelectorAll(".faq-item").forEach(function (item) {

                item.classList.remove("active");

                item.querySelector(".faq-question")
                    .setAttribute("aria-expanded", "false");

            });

            // Toggle the selected FAQ

            if (!isCurrentlyOpen) {

                currentItem.classList.add("active");

                question.setAttribute("aria-expanded", "true");

            }

        });

    });


    // AUTOMATIC FOOTER YEAR

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // SMOOTH SCROLL FOR NAVIGATION

    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {

        anchor.addEventListener("click", function (event) {

            const targetId = anchor.getAttribute("href");

            if (targetId.length > 1) {

                const targetElement = document.querySelector(targetId);

                if (targetElement) {

                    event.preventDefault();

                    targetElement.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                }

            }

        });

    });

});
