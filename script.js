const greeting = document.getElementById("greeting");
const nameInput = document.getElementById("nameInput");
const greetBtn = document.getElementById("greetBtn");
const boxes = document.querySelectorAll(".box");

greetBtn.addEventListener("click", function () {
  const name = nameInput.value.trim();
  greeting.textContent = name ? "Hello, " + name : "Hello";
});

boxes.forEach(function (box) {
  box.addEventListener("click", function () {
    box.style.backgroundColor = box.dataset.color;
  });
});