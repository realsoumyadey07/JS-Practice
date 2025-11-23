const person = {
    name: "Soumyadip Dey",
    age: 23,
    city: "Haringhata"
}

const obj = new Object();

obj.name = "Sajal"; // adding
obj.name = "Mala"; // modifying
// delete person.age;

// console.log(obj["name"]);
// console.log(person.age);

// console.log(person.name);
// console.log(person["city"]);

// console.log(Object.keys(person));
// console.log(Object.values(person));
// console.log(Object.entries(person));
const entries = [["name", "Satyajit"], ["age", 23]];
const newObject = Object.fromEntries(entries);
// console.log(Object.keys(newObject));
// console.log(newObject.hasOwnProperty("city"));


const obj1 = {
    a: 1,
    b: {
        a: 1,
        b: 2
    }
}

const obj2 = {
    d: {
        b: 3,
        c: 4
    },
    c: 4
}

const result = Object.assign({}, obj1, obj2);
// console.log(result);

const animal = { type: "animal" };
const dog = Object.create(animal);
dog.name = "tommy";
dog.type = "bird";

// console.log(dog.type);
// console.log(dog.name);
// console.log(animal.type);