import { generateQuiz } from "../game/quizGenerator.js";

const questionText = document.querySelector('#gameQuestion');
const answersWrapp = document.querySelector('#gameAnswersWrapp');

export function initGame(countries) {
    const quiz = generateQuiz(5);

    console.log(quiz);
}

function showQuestion(question) {
    questionText.textContent = question;
}

function showAnswers(answers) {
    for (const answer of answers) {
        const answerBlock = document.createElement('div');
        answerBlock.classList.add('country-card', 'game__answer');

        answerBlock.style.backgroundImage = `url(${answer.flag})`;
        answerBlock.dataset.name = answer.name;

        answersWrapp.append(answerBlock);
    }
}