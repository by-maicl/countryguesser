import { checkAnswer } from "../game/gameManager.js";
import { showQuiz } from "../game/gameUI.js";
import { chooseOption, gameOver, returnToMenu } from "../game/menu/mainMenu.js";
import { generateQuiz } from "../game/quizGenerator.js";

export function initGame(countries) {
    chooseOption();
    returnToMenu();

    const quiz = generateQuiz(countries, 15);

    let currentQuestionIndex = 0;

    function handleAnswer(answer, answerBlock) {
        const isCorrect = checkAnswer(answer, answerBlock);

        if (isCorrect) {
            setTimeout(() => {
                currentQuestionIndex++;

                if (currentQuestionIndex < quiz.length) {
                    showQuiz(quiz, currentQuestionIndex, handleAnswer);
                } else {
                    gameOver();
                }
            }, 1000);
        }
    }

    showQuiz(quiz, currentQuestionIndex, handleAnswer);
}