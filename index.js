const buttonsContainer = document.getElementById("buttons");
const screenDiv = document.getElementById("screen");


for (const button of buttonsContainer.children) {
  button.addEventListener("click", (event) => {
    handleInput(event.target.textContent);
  })
}

function handleInput(inputKey) {
  console.log("key is : ", inputKey);

  switch (inputKey) {
    case "C":
      screenDiv.textContent = "0";
      break;
    case "CE":
      screenDiv.textContent = "0";
      break;
    case "Back":
      screenDiv.textContent = screenDiv.textContent.slice(0, -1);
      if (screenDiv.textContent.length == 0) {
        screenDiv.textContent = "0";
      }
      break;
    default:
      if (screenDiv.textContent == "0") {
        screenDiv.textContent = inputKey;
      } else {
        screenDiv.textContent = screenDiv.textContent.concat(inputKey);
      }
  }
}

/*
TODO : 

- have a nice format of the whole expression for the user (before he clicks =)
- when = is clicked => just do the math here (for now, later we implement our own expresion parser with operation precedence)
- display ans and let user continue with ans for next calculation

*/