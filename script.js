// Muestra el año actual en el pie de página
document.getElementById('anio').textContent = new Date().getFullYear();

// Agrega sombra al menú cuando se baja por la página
const cabecera = document.getElementById('cabecera');
window.addEventListener('scroll', () => {
  cabecera.classList.toggle('sombra', window.scrollY > 10);
});
