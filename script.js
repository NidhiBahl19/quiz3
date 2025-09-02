const questionContainer = document.getElementById('question-container');
const questionText = document.getElementById('question-text');
const answerButtons = document.getElementById('answer-buttons');
const resultContainer = document.getElementById('result-container');
const scoreElement = document.getElementById('score');
const scoreText = document.getElementById('score-text');
const timerElement = document.getElementById('timer');
const highscoreText = document.getElementById('highscore-text');
const restartBtn = document.getElementById('restart-btn');

let currentQuestionIndex = 0;
let score = 0;
let timer = 10;
let timerInterval;
let highscore = localStorage.getItem('highscore') || 0;

highscoreText.innerText = highscore;

const questions = [
    {
        question: 'What is the capital of France?',
        answers: [
            { text: 'Berlin', correct: false },
            { text: 'Madrid', correct: false },
            { text: 'Paris', correct: true },
            { text: 'Rome', correct: false }
        ]
    },
    {
        question: 'What is 2 + 2?',
        answers: [
            { text: '4', correct: true },
            { text: '3', correct: false },
            { text: '5', correct: false },
            { text: '6', correct: false }
        ]
    },
    {
        question: 'What is the color of the sky?',
        answers: [
            { text: 'Green', correct: false },
            { text: 'Blue', correct: true },
            { text: 'Red', correct: false },
            { text: 'Yellow', correct: false }
        ]
    }
];

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    scoreText.innerText = score;
    resultContainer.classList.add('hide');
    questionContainer.classList.remove('hide');
    showQuestion(questions[currentQuestionIndex]);
}

function showQuestion(question) {
    questionText.innerText = question.question;
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }

    question.answers.forEach(answer => {
        const button = document.createElement('button');
        button.innerText = answer.text;
        button.classList.add('btn');
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener('click', selectAnswer);
        answerButtons.appendChild(button);
    });

    startTimer();
}

function startTimer() {
    timer = 10;
    timerElement.innerText = timer;
    timerInterval = setInterval(() => {
        timer--;
        timerElement.innerText = timer;
        if (timer <= 0) {
            clearInterval(timerInterval);
            selectAnswer({ target: { dataset: { correct: false } } });
        }
    }, 1000);
}

function selectAnswer(e) {
    clearInterval(timerInterval);
    const selectedButton = e.target;
    const correct = selectedButton.dataset.correct === 'true';

    // Disable all buttons
    Array.from(answerButtons.children).forEach(button => {
        button.disabled = true;
    });

    if (correct) {
        selectedButton.classList.add('correct');
        score += 10 + timer;
        scoreText.innerText = score;
    } else {
        if(selectedButton.dataset){
            selectedButton.classList.add('incorrect');
        }
        // Show the correct answer
        Array.from(answerButtons.children).forEach(button => {
            if (button.dataset.correct) {
                button.classList.add('correct');
            }
        });
    }

    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            showQuestion(questions[currentQuestionIndex]);
        } else {
            showResult();
        }
    }, 1500);
}

function showResult() {
    questionContainer.classList.add('hide');
    resultContainer.classList.remove('hide');
    scoreElement.innerText = score;
    if (score > highscore) {
        highscore = score;
        localStorage.setItem('highscore', highscore);
        highscoreText.innerText = highscore;
    }
}

restartBtn.addEventListener('click', startQuiz);

startQuiz();