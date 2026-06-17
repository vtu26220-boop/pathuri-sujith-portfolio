// =========================
// Smooth Page Animation
// =========================

document.addEventListener("DOMContentLoaded", () => {

    const cards = document.querySelectorAll(
        ".card, .project-card, .certificate-card, .achievement-card, .section-card"
    );

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }

        });

    }, {
        threshold: 0.1
    });

    cards.forEach(card => {
        card.classList.add("hidden");
        observer.observe(card);
    });

});

// =========================
// Active Navigation
// =========================

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});

// =========================
// Contact Form Alert
// =========================

const form = document.querySelector(".contact-form");

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        alert(
            "Thank you! Your message has been submitted successfully."
        );

        form.reset();

    });

}

// =========================
// Typing Effect (Optional)
// =========================

const role = document.querySelector(".role");

if (role) {

    const text = "B.Tech CSE Student";

    let index = 0;

    role.innerHTML = "";

    function typeEffect() {

        if (index < text.length) {

            role.innerHTML += text.charAt(index);

            index++;

            setTimeout(typeEffect, 100);

        }

    }

    typeEffect();

}