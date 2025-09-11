let count = 0;
const countDisplay = document.getElementById("count");
const decreaseBtn = document.querySelector(".decrease");
const resetBtn = document.querySelector(".reset");
const increaseBtn = document.querySelector(".increase");

function updateDisplay() {
  countDisplay.textContent = count;

  if (count > 0) {
    countDisplay.style.color = "green";// All numbers greater than zero would be displayed green.
  } else if (count < 0) {
    countDisplay.style.color = "red";// All numbers less than zero would be displayed red.
  } else {
    countDisplay.style.color = "black";// All other numbers would be displayed black.
  }
}

decreaseBtn.addEventListener("click", () => {
  count--;
  updateDisplay();
});
resetBtn.addEventListener("click", () => {
  count = 0;
  updateDisplay();
});
increaseBtn.addEventListener("click", () => {
  count++;
  updateDisplay();
});
