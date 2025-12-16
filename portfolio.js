
function add(numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}

function subtract(numbers) {
    return numbers.reduce((total, num) => total - num);
}


function multiply(numbers) {
    return numbers.reduce((total, num) => total * num, 1);
}

function divide(numbers) {
    return numbers.reduce((total, num) => total / num);
}

let numbers = [20, 5, 2];

console.log("Numbers:", numbers);
console.log("Addition:", add(numbers));
console.log("Subtraction:", subtract(numbers));
console.log("Multiplication:", multiply(numbers));
console.log("Division:", divide(numbers));
