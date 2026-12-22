import { showCountryCard } from './components/countryCard.js';
import { loadCountries } from './data/countriesData.js';

import { fetchCountries } from './api/countriesApi.js';

const cardsWrapp = document.querySelector('#countriesWrapp')

// loadCountries();

fetchCountries().then(data => console.log(data));