const display = document.getElementById("display");
function deleteLast(){
    let arr = display.value.split('');
    arr.splice(-1, 1)
    display.value = arr.join('');
}
