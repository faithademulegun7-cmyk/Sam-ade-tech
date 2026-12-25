
document.addEventListener("DOMContentLoaded", function () {

  // MOBILE NAVIGATION

  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");

  if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", function () {

      navLinks.classList.toggle("active");

      const isOpen = navLinks.classList.contains("active");

      menuBtn.innerHTML = isOpen ? "✕" : "☰";

      menuBtn.setAttribute("aria-expanded", isOpen);

      menuBtn.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );

    });

    // CLOSE MENU AFTER CLICKING A LINK

    navLinks.querySelectorAll("a").forEach(function (link) {

      link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuBtn.innerHTML = "☰";

        menuBtn.setAttribute("aria-expanded", "false");

        menuBtn.setAttribute("aria-label", "Open navigation");

      });

    });

  }


  // SCROLL REVEAL ANIMATION

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(function (entries) {

      entries.forEach(function (entry) {

        if (entry.isIntersecting) {

          entry.target.classList.add("show");

          observer.unobserve(entry.target);

        }

      });

    }, {
      threshold: 0.12
    });

    revealElements.forEach(function (element) {
      observer.observe(element);
    });

  } else {

    revealElements.forEach(function (element) {
      element.classList.add("show");
    });

  }


  // AUTOMATIC COPYRIGHT YEAR

  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

});
