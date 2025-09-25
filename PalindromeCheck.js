// option 1

function isPalindrome(str) {
    str = str.toLowerCase(); 
    return str === str.split('').reverse().join('');
}

// Check if it is palindrome
function checkPalindrome(word) {
    if (isPalindrome(word)) {
        console.log(word + " is a palindrome");
    } else {
        console.log(word + " is not a palindrome");
    }
}

// Example words
checkPalindrome("Madam");
checkPalindrome("racecar");
checkPalindrome("rotor");
checkPalindrome("hello"); 

// option 2

let name1 = 'madam'

let rev = ''

for(let i = name1.length - 1; i >= 0; i--){
    let c=name1 [i] // to get the character value at the particular position
    rev = rev + c
}

if (name1 === rev){
    console.log(`${name1} is a palindrome`)
} else {
    console.log(`${name1} is not a palindrome`)
}

// option 3 using split and reverse

let rev1 = name1.split('').reverse().join('')

if(name1 === rev1){
    console.log(`${name1} is a palindrome`)
} else {
    console.log(`${name1} is not a palindrome`)
    
}

// option 4 using while loop

let i=0
let j=name1.length-1
let flag=true

while(i<j){
    if(name1[i]!==name1[j]){
        flag=false
        break
    }
    i++
    j--
}

if(flag){
    console.log(`${name1} is a palindrome`)
}else{
    console.log(`${name1} is not a palindrome`)
}

