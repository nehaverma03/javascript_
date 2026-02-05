/* 
string methods in javascript

 string -  created using single quotes, double quotes or backticks.
  
 const str = "Hello, World!";
 console.log(str);
 console.log(typeof str); //string

 there are several string methods in javascript. some of the commonly used string methods are:

    1. length - returns the length of the string.
    const str = "Hello, World!";
console.log(str.length);
console.log(typeof str); //string   

2. escape character - used to represent special characters in a string.

const str = "He said, \"Hello, World!\"";
console.log(str);

let text = "my name is \'neha verma\' i am a \"software developer\"."
console.log(text);


2. string search methods - used to search for a specific substring within a string.
    1. indexOf() - returns the index of the first occurrence of a specified substring. if not found, it returns -1.

    const str = "Hello, World!";
console.log(str.indexOf("World"));

lastIndexOf() - returns the index of the last occurrence of a specified substring. if not found, it returns -1.
    const str = "Hello, World! Welcome to the World!";
console.log(str.lastIndexOf("World"));

3.search() - searches a string for a specified value and returns the position of the match.

const str = "Hello, World!";
console.log(str.search("World"));

4 match() - searches a string for a specified value and returns an array of matches.

const str = "The rain in SPAIN stays mainly in the plain";
console.log(str.match(/ain/g));

5 matchAll() - returns an iterator of all results matching a string against a regular expression.


*/







