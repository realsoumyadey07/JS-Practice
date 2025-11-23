const arr = [4, 0, 2, -1, 5, -3, 3, 8, 6];
console.log(findInteger(arr));

function findInteger(arr){
    let positives = arr.filter(i=> i>0);
    positives = positives.sort((a, b)=> a - b);
    for(let i=0;i<positives.length-1;i++){
        if(positives[i+1] - positives[i] !== 1){
            return positives[i]+1;
        }
    }
    return null;
}
