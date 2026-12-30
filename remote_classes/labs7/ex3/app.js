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
const form = document.querySelector('#formularz');
const lista = document.querySelector('#lista');
const licznik = document.querySelector('#licznik');
const reverse = document.querySelector('#odwroc');
const error = document.querySelector('#blad');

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

function validate(title, count) {
    if (title.length < 3) {
        return `Nazwa gry musi zawierać min. 3 znaki`;
    } else if (!Number.isInteger(count)) {
        return `Liczba graczy musi być liczbą całkowitą`
    } else if (count < 1 || count > 8) {
        return `Można dodać tylko gry przeznaczone dla 1-8 graczy`
    } else {
        return ``
    }
}

form.addEventListener('submit', e => {
    e.preventDefault();

    const fd = new FormData(form);
    const title = fd.get('nazwa').trim();
    const count = Number(fd.get('gracze'));
    error.textContent = validate(title, count);
    if (error.textContent.length === 0) {
        widok.push({ nazwa: title, gracze: count, wypozyczenia: 0 });
    }

    render();
})

render();
