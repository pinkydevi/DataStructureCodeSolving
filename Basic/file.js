// Given a number n, check whether it is even or odd. Return true for even and false for odd.
function  isEven(n) {
    let rem = n%2;
if(rem == 0)
{
    return true;
}
else{
    return false;
}
    
}
// Driver Code 
let n = 55;
if(isEven(n)){
   console.log("true");
}
else{
    console.log("false");
}

// Swap THe Numbers
// Without a Third Variable – Using Arithmetic Operations
// The idea is to store sum in a variable so that we can get both values without third variable.

// Let us understand with an example, a = 10, b = 20

// Store the sum of a and b in a, a = a + b = 10 + 20 = 30
// Get the original value of a and store it in b, b = a - b = 30 - 20 = 10
// Get the original value of b and store it in a, a = a - b = 30 - 10 = 20
// Final result: a = 20, b = 10


let a = 10, b= 20;
a = a+b;
b = a-b;
a = a-b;
console.log(a + ' ' + b  );

// Using Built-in Swap Methods
// We can also swap using built-in functionalities like swap() function in C++, tuple unpacking in Python, destructuring assignment in JavaScript.

function swap(x, y) {
    return [y, x];
}

let x = 10, y = 20;
[x, y] = swap(x, y);
console.log(x +' ' + y);