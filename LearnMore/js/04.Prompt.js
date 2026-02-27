/*
-prompt-sync គឺជា package មួយក្នុង Node.js
ដែលអនុញ្ញាតឲ្យអ្នក វាយបញ្ចូលតម្លៃពី Keyboard ដូចជា prompt() ក្នុង Browser ។
-Node.js មិនមាន prompt() ដោយដើមទេ
->ដូច្នេះយើងត្រូវប្រើ prompt-sync ដូច្នេះឯង។
==>prompt = Input but it need calling function [prompt=require('prompt-sync')()] just it process
*/
var prompt=require('prompt-sync')()
// var id=prompt("Engter ID: ");
// var name=prompt("Input Name:")
// var gender=prompt("Enter Sex: ");

//console.log = cout in c++;
// console.log("My ID: "+ id);
// console.log("My Name : "+ name);
// console.log("My Sex: "+ gender);

// Exercise 

let id=prompt("Input your ID: ");
let name=prompt("Enter our name : ");
let gender=prompt("Enter your Sex: ");
let position=prompt("Enter Position: ");
let age=prompt("Enter your Age: ");

if (age<18){
    console.log("អ្នកនៅកូនក្មេងនៅឡើយ");

}else {
    console.log("អ្នកមនុស្សពេញអ្វី ");
    
}

