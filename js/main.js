import { loadCountries } from './data/countriesData.js';
import { initCountriesPage } from './pages/countries.js';
import { initGame } from './pages/game.js';

async function init() {
    const currentUrl = window.location.href.split('/')
    const currentPage = currentUrl[currentUrl.length - 1].split('.')[0];

    const countries = await loadCountries();

    switch (currentPage) {
        case 'countries':
            initCountriesPage(countries);
            break;

        case 'game':
            initGame(countries);
            break;

        default:
            break;
    }
}

init();