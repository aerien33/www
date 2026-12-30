export async function pobierzDane(adres){
    return fetch(adres).then((odp) => {
        console.log(`Network: status ${odp.status}`);
        if (!odp.ok) {
            throw new Error(`Failed to fetch ${adres} -- Network: status ${odp.status}`);
        }

        return odp.json();
    });
}