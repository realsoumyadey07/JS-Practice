const str = "hi this is soumya!";
console.log("longest word is: ", findLongest(str));

function findLongestWord(str){
    const words = str.split(" ");
    let longest = "";
    for(let word of words){
        if(word.length > longest.length) longest = word;
    }
    return longest;
}

// without using built-in functions
function findLongest(str){
    let word = "";
    let longest = "";
    for(let i=0;i<=str.length;i++){
        if(str[i] === " " || i === str.length){
            if(word.length > longest.length) longest = word;
            word = "";
        }else{
            word += str[i];
        }
    }
    return longest;
}