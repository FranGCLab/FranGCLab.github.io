// Muestra el año actual en el pie de página
document.getElementById('anio').textContent = new Date().getFullYear();

// Agrega sombra al menú cuando se baja por la página
const cabecera = document.getElementById('cabecera');
window.addEventListener('scroll', () => {
  cabecera.classList.toggle('sombra', window.scrollY > 10);
});

// La maqueta se inclina siguiendo el mouse o el dedo
const escena = document.getElementById('escena');
if (escena) {
  const capa = escena.querySelector('.inclinar');
  escena.addEventListener('pointermove', (e) => {
    const r = escena.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    capa.style.transform = `rotateY(${x * 40}deg) rotateX(${-y * 25}deg)`;
  });
  escena.addEventListener('pointerleave', () => { capa.style.transform = ''; });
}
