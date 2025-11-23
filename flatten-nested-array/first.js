const arr = [1, [2, [4, 5]], 6];
console.log("the array is: ", flattenArray(arr));

function flattenArray(arr){
    let flatten = [];
    for(let i of arr){
        if(Array.isArray(i)) flatten = flatten.concat(flattenArray(i));
        else flatten.push(i);
    }
    return flatten;
}