const colorInput = document.getElementById("colorInput");
const colorBox = document.getElementById("colorBox");
const colorValue = document.getElementById("colorValue");

colorInput.addEventListener("input", () => {
    const selectedColor = colorInput.value;
    colorBox.style.background = selectedColor;
    colorValue.textContent = selectedColor;
});
