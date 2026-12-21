
const display = document.getElementById("display");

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
        if (display.value === "") return;

        const result = Function(
            '"use strict"; return (' + display.value + ')'
        )();

        display.value = Number.isFinite(result) ? result : "Error";

    } catch (error) {
        display.value = "Error";
    }
}

// Keyboard support
document.addEventListener("keydown", function(event) {

    if (event.key >= "0" && event.key <= "9") {
        appendValue(event.key);
    }

    else if (["+", "-", "*", "/", ".", "%"].includes(event.key)) {
        appendValue(event.key);
    }

    else if (event.key === "Enter") {
        event.preventDefault();
        calculate();
    }

    else if (event.key === "Backspace") {
        deleteLast();
    }

    else if (event.key === "Escape") {
        clearDisplay();
    }

});
