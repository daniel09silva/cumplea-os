const musicaFondo = document.getElementById('musica-fondo');

function intentarReproducirMusica() {
  musicaFondo.play().catch(() => {
    const reproducirAlInteractuar = () => {
      musicaFondo.play();
      document.removeEventListener('click', reproducirAlInteractuar);
      document.removeEventListener('touchstart', reproducirAlInteractuar);
    };
    document.addEventListener('click', reproducirAlInteractuar);
    document.addEventListener('touchstart', reproducirAlInteractuar);
  });
}

intentarReproducirMusica();

const colores = ['#d6336c', '#f08a5d', '#ffd166', '#06d6a0', '#bbd2f7', '#f6e3ce'];
const contenedorConfeti = document.getElementById('confeti');
const totalPiezas = 60;

for (let i = 0; i < totalPiezas; i++) {
  const pieza = document.createElement('div');
  pieza.className = 'pieza-confeti';
  pieza.style.left = Math.random() * 100 + 'vw';
  pieza.style.backgroundColor = colores[Math.floor(Math.random() * colores.length)];
  pieza.style.animationDuration = 4 + Math.random() * 5 + 's';
  pieza.style.animationDelay = Math.random() * 8 + 's';
  pieza.style.transform = `rotate(${Math.random() * 360}deg)`;
  pieza.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
  contenedorConfeti.appendChild(pieza);
}
