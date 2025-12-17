const canvas = document.getElementById('canvas');

const context = canvas.getContext('2d');

const stars = [];

const STAR_COUNT = 10;

const CIRCLE_RADIUS = 250;

const STAR_RADIUS = 40;

window.addEventListener('resize', updateCanvasSize);

updateCanvasSize();

requestAnimationFrame(animate);

for (let i = 0; i < STAR_COUNT; i++) {
  stars.push({
    angle: (Math.PI * 2 / STAR_COUNT) * i,
    speed: 0.3,
    color: {
      r: Math.floor(Math.random() * 256),
      g: Math.floor(Math.random() * 256),
      b: Math.floor(Math.random() * 256),
    }
  });
}

setInterval(() => {
  for (const star of stars) {
    star.color.r = Math.floor(Math.random() * 256);
    star.color.g = Math.floor(Math.random() * 256);
    star.color.b = Math.floor(Math.random() * 256);
  }
}, 500);

function updateCanvasSize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  context.lineWidth = 3;
}

function animate(t) {
  t *= 0.001;
  context.clearRect(0, 0, canvas.width, canvas.height);
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  for (const star of stars) {
    star.angle += star.speed * 0.01;
    const x = cx + Math.cos(star.angle) * CIRCLE_RADIUS;
    const y = cy + Math.sin(star.angle) * CIRCLE_RADIUS;
    drawStar(x, y, STAR_RADIUS, star.color);
  }
  requestAnimationFrame(animate);
}

function drawStar(x, y, radius, color) {
  const points = 5;
  const outerRadius = radius;
  const innerRadius = radius * 0.5;
  context.fillStyle = `rgba(${color.r}, ${color.g}, ${color.b}, 0.5)`;
  context.strokeStyle = `rgba(${color.r}, ${color.g}, ${color.b}, 1)`;
  context.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const angle = (Math.PI / points) * i;
    const r = i % 2 === 0 ? outerRadius : innerRadius;
    const px = x + Math.cos(angle) * r;
    const py = y + Math.sin(angle) * r;
    if (i === 0) context.moveTo(px, py);
    else context.lineTo(px, py);
  }
  context.closePath();
  context.fill();
  context.stroke();
}