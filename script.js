const calContainer = document.querySelector(".calculator");
const deleteBtn = document.querySelector(".clear");
const valueInput = document.querySelector(".value");
const equalBtn = document.querySelector(".equal");
calContainer.addEventListener("click", function (e) {
  const value = e.target.dataset.value;
  if (value === undefined) return;
  valueInput.value = valueInput.value + value;
});

deleteBtn.addEventListener("click", function () {
  const calCulation = valueInput.value;
  const newValue = calCulation.split("").slice(0, -1).join("");
  valueInput.value = newValue;
});

equalBtn.addEventListener("click", function () {
  const answer = eval(valueInput.value);
  valueInput.value = answer;
});

document.addEventListener("keyup", function (e) {
  if (e.key === "Backspace") {
    const calCulation = valueInput.value;
    const newValue = calCulation.split("").slice(0, -1).join("");
    valueInput.value = newValue;
  }
});
