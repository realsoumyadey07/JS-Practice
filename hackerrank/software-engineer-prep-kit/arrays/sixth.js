const arr = [2, 2, 5, 7, 7, 8, 8];
const target = 7;
console.log(firstOccurence(arr, target));

function firstOccurence(arr, target){
    if(arr.length === 0) return -1;
    return arr.indexOf(target);
}