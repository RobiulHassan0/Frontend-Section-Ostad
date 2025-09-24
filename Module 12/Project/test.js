const fruits = ["apple", "banana", "cherry"];

fruits.forEach((fruit, index, arr) => {
    console.log(`Index ${index}: ${fruit}`);
});

for (let i = 0; i < fruits.length; i++) {
    const fruit = fruits[i];
    const index = i;
    const arr = fruits;
    console.log(fruit, index, arr)
}

fruits.forEach((fruit, index, arr) => {
    console.log("Value:", fruit);
    console.log("Index:", index);
    console.log("Array:", arr);
});


const sayHello = function(name) {
    console.log("Hello " + name);
};

sayHello('MAYA')


const quizQuestions = [
{q: "What is 2+2?", options: ["3","4","5","6"], answer: "4"},
{q: "Which keyword declare variable in JS?", options: ["var","int","string","def"], answer: "var"},
{q: "JSON stands for?", options: ["Java Source Object Notation","JavaScript Object Notation","JavaScript Order Number","None"], answer: "JavaScript Object Notation"},
{q: "Which method adds item to end of array?", options: ["push()","pop()","shift()","unshift()"], answer: "push()"},
{q: "Which object gives browser info?", options: ["window","navigator","document","location"], answer: "navigator"},
{q: "Which method converts string to uppercase?", options: ["toLowerCase()","toUpperCase()","charAt()","slice()"], answer: "toUpperCase()"},
{q: "Which method gives current date?", options: ["Date.now()","new Date()","Math.random()","Number()"], answer: "new Date()"},
{q: "Which operator checks both value & type?", options: ["==","=","===","!=="], answer: "==="},
{q: "DOM stands for?", options: ["Document Object Model","Data Object Method","Desktop Object Manager","None"], answer: "Document Object Model"},
{q: "Which event fires when button clicked?", options: ["onload","onchange","onclick","onsubmit"], answer: "onclick"},
];

quizQuestions.forEach((item, index) => {
    console.log(index +1, item.q)
console.log("\n");
    item.options.forEach(opt => {
        console.log(opt)
    })
})