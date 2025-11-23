const name = "soufghjos";

console.log(checkPalindrom(name)? "string is palindrom": "string is not a palindrom");

function checkPalindrom(str){
    let i = 0;
    let j = str.length - 1;
    while(i < j){
        if(str[i] !== str[j]) return false;
        i++;
        j--;
    }
    return true;
}