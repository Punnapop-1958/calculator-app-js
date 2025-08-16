let btn = document.querySelectorAll(".btn");
let result = document.getElementById("result");
let history = document.getElementById("history");

let expression = "";
let operators = [];
let arrayNumber = [];
let equal = false;
let lastOperator = "";
let lastNumber = "";

btn.forEach((btn) => {
  btn.addEventListener("click", () => {
    const value = btn.innerHTML;
    // console.log("Click", value);
    if (value === "AC") {
      result.value = "0";
      expression = "";
      arrayNumber = [];
      operators = [];
      history.innerHTML = "";
      equal = false;
      lastOperator = "";
      lastNumber = "";
    } else if (value === "+/-") {
      if (result.value === "0") {
        return;
      } else if (equal) {
        expression = (parseFloat(result.value) * -1).toString();
        result.value = expression;
      } else {
        expression = (parseFloat(expression) * -1).toString();
        result.value = expression;
      }
      equal = false;
    } else if (value === "%") {
      if (result.value === "0") {
        return;
      } else if (equal) {
        expression = (parseFloat(result.value) / 100).toString();
        result.value = expression;
      } else {
        expression = parseFloat(expression) / 100;
        result.value = expression;
      }
      equal = false;
    } else if (value === "R") {
      if (result.value === "0") {
        return;
      } else {
        result.value = result.value.slice(0, -1);
        expression = expression.slice(0, -1);
      }
      equal = false;
    } else if (value === "=") {
      if (operators.length === 0 || expression === "") {
        return;
      }

      if (!equal && expression !== "") {
        arrayNumber.push(expression);
        lastNumber = expression;
        lastOperator = operators[operators.length - 1] || "";
      }

      let formula = "";
      for (let i = 0; i < arrayNumber.length; i++) {
        formula += arrayNumber[i];
        if (operators[i]) {
          formula += operators[i] === "X" ? "*" : operators[i];
        }
      }

      if (equal && lastOperator && lastNumber) {
        formula =
          result.value +
          (lastOperator === "X" ? "*" : lastOperator) +
          lastNumber;
      }

      try {
        let ans = eval(formula);
        history.innerHTML = formula + " = " + ans;
        result.value = ans;
      } catch (e) {
        result.value = "ERROR";
      }

      expression = "";
      arrayNumber = [];
      operators = [];
    } else if (
      value === "/" ||
      value === "X" ||
      value === "-" ||
      value === "+"
    ) {
      if (result.value === "0") {
        return;
      } else if (equal) {
        expression = result.value;
        history.innerHTML = "";
        history.innerHTML += expression + " " + value + " ";
        arrayNumber.push(expression);
        operators.push(value);
        result.value = "0";
        equal = false;
      } else {
        history.innerHTML += expression + " " + value + " ";
        arrayNumber.push(expression);
        operators.push(value);
        expression = "";
        result.value = "0";
        // console.log(operators);
        // console.log(arrayNumber);
      }
      equal = false;
    } else {
      if (value === "." && expression.includes(".")) {
        return;
      }
      if (result.value === "0") {
        expression = value;
      } else {
        expression += value;
      }
      result.value = expression;
    }
    // console.log("Expression: ", expression);
  });
});
