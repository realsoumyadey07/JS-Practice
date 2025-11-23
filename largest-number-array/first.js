const arr = [1, 2, 9, 4, 3, 7, -6];
console.log("The largest number is: ", findLargestNumber(arr));

function findLargestNumber(arr){
    let largest = arr[0];
    arr.forEach(element => {
        if(largest < element) largest = element;
    });
    return largest;
}
