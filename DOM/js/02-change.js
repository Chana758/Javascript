// element.innerHTML
 const txt=document.getElementById("txt");
 txt.innerHTML="<h1>ETEC CENTER</h1>";
const img=document.getElementById("img");

// element.artribute
img.src="https://cdn.pixabay.com/photo/2012/05/29/00/43/car-49278_960_720.jpg";
// element.stlye.property
img.style.width="500px";
img.style.height="500px";
img.style.borderRadius="100%";


//  element.setArtribute(artribute , value)
// 1. ប្ដូរ link URL និង target
const link = document.getElementById("myLink");
link.setAttribute("href", "https://www.google.com");
link.setAttribute("target", "_blank");

// 2. ប្ដូរ src និង alt របស់ image
// const img = document.getElementById("myImg");
// img.setAttribute("src", "https://i.pinimg.com/736x/1a/ff/4d/1aff4d1d8c7fa651bdeb3f6b4acf07b2.jpg");
// img.setAttribute("alt", "New Placeholder Image");
