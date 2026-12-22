// STRING Method = allow you to manipulatenand work with text {string}

let username = " BroCode";
//  console.log(username.charAt(0));

//  console.log(username.indexof("o"));

//  console.log(username.lastIndexof("o"));

//  console.log(username.length);

 username = username.trim();
 console.log(username);

//  username = username.toUpperCase();
//  console.log(username);

//   username = username.toLowerCase();
//  console.log(username);

//  username = username.repeat(3);
//  console.log(username);


// let result = username.startsWith(" ");
// if(result){
// console.log("Your username can't begin with ' '");
// }
// else{
// console.log(userName);
//}


// let result = userName.endsWith(" ");
// if(result){
// console.log("Your username can't end with ' '");
// }
// else{
// console.log(userName);
// }


// let result = userName.include(" ");
// if(result){
// console.log("Your username can't include with ' '");
// }
// else{
// console.log(userName);
// }


let phoneNumber = "123-456-7890";
phoneNumber = phoneNumber.replaceAll("-", "/");
console.log(phoneNumber);


// let phoneNumber = "123-456-7890";
// phoneNumber = phoneNumber.padStart(15 , "0");
// console.log(phoneNumber);

// let phoneNumber = "123-456-7890";
// phoneNumber = phoneNumber.padEnd(15 , "0");
// console.log(phoneNumber);
