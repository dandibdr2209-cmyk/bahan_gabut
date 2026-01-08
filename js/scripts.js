/*!
 * Start Bootstrap - Business Casual v7.0.9 (https://startbootstrap.com/theme/business-casual)
 * Copyright 2013-2023 Start Bootstrap
 * Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-business-casual/blob/master/LICENSE)
 */
// Highlights current date on contact page
window.addEventListener('DOMContentLoaded', event => {
        const listHoursArray = document.body.querySelectorAll('.list-hours li');
        listHoursArray[new Date().getDay()].classList.add(('today'));
    })
    // ===============================
    // SMART PAGE SLIDE NAVIGATION
    // ===============================

// urutan halaman
const pages = [
    "index.html",
    "about.html",
    "products.html",
    "store.html"
];

// halaman saat ini
const currentPage = window.location.pathname.split("/").pop() || "index.html";

// animasi masuk saat halaman dibuka
const direction = sessionStorage.getItem("slideDirection") || "right";
document.body.classList.add(
    direction === "right" ? "slide-in-right" : "slide-in-left"
);

// event klik navbar
document.querySelectorAll("a.nav-link").forEach(link => {
    link.addEventListener("click", function(e) {
        const targetPage = this.getAttribute("href");

        if (!targetPage || !targetPage.endsWith(".html")) return;

        e.preventDefault();

        const currentIndex = pages.indexOf(currentPage);
        const targetIndex = pages.indexOf(targetPage);

        let slideOutClass = "slide-out-right";
        let nextDirection = "right";

        if (targetIndex < currentIndex) {
            slideOutClass = "slide-out-left";
            nextDirection = "left";
        }

        sessionStorage.setItem("slideDirection", nextDirection);
        document.body.classList.add(slideOutClass);

        setTimeout(() => {
            window.location.href = targetPage;
        }, 600);
    });
});