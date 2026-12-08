// там, где кликнули, остаётся след лапки
document.addEventListener("click", event => {
  if (!event.detail || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const paw = document.createElement("span");
  paw.className = "click-paw";
  paw.style.left = `${event.pageX}px`;
  paw.style.top = `${event.pageY}px`;
  paw.style.rotate = `${Math.random() * 60 - 30}deg`;
  document.body.append(paw);
  setTimeout(() => paw.remove(), 1000);
});
