/*//This is string because any textual value we can't write without doudle or single quotes
console.log("This is string");
//In javascript there are three type of variables. variable is a space in which we can store our values.
//Number:1 Variable
var name = Arsalan;
//Number:2 Variable
let age = 18;
//Number:3 variable
const person = 135;
//Arrays in js collections of items
let names = ["salman", "hamza", "arsalan"];
console.log(names);
let marks = [96, 75, 89];
console.log(marks);
//.length Array
let info = ["salman", 24, "Peshawar"];
console.log(info.length);
//.tostring Array
const fruits = ["Banana", "Orange", "Apple", "Mango"];
let fruit = fruits.at(2);
//.at Array
const students = ["Asad", "Fahad", "Saad", "Hamza"];
let student = students.at(2);
//.join Array
const locations = ["Peshawar", "China", "England", "Canada", "India"];
let location = locations.join("*");
//.pop Array
const prices = ["90", "50", "80", "70"];
let price = prices.pop();
//.push Array
const members = [1, 2, 3, 4, 5, 6, 7, 8, 9];
let member = members.push(10);
//.shift Array
const papers = ["maths", "english", "computer science", "physics"];
let paper = papers.shift();
//.unshift Array
const cars = ["toyota", "bmw", "civic", "honda"];
let car = cars.unshift("GTR");
//.delete Array
const players = ["noman", "waseem", "afridi", "kamran"];
let player = players.delete(0);
//.concat Array
const games = ["free fire", "pubg", "tekken take"];
const guns = ["AK", "AWM", "mp40", "mp5", "m1887"];
let game = games.concat(guns);
//.copyWithin Array
const countries = ["pakistan", "america", "afganistan", "china"];
let country = countries.copyWithin(2, 0);
//.flat Array
const places = ["peshawar", "mardan", "charsada", "pubi",['apple','mango',['azmat','arsalan']]];
let place = places.flat();
//.splice Array
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
let number = numbers.splice(10, 11, 12, "fahad");
//.toSpliced Array
const followers = [1800, 748, 568, 200];
let follower = followers.toSpliced(0, 1);
//.slice Array
const buildings = [1, 2, 3, 4, 5, 6, 7, 8, 9];
let building = buildings.slice(1, 3);*/

// const bag = {
//   color: "black",
//   pockets: 2,
//   sidePockets: 2,
//   size: "medium",
//   books: ["maths", "english", "science"],
//   owner: {
//     name: "Arsalan",
//     age: 18,
//     hobbies: ["games", "gym"],
//     identity: {
//       type: "cnic",
//       idNumber: "157488754",
//     },
//   },
// };

// let detail = `THe owner ${bag.owner.name} of bag size ${bag.size} with color ${
//   bag.color
// } and pockets ${
//   bag.pockets + bag.sidePockets
// } and studing books ${bag.books.join()} his identity ${
//   bag.owner.identity.type + ":" + bag.owner.identity.idNumber
// }`;
// console.log(detail);

const car = {
  color: "blue",
  wheels: 4,
  sideDoors: 2,
  size: "large",
  engine: "2500cc",
  modes: ["driving mode", "sport mode", "normal mode"],
  owner: {
    name: "Arsalan",
    age: 34,
    bussiness: "car barganing",
    income: "3 million per month",
    identity: {
      type: "CNIC",
      idNumber: "78735832549",
      holdingSeat: "CEO",
    },
  },
};

let detail = `The owner of a car is ${car.owner.name} its color is ${
  car.color
} of  ${car.size} size it has ${car.wheels} wheels and ${
  car.engine
} engine and it has also having modes like ${car.modes.join()} and the car owner identity ${
  car.owner.identity.type + ":" + car.owner.identity.idNumber
} he is a ${
  car.owner.identity.holdingSeat
} of a company which runs a family bussiness of ${
  car.owner.bussiness
} worth of ${car.owner.income}. `;
console.log(detail);

