import { generateQuiz } from "../game/quizGenerator.js";

const questionText = document.querySelector('#gameQuestion');
const answersWrapp = document.querySelector('#gameAnswersWrapp');

let currentQuestionIndex;

export function initGame(countries) {
    const quiz = generateQuiz(countries, 5);

    currentQuestionIndex = 0;
    showQuiz(quiz);
}

function showQuestion(question) {
    questionText.textContent = question;
}

function showAnswers(answers, quiz) {
    answersWrapp.replaceChildren();

    for (const answer of answers) {
        const answerBlock = document.createElement('div');
        answerBlock.classList.add('country-card', 'game__answer');

        answerBlock.style.backgroundImage = `url(${answer.flag})`;
        answerBlock.dataset.name = answer.name;

        answerBlock.addEventListener('click', () => {
            if (answer.isTrue) {
                nextQuestion(quiz);
            }
        })

        answersWrapp.append(answerBlock);
    }
}

function showQuiz(quiz) {
    const currentQuiz = quiz[currentQuestionIndex];

    showQuestion(currentQuiz.question);
    showAnswers(currentQuiz.answers, quiz);
}

function nextQuestion(quiz) {
    currentQuestionIndex++;

    if (currentQuestionIndex < quiz.length) {
        showQuiz(quiz);
    } else {
        alert('Конец');
    }
}