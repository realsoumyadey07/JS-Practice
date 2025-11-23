"use strict"

const arr = [100, 200, 150, 300];
console.log("Count of Greater Than Previous Average is: ", countElements(arr));

function countElements(arr){
    let count = 0;
    for(let i=1;i<arr.length;i++){
        let sum = 0;
        let j = 0;
        while(j<i){
            sum += arr[j];
            j++;
        }
        if(sum/j+1<arr[i]) count++;
    }
    return count;
}