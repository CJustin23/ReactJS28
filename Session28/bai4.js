function displayNumbers(callback, n) {
    let numbers = [];
    for (let i = 1; i <= n; i++) {
        numbers.push(i);
    }
    callback(numbers);
}
function printNumbers(numbers) {
    setTimeout(() => {
        console.log("Các số từ 1 đến n là: " + numbers);
    }, 1000);
}
displayNumbers(printNumbers, 5);