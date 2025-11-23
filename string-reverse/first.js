let name = "Soumyadip Dey"
console.log(reverseTheString(name));

function reverseTheString(str){
    let reversed = "";
    for(let i=str.length - 1; i>= 0; i--){
        reversed += str[i];
    }
    return reversed;
}