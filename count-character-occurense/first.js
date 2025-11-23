const str = "hello";
console.log(countCharacter(str));


function countCharacter(str){
    const count = {};
    for(let i=0;i<str.length;i++){
        if(count[str[i]]){
            count[str[i]]++
        }else{
            count[str[i]] = 1;
        }
    }
    return count;
}