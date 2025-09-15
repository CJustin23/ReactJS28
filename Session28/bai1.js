function calculate(a,b,callback){
    let result = a + b;
    callback(result);
}
//định nghĩa callbackfunction để hiển thị kết quả
function display(result){
    console.log("kết quả là: " + result);
}
calculate(5,3,display);