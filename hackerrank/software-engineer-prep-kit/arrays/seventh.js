const intervals = [[1, 2], [2, 3], [3, 4], [1, 3]];

console.log(findNoOverlappingIntervals(intervals));

function findNoOverlappingIntervals(intervals){
    const sorted = intervals.sort((a, b)=> a[1] - b[1]);
    let count = 1;
    let lastEnd = sorted[0][1];
    for(let i=1;i<sorted.length;i++){
        if(lastEnd <= sorted[i][0]){
            count++;
            lastEnd = sorted[i][1];
        }
    }
    return count;
}