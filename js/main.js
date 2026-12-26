import { loadCountries } from './data/countriesData.js';
import { initCountriesPage } from './pages/countries.js';
import { initGame } from './pages/game.js';

loadCountries();

async function init() {
    const countries = await loadCountries();

    initGame(countries);

    // initCountriesPage(countries);
}

init();