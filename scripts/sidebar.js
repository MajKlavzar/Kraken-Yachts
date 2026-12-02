const menuButton = document.querySelector(".menu-toggle");
const menu = document.getElementById("site-menu");
const nav = menuButton.closest("nav");

function setMenuOpen(isOpen) {
    menu.classList.toggle("hidden", !isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
}

menuButton.addEventListener("click", function () {
    setMenuOpen(menu.classList.contains("hidden"));
});

menu.addEventListener("click", function (event) {
    if (event.target instanceof Element && event.target.closest("a")) {
        setMenuOpen(false);
    }
});

document.addEventListener("click", function (event) {
    if (!nav.contains(event.target)) {
        setMenuOpen(false);
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !menu.classList.contains("hidden")) {
        setMenuOpen(false);
        menuButton.focus();
    }
});