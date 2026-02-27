//1.For of :Show all Element វាបង្ហាញតែ Element ទេអត់បង្ហាញ index ទេ
const arr = ["Thiv", "Channa", "Dara"];
for (const element of arr) {
  console.log(`The name :${element}`);
}
// //2.For in : Use for find index array show to give us that element how many in index?
for (const index in arr) {
  //console.log(`index of arr: ${index}`); show index your element
  console.log(`index of [${index}]: ${arr[index]}`); //${arr[index]}: show value your index
}
//3.key it is to in for in
const obj = {
  id: 1,
  name: "Thiv",
  age: 20,
};
for (const key in obj) {
  console.log(`key of obj: ${key}= ${obj[key]}`);
}
//4.For Each =(for of + for in)
let fruit = ["Apple", "Banana", "Mango", "Orange", "Grape"];
// 1 show both index and value
fruit.forEach(function (element, index) {
  //Parametor have 2: element , index
  return console.log(`index [${index}]: ${element}`); //${element}: show value and [${index}]: show index e.g: [0],
});
// 2 show only value (shortcut)
fruit.forEach((item) => console.log(item)); //Arrow function (shortcut)






// ពេញនិយមប្រើច្រើន
//5.map loop :Copy value numbers to store in product into new array Others ពេញនិយមនៅក្នុង React js 
// let numbers = [10, 20, 30, 40, 50];// ទម្រង់ ជា​ Array :បញ្ជីទិន្នន័យដែលមានលំដាប់ (ordered list), access តាម index 0,1,2…

// const product = numbers.map((num) => num * 2);
// console.log(product);

//The same map
 let student = [
        //  ទម្រង់ ជា Object :ការប្រមូល key–value (គន្លងឈ្មោះ និងតម្លៃ), unordered ​ ,Example:id is key and 1 is value),(name is key and Thiv is value)      
     { id: 1, name: "Thiv", age: 20, major: "IT" },
     { id: 2, name: "Dara", age: 21, major: "Business" },
     { id: 3, name: "Sophea", age: 19, major: "Design" },
     { id: 4, name: "Vannak", age: 22, major: "Accounting" },
  ];
//const Newstudent=students.map((item)=>console.log(item.id));//If we need to show value na muy we use This form
const Newstudent=student.map((item)=>item.name);
console.log(Newstudent);//It only copy of the name

// ពេញនិយមប្រើច្រើន
//6.filter:
let numbers=[10,20,30,40,50];
const Newnumber=numbers.filter((num)=>num==50)
//num==50 =(num==50) :condition ដែលយើងចង់រក​ឬ​ ចង់បាន​ហើយបោះចូល
//Newnumber=50
console.log(Newnumber);

//6.filter: ប្រើសម្រាប់ស្វែងរកទិន្នន័យណាមួយដែលយើងចង់បាន filterគឹវាបង្ហាញ១ធាតុៗតែម្តង
let students = [
    { id: 1, name: "Thiv", age: 20, major: "IT" },
    { id: 2, name: "Dara", age: 21, major: "Business" },
    { id: 3, name: "Sophea", age: 19, major: "Design" },
    { id: 4, name: "Vannak", age: 22, major: "Accounting" },
    { id: 5, name: "Sok", age: 20, major: "Engineering" }
];
const Otherstudent= students.filter((student)=>student.id==5) 
//ឆែកតាម id, studen តំណាងធាតុមួយៗនៅក្នុង Object :(  { id: 5, name: "Sok", age: 20, major: "Engineering" } )
console.log(Otherstudent);
