document.addEventListener("DOMContentLoaded", () => {
    // Navbar sticky con efecto scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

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

    // Validación de email en tiempo real
    const emailInput = document.querySelector('.contact-box input[type="email"]');
    if (emailInput) {
        emailInput.addEventListener('input', (e) => {
            const email = e.target.value;
            const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
            
            if (email.length === 0) {
                e.target.classList.remove('valid', 'invalid');
            } else if (isValid) {
                e.target.classList.add('valid');
                e.target.classList.remove('invalid');
            } else {
                e.target.classList.add('invalid');
                e.target.classList.remove('valid');
            }
        });
    }

    // Efecto mejorado en botones CTA
    const buttons = document.querySelectorAll('.cta-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const email = document.querySelector('.contact-box input[type="email"]');
            
            // Si es el botón de suscripción
            if (btn.textContent.includes('Suscribirse') && email) {
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
                    email.classList.add('invalid');
                    email.focus();
                    return;
                }
                showNotification('✓ ¡Te has suscrito correctamente! Recibirás noticias pronto.', 'success');
                email.value = '';
                email.classList.remove('valid');
            } else {
                showNotification('🚀 ¡Iniciando secuencia de lanzamiento!', 'launch');
            }
        });
    });

    // Generar estrellas en el hero
    function createStars() {
        const hero = document.querySelector('.hero');
        const starCount = 30;
        
        for (let i = 0; i < starCount; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            star.style.left = Math.random() * 100 + '%';
            star.style.top = Math.random() * 100 + '%';
            star.style.animationDelay = Math.random() * 3 + 's';
            hero.appendChild(star);
        }
    }
    
    createStars();

    // Función para notificaciones elegantes
    function showNotification(message, type) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 30px;
            right: 30px;
            background: ${type === 'success' ? '#45a29e' : '#66fcf1'};
            color: #0b0c10;
            padding: 1.2rem 2rem;
            border-radius: 30px;
            font-weight: 600;
            font-size: 1rem;
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
            animation: slideIn 0.4s ease-out, slideOut 0.4s ease-out 2.6s forwards;
            z-index: 9999;
        `;
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
});

// Agregar animación de slideIn y slideOut al CSS dinámicamente si no existen
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(style);