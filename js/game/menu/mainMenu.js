const mainMenu = document.querySelector('#gameMenu');
const gameSection = document.querySelector('#game');
const gameOverMenu = document.querySelector('#gameOver');

const returnToMenuBtns = document.querySelectorAll('#returnToMenu');

const menuOptions = document.querySelectorAll('.gamemode__option');

function toggleComponent(component, isActive) {
    component.classList.toggle('active', isActive);
}

export function chooseOption() {
    for (const option of menuOptions) {
        option.addEventListener('click', () => {
            toggleComponent(mainMenu, false);
            toggleComponent(gameSection, true);
        })
    }
}

export function returnToMenu() {
    returnToMenuBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            toggleComponent(mainMenu, true);
            toggleComponent(gameSection, false);
            toggleComponent(gameOverMenu, false);
        })
    })
}

export function gameOver() {
    toggleComponent(gameSection, false);
    toggleComponent(gameOverMenu, true);
}