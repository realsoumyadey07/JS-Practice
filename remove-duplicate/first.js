const arr = [6, 3, 8, 2, 2, 9, 6, 4];
console.log(removeDuplicates(arr));

function removeDuplicates(arr){
    let unique = [];
    for(let i = 0; i < arr.length; i++){
        let exists = false;
        for(let j = 0;j< unique.length; j++){
            if(unique[j] === arr[i]) {
                exists = true;
                break;
            }
        }
        if(!exists) unique.push(arr[i]);
    }
    return unique;
}