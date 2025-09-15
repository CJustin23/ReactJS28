function checkTask(){
    setTimeout(() => {
        console.log("task 1 hoàn thành");
        setTimeout(() => {
            console.log("task 2 hoàn thành");
            setTimeout(() => {
                console.log("task 3 hoàn thành");
                displayCompleteTask();
            }, 2000);
        }, 1500);
        displayCompleteTask();
    }, 1000);
}
function displayCompleteTask(){
    setTimeout(() => {
        console.log(`Hàm ${displayCompleteTask.name} đã hoàn thành`);
    }, 1000);
}