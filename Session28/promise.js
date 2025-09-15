function getDataFromApi1() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("lấy dữ liệu từ api 1 render dữ liệu ra trình duyệt");
            resolve();
        }, 2000);
});
}
function getDataFromApi2() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("lấy dữ liệu từ api 2 render dữ liệu ra trình duyệt");
            resolve();
        }, 2000);
});
}
function getDataFromApi3() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("lấy dữ liệu từ api 3 render dữ liệu ra trình duyệt");
            resolve();
        }, 2000);
});
}
function getDataFromApi4() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("lấy dữ liệu từ api 4 render dữ liệu ra trình duyệt");
            resolve();
        }, 2000);
});
}
function radomAllTask() {
    getDataFromApi1
    .then(() => getDataFromApi2())
    .then(() => getDataFromApi3())
    .then(() => getDataFromApi4())
    .then(() => {
        console.log("hoàn thành tất cả các tác vụ");
    })
    .catch(err=>console.log("Lỗi!", err));
}