//Functions

function sum(x, y) {
  console.log(x + y);
}

console.log(500 + 100);

function subtract(x, y) {
  console.log(x - y);
}

console.log(600 - 500);

function multiply(x, y) {
  return x * y;
}

console.log(4 * 4);

//Arrow Functions

// arrowSum
const arrowSum = (a, b) => {
  console.log(a + b);
};

console.log(7 + 7);

// arrowSubtract
const arrowSubtract = (a, b) => {
  console.log(a - b);
};

console.log(7 - 7);

// arrowMultiply
const arrowMultiply = (a, b) => {
  console.log(a * b);
};

console.log(7 * 7);

// arrowDivide
const arrowDivide = (a, b) => {
  console.log(a / b);
};

console.log(7 / 7);

// let btn = document.getElementById("btn");

// btn.addEventListener("click", () => {
//   console.log("button was clicked");
// });

// let div = document.getElementById("div");

// div.addEventListener("mouseover", () => {
//   console.log("You are in the box");
// });

const myCar1 = {
  color: "red",
  model: "toyota",
  year: 2020
};
const myNewCar = { ...myCar1, color: "blue", model: "honda" };
console.log(myNewCar);
const myArray = [1, 2, 3, 4, 5];
const myNewArray = [...myArray, 6, 7, 8];
console.log(myNewArray);
const myObject = {
  name: "Arsalan",
  age: 18,
  hobbies: ["gaming", "coding"]
};

const myNewObject = { ...myObject, city: "Peshawar", country: "Pakistan" };
console.log(myNewObject);

// Example class: Car
class Car {
  constructor(color, model, year) {
    this.color = color;
    this.model = model;
    this.year = year;
  }
  displayDetails() {
    console.log(`Car: ${this.color} ${this.model} (${this.year})`);
  }
}

const car1 = new Car("black", "BMW", 2022);
car1.displayDetails();

let snack= {
  name: "Chips",
  flavor: "Spicy",
  price: 50,
  quantity: 10,
  isAvailable: true,
  displaySnackInfo: function() {
    console.log(`Snack: ${this.name}, Flavor: ${this.flavor}, Price: ${this.price}, Quantity: ${this.quantity}, Available: ${this.isAvailable}`);
  }
}
snack.displaySnackInfo();

let str = "Hello, World!";

if(str.includes("World")) {
  console.log("The string contains 'World'");
}else{
  console.log("The string does not contain 'World'");
}

let owner = {
  name: "Arsalan",
  age: 34,
  business: "car bargaining",
  income: "3 million per month",
  identity: {
    type: "CNIC",
    idNumber: "78735832549",
    holdingSeat: "CEO",
  },
};

let ownerDetail = `The owner of the car is ${owner.name}, aged ${owner.age}, running a business of ${owner.business} with an income of ${owner.income}. His identity type is ${owner.identity.type} with ID number ${owner.identity.idNumber} and holds the position of ${owner.identity.holdingSeat}.`;
console.log(ownerDetail); 

let weather = "cool";

if (weather === "cool") {
  console.log("The weather is cool today.");
}  else if (weather === "hot") {
  console.log("The weather is hot today.");
};

  let number = 7;

if(number%2===0){
  console.log("The number is even.");
}else{
  console.log("The number is odd.");
}

for(let i = 1; i <= 10; i++){
  console.log(i);
};

for(let i=0; i<=5;i++){
  console.log("Hello World");
}

let i =1;

while(i<=10){
  console.log(" i love You ")
  i++;
}

let n = 0;

do{
  console.log(n);
  n++;
} while(n <= 20);

let person = {
  name : "arsalan",
  age : 20,
  marks : 45885,
};

for(let key in person){
  console.log(key +":"+person[key]);
}
// const fruit =["mango","apple","orange"]

// for(let fruit of fruits){
//   console.log
// }

const friends ="Arsalan";

for(let char of friends ){
  console.log(char)
}

