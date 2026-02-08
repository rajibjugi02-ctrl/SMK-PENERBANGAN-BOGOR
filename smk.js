document.addEventListener("DOMContentLoaded", function () {
    
    // Fungsi untuk animasi muncul saat scroll (Intersection Observer)
    const observerOptions = {
        threshold: 0.2 // Elemen muncul saat 20% terlihat
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target); // Hanya animasi sekali
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));

    // Efek Parallax sederhana pada logo (Optional)
    const badge = document.querySelector('.rotating-badge');
    if(badge) {
        window.addEventListener('scroll', () => {
            const rotation = window.scrollY / 10;
            badge.style.transform = `rotate(${rotation}deg)`;
        });
    }
});