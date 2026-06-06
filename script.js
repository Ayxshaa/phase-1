//normal text -> console.log("Hello");
// warning text -> console.warn("Hello")
// error print -> console.error("Error")

// var a = prompt("jsfh");
// console.log(a);


// var maths = Number(prompt("Enter Math marks : "))
// var phy = Number(prompt("Enter Phy marks : "))
// var Chem = Number(prompt("Enter Chem marks : "))

// let avg = (maths+phy+Chem)/3;

// if(avg>=45){
//     console.log(`${avg} is this and pass`);
    
// }
// else{
//     console.log("Fail");
    
// }


// var a = 1;
// console.log('loop k pehle');

// while (a<5) {
//     console.log(`a is ${a}`);
//     a++;    
    
// }

// console.log('loop k baad');


// let num = Number(prompt("Enter num : "))
// var a =1;
// while (a<=num) {
//     if(a%2 == 0){
//         console.log(a);
//     }
//     a++;
// }

// let num = Number(prompt("Enter num : "))
// var a =1;

// while (a<=10) {
//     console.log(`${num} X ${a} = ${a*num}`);
//     a++;
// }

// do{
//     var pass = prompt("Enter password")
// }while(pass != 'ayesha')
//     console.log("Welcome");
    

// let s = 'hello5'

// console.log(s.slice(1 , 5));

// console.log("5" + 2);

// console.log("5" - 2);

// console.log(true + 1);


// let num = "123abc";

// let a = Number(num)
// console.log(typeof(a));

// parseInt() reads the string from left to right and extracts the integer until it encounters
//  a non-numeric character.

// console.log(parseInt("500.0"));

// let num1 = 4;
// let num2 = 10;

// console.log(num1+num2);


// console.log(25%4);


// Exponential Operator in JavaScript
// The exponentiation operator (**) in JavaScript
//  is used to raise the first operand to the power of the
//   second operand. It is equivalent to Math.pow() but also accepts BigInts as operands.
// let base = 2;

// let exp = 8;

// let ans = base ** exp;

// console.log(ans);


//******************STRING******************** */

let name = "Ayesha"
let age = 21;


console.log(name.length);
console.log(name.toUpperCase());
console.log(name.toLowerCase());
console.log(name.includes());
console.log(name.slice(6));

let string = "mai ek apple hu"
console.log(string.replace("apple", "mango"));

let a = "HTML,CSS,JS";

console.log(a.split(" , "));

console.log("             ayesha         ".trim())

console.log("hi".repeat(5));

console.log(name.charAt(0));


console.log(`My name is ${name} and I am ${age} years old`);


