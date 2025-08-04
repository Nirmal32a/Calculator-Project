let display = document.getElementById("display");

function appendValue(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
}

function toggleMode() {
  const isChecked = document.getElementById("modeToggle").checked;
  const normal = document.querySelector(".normal-buttons");
  const sci = document.querySelector(".scientific-buttons");

  if (isChecked) {
    normal.style.display = "none";
    sci.style.display = "grid";
  } else {
    normal.style.display = "grid";
    sci.style.display = "none";
  }
}
