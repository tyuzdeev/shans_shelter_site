// клик по реквизиту копирует его
document.querySelectorAll(".req dd").forEach(field => {
  field.title = "Нажмите, чтобы скопировать";
  field.addEventListener("click", async () => {
    await navigator.clipboard.writeText(field.textContent);
    field.classList.add("copied");
    setTimeout(() => field.classList.remove("copied"), 1500);
  });
});
