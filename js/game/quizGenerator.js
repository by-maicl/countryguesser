import { shuffleAnswers } from "./gameManager.js";
import { getCurrentLevel } from "./levels.js";

function generateQuestion(countries, level) {
    const countriesFiltered = countries.filter(country => level.region.includes(country.region));

    const randNum = Math.floor(Math.random() * countriesFiltered.length);

    return {
        name: countriesFiltered[randNum].name,
        flag: countriesFiltered[randNum].flag,
        isTrue: true
    };
}

function generateAnswers(countries, question, level) {
    const answers = [];
    answers.push({
        name: question.name,
        flag: question.flag,
        isTrue: question.isTrue
    });

    const countriesFiltered = countries.filter(country => level.region.includes(country.region));

    let i = 0;

    while (i < 3) {
        const randNum = Math.floor(Math.random() * countriesFiltered.length);

        if (!answers.find(el => el.name === countriesFiltered[randNum].name)) {
            answers.push({
                name: countriesFiltered[randNum].name,
                flag: countriesFiltered[randNum].flag,
                isTrue: false
            });

            i++;
        }
    }

    return shuffleAnswers(answers);
}

export function generateQuiz(countries, questionsCount) {
    const quiz = []

    for (let i = 0; i < questionsCount; i++) {
        const currentLevel = getCurrentLevel(i + 1, questionsCount);
        console.log(currentLevel.name);

        const question = generateQuestion(countries, currentLevel);
        const answers = generateAnswers(countries, question, currentLevel);

        quiz.push({
            question: question.name,
            answers
        });
    }

    return quiz;
}