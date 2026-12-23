const urlFields = [
    'names.common',
    'codes.alpha_2',
    'capitals.name',
    'flag.url_png',
    'region',
    'area.kilometers',
    'population'
];

const url = `https://api.restcountries.com/countries/v5?response_fields=${urlFields.join(',')}`;

const headers = { headers: { 'Authorization': 'Bearer rc_live_ece00a1c71ae47c790d9ba7735a6d713' } };

export async function fetchCountries() {
    const limit = 100;
    let offset = 0;
    let data = [];

    while (true) {
        const responce = await fetch(
            `${url}&limit=${limit}&offset=${offset}`,
            headers
        );

        if (!responce.ok) {
            throw new Error(`Api error: ${responce.status}`);
        }

        const countries = await responce.json();
        data.push(...countries.data.objects);

        if (countries.data.objects.length < limit) {
            break;
        }

        offset += limit;
    }

    return data.map(country => ({
        code: country.codes.alpha_2,
        name: country.names.common,
        flag: country.flag.url_png || '../../assets/noimage.png',
        capital: country.capitals?.[0]?.name ?? 'N/A',
        population: country.population,
        area: country.area.kilometers,
        region: country.region,
    }));
}