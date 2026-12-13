
const display = document.getElementById("current-operand");
const previousDisplay = document.getElementById("previous-operand");

let currentValue = "0";
let previousValue = null;
let selectedOperator = null;
let resetDisplay = false;

function updateDisplay() {
    display.textContent = currentValue;
    previousDisplay.textContent =
        previousValue !== null && selectedOperator
        ? previousValue + " " + selectedOperator
        : "";
}

function clearCalculator() {
    currentValue = "0";
    previousValue = null;
    selectedOperator = null;
    resetDisplay = false;
    updateDisplay();
}

function addNumber(number) {
    if (currentValue === "Error") clearCalculator();

    if (resetDisplay) {
        currentValue = number;
        resetDisplay = false;
    } else if (currentValue === "0") {
        currentValue = number;
    } else if (currentValue.length < 15) {
        currentValue += number;
    }

    updateDisplay();
}

function addDecimal() {
    if (currentValue === "Error") clearCalculator();

    if (resetDisplay) {
        currentValue = "0.";
        resetDisplay = false;
    } else if (!currentValue.includes(".")) {
        currentValue += ".";
    }

    updateDisplay();
}

function chooseOperator(operator) {
    if (currentValue === "Error") return;

    if (selectedOperator && !resetDisplay) {
        calculate();
    }

    previousValue = parseFloat(currentValue);
    selectedOperator = operator;
    resetDisplay = true;

    updateDisplay();
}

function calculate() {
    if (selectedOperator === null || previousValue === null) return;

    const current = parseFloat(currentValue);
    let result;

    switch (selectedOperator) {
        case "+":
            result = previousValue + current;
            break;
        case "−":
            result = previousValue - current;
            break;
        case "×":
            result = previousValue * current;
            break;
        case "÷":
            result = current === 0
                ? "Error"
                : previousValue / current;
            break;
    }

    currentValue = result === "Error"
        ? "Error"
        : String(Number(result.toPrecision(12)));

    previousValue = null;
    selectedOperator = null;
    resetDisplay = true;

    updateDisplay();
}

function deleteNumber() {
    if (resetDisplay || currentValue === "Error") {
        currentValue = "0";
        resetDisplay = false;
    } else {
        currentValue = currentValue.length > 1
            ? currentValue.slice(0, -1)
            : "0";
    }

    updateDisplay();
}

function percentage() {
    if (currentValue === "Error") return;
    currentValue = String(parseFloat(currentValue) / 100);
    updateDisplay();
}

function changeSign() {
    if (currentValue === "Error" || currentValue === "0") return;

    currentValue = currentValue.startsWith("-")
        ? currentValue.slice(1)
        : "-" + currentValue;

    updateDisplay();
}

// Button click handling
document.querySelector(".buttons").addEventListener("click", function(event) {
    const button = event.target.closest("button");

    if (!button) return;

    if (button.dataset.number !== undefined) {
        addNumber(button.dataset.number);
    }

    else if (button.dataset.operator) {
        chooseOperator(button.dataset.operator);
    }

    else {
        switch (button.dataset.action) {
            case "clear":
                clearCalculator();
                break;

            case "delete":
                deleteNumber();
                break;

            case "percent":
                percentage();
                break;

            case "sign":
                changeSign();
                break;

            case "decimal":
                addDecimal();
                break;

            case "calculate":
                calculate();
                break;
        }
    }
});

updateDisplay();
