
// ==============================
// Quiz Data & Settings
// ==============================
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

const quizDuration = 20 * 60;
const startDate = new Date("2025-09-15");
const endDate = new Date("2025-09-25");

const maxAttempts = 10;

let timerInterval , timeLeft = quizDuration;
 
window.onload = function(){
const user = JSON.parse(localStorage.getItem('quizUser'));
const attempts = parseInt(localStorage.getItem('quizAttempts'));
const result = localStorage.getItem('quizResult');

    if(user && attempts >= maxAttempts){
        showResultPage('You have already completed 10 attempts.')
    }
};

// LOGIN Handle

document.getElementById('loginForm').addEventListener('submit', function(e){
    e.preventDefault();
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    // alert(username + email)
    localStorage.setItem('quizUser', JSON.stringify({username, email}));
    startQuiz();
})

function startQuiz(){
    // alert('Quiz Start')
    document.getElementById("loginPage").classList.add('hidden');
    document.getElementById("quizPage").classList.remove('hidden');
    loadQuiz();
    startTimer();
}

// Loading Quiz
function loadQuiz(){
    const quizForm = document.getElementById('quizForm');
    quizForm.innerHTML = '';
    quizQuestions.forEach((item, index) =>{
        const div = document.createElement('div');
        div.classList.add('question');
        div.innerHTML = `<p>${index + 1}. ${item.q} </p>`
        
        item.options.forEach(opt => {
            const label = document.createElement("label");
            label.innerHTML = `<input type= "radio" name = "q${index}" value="${opt}"> ${opt}`;
            div.appendChild(label);
        });

        quizForm.appendChild(div)
    })
}

// Submition of Quiz

document.getElementById('submitBtn').addEventListener('click', submitQuiz);
function submitQuiz(){
    clearInterval(timerInterval);
    const form = document.getElementById('quizForm');
    let score = 0;
    quizQuestions.forEach((item, index) =>{
        const ans = form[`q${index}`] ?.value;
        if(ans === item.answer) score++;
    });

    // Date validation
    let toDay = new Date();
    if(toDay < startDate || toDay > endDate){
        score = score / 2;
    }

    // save attempts  
    let attempts = parseInt(localStorage.getItem("quizAttempts") || '0');
    attempts++;
    localStorage.setItem('quizAttempts', attempts);

    localStorage.setItem('quizResult', `${score}/${quizQuestions.length}`);
    showResultPage(`${score}/${quizQuestions.length}`);
}

// Show Result 
function showResultPage(result){
    document.getElementById('quizPage').classList.add('hidden');
    document.getElementById('resultPage').classList.remove('hidden');
    document.getElementById('loginPage').classList.add('hidden');

    const attempts = localStorage.getItem('quizAttempts') || 0;
    document.getElementById('attemptInfo').textContent = `Attempts : ${attempts}/${maxAttempts}`;
    document.getElementById('result').textContent = `You Scored ${result}`;
}

// logOut

document.getElementById('logoutBtn').addEventListener('click',()=>{
    localStorage.clear();
    location.reload();
});



// ==============================
// Timer
// ==============================
function startTimer(){
const timerEl = document.getElementById("timer");
timeLeft = quizDuration;
timerInterval = setInterval(()=>{
    if(timeLeft <= 0){
    clearInterval(timerInterval);
    submitQuiz();
    } else {
    let min = Math.floor(timeLeft / 60);
    let sec = timeLeft % 60;
    timerEl.textContent = `Time left: ${min}:${sec<10?"0"+sec:sec}`;
    timeLeft--;
    }
},1000);
}


