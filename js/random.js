// кнопка "познакомь меня": открывает случайную кошку
document.getElementById("random-cat").addEventListener("click", event => {
  event.preventDefault();
  const cat = cats[Math.floor(Math.random() * cats.length)];
  location.href = `cat.html?id=${cat.id}`;
});
