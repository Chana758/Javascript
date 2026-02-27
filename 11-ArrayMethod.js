let arr=[1,2,3];
//arr.push(): add new item into array
arr.push(4,5,6);
//arr.pop(): Remove last item in array
arr.pop();
//arr.shift: Remove first item in array
arr.shift();
//arr.unshift: Add first itemin array
arr.unshift(3);
console.table(arr);

var arr1=[1,2];
var arr2=[3,4]; 
//ArrAll=arr1+arr2

var arrAll=arr1.concat(arr2);//concat() → creates a new array by joining two (or more) arrays together.
//console.log(arrAll);

//Splice:removes deleteCount elements from the array, starting at index startIndex.
var arrDelete=[1,2,3,4,5,6];
arrDelete.splice(1,4);//1=index , 3=deleteCoun
console.log(arrDelete);
