const stan = {
    elementy: [
        { nazwa: 'Catan', gracze: 4, wypozyczenia: 12 },
        { nazwa: 'Dixit', gracze: 6, wypozyczenia: 7 },
        { nazwa: 'Azul', gracze: 4, wypozyczenia: 15 },
        { nazwa: 'Carcassonne', gracze: 5, wypozyczenia: 9 },
        { nazwa: 'Splendor', gracze: 4, wypozyczenia: 4 },
        { nazwa: 'Codenames', gracze: 8, wypozyczenia: 11 },
        { nazwa: 'Wsiąść do pociągu', gracze: 5, wypozyczenia: 6 },
        { nazwa: 'Patchwork', gracze: 2, wypozyczenia: 3 }
    ],
    odwrocone: false
};

const widok = [...stan.elementy];
const lista = document.querySelector('#lista');
const licznik = document.querySelector('#licznik');
const reverse = document.querySelector('#odwroc');

function render() {
    licznik.textContent = `Elementów: ${stan.elementy.length}`;
    lista.replaceChildren();

    stan.odwrocone ?
        widok.sort((a, b) => a.wypozyczenia - b.wypozyczenia) :
        widok.sort((a, b) => b.wypozyczenia - a.wypozyczenia);

    for (const e of widok) {
        const li = document.createElement('li');
        const title = document.createElement('strong');
        title.textContent = e.nazwa;

        const info = document.createElement('span');
        info.textContent = ` (${e.gracze} graczy, ${e.wypozyczenia} wypożyczeń)`;
        info.classList.add('meta');

        li.append(title);
        li.append(info);
        lista.append(li);
    }
}

reverse.addEventListener('click', () => {
    stan.odwrocone = !stan.odwrocone;
    render();
});

render();
