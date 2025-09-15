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
async function randomAllTask() {
    try {
        await getDataFromApi1();
        await getDataFromApi2();
        await getDataFromApi3();
        await getDataFromApi4();
        console.log("hoàn thành tất cả các tác vụ");
    } catch (error) {
        console.log("Lỗi!", error);
    }
}
randomAllTask();
