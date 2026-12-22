import { fetchCountries } from "../api/countriesApi.js";

const STORAGE_KEY = 'countries';
const CASHE_TIME = 24 * 60 * 60 * 1000;

let countries = [];

export function loadCountries() {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (savedData) {
        const parsedData = JSON.parse(savedData);

        const isDataFresh = Date.now() - parsedData.timestamp < CASHE_TIME;

        if (isDataFresh) {
            countries = parsedData.data;
            return countries;
        }
    }

    try {
        fetchCountries()
            .then(countriesData => {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(
                    {
                        timestamp: Date.now(),
                        data: countriesData
                    }
                ));
                
                countries = countriesData;
                return countries;
            }
            );
    } catch (error) {
        console.error(error);
    }
}