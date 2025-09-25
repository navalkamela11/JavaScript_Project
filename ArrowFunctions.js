
// define printHello using arrow function
let printHello = () =>console.log("Hello")

// using arrowfunction
let printMessage = (message) => console.log(message)

// define add number using arrow function
let addNumbers = (num1,num2) => console.log(num1 + num2)

// define squareroot using arrow
let squareNum = (num) =>{
    let result = num*num
    return result;
}

// call function
printHello()
printMessage("Hello Camilla")
addNumbers(7,5)

let square = squareNum(11)
console.log(square)