const s = "abab";
const p = "ab";

console.log("all anagrams indexes are: ", findAllAnagrams(s, p));

function findAllAnagrams(s, p){
    let indices  = [];
    const len = p.length;
    for(let i=0;i<s.length;i++){
        let part = s.slice(i, len+i);
        if(checkAnagram(part, p)){
            indices.push(i);
        }
    }
    return indices;
}

function checkAnagram(part, p){
    if(part.length !== p.length) return false;
    if(part === p) return true;
    return part.split("").sort().join("") === p.split("").sort().join("");
}
