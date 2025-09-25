let x = 32
let y = 45

console.log("Before Swapping")
console.log("x: " + x)
console.log("y: " + y)

// x = 77
x = x + y;
// y = 32
y = x - y; 
// x = 45
x = x - y; 

console.log("After Swapping")
console.log("x: " + x)
console.log("y: " + y)

// with third variable
let temp = x
x = y
y = temp

console.log("After Swapping")
console.log("x = " + y)
console.log("y = " + x)


