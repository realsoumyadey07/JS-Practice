const arr = [3, 5, 8, 9, 10];
const target = 8;
console.log(searchIndex(arr, target));

function searchIndex(arr, target){
    if(arr.length===0) return -1;
    return arr.findIndex(i=> i===target);
}