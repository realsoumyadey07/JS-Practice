const arr = [10, 2, 6, 8, 10];
console.log("The second largest number is: ", findSecondLargest(arr));

function findSecondLargest(arr){
    const unique = [...new Set(arr)];
    return unique.sort((a, b)=> b - a)[1];
}