"use string"

const str = "if(a[0] > b[1]) { doSomething(); }";
console.log(checkBrackets(str));

function checkBrackets(snippet) {
    if(snippet.length === 0) return 1;
    let stack = [];
    const pairs = {
        ")": "(",
        "}": "{",
        "]": "["
    }
    for(let char of snippet){
        if("({[".includes(char)){
            stack.push(char);
        }else if(")}]".includes(char)){
            if(stack.pop()!== pairs[char]){
                return 0;
            }
        }
    }
    return stack.length === 0 ? 1: 0;
}