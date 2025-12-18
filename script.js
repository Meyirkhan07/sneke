document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('mouseover', () => {
        button.style.background = 'darkred';
    });

    button.addEventListener('mouseout', () => {
        button.style.background = 'red';
    });
});
document.addEventListener("DOMContentLoaded", function () {
    const cards = document.querySelectorAll(".advantage-card");

    const observer = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target); // Чтобы анимация срабатывала только один раз
                }
            });
        },
        { threshold: 0.2 }
    );

    cards.forEach((card) => observer.observe(card));
});
document.addEventListener("DOMContentLoaded", function () {
    const saleCards = document.querySelectorAll(".sale-card");

    const observer = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.2 }
    );

    saleCards.forEach((card) => observer.observe(card));
});
document.addEventListener("DOMContentLoaded", function () {
    const cards = document.querySelectorAll(".advantage-card");

    const observer = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.2 }
    );

    cards.forEach((card) => observer.observe(card));
});