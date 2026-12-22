// callback = a function that is passed as an argument to another function

// used to handle asynchronous operations
//  1. Reading a file 
// 2. Making a network request
// 3. Interacting with databases

// "Hey, when you're done, call this function"


hello(goodbye);


function hello(callback){
    console.log("hello");
    callback();
}



function goodbye(){
    console.log("goodbye");
}


//======================Example 2========================
 
add (5, 10, displayResult)
function add(num1, num2, callback){
    let result = num1 + num2;
    callback(result);
}
function displayResult(result){
    console.log("The result is: ", result);
}                
