let num = 24;
let check = true;

if (num <= 1){
    check = false;
} else {
    for (let i = 2; i <= num/2; i++) {
        if (num % i === 0) {
            check = false;
            break;
        }
    }
}

if (check) {
    console.log(num + " is a prime number");
} else {
    console.log(num + " is not a prime number");
}

// option 2 using while loop

let num1 = 15;
let i = 2
let isPrime = true


while (i <= num1 / 2) {
    if (num1 % i === 0) {
        isPrime = false
        break;
    }
    i++
}
if (isPrime === true) {
    console.log('The number is Prime Number')
} else {
    console.log('The number is Not Prime Number')
}

