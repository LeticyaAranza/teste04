document.addEventListener("DOMContentLoaded", function () {
    const header = document.getElementById("header");

    if (!header) return;

    window.addEventListener("scroll", function () {
        header.classList.toggle("hide", window.scrollY > 100);
    });
});