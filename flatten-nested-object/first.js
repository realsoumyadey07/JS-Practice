const obj = {
    name: "Soumyadip Dey",
    age: 23,
    degrees: [
        {
            title: "BCA",
            duration: "3 years",
            cgpa: 7.8
        },
        {
            title: "MCA",
            duration: "2 years",
            cgpa: 8.9
        },
        {
            title: "PHD",
            duration: "5 years",
            cgpa: 6.6
        }
    ],
    address: {
        city: "Haringhata",
        pin: 741249,
        district: "Nadia",
        state: "West Bengal"
    }
}


console.log(flatten(obj));

function flatten(obj, patternKey = "", result = {}) /* it'll return a single flatten object*/{
    if(typeof obj !== 'object' || obj === null){
        return result[patternKey] = obj;
    }
    if()
}