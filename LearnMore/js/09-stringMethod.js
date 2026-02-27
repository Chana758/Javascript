
// //1.length
var str="Hello ETEC "
console.log(str.length);//Use for រាប់ចំនួនតួអក្សរ

//2.toUppercase
 console.log(str.toUpperCase());//បម្លលែងជាអក្សរធំ

// //3.toLowercase
 console.log(str.toLowerCase());//បម្លែងជាអក្សរតូច

// //4.includes
var stri="ETEC CENTER";
console.log(str.includes("e"));//search មាន តួអក្សរនឹងអត់ អត់ប្រកាន់តួអក្សរទេ​ តូចធំមិនខ្វល់

// //5.indexOf
console.log(stri.indexOf("C"));//រកទីតាំងនៅខាង មុខ គិតតួរអក្សរ តូចធំ

// //6.lastIndexOf
 console.log(stri.lastIndexOf("R"));// រកទីតាំងនៅខាង ក្រោយ

// //7.slice
console.log(stri.slice(5,11));// select យក អក្សរចាប់ពីទីតាំង index 5 to index 11

// //8.strin
 var strin="ETEC CENTER"

 console.log(strin.trim());//use for កាត់ space សងខាង

// //9.replace
console.log(strin.replace("CENTER","ETEC")); //យក ETEC ជំនួស CENTER

//10.split
let students= "Thive , Dara, Channa,Raksmey";// បម្លែង​ string to store in Array
console.log(students.split(","));
console.table(students.split(","));// If we want see index we can change console.log to console.table







