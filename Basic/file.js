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