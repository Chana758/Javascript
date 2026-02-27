// Destructuring have 2 : Array and Object មានន័យថា​

let arr = [1, 2, 3];

// គេពេញនិយមប្រើច្រើន
var [a, b, c] = arr;
console.log(`
    A=${a}
    B=${b}
    C=${c}
    `);
//Note: `` calling that shortcut form
//Object
const person = {
  id: 1,
  name: "Channa",
  age: 20,
};
// structuring
const { id, name, age } = person;
// We can print 3:

// 1. Destructuring
console.log(id, name, age);
// 2.Destructuring
console.log(`
        id:${id},
        name:${name},//person.name 
        age:${age}//person.age
`);
//3. generall object but we use structuing : ករណីនេះ​ វាដូច object in oop ក្នុងភាសាផ្សេងៗ​ person.id,person.name,person.age
console.log("ID: " + person.id);
console.log("Name: " + person.name);
console.log("Age: " + person.age);
