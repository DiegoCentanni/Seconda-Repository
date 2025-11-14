function setup() {
  const canvas = document.getElementById("myCanvas");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#F49A27"; // arancione
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  return ctx;
}
function figura1() {
  const ctx = setup();
  ctx.fillStyle = "#FFD15C"; // giallo
  ctx.fillRect(20, 20, 10, 10);
  ctx.fillRect(40, 20, 10, 10);
  ctx.fillRect(60, 20, 10, 10);
}
function figura2() {
  const ctx = setup();
  ctx.fillStyle = "#FFD15C";
  ctx.fillRect(20, 120, 10, 10);
  ctx.fillRect(40, 130, 10, 10);
  ctx.fillRect(60, 120, 10, 10);
  ctx.fillRect(80, 130, 10, 10);
}
function figura3() {
  const ctx = setup();
  ctx.fillStyle = "#FFD15C";
  for (let i = 0; i < 4; i++) {
    let x = 20 + i * 20;
    let y = 100 + (i % 2) * 20;
    ctx.fillRect(x, y, 10, 10);
  }
}
function figuraX() {
    const canvas = document.getElementById("myCanvas");
  const ctx = canvas.getContext("2d");
 ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#F49A27";  // arancione simile al tuo screenshot
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const size = 10;       
  const gap = 20;       
  ctx.fillStyle = "#FFD15C"; 
  for (let i = 0; i < 10; i++) {  
    ctx.fillRect(i * gap, i * gap, size, size);
    ctx.fillRect(canvas.width - (i + 1) * gap, i * gap, size, size);
  }
}
function figura6() {
  const ctx = setup();
  const size = 10;
  const gap = 12;
  for (let y = 0; y < 200; y += gap) {
    for (let x = 0; x < 200; x += gap) {
      ctx.fillStyle = "#4BA3FF"; // blu
      ctx.fillRect(x, y, size, size);
    }
  }
}
function figura7() {
  const ctx = setup();
  const size = 10;
  const gap = 12;
  for (let y = 100; y < 200; y += gap) {
    for (let x = 100; x < 200; x += gap) {
      ctx.fillStyle = "#4BA3FF";
      ctx.fillRect(x, y, size, size);
    }
  }
}
let stato = 0;
window.onload = function() {
  const bottone = document.getElementById("bottone");
  bottone.addEventListener("click", gestisciClick);
};
function gestisciClick() {
  const titolo = document.getElementById("titolo");
  const bottone = document.getElementById("bottone");
  const canvas = document.getElementById("mioCanvas");
  const ctx = canvas.getContext("2d");
  if (stato === 0) {
    // stato 1 → 2
    titolo.textContent = "Prontone";
    bottone.textContent = "Disegna";
    ctx.clearRect(0, 0, 300, 300);
    stato = 1;
  }
  else if (stato === 1) {
    // stato 2 → 3
    titolo.textContent = "Disegnone";
    bottone.textContent = "Ricomincia";
    disegnaQuadrati();
    stato = 2;
  }
  else if (stato === 2) {
    titolo.textContent = "Ciaone";
    bottone.textContent = "Cambia";
    ctx.clearRect(0, 0, 300, 300);
    stato = 0;
  }
}
function disegnaQuadrati() {
  const canvas = document.getElementById("mioCanvas");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  let size = 280;
  let x = 10;
  let y = 10;
  for (let i = 0; i < 10; i++) {
    ctx.fillStyle = randomColor();
    ctx.fillRect(x, y, size, size);
    size -= 25;
    x += 12.5;
    y += 12.5;
  }
}
function randomColor() {
  const r = Math.floor(Math.random()*256);
  const g = Math.floor(Math.random()*256);
  const b = Math.floor(Math.random()*256);
  return `rgb(${r},${g},${b})`;
}