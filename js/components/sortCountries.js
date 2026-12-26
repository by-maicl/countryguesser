import { icons } from "../components/icons.js";
import { showCountriesCards } from "../pages/countries.js";

const sortCountriesBtn = document.querySelector('#sortCountries');

export function showSortResult(countries) {
    let isSortAscending = true;

    sortCountriesBtn.addEventListener('click', () => {
        isSortAscending = !isSortAscending;

        sortCountriesBtn.innerHTML = '';
        sortCountriesBtn.appendChild(showSortIcon(isSortAscending));

        const sortedCountries = sortCountries(countries, isSortAscending);
        showCountriesCards(sortedCountries);
    });
}

function sortCountries(countries, isSortAscending) {
    return countries.sort((a, b) =>
        isSortAscending
            ? a.name.localeCompare(b.name)
            : b.name.localeCompare(a.name)
    );
}

function showSortIcon(isSortAscending) {
    return isSortAscending
        ? icons.ascending()
        : icons.descending();
}