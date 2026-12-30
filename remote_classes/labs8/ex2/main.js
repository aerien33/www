import render from './widok.js';
import { stan } from './stan.js';
import { pobierzDane } from "./api.js";

try {
    stan.ksiazki = await pobierzDane(stan.filename);
} catch (err) {
    console.error(err.message);
    stan.ksiazki = []
}

const odwroc = document.querySelector('#odwroc');
odwroc.addEventListener('click', () => {
    stan.odwrocone = !stan.odwrocone;
    render();
});

render();