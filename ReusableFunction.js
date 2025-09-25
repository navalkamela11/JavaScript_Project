
export function printHello(){
    console.log("Hello World")
}

export function isPrime(num1){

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

}