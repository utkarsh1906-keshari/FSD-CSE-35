// function = A section of reusable code
//            Declare code once , use it whenever you want 
//            call the function to execute that code

 function happyBirthday(username, age){
console.log("Happy birthday to you!");
console.log(`Happy birthday dear ${username}!`);
console.log(`You are ${age} years old`);
 }
happyBirthday("BroCode",25);
 

// function add(x,y){
//     let result = x+y;
// }

// let answer = add(2,3);
// console.log(answer);
// console.log(add(2,3));


function add(x, y){
return x + y;
}  
function subtract(x, y){
return x - y;
}
function multiply(x, y){
return x * y;
}
function divide(x, y){
return x / y;
}
console.log(divide(2, 3));


function isEven(number){

    if(number%2 === 0){
        return true;
    }
    else{
        return false;
    }
}

console.log(isEven(12));


function isValidEmail(email){
    if(email.includes("@")){
        return true;
    }
    else{
        return false;
    }
}

console.log(isValidEmail("Bro@fake.com"))