let str1 = "hello world."
console.log(str1.toUpperCase())

let heros = ["spiderman", "superman", "batman", "hulk", "docter strange"]

for(let idx = 0; idx < heros.length;idx++){
  
  console.log(heros[idx]);
}

let l = ["salman", "hamza", "arsalan", "haroon"];
console.log(l.push("uzair"));
console.log(l.pop());
console.log(l.unshift("markhor"));
console.log(l.shift());
console.log(l.slice(1,3));
console.log(l.splice(0,1,3))
console.log(l);

let nums1 = [1, 2, 3];
let square = nums1.map(x => x * x);  // [1, 4, 9]
console.log(nums1);

let nums2 = [1, 2, 3, 4];
let even = nums2.filter(x => x % 2 === 0);  // [2, 4]
console.log(nums2);

let nums3 = [1, 2, 3, 4];
let firstEven = nums3.find(x => x % 2 === 0);  // 2
console.log(nums3);

let fruits = ['apple', 'banana'];
fruits.forEach(fruit => console.log(fruit));
console.log(fruits);

let arr1 = [1, 2, 3];
arr1.includes(2);   // true
console.log(arr1);

let arr2 = [1, 2, 3];
arr2.indexOf(2);   // 1
console.log(arr2);

let arr3 = [1, 2, 3, 4];
let part = arr3.slice(1, 3);   // [2, 3]
console.log(arr3);

let arr4 = [1, 2, 3, 4];
arr4.splice(1, 2);  // removes 2 items from index 1 → [1, 4]
console.log(arr4);

let arr5 = ['a', 'b', 'c'];
let str2 = arr5.join('-');   // 'a-b-c'
console.log(arr5);

let a = [1, 2];
let b = [3, 4];
let c = a.concat(b);   // [1, 2, 3, 4]
console.log(c);

// let nums4 = [1, 2, 3];
// let sum = nums4.reduce((acc, val) => acc + val, 0);  // 6

let arr6 = [3, 1, 2];
arr6.sort();   // [1, 2, 3]
console.log(arr6);

let arr7 = [1, 2, 3];
arr7.reverse();   // [3, 2, 1]
console.log(arr7);

// let name =prompt("Enter your name.");


// if(name === "Arsalan"){
//   console.log("Welcome my lord its my honor to to serve you")
// }  else {
//   alert(" chea katak boom lare sara da famly.")
// } 

// let age = prompt("Enter your age");

// if(age>=18){
//   console.log("ta masara sagerde waka de ta wae agate bagate")
// } else{
//   alert("juce pelado mosamme ka mood of haa mayra  ")
// }
let arr =[2,2,2,3,4,5,6];

console.log(arr.push(3));
console.log (arr.unshift());
// console.log(arr.map());
// console.log(arr.length)
// console.log(arr.filter(1.4))
const arr9 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

let newArr0 = arr9.map((arritem)=>{
  return arritem *2
});


console.log(newArr0);


function checkEvenOdd(number) {
  if (number % 2 === 0) {
    console.log(number + " is Even");
  } else {
    console.log(number + " is Odd");
  }
}

// Example usage
checkEvenOdd(5);  // Output: 5 is Odd
checkEvenOdd(10); // Output: 10 is Even


let r =1;
let s= 5;

console.log(r+s);


// const btn= document.getElementById("btn");

// btn.addEventListener('click' ,()=>{
//   btn.classList.add("bg-green")
//   alert("You clicked the button")
// })

// const box = document.querySelector('.box');
// box.addEventListener("mouseenter",()=>{
//   box.textContent ="Hello"
//   box.classList.add('small')
//   console.log("hover working")
// })


// const btn2 = document.querySelector("#btn2");

