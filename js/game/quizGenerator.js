function generateQuestion(countries) {
    if (countries.length) {
        console.error('массив пуст')
    }

    const randNum = Math.floor(Math.random() * countries.length);

    return {
        name: countries[randNum].name,
        flag: countries[randNum].flag,
        isTrue: true
    };
}

function generateAnswers(countries, question) {
    const answers = [];
    answers.push({
        name: question.name,
        flag: question.flag,
        isTrue: question.isTrue
    });

    let i = 0;

    while (i < 3) {
        const randNum = Math.floor(Math.random() * 255);

        if (!answers.find(el => el.name === countries[randNum].name)) {
            answers.push({
                name: countries[randNum].name,
                flag: countries[randNum].flag,
                isTrue: false
            });

            i++;
        }
    }

    return answers;
}

export function generateQuiz(questionsCount, countries) {
    const quiz = []

    for (let i = 0; i < questionsCount; i++) {
        const question = generateQuestion(countries);
        const answers = generateAnswers(countries, question);

        quiz.push({
            question: question,
            answers: answers
        });
    }

    return quiz;
}