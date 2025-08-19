// ----- Animación al hacer scroll -----
const secciones = document.querySelectorAll('section');

const mostrarSeccion = () => {
    const triggerBottom = window.innerHeight * 0.8; // punto de activación

    secciones.forEach(sec => {
        const boxTop = sec.getBoundingClientRect().top;

        if (boxTop < triggerBottom) {
            sec.classList.add('visible');
        } else {
            sec.classList.remove('visible');
        }
    });
};

window.addEventListener('scroll', mostrarSeccion);
mostrarSeccion();

// ----- Resaltar enlace activo -----
const menuLinks = document.querySelectorAll('nav a');

const marcarEnlaceActivo = () => {
    let index = secciones.length;

    while (--index && window.scrollY + 100 < secciones[index].offsetTop) {}

    menuLinks.forEach(link => link.classList.remove('activo'));
    menuLinks[index].classList.add('activo');
};

window.addEventListener('scroll', marcarEnlaceActivo);
marcarEnlaceActivo();

// ----- Scroll suave al hacer clic en el botón de la portada -----
document.querySelectorAll('a[href^="#"]').forEach(enlace => {
    enlace.addEventListener('click', function(e) {
        e.preventDefault();

        const destino = document.querySelector(this.getAttribute('href'));
        destino.scrollIntoView({
            behavior: 'smooth'
        });
    });
});
