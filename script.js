const expressionInput = document.getElementById("expression");
const result = document.getElementById("result");
const detail = document.getElementById("detail");
const stackView = document.getElementById("stack");

function checkBrackets() {
  const expression = expressionInput.value;
  const stack = [];
  const pairs = { ")": "(", "]": "[", "}": "{" };
  let valid = true;
  let message = "All opening brackets have matching closing brackets.";

  for (const character of expression) {
    if ("([{".includes(character)) {
      stack.push(character);
    } else if (")]}" .includes(character)) {
      if (stack.length === 0 || stack.pop() !== pairs[character]) {
        valid = false;
        message = "A closing bracket has no matching opening bracket, or the order is incorrect.";
        break;
      }
    }
  }

  if (valid && stack.length > 0) {
    valid = false;
    message = "One or more opening brackets were not closed.";
  }

  if (!expression.trim()) {
    result.textContent = "Please enter an expression";
    result.style.color = "#b7791f";
    detail.textContent = "The input cannot be empty.";
    renderStack([]);
    return;
  }

  result.textContent = valid ? "✓ Balanced brackets!" : "✗ Not balanced";
  result.style.color = valid ? "#16834a" : "#c43d55";
  detail.textContent = message;
  renderStack(stack);
}

function renderStack(items) {
  stackView.innerHTML = "";
  if (items.length === 0) {
    stackView.innerHTML = '<span class="empty">Stack is empty</span>';
    return;
  }
  items.forEach(item => {
    const element = document.createElement("span");
    element.className = "stack-item";
    element.textContent = item;
    stackView.appendChild(element);
  });
}

function clearAll() {
  expressionInput.value = "";
  result.textContent = "Your result will appear here";
  result.style.color = "";
  detail.textContent = 'Enter an expression and select “Check brackets”.';
  renderStack([]);
  expressionInput.focus();
}

document.getElementById("checkBtn").addEventListener("click", checkBrackets);
document.getElementById("clearBtn").addEventListener("click", clearAll);
expressionInput.addEventListener("keydown", event => {
  if (event.key === "Enter") checkBrackets();
});
