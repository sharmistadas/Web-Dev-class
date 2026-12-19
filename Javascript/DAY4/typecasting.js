//implicit typecasting 

let a = 10, b = "20";
console.log(a + b); // 1020
console.log(a * b); // 200
console.log(a - b); // -10
console.log(b / a); // 2
console.log(b % a); // 0
console.log(a + true); // 11
console.log(a + true * "hi"); // NaN
console.log(b * 2 + true * false - 8); // 32
console.log("hi" + true + 5 * true - false); // NaN
console.log(8 * true + 5 * a - "5" + true); // 54
// console.log(8 + 50 - "5" + true);
// console.log(58 - "5" + true);
// console.log(53 + true);

console.log(true*false-"false"+9*5-false);//NaN


