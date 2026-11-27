/* =========================================================
   1. MENÚ HAMBURGUESA (Móvil)
   ========================================================= */
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

// Abrir/cerrar menú al hacer clic en el botón
menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Cerrar el menú al hacer clic en un enlace (útil en móviles)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});


/* =========================================================
   2. SCROLL SUAVE (Smooth Scroll)
   ========================================================= */
// Selecciona todos los enlaces que empiecen con "#" (ej: href="#inicio")
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault(); // Evita el salto brusco por defecto
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});


/* =========================================================
   3. ANIMACIÓN AL HACER SCROLL (Fade In)
   ========================================================= */
// Configuramos el observador que detecta cuándo un elemento entra en pantalla
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Cuando el elemento es visible, lo mostramos
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            
            // Dejamos de observarlo para que la animación solo ocurra una vez
            observer.unobserve(entry.target);
        }
    });
}, { 
    threshold: 0.15 // Se activa cuando el 15% del elemento es visible
});

// Seleccionamos qué elementos queremos animar (proyectos, servicios y sobre mí)
const elementosAAnimar = document.querySelectorAll('.proyecto, .servicio, .about');

elementosAAnimar.forEach(elemento => {
    // Estado inicial: invisibles y un poco más abajo
    elemento.style.opacity = '0';
    elemento.style.transform = 'translateY(40px)';
    elemento.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    
    // Le decimos al observador que vigile este elemento
    observer.observe(elemento);
});