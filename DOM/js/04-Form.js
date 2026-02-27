const formData=document.getElementById("formData");
const tableData=document.getElementById("TablemData");
let count=1;

formData.addEventListener("submit",(even)=>{
    even.preventDefault();
    const name=document.getElementById("name").valur;
    const email=document.getElementById("email").valur;
    const pass=document.getElementById("pass").valur;

    const row=document.createElement('tr');
    row.innerHTML=`
        <td>${count++}</td>
        <td>${name}</td>
        <td>${email}</td> 
        <td>${pass}</td>
    `
    tableData.append(row);//append() ប្រើដើម្បី បន្ថែមអត្ថបទ ឬ element ទៅក្នុង HTML element។ 
    formData.requestFullscreen();
})