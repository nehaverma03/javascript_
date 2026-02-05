/*
Array - is an abject used to store similar types of elements.

 three main ways to create an array in javascript
    1. using array literal
    2. using array constructor
    3. using Array.of() method
1. using array literal- most common way to create an array

let fruits = ["apple", "banana", "orange"];
console.log(fruits);
console.log(typeof fruits); //object
console.log(Array.isArray(fruits)); //to check if it is an array

2. using array constructor-
var colors = new Array("red ", "green", "blue");
console.log(colors);
console.log(typeof colors); //object
console.log(Array.isArray(colors)); //to check if it is an array

3. using Array.of() method-

var numbers = Array.of(1, 2, 3, 4, 5);
console.log(numbers);
console.log(typeof numbers); //object
console.log(Array.isArray(numbers)); //to check if it is an array

accessing array elements- we can access array elements using their index. Index starts from 0.
let fruits = ["apple", "banana", "orange"];
console.log(fruits[0]);
console.log(fruits[1]);

modifying array elements- we can modify array elements by assigning a new value to a specific index.
let fruits = ["apple", "banana", "orange"];
fruits[1] = "grape";
console.log(fruits);


5 .Array traversal- we can traverse an array using loops.

1. using for of loop-

let fruits = ["apple", "banana", "orange"];
for(let fruit of fruits){
    console.log(fruit);
}//easy to use than for loop

//2. using for loop-

let colors = ["red", "green", "blue"];
for (let i = 0; i < colors.length; i++) {
    console.log(colors[i]);
}

2 for in loop - used to iterate over the enumerable properties of an object. It is not recommended to use for arrays as it may lead to unexpected results.

let fruits = ["apple", "banana", "orange"];
for (let index in fruits) {
    console.log(index);
}

3 using forEach() method- it is an array method that executes a provided function once for each array element.
let fruits = ["apple", "orange", "kivi", "lemon", "banana"];
fruits.forEach((curElement, index, array) => {
    console.log(`${curElement} ${index}`);
});

4 map method - it is an array method that creates a new array populated with the results of calling a provided function on every element in the calling array.
let fruits = ["apple", "orange", "kivi", "lemon", "banana"];

const myFav = fruits.map((curElement, index, array) => {
    //console.log(`${curElement} ${index}`);
    return ` my fav friut is ${curElement} ${index}`;
    //console.log(array);

});
console.log(myFav);

1 .push() method- used to add one or more elements to the end of an array and returns the new length of the array.

let fruits = ["apple", "banana"];
fruits.push("orange");
console.log(fruits);

2. pop() method- used to remove the last element from an array and returns that element.

let fruits = ["apple", "banana", "orange"];
let removedFruit = fruits.pop();
console.log(fruits);

let fruits = ["apple", "banana", "orange"];
//let removedFruit = fruits.pop();
console.log(fruits.pop());
console.log(fruits);

3. shift() method- used to remove the first element from an array and returns that element.

let fruits = ["apple", "banana", "orange"];
let removedFruit = fruits.shift();
console.log(fruits);

4. unshift() method- used to add one or more elements to the beginning of an array and returns the new length of the array.
let fruits = ["banana", "orange"];
fruits.unshift("apple");
console.log(fruits);

let fruits = ["apple", "banana", "orange"];
fruits.unshift("mango", "grape");
console.log(fruits);

SPLICE METHOD - used to add or remove elements from an array.
let fruits = ["apple", "banana", "orange", "mango"];
//fruits.splice(starting index, number of elements to be removed, elements to be added);
fruits.splice(2, 1, "grape", "kiwi");
console.log(fruits);


INDEXOF METHOD - used to find the index of a specific element in an array. It returns -1 if the element is not found.

let fruits = ["apple", "banana", "orange", "mango"];
let index = fruits.indexOf("orange");
let index2 = fruits.indexOf("grape");
console.log(index2); //-1
console.log(index); //2

lastIndexOf METHOD - used to find the last index of a specific element in an array. It returns -1 if the element is not found.

let numbers = [1, 2, 3, 4, 3, 5];
let lastIndex = numbers.lastIndexOf(3);
let lastIndex = numbers.lastIndexOf(3, 3);
console.log(lastIndex); //4

includes METHOD - used to check if an array contains a specific element. It returns true or false.

let fruits = ["apple", "banana", "orange"];
let hasBanana = fruits.includes("banana");
let hasGrape = fruits.includes("grape");
console.log(hasBanana);

Q1, add december to the end of the array months = ["jan", "march", "april", "june", "july"];

let months= ["jan", "march", "april", "june","july"];
months.push("december");
console.log(months);

Q2, what is the return value of the slice method?
The slice method returns a new array containing the selected elements from the original array, without modifying the original array.

3 upfate "march" to "March" in the array months = ["jan", "march", "april", "june", "july"];

let months= ["jan", "march", "april", "june","july"];
months[1] = "March";
console.log(months);

-----------filter method -
creates a new array with all elements that pass the test implemented by the provided function.

let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let evenNumbers = numbers.filter((curElement) => {
    return curElement >7;
});
console.log(evenNumbers);

findindex method - returns the index of the first element in the array that satisfies the provided testing function. Otherwise, it returns -1.

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const result = numbers.map((curElement) => curElement * 2);
console.log(result);

const firstEvenIndex = result.findIndex((curElement) => {
    return curElement > 3;
});
console.log(firstEvenIndex);


Q. sort method - sorts the elements of an array in place and returns the sorted array.

let fruits = ["banana", "apple", "orange", "mango"];
fruits.sort();
console.log(fruits);

Q.compare method - used to sort numbers in ascending or descending order.

let numbers = [1, 2, 3, 5, 25, 10];
numbers.sort((a, b) => {
    // if (a > b) return 1; //ascending order
    if (a < b) return -1;
});
console.log(numbers);

Q.reduce method - executes a reducer function (that you provide) on each element of the array, resulting in a single output value.




*/


//


















