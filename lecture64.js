// element selectors = Methods used to target and manipulate HTML elements 
//                                     They allow you to select one or multiple HTML elements
//                                     from the DOM (Document Object Model)

// 1. document.getElementById()                 // ELEMENT OR NULL
// 2. document.getElementsClassName()  // HTML COLLECTION
// 3. document.getElementsByTagName() // HTML COLLECTION
// 4. document.querySelector()                    // FIRST ELEMENT OR NULL
// 5. document.querySelectorAll()               // NODELIST

// ---------- getElementById() ----------
const myHeading = document.getElementById("my-headingg");
// myHeading.style.backgroundColor = "lightblue";
// myHeading.style.textAlign = "center";

console.log(myHeading);
// If i misspelled the id name ("my-heading") to ("my-headingg"), it will return null. If id is correct, it will return the element with that id.



// ---------- getElementsByClassName() ----------
const fruits = document.getElementsByClassName("fruits");

// fruits[0].style.backgroundColor = "lightgreen";
for(let fruit of fruits){
    fruit.style.backgroundColor= "lightgreen";
}

Array.from(fruits).forEach(fruit => {
    fruit.style.backgroundColor = "lightgreen";
});     // Array.from() method creates a new, shallow-copied Array instance from and array-like or iterable object. In this case, it converts the HTMLCollection into an array so that we can use forEach() method on it.

console.log(fruits);
// if I misspelled the class name ("fruits") to ("fruit"), it will return an empty HTMLCollection. If class name is correct, it will return the elements with that class.



// ---------- getElementsByTagName() ----------

const h4Elements = document.getElementsByTagName("h4");
const liElements = document.getElementsByTagName("li");

Array.from(h4Elements).forEach(h4Element => {
    h4Element.style.backgroundColor = "yellow";
});

Array.from(liElements).forEach(liElement => {
    liElement.style.backgroundColor = "lightgreen";
});




// ---------- querySelector() ----------

const element = document.querySelector("li");

element.style.backgroundColor = "yellow";


 

// ---------- querySelectorAll() ----------
// NodeList h iska khud ka foreach h 

const foods = document.querySelectorAll("li");

foods.forEach(food => {
    food.style.backgroundColor = "yellow"
});

