const questionText = document.querySelector('#gameQuestion');
const answersWrapp = document.querySelector('#gameAnswersWrapp');

function showQuestion(question) {
    questionText.textContent = question;
}

function showAnswers(answers, handleAnswer) {
    answersWrapp.replaceChildren();

    for (const answer of answers) {
        const answerBlock = document.createElement('div');
        answerBlock.classList.add('country-card', 'game__answer');

        answerBlock.style.backgroundImage = `url(${answer.flag})`;
        answerBlock.dataset.name = answer.name;

        answerBlock.addEventListener('click', () => {
            handleAnswer(answer, answerBlock)
        });

        answersWrapp.append(answerBlock);
    }
}

export function showQuiz(quiz, currentQuestionIndex, handleAnswer) {
    const currentQuiz = quiz[currentQuestionIndex];

    showQuestion(currentQuiz.question);
    showAnswers(currentQuiz.answers, handleAnswer);
}