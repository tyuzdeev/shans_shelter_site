const lives = [
  "Первая - родиться и открыть глаза.",
  "Вторая - научиться бегать и всё ронять.",
  "Третья - оказаться на улице.",
  "Четвёртая - пережить холодную зиму.",
  "Пятая - научиться никому не доверять.",
  "Шестая - попасть в приют.",
  "Седьмая - вылечиться.",
  "Восьмая - снова поверить людям.",
  "Девятая - ждать своего человека.",
  "Десятая - дом. Её можете подарить вы."
];

const dots = document.querySelectorAll(".lives button");
const caption = document.querySelector(".lives-text");

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    caption.textContent = lives[index];
    dots.forEach((item, i) => item.classList.toggle("lived", i <= index));
  });
});
