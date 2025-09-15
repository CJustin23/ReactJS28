/*
callback là gì:  nhiều hàm lồng vào nhau và tác vụ trước đợi tác vụ sau hoàn thành. gây tình trạng code khó đọc và bị rối
*/
function getDataFromApi1(callback) {
    setTimeout(() => {
        console.log("lấy dữ liệu từ api 1 render dữ liệu ra trình duyệt");
        callback();
    }, 2000);
}
function getDataFromApi2(callback) {
    setTimeout(() => {
        console.log("lấy dữ liệu từ api 2 render dữ liệu ra trình duyệt");
        callback();
    }, 2000);
}
function getDataFromApi3(callback) {
    setTimeout(() => {
        console.log("lấy dữ liệu từ api 3 render dữ liệu ra trình duyệt");
        callback();
    }, 2000);
}
function getDataFromApi4(callback) {
    setTimeout(() => {
        console.log("lấy dữ liệu từ api 4 render dữ liệu ra trình duyệt");
        callback();
    }, 2000);
}
function runAllTask() {
    getDataFromApi1(() => {
        getDataFromApi2(() => {
            getDataFromApi3(() => {
                getDataFromApi4(() => {
                    console.log("hoàn thành tất cả các tác vụ");
                });
            });
        });
    });
}
runAllTask();