// while loop example

// // Print multiplication table of 21

// let num =21
// let i = 1;

// while(i <=10 ){
//     console.log(num*i)
//     i ++;
// }

// console.log("end of while loop")

// // Print all the even numbers beteen 1 to 50
// let z = 2;

// while (z <= 50){
//     console.log(z)
//     z += 2;
// }


// sum of all the digits of a number
let num1 = 240917;
let sum = 0;

while (num1 > 0) {
    sum += num1 % 10;            
    num1 = Math.floor(num1 / 10); 
}

console.log("Sum of digits:", sum);


console.log("Multiplication table of 29 is ");
let num2 = 29;

for (k = 1; k<= 10; k++){
    console.log(num2 *k)
}

// for each loop
let arrFruits = ["Apple", "Banana", "Orange", "Grapes"]

// for each
for(let fruit of arrFruits){
    console.log(fruit);
}

// using index
for (let index in arrFruits){
    console.log("Fruit " + index + " is "  + arrFruits[index])
}

// another way
arrFruits.forEach(fruit => console.log(fruit))