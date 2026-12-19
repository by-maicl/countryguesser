import { getCountries } from './api/countriesApi.js';
import { showCountryCard } from './components/countryCard.js';

const url = 'https://api.restcountries.com/countries/v5?limit=100&response_fields=names.common,codes.alpha_2,capitals.name,flag.url_png,region,area.kilometers,population';
const headers = { headers: { 'Authorization': 'Bearer rc_live_ece00a1c71ae47c790d9ba7735a6d713' } };

const cardsWrapp = document.querySelector('#countriesWrapp')

try {
    getCountries(url, headers).then(countriesData => {
        for (const country of countriesData) {
            cardsWrapp.appendChild(showCountryCard(country));
        }
    })
} catch (error) {
    console.warn(error);
}