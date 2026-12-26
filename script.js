
document.addEventListener("DOMContentLoaded", function () {

    const navLinks = document.querySelector(".nav-links");
    const menuButton = document.querySelector(".menu-toggle");

    // قائمة الهاتف
    if (menuButton && navLinks) {
        menuButton.addEventListener("click", function () {
            menuButton.setAttribute("aria-expanded", navLinks.classList.toggle("open"));
        });

        navLinks.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navLinks.classList.remove("open");
            });
        });
    }

    // إغلاق القائمة بزر Escape
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && navLinks) {
            navLinks.classList.remove("open");
        }
    });

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // التبديل بين الكود غير الآمن والمحمي
    const code = document.querySelector(".code");
    const switches = document.querySelectorAll(".switch button");
    switches.forEach(function (button) {
        button.addEventListener("click", function () {
            code.dataset.state = button.dataset.v;
            switches.forEach(function (b) { b.setAttribute("aria-pressed", b === button); });
        });
    });

    // حفظ نسخة PDF من الملف
    const printButton = document.querySelector(".print-btn");
    if (printButton) printButton.addEventListener("click", function () { window.print(); });
    window.addEventListener("beforeprint", function () {
        document.querySelectorAll("img[loading]").forEach(function (img) { img.loading = "eager"; });
    });

    // زر العودة إلى الأعلى
    const topButton = document.querySelector(".back-to-top");

    if (topButton) {

        window.addEventListener("scroll", function () {
            topButton.classList.toggle("visible", window.scrollY > 400);
        });

        topButton.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: reduceMotion ? "auto" : "smooth"
            });
        });
    }

    // السنة الحالية تلقائياً
    const year = document.querySelector("#year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // عرض الشهادات
    const modal = document.querySelector(".cert-modal");
    if (modal && modal.showModal) {
        const modalImage = modal.querySelector("img");
        document.querySelectorAll("[data-cert]").forEach(function (link) {
            link.addEventListener("click", function (event) {
                event.preventDefault();
                modalImage.src = link.getAttribute("href");
                modalImage.alt = link.closest(".cert-card").querySelector("h3").textContent;
                modal.showModal();
            });
        });
        modal.addEventListener("click", function (event) {
            if (event.target !== modalImage) modal.close();
        });
    }

});
