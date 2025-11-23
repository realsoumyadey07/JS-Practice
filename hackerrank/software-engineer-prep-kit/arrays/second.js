"use strict"

const arr = [3, 4, -1, 1];
findSmallestMissingPositive(arr);

function findSmallestMissingPositive(arr){
    const positives = arr.filter(i => i > 0);
    const sorted = positives.sort((a, b)=> a - b);
    for(let i=0;i<sorted.length;i++){
        if(sorted[i+1]-sorted[i] !== 0) return sorted[i]+1;
    }
    return null;
}