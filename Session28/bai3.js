function processArray(arr, callback) {
    let result = arr.map(item => item * 2);
    callback(result);
}
function displayResult(result) {
    setTimeout(() => {
    console.log("Phần tử thứ : " + result);
    }, 1000);
}
processArray([1, 2, 3, 4, 5], displayResult);
    