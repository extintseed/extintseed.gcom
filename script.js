// Seleccionar el logo y el botón de inicio
const logo = document.querySelector('.logo');
const inicioBtn = document.querySelector('a[href="#inicio"]');

// Función para desplazar la página al inicio, considerando la altura del header
function scrollToTop() {
    const header = document.querySelector('.top-bar'); // Selecciona el header
    const headerHeight = header.offsetHeight; // Obtiene la altura del header

    window.scrollTo({
        top: headerHeight, // Desplaza hasta la posición del header
        behavior: 'smooth' // Desplazamiento suave
    });
}

// Agregar eventos de clic al logo y al botón "Inicio"
if (logo) {
    logo.addEventListener('click', (e) => {
        e.preventDefault(); // Evitar el comportamiento por defecto del enlace
        scrollToTop();
    });
}

if (inicioBtn) {
    inicioBtn.addEventListener('click', (e) => {
        e.preventDefault(); // Evitar el comportamiento por defecto del enlace
        scrollToTop();
    });
}




















const carruselItems = document.querySelectorAll('.carrusel-item');
const prevBtn = document.querySelector('.carrusel-btn-prev');
const nextBtn = document.querySelector('.carrusel-btn-next');
let currentIndex = 0;
let intervalo = setInterval(nextSlide, 10000); // Intervalo de 10 segundos

// Función para mostrar la imagen actual
function showCurrentImage() {
    carruselItems.forEach((item, index) => {
        if (index === currentIndex) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// Función para avanzar al siguiente slide
function nextSlide() {
    currentIndex = (currentIndex + 1) % carruselItems.length;
    showCurrentImage();
}

// Función para retroceder al slide anterior
function prevSlide() {
    currentIndex = (currentIndex - 1 + carruselItems.length) % carruselItems.length;
    showCurrentImage();
}

// Reiniciar el intervalo después de la interacción
function resetInterval() {
    clearInterval(intervalo);
    intervalo = setInterval(nextSlide, 10000);
}

// Eventos para los botones
if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetInterval();
    });
    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetInterval();
    });
}

// Mostrar la primera imagen al cargar la página
showCurrentImage();




// Script para el acordeón
document.querySelectorAll('.acordeon-titulo').forEach(button => {
    button.addEventListener('click', () => {
        const acordeonItem = button.parentElement;
        const icono = button.querySelector('.icono');

        // Alternar la clase "abierto"
        acordeonItem.classList.toggle('abierto');

        // Cambiar el ícono
        if (acordeonItem.classList.contains('abierto')) {
            icono.textContent = "-";
        } else {
            icono.textContent = "+";
        }
    });
});