// ✅ Wait until the page content don load finish before running anything
document.addEventListener("DOMContentLoaded", () => {
    console.log("✅ script.js connected and running!");

    // ===== Sticky Header on Scroll =====
    const header = document.querySelector("header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("sticky");
        } else {
            header.classList.remove("sticky");
        }
    });

    // ===== Smooth Scroll for Nav Links =====
    const navLinks = document.querySelectorAll('nav ul li a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();
            const targetId = this.getAttribute("href");
            if (targetId && targetId !== "#") {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - header.offsetHeight,
                        behavior: "smooth"
                    });
                }
            }
        });
    });

    // ===== Mobile Menu Toggle (Optional if you add hamburger) =====
    const menuToggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector("nav");

    if (menuToggle && nav) {
        menuToggle.addEventListener("click", () => {
            nav.classList.toggle("active");
            menuToggle.classList.toggle("open");
        });
    }

    // ===== Footer Year Auto Update (Optional) =====
    const yearSpan = document.querySelector(".current-year");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});
