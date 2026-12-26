export const icons = {
    city: () => createIcon('star'),
    population: () => createIcon('user-group'),
    area: () => createIcon('expand'),
    ascending: () => createIcon('arrow-down-a-z'),
    descending: () => createIcon('arrow-up-a-z'),
};

function createIcon(name) {
    const icon = document.createElement('i');
    icon.classList.add('fa-solid', `fa-${name}`);

    return icon;
}