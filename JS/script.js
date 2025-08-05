
const display = document.getElementById('display');
const buttons = document.querySelectorAll('.calc-button');

let currentInput = '0';
let operator = null;
let previousInput = '';
let resetDisplay = false;

function updateDisplay() {
    display.textContent = currentInput;
}

function handleNumber(number) {
    if (resetDisplay) {
        currentInput = number;
        resetDisplay = false;
    } else if (currentInput === '0' && number !== '.') {
        currentInput = number;
    } else {
        currentInput += number;
    }
    updateDisplay();
}

function handleOperator(nextOperator) {
    if (operator && !resetDisplay) {
        calculate();
    }
    previousInput = currentInput;
    operator = nextOperator;
    resetDisplay = true;
}

function calculate() {
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);

    if (isNaN(prev) || isNaN(current)) return;

    switch (operator) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            if (current === 0) {
                currentInput = 'Error: Div by 0';
                updateDisplay();
                return;
            }
            result = prev / current;
            break;
        case '%':
            result = prev % current;
            break;
        default:
            return;
    }
    currentInput = String(result);
    operator = null;
    resetDisplay = true;
    updateDisplay();
}

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.dataset.value;

        if (value === 'C') {
            currentInput = '0';
            operator = null;
            previousInput = '';
            resetDisplay = false;
        } else if (value === 'DEL') {
            currentInput = currentInput.slice(0, -1);
            if (currentInput === '') {
                currentInput = '0';
            }
        } else if (value === '=') {
            calculate();
        } else if (["+", "-", "*", "/", "%"].includes(value)) {
            handleOperator(value);
        } else {
            handleNumber(value);
        }
        updateDisplay();
    });
});

updateDisplay();