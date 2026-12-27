// ===== زر القائمة على الموبايل =====
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("show");
});

// ===== التحقق من الفورم =====
const form = document.getElementById("contact-form");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const msg = document.getElementById("form-msg");

        if (name.length < 3) {
            msg.textContent = "الاسم لازم يكون 3 حروف أو أكثر";
            msg.style.color = "red";
            return;
        }

        msg.textContent = "شكراً " + name + "، وصلتنا رسالتك ☕";
        msg.style.color = "green";
        form.reset();
    });
}
