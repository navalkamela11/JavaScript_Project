// // Example 1 (Numbers)
// let arrNumber = [34, 45, 67, 89, 90, 32];

// console.log(arrNumber);
// console.log("First Element of array is: " + arrNumber[0])

// let lengthArr = arrNumber.length;
// console.log("length of array is: " + lengthArr)

// console.log("Last element of array is " + arrNumber[lengthArr-1])


// // Example 2 (String)
// let arrNames = ["John", "Doe", "Smith"]
// console.log(arrNames)

// console.log("first element of array is: " +  arrNames[0])
// let len = arrNames.length

// console.log("length of array is: " + len)
// console.log("last element of array is: " +  arrNames[len-1])

let st1 = "Clean World Green World";
st1 = st1.trim();
let words = st1.split(" ");
let total = words.length
console.log("The total number of words is: " + total)

console.log("uppercase: " + st1.toUpperCase());
console.log("lower rcase: " + st1.toLowerCase());

// Mixed Array
let arrMixed = [45, "Hello", 67, 99, "World", true, false]
console.log(arrMixed)
