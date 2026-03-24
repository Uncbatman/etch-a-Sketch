const gridContainer = document.querySelector(".container");
const gridSize = 16;
const totalCells = gridSize * gridSize;
const trail = [];

for (let i = 0; i < totalCells; i++) {
  const dot = document.createElement("div");
  dot.className = "trail";
  dot.classList.add("grid-cell");
  document.body.appendChild(dot);
  trail.push({ element: dot, x: 0, y: 0 });
}
console.log(totalCells);
document.addEventListener("mousemove", (e) => {
  const mouseX = e.clientX;
  const mouseY = e.clientY;

  trail.forEach((dot, index) => {
    const nextDot = trail[index + 1] || trail[0];
    dot.x += (mouseX - dot.x) * 0.6;
    dot.y += (mouseY - dot.y) * 0.6;
    dot.element.style.left = `${dot.x}px`;
    dot.element.style.top = `${dot.y}px`;
    {
      {
        dot.style.backgroundColor = `${aqua}`;
      }
    }
  });
});

function squarePrompt() {
  return window.prompt("How many squares pers side. : ");
}
