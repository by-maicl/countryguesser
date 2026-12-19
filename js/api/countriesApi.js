export async function getCountries(url, headers) {
    const responce = await fetch(url, headers);

    if (!responce.ok) {
        throw new Error(`Api error: ${responce.status}`);
    }

    const data = await responce.json()

    return data.data.objects.map(country => ({
        code: country.codes.alpha_2,
        name: country.names.common,
        flag: country.flag.url_png || '../../assets/noimage.png',
        capital: country.capitals?.[0]?.name ?? 'N/A',
        population: country.population,
        area: country.area.kilometers,
    }));
}