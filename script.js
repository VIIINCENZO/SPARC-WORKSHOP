
// MOBILE MENU

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("show");

    const isOpen = navLinks.classList.contains("show");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕ Close" : "☰ Menu";

});


// CLOSE MENU AFTER NAVIGATION

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰ Menu";

    });

});


// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// CLOSE MENU WHEN CLICKING OUTSIDE

document.addEventListener("click", function(event) {

    const clickedInsideMenu = navLinks.contains(event.target);
    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {

        navLinks.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰ Menu";

    }

});

/* ==========================================
   SPARC - INSTITUTIONAL HEADER
========================================== */

.header {
    background: #ffffff;
    padding: 12px 0;
    border-bottom: 1px solid #e5eaf0;
}

.header-inner {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
    min-height: 75px;
}

.brand {
    display: flex;
    align-items: center;
    gap: 12px;
}

.nfsu-logo {
    width: 52px;
    height: 52px;
    object-fit: contain;
    flex-shrink: 0;
}

.brand-text h2 {
    font-size: 19px;
    margin: 0 0 4px;
    line-height: 1.3;
}

.brand-text p {
    font-size: 12px;
    margin: 0 0 3px;
}

.brand-text small {
    font-size: 11px;
}

.sparc-logo {
    display: flex;
    align-items: center;
    justify-content: center;
}

.sparc-image {
    width: 85px;
    height: 55px;
    object-fit: contain;
}

/* ==========================================
   ABOUT SECTION
========================================== */

.about-grid {
    align-items: start;
    gap: 35px;
}

.about-text {
    line-height: 1.8;
}

.about-text p {
    margin-bottom: 18px;
    text-align: justify;
}

.about-subheading {
    margin-top: 25px;
}

.workshop-highlights {
    padding-left: 22px;
    line-height: 2;
}

.workshop-highlights li {
    padding-left: 5px;
    margin-bottom: 5px;
}

.about-box {
    border-radius: 10px;
    padding: 25px;
}

.detail-row {
    padding: 13px 0;
    border-bottom: 1px solid #e8edf2;
    display: flex;
    flex-direction: column;
    gap: 5px;
}

.detail-row:last-child {
    border-bottom: none;
}

.detail-row span {
    font-size: 12px;
    color: #64748b;
}

.detail-row strong {
    font-size: 14px;
    line-height: 1.5;
}

/* ==========================================
   RESPONSIVE HEADER
========================================== */

@media (max-width: 768px) {

    .header-inner {
        gap: 10px;
        min-height: 65px;
    }

    .nfsu-logo {
        width: 42px;
        height: 42px;
    }

    .sparc-image {
        width: 65px;
        height: 45px;
    }

    .brand {
        gap: 8px;
    }

    .brand-text h2 {
        font-size: 14px;
    }

    .brand-text p {
        font-size: 10px;
    }

    .brand-text small {
        font-size: 9px;
    }

    .about-grid {
        grid-template-columns: 1fr;
    }

    .about-text p {
        text-align: left;
    }

}

@media (max-width: 380px) {

    .nfsu-logo {
        width: 35px;
        height: 35px;
    }

    .sparc-image {
        width: 55px;
        height: 40px;
    }

    .brand-text h2 {
        font-size: 12px;
    }

}

// SPARC WORKSHOP WEBSITE JAVASCRIPT

document.addEventListener("DOMContentLoaded", function () {

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const year = document.getElementById("year");

  // Automatically update copyright year
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Mobile navigation toggle
  if (menuToggle && navLinks) {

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

    // Close menu after clicking a navigation link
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

        menuToggle.textContent = "☰ Menu";

      }

    });

  }

})

/* =========================================
   SPARC WORKSHOP WEBSITE JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const year = document.getElementById("year");

  // AUTOMATIC COPYRIGHT YEAR
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // MOBILE NAVIGATION
  if (menuToggle && navLinks) {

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

    // CLOSE MENU AFTER NAVIGATION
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

});

