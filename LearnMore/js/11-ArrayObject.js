let arr=[1,2,3];
//arr.push(): add new item into array (បន្ថែមខាងក្រោយ)
arr.push(4,5,6);
//arr.pop(): Remove last item in array (លុបទម្លៃចុងក្រោយ)
arr.pop();
//arr.shift: Remove first item in array (លុបទម្លៃដើម)
arr.shift();
//arr.unshift: Add first itemin array (បន្ថែមខាងមុខ)
arr.unshift(3);
console.table(arr);

var arr1=[1,2];
var arr2=[3,4]; 

var arrAll=arr1.concat(arr2);//concat() → creates a new array by joining two (or more) arrays together.
console.log(arrAll);

//Splice:removes deleteCount elements from the array, starting at index startIndex.
var arrDelete=[1,2,3,4,5,6];
arrDelete.splice(1,4);//1=index , 4=deleteCount delet start 2,3,4,5 ,
// delete 4 element index=1 means that index1=2 index0 =1 
// មានន័យថា​ ចង់លុបចាប់ពីindex ទីប៉ុន្មាន ៤​ ចំនួនធាតុដែលត្រូវលុប
console.log(arrDelete);
   