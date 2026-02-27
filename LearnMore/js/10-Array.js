// //Array have 2:
//1.Array 1D
var arr=new  Array();
arr[0]=11;
arr[1]=22;
console.log(arr);
console.table(arr);

let arr1=[1,2,3,4,5,6];
// if we want to show it is table
//  console.log(arr1);
//  console.table(arr1);  
//if we want to show it is index
// for(var i=0; i<6; i++){
//     console.log(`Array1 D [${i}]: ${arr1[i]}`);
    
// }

//2.Array 2D
var arr2 = [
  [1, 2, 3, 4],
  [5, 6, 7, 8],
];
console.log(arr2[0][3]);
console.log(arr2[1][2]);
console.table(arr2);
console.log(arr2);

for (var i = 0; i < 2; i++) {
  console.log(`==========>ROW ${i + 1}<===========`);
  for (var j = 0; j < 4; j++) {
    console.log(`Array Number [${i}][${j}] :${arr2[i][j]}`);
  }
}
