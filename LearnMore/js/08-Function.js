// Function have 2:

//1. Nonr-eturn Function with no param
function Fun_Name(){
    console.log("Hello Non-return Function");
    
}
Fun_Name();// Calling Function
//2. Nonr-Return function with param
var a;
function non_param(a){
    console.log(a);
    
}
non_param(20);//argument 


//2. Return function with no param
function Return_Fun(){
    var a=10,b=20;
    var sum=a+b;
    return sum;
}
console.log("The Result= "+ Return_Fun());

//2. Return function with param
var x;
function Return_pram(x){
    return x;
}
console.log(Return_pram(30));
