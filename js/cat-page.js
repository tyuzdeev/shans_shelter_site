const id = new URLSearchParams(location.search).get("id");
const cat = cats.find(item => item.id === id);
const profile = document.getElementById("profile");

if (cat) {
  document.title = `${cat.name} ищет дом`;
  const photos = Array.from({ length: cat.photos }, (_, i) =>
    `<img src="images/cats/${cat.id}-${i + 1}.jpg" alt="${cat.name}, фото ${i + 1}">`
  ).join("");

  profile.innerHTML = `
    <h1>${cat.name}</h1>
    <p>${cat.sex}, ${cat.age}</p>
    <div class="gallery">${photos}</div>
    <p>${cat.story}</p>
    <ul>${cat.facts.map(fact => `<li>${fact}</li>`).join("")}</ul>
    <a class="btn" href="https://wa.me/79537649549">Написать Татьяне</a>`;
} else {
  profile.innerHTML = `<h1>Кошка не найдена</h1><a class="btn" href="cats.html">Все кошки</a>`;
}
