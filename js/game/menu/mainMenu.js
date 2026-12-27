const mainMenu = document.querySelector('#gameMenu');
const gameSection = document.querySelector('#game');
const returnToMenuBtn = document.querySelector('#returnToMenu');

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
    returnToMenuBtn.addEventListener('click', () => {
        toggleComponent(mainMenu, true);
        toggleComponent(gameSection, false);
    })
}