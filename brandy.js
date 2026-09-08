console.log("hello world")
 let  g = 7
      y = 2
        console.log(g+y)
        console.log(g/y)
        console.log(g*y)
        console.log(g-y)

let prices = [2000, 5000, 1000, 2000]
let total = 0
for(let i=0; i<prices.length; i++){
    total=total + prices[i]
}            
console.log(total)

 

let correctUsername = "samuel";
let correctPassword = "sam123";

let username = ""
let password = ""

while(username!== correctUsername || password!== correctPassword){
    username = prompt("Enter username");
    password = prompt("Enter password");

 if (username != correctUsername && password != correctPassword){
    alert("wrong username and password!");
}else if(username === correctUsername && password === correctPassword){
console.log("welcome to profile!");
}
}

let k = Number(prompt("Enter the first number"));
let operator = prompt("Enter an operator (+ - * /)");
let e = Number(prompt("Enter the second number"));
let result;
if (operator === "+"){
    result= k + e;
}
else if (operator === "-"){
    result= k - e;
}
else if (operator === "*"){
    result= k * e;
}
else if (operator === "/"){
    result= k / e; 
}
alert ("The result is: " + result);

// de-structuring //
const student = {
    name: "florence",
    score1: 90,
    dept: "frontend"
}
const {name, score1, dept}=student;
console.log(name, score1, dept)
console.log(score1)

// spread //
const fruits = ["mango", "orange", "apple", "coconut", "pineapple"]
const morefruits = [...fruits, "watermelon", "pawpaw"]
console.log (morefruits)

// rest //
const student2 = {
    name1: "florence",
    score2: 50,
    dept: "frontend",
    food: "garri",
    color: "red"
}
const {name1,...otherinfo} = student2;
console.log(name1, otherinfo);

// template neutrals // 
let name3 = 'Deborah';
console.log(`Hi, i'm ${name3}`)

// MOD //
let paragraph= document.getElementById("red");
paragraph.style.color = "red"

// getElementById //
let button = document.getElementById("press");
button.addEventListener("click",function(){
    button.style.backgroundColor = "red";
    button.textContent = "Don't click here"
})

// querySelector //
let h1 = document.querySelector(".weab");
h1.style.color = "red"

// querySelectorAll //
let allBtn =document.querySelectorAll(".numBtn");
allBtn.forEach(function(btn){
btn.addEventListener("click", function(){
alert("you clicked " + btn.textContent)
});
});

//get innerhtml //
let box = document.getElementById ("box");
console.log(box.innerHTML);

//set innerhtml //
// let box = document.getElementById("box").innerHTML = "hello guys" //

let img = document.getElementById("img")
img.addEventListener("click", function(){
    img.setAttribute("src", "Brand-images/model-8.png")
})

let input = document.getElementById("input");
let output = document.getElementById("output");
input.addEventListener("keyup", function(event){
    output.innerHTML = "You typed :" + event.target.value;
});

// preventDefault //
let forms = document.getElementById("forms");
forms.addEventListener("click", function (event){
    event.preventDefault();
})
let email = document.getElementById ("email");
if (email === ""){
}
else{
    alert("fill email");
}

// set timeout //
setTimeout (function(){
    alert("This would show after 5 seconds");
}, 5000);
// set interval //
setInterval(function(){
    alert("Blink")
},10000)



 button = document.getElementById("tap");
button.addEventListener("click",function(){
    button.style.backgroundColor = "red";
    button.textContent = "No login";
})

// 1i //
let lenght = 10
let width = 5
let area = lenght * width
console.log(area)

// 1ii //
let celsius = 100
let formula = (celsius * 9/5) + 32;
console.log(formula)

// 2i //
let ingredients = ["tomato", "garlic", "onions", "bell-pepper", "ginger"];
ingredients.push("maggi");
console.log(ingredients)

ingredients.pop("ginger");
console.log(ingredients)

ingredients.unshift("salt");
console.log(ingredients)

ingredients.shift("");
console.log(ingredients)

ingredients.splice(2,3, "butter");
console.log(ingredients)

ingredients.slice("2,3");
console.log(ingredients)

// 2i //
let Name = 'teni';
let age = "10";
let occupation = "worker";
console.log("hello i'm " + Name);
console.log(`i am ${age}`);
console.log(`i am a ${occupation}`);

let fruits1 = ["mango", "banana", "orange", "apple"];
fruits1.splice(1,1, "kiwi")
console.log(fruits1);

let cars = ["toyota",  "lexus", "porsche"];
cars.push("gle")
console.log(cars)

cars.slice(1,2);
console.log(cars);