// btn2.addEventListener("click",()=>{
//   if(btn2.classList.contains('red')){
//     btn2.classList.add("green")
//   }else {
//     btn2.classList.add("red")
//   }
//   if(btn.classList.contains("red")){
//     console.log("you clicked one time");
//   }  else {
//     // btn2.classlist.contains("green")
//       console.log("you clicked 2 time")
//   }   
// });


const price = 3000;

if (price >= 7000){
  console.log("i can't affort it bro")
} else {
  console.log("big money never comes clean")
}

let fullName = "Arsalan Ahmad";

if(fullName === "Arsalan Ahmad"){
  console.log("good");
}else {
  console.log("my bad")
}

class Car4{
  constructor(brand,model){
    this.brand= brand;
    this.model= model;
  }
  start()  {
  console.log( `${this.brand} ${this.model}this is starting.`)
  }

  stop()  {
    console.log(`${this.brand} ${this.model}this is stoping`)
  }
}

const myCar = new Car4("toyota","corolla");

myCar.start();
myCar.stop();

class person1 {
  constructor(name){
    this.name = name;
    this.car="rolls"
  }
  greet(){
    console.log(`hello my name is ${this.name}`)
  }
  addLastName(){
    this.name=this.name+ ' khan'
  }
}


const uzair= new person1('uzair')
const arsalan = new person1("arsalan")
{
  name:"uzair"
}
uzair.addLastName()
uzair.name

class Animal{
  constructor(name){
    this.name=name;
  } 
  speak(){
    console.log(`${this.name}makes a sound.`)

  }
}

class Dog extends Animal{
  speak(){
    console.log(`${this.name} barks.`)
  }
}
let dog = new Dog("Rex");
dog.speak();

class Person{
  constructor(name){
    this.name=name;
  }
  greet(){
    console.log(`hello my name is ${this.name}`)
  }
  addLastName(){
    this.name=this.name+ ' khan'
  }
}
person1.prototype.greet = function(){
  console.log(`hello my name is ${this.name}`)
}
person1.prototype.addLastName = function(){
  this.name=this.name+ ' khan'
}

class User{
 constructor(username,birthDate){
  this.name=username;
 this.birthDate=birthDate;
 }
 ageInDays(){
  const ageInMs = new Date() - new Date(this.birthDate)
  const ageInDays = ageInMs / (1000 * 60 * 60 * 24)
  return Math.floor(ageInDays)
 }

}
const user1 = new User('uzair',"2002-09-10");
console.log("your age in days",user1.ageInDays());
user1.name='Uzair';
console.log(user1.name);

class Price{
  constructor(price){
    this.price=price;
  }
  getDiscountedPrice(discount){
    return this.price - (this.price * discount) / 100
  }
}
const price1 = new Price(100);
console.log(price1.getDiscountedPrice(10));

  
// a = 5;
// b = 6;
// try{
// c = a + d;
// }catch(err){
// console.log(err)
// }
// console.log(c);

let name = "Arsalan";
let age = 18;
let marks = 90;
let position = "Student";


console.log(`my name is ${name} and my age is ${age} and my marks are ${marks} and my position is ${position}`);


const bro ={
  name:"Uzair",
  age: 23,
  marks:90,
  position:"Student"
}
console.log(`my bro name is ${bro.name} and his age is ${bro.age} and his marks are ${bro.marks} and his  position is ${bro.position}`);


const logo= "Uzair";
const company = 23;
const market = 90;
const position1 = "Student";
console.log(`my name is ${logo} and my age is ${company} and my marks are ${market} and my position is ${position}`);


  // const d = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  // console.log(d);  

  const d = new Date();
  console.log(d);

  const date = new Date();
  console.log(date.toLocaleString());

  function asyncFunction() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Async operation completed");
        }, 2000);
    }); 
  }

  async function callAsyncFunction() {
    const result = await asyncFunction();
    console.log(result);
  }


  const str9 = "hello"
  const str8 = "12345"

  console.log(str9 + str8) // false
  console.log(str9 == str8)  // false
  console.log(Object.is(str9, str8)) // false
