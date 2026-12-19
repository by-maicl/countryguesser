function createIcon(name) {
    const icon = document.createElement('i');
    icon.classList.add('fa-solid', `fa-${name}`);

    return icon;
}

const icons = {
    city: () => createIcon('star'),
    population: () => createIcon('user-group'),
    area: () => createIcon('expand')
};

export function showCountryCard(country) {
    const card = document.createElement('div');
    card.classList.add('country-card')

    const countryFlag = document.createElement('img');
    countryFlag.src = country.flag;
    
    const countryName = document.createElement('h2');
    countryName.classList.add('country-card__name', 'title')
    countryName.textContent = country.name;

    const countryInfo = document.createElement('div');
    countryInfo.classList.add('country-card__info');

    const countryCapital = document.createElement('p');
    countryCapital.append(icons.city(), country.capital);

    const countryPopulation = document.createElement('p');
    countryPopulation.append(icons.population(), country.population);

    const countryArea = document.createElement('p');
    countryArea.append(icons.area(), country.area, ' км²');

    countryInfo.append(countryCapital, countryPopulation, countryArea)
    card.append(countryFlag, countryName, countryInfo);

    return card;
}