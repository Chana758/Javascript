const text=document.getElementById("text");

// 1.Onclick
// វាអាចសសេរបានបី​របៀប
//step 1 using event ពេញនិយមប្រើ អត់ត្រុវការ id ទេ វា is a Function
// <!-- <button onclick="Onclick()"> Click Me</button> -->
const Onclick=()=>{
    text.innerHTML="Click Me Phg Bro😒";
}

//step 2 using event
//<button id="btnClick">Click Me</button>
const btnclick=document.getElementById("btnClick");
btnClick.onclick=()=>{
    text.innerHTML="Click Me Phg Bro😒 Fuck u bro   ";
}
//step 3 using event
//<button id="btnClick">Click Me</button>
btnclick.addEventListener('click',()=>{
    text.innerHTML="Click Me Phg Bro hgguykjlk😒";
})




// 2.DblClick
// ទម្រង់អាទី២
const btnDblclick=document.getElementById("btnDbclick");
btnDblclick.ondblclick=()=>{
    text.innerHTML="btnDblClick What is that Bro🤷‍♂️";
}


// onchange ពេញនិយមប្រើដែរនៅក្នុង React js ប្រើទម្រង់អាទី១
const ChangeText=()=>{
    const name=document.getElementById("name");
    alert("Typing "+ name.value);
}


// onmouseover
const image=document.getElementById("img");
image.onmouseover=()=>{
    image.src="https://i.pinimg.com/736x/bc/0d/71/bc0d71a70b17e0c49cba96296ecb267a.jpg";
    image.style.width="300px";
    image.style.transition=".5s";
}
image.onmouseleave=()=>{
    image.src="https://i.pinimg.com/1200x/fa/c1/87/fac18747c331bbe25331ade8d8970db5.jpg";
    image.style.width="200px";
    image.style.transition=".5s";
}