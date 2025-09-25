const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let currentInput = "";

// Handle button clicks
buttons.forEach(button => {
  button.addEventListener("click", () => {
    handleInput(button.getAttribute("data-value"));
  });
});

// Handle keyboard inputs
document.addEventListener("keydown", (event) => {
  const key = event.key;

  // Allow digits, operators, and decimal
  if (!isNaN(key) || ["+", "-", "*", "/", "."].includes(key)) {
    handleInput(key);
  }

  // Enter key = "="
  if (key === "Enter") {
    handleInput("=");
  }

  // Escape or Backspace = clear
  if (key === "Escape" || key === "Backspace") {
    handleInput("C");
  }
});

// Main input handler
function handleInput(value) {
  if (value === "C") {
    currentInput = "";
    display.value = "";
  } else if (value === "=") {
    try {
      display.value = eval(currentInput);
      currentInput = display.value;
    } catch (error) {
      display.value = "Error";
      currentInput = "";
    }
  } else {
    currentInput += value;
    display.value = currentInput;
  }
}

