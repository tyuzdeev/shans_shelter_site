const list = document.getElementById("cat-list");
const empty = document.getElementById("empty");
const favorites = new Set(loadFavorites());

function loadFavorites() {
  try {
    return JSON.parse(localStorage.getItem("favorites")) || [];
  } catch {
    return [];
  }
}

function matches(cat, filter) {
  if (filter === "all") return true;
  if (filter === "fav") return favorites.has(cat.id);
  if (filter === "felv") return cat.facts.some(f => f.includes("Носитель лейкоза"));
  return cat.sex === filter;
}

function render(filter = "all") {
  const limit = Number(list.dataset.limit) || cats.length;
  const shown = cats.filter(cat => matches(cat, filter)).slice(0, limit);

  list.innerHTML = shown.map(cat => `
    <article class="cat">
      <a href="cat.html?id=${cat.id}">
        <img src="images/cats/${cat.id}-1.jpg" alt="${cat.name}" loading="lazy">
        <h3>${cat.name}</h3>
      </a>
      <p>${cat.sex}, ${cat.age}. ${cat.short}</p>
      <button class="chip" data-id="${cat.id}" aria-pressed="${favorites.has(cat.id)}">♥ В избранное</button>
    </article>`).join("");

  if (empty) empty.hidden = shown.length > 0;
}

let current = "all";

list.addEventListener("click", event => {
  const id = event.target.dataset.id;
  if (!id) return;
  favorites.has(id) ? favorites.delete(id) : favorites.add(id);
  try {
    localStorage.setItem("favorites", JSON.stringify([...favorites]));
  } catch {}
  render(current);
});

document.getElementById("filters")?.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  current = button.dataset.filter;
  for (const item of button.parentElement.children) {
    item.setAttribute("aria-pressed", item === button);
  }
  render(current);
});

render();
