const display = document.getElementById('display');
const keys = document.querySelectorAll('.key');

let current = '';
let resetDisplay = false;

keys.forEach(key => {
  key.addEventListener('click', () => {
    const value = key.textContent;

    if (key.classList.contains('number')) {
      if (display.textContent === '0' || resetDisplay) {
        display.textContent = value;
        resetDisplay = false;
      } else {
        display.textContent += value;
      }
      current = display.textContent;
    } else if (key.classList.contains('operator')) {
      if ("+-/*".includes(value)) {
        display.textContent += value;
        resetDisplay = false;
      }
    } else if (key.classList.contains('enter')) {
      try {
        display.textContent = eval(display.textContent);
        resetDisplay = true;
      } catch {
        display.textContent = 'Error';
        resetDisplay = true;
      }
    } else if (key.textContent === "C") {
      display.textContent = '0';
      current = '';
    } else if (value === ".") {
      if (!display.textContent.endsWith(".")) {
        display.textContent += ".";
      }
    } else if (value === "←") {
      display.textContent = display.textContent.slice(0, -1) || '0';
      current = display.textContent;
    } else if (value === "(" || value === ")") {
      display.textContent += value;
    }
  });
});
