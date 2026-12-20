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





// explicit typecasting
let x = 10, y = "20";

console.log(x + y); // 1020
console.log(x + Number(y)); // 30
console.log(String(x) + Number(y)); // 1020
console.log(Boolean(x) + Number(y)); // 21
console.log(String(20) + true * Boolean(50) - false); // 201
console.log("201" - false); // 201
console.log(Number("20") * Number("hi")); // NaN




