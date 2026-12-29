const KROK = 5;
const MAX = KROK * 10;
const stan = { licznik: 0 };
const wartosc = document.querySelector('#wartosc');

const plus = document.querySelector('#plus');
const minus = document.querySelector('#minus');
const zeruj = document.querySelector('#zeruj');
const info = document.querySelector('#info');

function render() { // 2 widok
    wartosc.textContent = `${stan.licznik}`
    wartosc.classList.toggle('max', stan.licznik === MAX);
    info.textContent = `Krok: ${KROK}, maksimum: ${MAX}`

    plus.disabled = stan.licznik === MAX;
    minus.disabled = stan.licznik === 0;
}

plus.addEventListener('click', () => {
    if (stan.licznik < MAX) {
        stan.licznik += KROK;
    }

    render();
});

minus.addEventListener('click', () => {
    if (stan.licznik > 0) {
        stan.licznik -= KROK;
    }

    render();
});

zeruj.addEventListener('click', () => {
    stan.licznik = 0;
    render();
});

render();
