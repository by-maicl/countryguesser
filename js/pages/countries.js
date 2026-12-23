import { showCountryCard } from "../components/countryCard.js";

const cardsWrapp = document.querySelector('#countriesWrapp')
const countriesInput = document.querySelector('#countriesSearchInput');

export function initCountriesPage(countries) {
    showCountriesCards(countries);
    showSearchResult(countries);
}

function showCountriesCards(countries) {
    cardsWrapp.innerHTML = '';

    countries.forEach(country => {
        cardsWrapp.appendChild(showCountryCard(country));
    });
}

function searchCountry(countries, query) {
    const q = query.trim().toLowerCase();

    return countries.filter((country) => country.name.toLowerCase().includes(q));
}

function showSearchResult(countries) {
    countriesInput.addEventListener('input', () => {
        const result = searchCountry(countries, countriesInput.value);

        if (result.length > 0) {
            showCountriesCards(result);
            return;
        }

        cardsWrapp.innerHTML = '<p class="countries__error">Нічого не знайдено</p>'
    });
}

// function sortCountries(countries, type) {
//     return countries.sort()
// }