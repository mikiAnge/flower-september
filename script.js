const flowerContainer = document.querySelector('.flower-container');
const romanticText = document.querySelector('.romantic-text');
const typewriter = document.getElementById('typewriter-text');
const flowers = document.querySelectorAll('.flower');

const message = '“No es solo una flor… es todo lo que no sé decirte, pero que florece cuando estás cerca. Es mi silencio convertido en color, mi torpeza envuelta en ternura. Te la doy porque en ella cabe lo que siento, aunque no sepa nombrarlo.”'

function createFlower(index) {
  const flower = document.createElement('div');
  flower.classList.add('flower');
  flower.style.animationDelay = `${index * 0.5}s`;
  flowerContainer.appendChild(flower);
}

const totalFlowers = 10;
for (let i = 0; i < totalFlowers; i++) {
  createFlower(i);
}

flowers.forEach((flower, index) => {
  setTimeout(() => {
    flower.classList.add('swaying');
  }, 2000 + index * 300); // espera a que termine la animación de entrada
});


function createShootingStar() {
  const star = document.createElement('div');
  star.classList.add('star');

  // Posición inicial aleatoria
  star.style.top = `${Math.random() * window.innerHeight}px`;
  star.style.left = `${Math.random() * window.innerWidth}px`;

  // Color aleatorio
  const colors = ['#ffffff', '#ffd700', '#add8e6', '#ffb6c1']; // blanco, dorado, celeste, rosado
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  star.style.setProperty('--color', randomColor);

  document.querySelector('.shooting-stars').appendChild(star);

  // Eliminar después de la animación
  setTimeout(() => {
    star.remove();
  }, 2000);
}

// Generar varias estrellas cada pocos segundos
setInterval(() => {
  const count = Math.floor(Math.random() * 5) + 4; // entre 2 y 4 estrellas
  for (let i = 0; i < count; i++) {
    setTimeout(createShootingStar, i * 300); // escalonadas
  }
}, 2500); // cada 2.5 segundos

function typeWriterEffect (text, element, delay = 50) {
    let i = 0
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i)
            i++
            setTimeout(type, delay)
        }
    }
    type()
}
setTimeout(() => {
  romanticText.classList.add('visible');
  typeWriterEffect(message, typewriter, 50)
}, 2500); // Ajusta según el ritmo de aparición de las flores