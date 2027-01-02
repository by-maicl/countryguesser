const levels = [
    {
        id: 1,
        name: 'easy',
        region: ['Europe']
    },
    {
        id: 2,
        name: 'middle',
        region: ['Asia', 'Africa', 'Antarctic']
    },
    {
        id: 3,
        name: 'hard',
        region: ['Americas', 'Oceania']
    }
];

export function getCurrentLevel(currentQuestion, questionsCount) {
    const levelIndex = Math.floor(
        (currentQuestion / questionsCount) * levels.length
    );

    return levels[Math.min(levelIndex, levels.length - 1)];
}