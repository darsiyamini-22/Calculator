const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let firstNumber = "";
let operator = "";

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        const value = button.textContent;

        // Number buttons
        if (value >= "0" && value <= "9") {
            display.value += value;
        }

        // Plus button
        else if (value === "+") {
            firstNumber = display.value;
            operator = "+";
            display.value = firstNumber + operator;
        }

        // Equals button
        else if (value === "=") {
            const secondNumber = display.value.split(operator)[1];
            const result = parseFloat(firstNumber) + parseFloat(secondNumber);
            display.value = result;
        }

        // Clear button
        else if (value === "C") {
            display.value = "";
            firstNumber = "";
            operator = "";
        }

        // Backspace button
        else if (value === "←") {
            display.value = display.value.slice(0, -1);
        }

        //multiply button
        else if (value === "×") {
            firstNumber = display.value;
            operator = "×";
            display.value = firstNumber + operator;
        }

        //divide button
        else if (value === "÷") {
            firstNumber = display.value;
            operator = "÷";
            display.value = firstNumber + operator;
        }

        //minus button
        else if (value === "-") {
            firstNumber = display.value;
            operator = "-";
            display.value = firstNumber + operator;
        }

        //decimal button
        else if (value === ".") {
            if (!display.value.includes(".")) {
                display.value += ".";
            }
        }

        //parentheses buttons
        else if (value === "(" || value === ")") {
            display.value += value;
        }

    });

});