/*
callback là hàm được truyền làm đối số của hàm khác
 */
// function xin số điện thoại
function askForPhoneNumber() {
    let sđt;
    console.log("Nhật gọi cho Duy xin số của Lan");
    console.log("đợi mình tí mình kiểm tra danh bạ");
    setTimeout(() => {
        console.log("Duy: mình tìm xong rồi");
        sđt = "0123456789";
    }, 3000);
    console.log(`nhật gọi cho lan theo số :${sđt}`);
function processPhoneNumber(result) {
    console.log(`nhật gọi cho lan theo số :${result}`);
}
}
askForPhoneNumber(processPhoneNumber);