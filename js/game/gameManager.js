export function checkAnswer(answer, answerBlock) {
    if (answer.isTrue) {
        answerBlock.classList.add('game__answer--correct');

        return true;
    }

    answerBlock.classList.add('game__answer--incorrect');
    return false;
}

export function shuffleAnswers(answers) {
    for (let i = answers.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [answers[i], answers[j]] = [answers[j], answers[i]];
    }

    return answers;
}