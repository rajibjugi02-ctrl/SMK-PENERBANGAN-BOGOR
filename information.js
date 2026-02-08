document.addEventListener("DOMContentLoaded", function () {
    const cards = document.querySelectorAll('.info-card');

    // Animasi muncul berurutan
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.5s ease-out';

        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 200 * (index + 1));
    });
});