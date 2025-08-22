const result = document.getElementById("result");
const history = document.getElementById("history");
const keys = document.querySelector(".keys");

let current = "";
let prev = "";
let operator = "";

function updateDisplay() {
  result.textContent = current || "0";
  history.textContent = prev + " " + (operator || "");
}


function handleOperator(op) {
  if (!current && prev) {
    operator = op; 
  } else if (current) {
    if (prev && operator) {
      prev = String(eval(prev + operator + current));
    } else {
      prev = current;
    }
    operator = op;
    current = "";
  }
  updateDisplay();
}


keys.addEventListener("click", (e) => {
  if (!e.target.closest("button")) return;
  const key = e.target;
  const action = key.dataset.action;
  const value = key.dataset.value;

  if (value) {
    if (value === "." && current.includes(".")) return;
    if (!key.classList.contains("op")) {
      current += value;
    }
  }

  if (action) {
    if (action === "ac") {
      current = "";
      prev = "";
      operator = "";
    }
    else if (action === "backspace") {
      current = current.slice(0, -1);
    }
    else if (action === "percent") {
      if (current) current = String(parseFloat(current) / 100);
    }
    else if (action === "eq") {
      if (prev && operator && current) {
        try {
          current = String(eval(prev + operator + current));
          prev = "";
          operator = "";
        } catch {
          current = "Error";
        }
      }
    }
  }

  if (key.classList.contains("op")) {
    handleOperator(key.dataset.value);
  }

  updateDisplay();
});


document.addEventListener("keydown", (e) => {
  if (!isNaN(e.key) || e.key === ".") {
    current += e.key;
  } 
  else if (["+", "-", "*", "/"].includes(e.key)) {
    handleOperator(e.key);
  } 
  else if (e.key === "Enter") {
    if (prev && operator && current) {
      current = String(eval(prev + operator + current));
      prev = "";
      operator = "";
    }
  } 
  else if (e.key === "Backspace") {
    current = current.slice(0, -1);
  } 
  else if (e.key === "Escape") {
    current = "";
    prev = "";
    operator = "";
  }
  updateDisplay();
});

updateDisplay();
