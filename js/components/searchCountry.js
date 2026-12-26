import { showCountriesCards } from "../pages/countries.js";
import { showError } from "./error.js";

const countriesInput = document.querySelector('#countriesSearchInput');
const cardsWrapp = document.querySelector('#countriesWrapp')

function searchCountry(countries, query) {
    const q = query.trim().toLowerCase();

    return countries.filter((country) => country.name.toLowerCase().includes(q));
}

export function showSearchResult(countries) {
    countriesInput.addEventListener('input', () => {
        const result = searchCountry(countries, countriesInput.value);

        if (result.length > 0) {
            showCountriesCards(result);
            return;
        }

        cardsWrapp.innerHTML = '';
        cardsWrapp.appendChild(showError('Нічого не знайдено'));
    });
}