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
    let responceArr = [];

    for (let i = 0; i < 3; i++) {
        const responce = await fetch(`${url}&limit=100&offset=${100 * i}`, headers);

        if (!responce.ok) {
            throw new Error(`Api error: ${responce.status}`);
        }

        responceArr.push(responce);
    }

    const result = responceArr.flat();
    const data = await result.json()

    return data.data.objects.map(country => ({
        code: country.codes.alpha_2,
        name: country.names.common,
        flag: country.flag.url_png || '../../assets/noimage.png',
        capital: country.capitals?.[0]?.name ?? 'N/A',
        population: country.population,
        area: country.area.kilometers,
        region: country.region,
    }));
}