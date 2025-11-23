"use strict"

const code = "ABC123cba";
console.log(checkPalindrom(code));


function checkPalindrom(code){
    if(code.length === 1) return 1;
    const alphabets = (code.match(/[a-zA-Z]/g) || []).map((i)=> i.toLowerCase());
    return alphabets.join("") === alphabets.slice("").reverse().join("") ? 1 : 0;
}