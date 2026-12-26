import { showCountryCard } from "../components/countryCard.js";
import { showSearchResult } from "../components/searchCountry.js";
import { showSortResult } from "../components/sortCountries.js";

const cardsWrapp = document.querySelector('#countriesWrapp');

export function initCountriesPage(countries) {
    showCountriesCards(countries);
    showSearchResult(countries);
    showSortResult(countries);
}

export function showCountriesCards(countries) {
    cardsWrapp.replaceChildren();

    countries.forEach(country => {
        cardsWrapp.appendChild(showCountryCard(country));
    });
}