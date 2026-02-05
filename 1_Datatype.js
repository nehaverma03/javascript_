
// datatype- define the type of values that a variable can hold

// 1 Number datatype- represents numeric valuesboth integer and floating-point numbers
//examples 

var myFavNum = 5;
console.log(myFavNum); //number
console.log(typeof myFavNum); //to check datatype


// 2 String datatype- represents sequence of characters enclosed within single or double quotes

var myName = "Neha";
console.log(myName); //string
console.log(typeof myName); //to check datatype

// 3 Boolean datatype- represents logical values true or false

var isStudent = true;
console.log(isStudent); //boolean
console.log(typeof isStudent); //to check datatype

var isGraduated = false;
console.log(isGraduated); //boolean

//4 Undefined datatype- represents a variable that has been declared but not assigned a value or uninitialized  variable

var myCountry;
console.log(myCountry); //undefined

var myCity = undefined;
console.log(myCity); //undefined

//5 Null datatype- represents the intentional absence of any object value

var myState = null;
console.log(myState); //null

//6 symbol datatype- represents a unique and immutable primitive value often used as object property identifiers

// 7 BigInt datatype- represents integers with arbitrary precision, allowing you to work with numbers larger than the safe integer limit for the Number datatype.
var bigIntNum = 9007199254741991n;
console.log(bigIntNum);

// questions

//1 what is difference between null and undefined?
/*null is an intentional assignment of no value, whereas undefined indicates that a variable has been declared but not assigned a value.
 imagine a box (variable) that is empty (null) because you intentionally left it empty, versus a box that has never been filled (undefined) because you forgot to put anything in it.*/


//convert to string to a number 

var srt = "123";
var num = Number(srt);
console.log(num);
console.log(typeof num);

var myFav = "5";
console.log(typeof +myFav); //string
console.log(typeof Number(myFav)); //number contractor

//convert number to string
var num1 = 456;
console.log(typeof String(num1));

console.log(typeof (num1 + "")); //concatenation method

// to check if non-string value is truthy or falsy in javascript  . we can use if-else condition

var myName = "rutavi";
if (myName) {
    console.log("truthly value");
}
else {
    console.log("falsy value");
}