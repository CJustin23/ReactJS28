function delayedCallback(callback,number){
    setTimeout(() => {
        callback();
    }
    ,number);
}
function callbackfunction(){
    console.log("hàm callback được gọi sau 3s");
}
delayedCallback(callbackfunction,3000);