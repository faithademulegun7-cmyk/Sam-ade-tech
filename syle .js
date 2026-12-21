document.addEventListener("DOMContentLoaded", () => {

    const menuButton = document.getElementById("menuButton");
    const navLinks = document.getElementById("navLinks");

    if (!menuButton || !navLinks) {
        console.error("Menu button or navigation not found!");
        return;
    }

    // Open and close menu
    menuButton.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");

        menuButton.innerHTML = isOpen ? "✕" : "☰";
        menuButton.setAttribute("aria-expanded", isOpen);
    });

    // Close menu after clicking a link
    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuButton.innerHTML = "☰";
            menuButton.setAttribute("aria-expanded", "false");
        });
    });

    // Close menu when clicking outside
    document.addEventListener("click", (event) => {
        if (
            !menuButton.contains(event.target) &&
            !navLinks.contains(event.target)
        ) {
            navLinks.classList.remove("active");
            menuButton.innerHTML = "☰";
            menuButton.setAttribute("aria-expanded", "false");
        }
    });

});