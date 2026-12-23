import { loadCountries } from './data/countriesData.js';

import { initCountriesPage } from './pages/countries.js';

loadCountries();

async function init() {
    const countries = await loadCountries();

    initCountriesPage(countries);
}

init();