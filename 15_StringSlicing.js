//string slicing = creating a substring 
//                            from a portion of another string
//                            string.slice(start, end)

// ----------- EXAMPLE 1 -----------
const fullName = "Broseph Code";

// let firstName = fullName.slice(0, 3);
// let lastName = fullName.slice(4, 8);

let firstName = fullName.slice(0, fullName.indexOf(" "));
let lastName = fullName.slice(fullName.indexOf(" "));


console.log(firstName);
console.log(lastName);



// ----------- EXAMPLE 2 -----------

const email = "Bro1@gmail.com";

let username = email.slice(0, email.indexOf("@"));
let extension = email.slice(email.indexOf("@") + 1);

console.log(username);
console.log(extension);