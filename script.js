document.addEventListener("DOMContentLoaded", () => {
    // Animación de aparición al hacer scroll para las tarjetas
    const cards = document.querySelectorAll('.card');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });

    cards.forEach(card => {
        card.style.opacity = 0;
        card.style.transform = 'translateY(40px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });

    // Efecto simple al hacer click en botones
    const buttons = document.querySelectorAll('.cta-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            alert('¡Iniciando secuencia de lanzamiento!');
        });
    });
});