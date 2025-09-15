function checkCodition(option,callback){
    if(option===true){
        callback("điều kiện đúng");
    }
    else{
        callback("điều kiện sai");
    }
}
function displayResult(result){
    setTimeout(() => {
        console.log("kết quả là: " + result);
    }, 1000);
}
checkCodition(true,displayResult);
checkCodition(false,displayResult);