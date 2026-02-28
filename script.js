const result = document.getElementById("result");
const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        handleInput(button.innerText);
    });
});

function handleInput(value) {
    if (value === "C") {
        result.value = "";
    } 
    else if (value === "=") {
        try {
            result.value = eval(result.value);
        } catch {
            result.value = "Error";
        }
    } 
    else {
        result.value += value;
    }
}


document.addEventListener("keydown", (e) => {
    if (!isNaN(e.key) || "+-*/.".includes(e.key)) {
        result.value += e.key;
    }
    else if (e.key === "Enter") {
        try {
            result.value = eval(result.value);
        } catch {
            result.value = "Error";
        }
    }
    else if (e.key === "Backspace") {
        result.value = result.value.slice(0, -1);
    }
    else if (e.key === "Escape") {
        result.value = "";
    }
});