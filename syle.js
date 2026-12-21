document.addEventListener("DOMContentLoaded", function () {

const menuButton = document.querySelector("#menuButton, .menu-btn");
const navLinks = document.querySelector("#navLinks, .links");

if (!menuButton || !navLinks) {
    console.error("Navigation menu elements not found!");
    return;
}

// Open and close mobile menu
menuButton.addEventListener("click", function (event) {
    event.stopPropagation();

    const isOpen = navLinks.classList.toggle("active");

    menuButton.textContent = isOpen ? "✕" : "☰";
    menuButton.setAttribute("aria-expanded", isOpen);
});

// Close menu after clicking a navigation link
navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuButton.textContent = "☰";
        menuButton.setAttribute("aria-expanded", "false");
    });
});

// Close menu when clicking outside
document.addEventListener("click", function (event) {
    if (
        !menuButton.contains(event.target) &&
        !navLinks.contains(event.target)
    ) {
        navLinks.classList.remove("active");
        menuButton.textContent = "☰";
        menuButton.setAttribute("aria-expanded", "false");
    }
});

});